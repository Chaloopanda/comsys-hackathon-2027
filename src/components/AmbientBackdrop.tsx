import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#020A13]"
      aria-hidden="true"
    >
      {/* Smooth deep COMSYS navy radial ambient lighting */}
      <div className="aurora-blue absolute -top-[18%] -left-[10%] h-[680px] w-[780px] rounded-full bg-[#0088CC]/22 blur-[140px]" />
      <div className="aurora-gold absolute top-[28%] -right-[12%] h-[540px] w-[620px] rounded-full bg-[#E0BE53]/12 blur-[150px]" />
      <div className="aurora-blue absolute -bottom-[20%] left-[24%] h-[560px] w-[740px] rounded-full bg-[#025587]/22 blur-[150px]" />

      {/* Subtle architectural hairlines */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
    </div>
  );
}
