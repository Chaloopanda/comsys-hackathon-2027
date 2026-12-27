"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Scan } from "lucide-react";

interface SceneConfig {
  id: "river" | "golden";
  index: string;
  label: string;
  alt: string;
  caption: string;
  annotationLabel: string;
  annotationMeta: string;
  objectPosition: string;
  hazeClass: string;
  srcDefault: string;
  srcSet: string;
  width: number;
  height: number;
}

const SCENES: readonly SceneConfig[] = [
  {
    id: "river",
    index: "01",
    label: "River view",
    alt: "Howrah Bridge steel cantilever truss seen across the Hooghly River at morning",
    caption:
      "Illustrative preview · Simulated atmospheric haze thicker toward the distant left bank. Not an official dataset image.",
    annotationLabel: "Scene label: Bridge · River",
    annotationMeta: "Illustrative annotation",
    objectPosition: "62% center",
    hazeClass: "howrah-haze-river",
    srcDefault: "/images/howrah-river-1200.webp",
    srcSet:
      "/images/howrah-river-800.webp 800w, /images/howrah-river-1200.webp 1200w, /images/howrah-river-1600.webp 1600w",
    width: 1600,
    height: 970,
  },
  {
    id: "golden",
    index: "02",
    label: "Golden morning",
    alt: "Early morning pedestrians walking under warm amber streetlights on Howrah Bridge",
    caption:
      "Illustrative preview · Warm light scattering simulated around the morning streetlamps. Not an official dataset image.",
    annotationLabel: "Scene label: Bridge · Street",
    annotationMeta: "Illustrative annotation",
    objectPosition: "46% 52%",
    hazeClass: "howrah-haze-golden",
    srcDefault: "/images/howrah-golden-1200.webp",
    srcSet:
      "/images/howrah-golden-800.webp 800w, /images/howrah-golden-1200.webp 1200w, /images/howrah-golden-1600.webp 1600w",
    width: 1600,
    height: 1067,
  },
];

const INITIAL_SPLIT = 55;

export function HowrahComparison() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [incomingSplit, setIncomingSplit] = useState<number>(INITIAL_SPLIT);
  const [incomingVisible, setIncomingVisible] = useState(false);
  const [isTransitioningScene, setIsTransitioningScene] = useState(false);
  const [showAnnotation, setShowAnnotation] = useState(true);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const rangeRef = useRef<HTMLInputElement | null>(null);
  const outputRef = useRef<HTMLOutputElement | null>(null);
  const positionsRef = useRef<[number, number]>([INITIAL_SPLIT, INITIAL_SPLIT]);
  const switchTokenRef = useRef(0);

  const activeScene = SCENES[activeIndex];
  const incomingScene = incomingIndex !== null ? SCENES[incomingIndex] : null;

  /**
   * Direct DOM paint keeps drag / keyboard updates at 60-120fps
   * without rerendering React state on every pointer tick.
   */
  const paintSplit = useCallback((value: number, sceneIdx: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    positionsRef.current[sceneIdx] = clamped;

    const stage = stageRef.current;
    if (stage) {
      stage.style.setProperty("--split", `${clamped}%`);
    }
    if (rangeRef.current) {
      rangeRef.current.value = String(clamped);
      rangeRef.current.setAttribute("aria-valuetext", `${clamped}% clear`);
    }
    if (outputRef.current) {
      outputRef.current.value = `${clamped}% clear`;
      outputRef.current.textContent = `${clamped}% clear`;
    }
  }, []);

  useEffect(() => {
    paintSplit(positionsRef.current[activeIndex], activeIndex);
  }, [activeIndex, paintSplit]);

  const handleRangeInput = (e: React.FormEvent<HTMLInputElement>) => {
    paintSplit(Number(e.currentTarget.value), activeIndex);
  };

  const handleSceneSelect = async (nextIndex: number) => {
    if (nextIndex === activeIndex && incomingIndex === null) return;

    const token = ++switchTokenRef.current;
    const nextScene = SCENES[nextIndex];
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const preloader = new window.Image();
    preloader.srcset = nextScene.srcSet;
    preloader.sizes = "(max-width: 1023px) 100vw, 60vw";
    preloader.src = nextScene.srcDefault;

    try {
      await preloader.decode();
    } catch {
      // Fallback to immediate swap if decode rejects
    }

    if (token !== switchTokenRef.current) return;

    if (reduced) {
      setIncomingIndex(null);
      setIncomingVisible(false);
      setActiveIndex(nextIndex);
      return;
    }

    setIncomingSplit(positionsRef.current[nextIndex]);
    setIncomingIndex(nextIndex);
    setIncomingVisible(false);
    setIsTransitioningScene(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (token !== switchTokenRef.current) return;
        setIncomingVisible(true);
        paintSplit(positionsRef.current[nextIndex], nextIndex);
      });
    });

    window.setTimeout(() => {
      if (token !== switchTokenRef.current) return;
      setActiveIndex(nextIndex);
      setIncomingIndex(null);
      setIncomingVisible(false);
      setIsTransitioningScene(false);
    }, 540);
  };

  return (
    <figure className="w-full" aria-label="Track 01 interactive atmospheric haze comparison">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="font-mono text-[12px] tracking-[0.03em] text-[#A6A6A6]">
          Howrah Bridge &nbsp;/&nbsp;{" "}
          <span className="text-[#F5F3EE] tabular-nums">{activeScene.index}</span>
          <span className="mx-3 text-[#292929]">|</span>
          <output
            ref={outputRef}
            htmlFor="howrah-split-range"
            className="text-[#E8BD54] tabular-nums"
          >
            {INITIAL_SPLIT}% clear
          </output>
        </div>

        {/* Restored annotation toggle from earlier version (illustrative image-level label, no fake scores) */}
        <button
          type="button"
          onClick={() => setShowAnnotation((prev) => !prev)}
          aria-pressed={showAnnotation}
          className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-[3px] border px-3 font-mono text-[12px] transition-colors duration-150 ${
            showAnnotation
              ? "border-[#E8BD54]/60 bg-[#E8BD54]/12 text-[#E8BD54]"
              : "border-[#292929] bg-[#111111] text-[#A6A6A6] hover:border-[#4A4A44] hover:text-[#F5F3EE]"
          }`}
        >
          <Scan className="h-3.5 w-3.5" strokeWidth={1.75} />
          {showAnnotation ? "Annotation: On" : "Annotation: Off"}
        </button>
      </div>

      {/* Edge-clean photograph stage */}
      <div
        ref={stageRef}
        data-switching={isTransitioningScene ? "true" : "false"}
        className="howrah-stage relative aspect-[4/3] w-full overflow-hidden bg-[#171717] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#E8BD54] sm:aspect-[16/10]"
      >
        <img
          src={activeScene.srcDefault}
          srcSet={activeScene.srcSet}
          sizes="(max-width: 1023px) 100vw, 60vw"
          width={activeScene.width}
          height={activeScene.height}
          alt={activeScene.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: activeScene.objectPosition }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
        />

        <div
          aria-hidden="true"
          className={`howrah-haze pointer-events-none absolute inset-0 ${activeScene.hazeClass}`}
        />

        {incomingScene && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ opacity: incomingVisible ? 1 : 0 }}
          >
            <img
              src={incomingScene.srcDefault}
              srcSet={incomingScene.srcSet}
              sizes="(max-width: 1023px) 100vw, 60vw"
              width={incomingScene.width}
              height={incomingScene.height}
              alt=""
              style={{ objectPosition: incomingScene.objectPosition }}
              className="h-full w-full object-cover select-none"
            />
            <div
              className={`howrah-haze absolute inset-0 ${incomingScene.hazeClass}`}
              style={{ clipPath: `inset(0 0 0 ${incomingSplit}%)` }}
            />
          </div>
        )}

        {/* Illustrative image-level classification annotation overlay (no fake bounding boxes or confidence %) */}
        {showAnnotation && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-4 bottom-11 z-10 border border-[#E8BD54]/35"
          >
            <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#E8BD54]" />
            <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#E8BD54]" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#E8BD54]" />
            <span className="absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-[#E8BD54]" />

            <div className="absolute top-3 left-3 inline-flex flex-col bg-[#090909]/85 px-2.5 py-1.5 backdrop-blur-[2px]">
              <span className="font-mono text-[11px] font-medium text-[#E8BD54]">
                {activeScene.annotationLabel}
              </span>
              <span className="font-mono text-[10px] text-[#A6A6A6]">
                {activeScene.annotationMeta} · Not model output
              </span>
            </div>
          </div>
        )}

        <div
          aria-hidden="true"
          className="howrah-divider pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#E8BD54]"
        />

        <div
          aria-hidden="true"
          className="howrah-handle pointer-events-none absolute top-1/2 z-10 grid h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#E8BD54] text-[#090909] shadow-[0_2px_14px_rgba(0,0,0,0.45)]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 7-5 5 5 5" />
            <path d="m15 7 5 5-5 5" />
          </svg>
        </div>

        <input
          ref={rangeRef}
          id="howrah-split-range"
          type="range"
          min={0}
          max={100}
          step={1}
          defaultValue={INITIAL_SPLIT}
          onInput={handleRangeInput}
          aria-label="Clear portion of the photograph"
          aria-valuetext={`${INITIAL_SPLIT}% clear`}
          aria-describedby="howrah-comparison-caption"
          className="absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/65 via-black/20 to-transparent px-3.5 pt-8 pb-2.5 font-mono text-[11px] tracking-[0.04em] text-[#F5F3EE]/90"
        >
          <span>Original</span>
          <span>Simulated haze</span>
        </div>
      </div>

      <figcaption className="mt-3">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#292929] pb-2">
          <div className="flex items-center gap-6" role="group" aria-label="Select bridge scene">
            {SCENES.map((scene, idx) => {
              const selected =
                idx === activeIndex && incomingIndex === null
                  ? true
                  : idx === incomingIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSceneSelect(idx)}
                  className={`relative min-h-[44px] cursor-pointer text-[14px] font-medium transition-colors duration-150 ${
                    selected
                      ? "text-[#E8BD54]"
                      : "text-[#A6A6A6] hover:text-[#F5F3EE]"
                  }`}
                >
                  {scene.label}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-[#E8BD54]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden text-[13px] text-[#898989] sm:inline">
            Drag right to clear
          </span>
        </div>

        <p
          id="howrah-comparison-caption"
          className="mt-2.5 text-[13px] leading-relaxed text-[#898989]"
        >
          {activeScene.caption}
        </p>
      </figcaption>
    </figure>
  );
}
