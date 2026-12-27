/**
 * ============================================================================
 * COMSYS HACKATHON 2027 — SINGLE SOURCE OF TRUTH CONFIGURATION
 * ============================================================================
 *
 * Grounded in official COMSYS Educational Trust portals:
 * - Trust Portal:      https://comsystrust.org
 * - Conference Portal: https://comsysconf.org
 * - Official Motto:    "Always Ahead in Technology"
 * - Palette:           Deep Navy (#011523), COMSYS Blue (#0088cc / #026191),
 *                      Trust Gold (#e0be53 / #b49843), Crisp White (#ffffff),
 *                      and Sky Tint (#f2f8f9).
 *
 * How to update when official 2027 details are finalized:
 * 1. Event dates: Set `eventMeta.targetDateISO` (e.g. "2027-02-11T09:00:00+05:30"),
 *    update `dateDisplay`, and flip `featureFlags.showLiveCountdown` to `true`.
 * 2. Registration: Paste your Unstop / Devfolio / Google Form URL into
 *    `eventMeta.registrationUrl`. All CTAs switch to "Register Now".
 * 3. Track 02: Update `tracks[1]` once the second track theme is finalized,
 *    and flip `featureFlags.tracksRevealed` to `true` when datasets/statements drop.
 * 4. Notify Me form: Optionally add a free Formspree or Web3Forms URL to
 *    `eventMeta.notifyEndpoint`. Leave `null` for clean client-side preview mode.
 */

export type TrackIconName = "Eye" | "HelpCircle";

export type SocialPlatform = "github" | "linkedin" | "website" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface EventMeta {
  name: string;
  shortName: string;
  editionLabel: string;
  motto: string;
  tagline: string;
  subheadline: string;
  organizer: string;
  organizerUrl: string;
  conferenceUrl: string;
  trustRegn: string;
  registeredAddress: string;
  eyebrowText: string;
  /** ISO 8601 date string for live countdown. Leave `null` while TBA. */
  targetDateISO: string | null;
  dateDisplay: string;
  venue: string;
  venueShort: string;
  mode: string;
  modeShort: string;
  teamSizeLabel: string;
  teamSizeShort: string;
  registrationUrl: string | null;
  unstopOrDevfolioUrl: string | null;
  notifyEndpoint: string | null;
  sponsorProspectusUrl: string | null;
  contactEmail: string;
  sponsorEmail: string;
  siteUrl: string;
  socialLinks: SocialLink[];
}

export interface FeatureFlags {
  showLiveCountdown: boolean;
  tracksRevealed: boolean;
  prizesRevealed: boolean;
  sponsorsRevealed: boolean;
  /** When false, shows confirmed Trust Leadership with Jury/Problem-Setters marked TBA. */
  juryRevealed: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
  isTentative?: boolean;
}

export interface PipelineStep {
  step: string;
  label: string;
}

export interface TrackItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: TrackIconName;
  statusBadge: string;
  isConfirmedFocus: boolean;
  shortDescription: string;
  keywords: string[];
  pipeline?: PipelineStep[];
  problemStatementNote: string;
  isLocked: boolean;
}

export interface PastEdition {
  edition: string;
  year: string;
  association: string;
  venue: string;
  stats: string;
  summary: string;
  sourceUrl: string;
}

export interface TimelinePhase {
  phase: string;
  title: string;
  dateLabel: string;
  description: string;
  deliverable: string;
  status: "upcoming" | "active" | "completed";
}

export interface PrizeTier {
  id: string;
  rank: number;
  label: string;
  title: string;
  amount: string;
  highlight?: boolean;
  perks: string[];
}

export interface PerkItem {
  title: string;
  description: string;
}

export interface RuleCategory {
  title: string;
  points: string[];
}

export interface JudgingCriterion {
  label: string;
  weight: string;
  description: string;
}

export interface SponsorItem {
  name: string;
  tier: "Title" | "Platinum" | "Gold" | "Academic" | "Community";
  websiteUrl: string;
  monogram: string;
  tagline: string;
}

export interface TrustMember {
  name: string;
  role: string;
  affiliation: string;
  profileUrl?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  affiliation: string;
  category: "Organizer" | "Problem Setter" | "Mentor" | "Judge";
  linkedinUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

/* -------------------------------------------------------------------------- */
/* 1. EVENT METADATA                                                          */
/* -------------------------------------------------------------------------- */
export const eventMeta: EventMeta = {
  name: "COMSYS Hackathon 2027",
  shortName: "COMSYS Hackathon '27",
  editionLabel: "2027 Edition",
  motto: "Always Ahead in Technology",
  tagline: "Academic Research Meets Applied Engineering",
  subheadline:
    "Organized by the COMSYS Educational Trust (Kolkata, India) — continuing the tradition of rigorous machine learning, computer vision, and applied computing competitions alongside the COMSYS academic ecosystem.",
  organizer: "COMSYS Educational Trust",
  organizerUrl: "https://comsystrust.org",
  conferenceUrl: "https://comsysconf.org",
  trustRegn: "Regn No. IV-190200076 / 2022 • Date: 11/02/2022",
  registeredAddress:
    "Flat – A, 2nd Floor, 45A, K.M. Naskar Road, Wireless Office, Regent Park, Kolkata – 700040, West Bengal, India",
  eyebrowText: "COMSYS Educational Trust • Kolkata, India",
  targetDateISO: null, // EDIT HERE: e.g. "2027-02-11T09:00:00+05:30"
  dateDisplay: "TBA • 2027",
  venue: "TBA — Announcing Soon",
  venueShort: "TBA",
  mode: "TBA (Online / Hybrid)",
  modeShort: "TBA",
  teamSizeLabel: "1–4 Members [Tentative]",
  teamSizeShort: "1–4 Members",
  registrationUrl: null, // EDIT HERE: Unstop / Devfolio / Google Form URL
  unstopOrDevfolioUrl: null,
  notifyEndpoint: null, // EDIT HERE: Optional Formspree / Web3Forms endpoint
  sponsorProspectusUrl: null,
  contactEmail: "comsyseducationaltrust@gmail.com",
  sponsorEmail: "comsyseducationaltrust@gmail.com",
  siteUrl: "https://comsyshackathon2027.vercel.app",
  socialLinks: [
    {
      platform: "website",
      label: "COMSYS Educational Trust",
      href: "https://comsystrust.org",
    },
    {
      platform: "website",
      label: "COMSYS Conference Portal",
      href: "https://comsysconf.org",
    },
    {
      platform: "email",
      label: "Email COMSYS Trust",
      href: "mailto:comsyseducationaltrust@gmail.com",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 2. FEATURE FLAGS                                                           */
/* -------------------------------------------------------------------------- */
export const featureFlags: FeatureFlags = {
  showLiveCountdown: false, // Set `true` once `eventMeta.targetDateISO` is set
  tracksRevealed: false, // Set `true` once official datasets & Track 02 are released
  prizesRevealed: false, // Set `true` when prize pool amounts are finalized
  sponsorsRevealed: false, // Set `true` after adding confirmed sponsors
  juryRevealed: false, // Set `true` once 2027 problem-setters, mentors & judges are confirmed
};

/* -------------------------------------------------------------------------- */
/* 3. SNAPSHOT METRICS (Grounded in verified COMSYS Trust history)            */
/* -------------------------------------------------------------------------- */
export const stats: StatItem[] = [
  {
    id: "established",
    value: "2022",
    label: "Trust Established",
    detail: "Registered non-profit educational trust in Kolkata, West Bengal",
  },
  {
    id: "conferences",
    value: "8th",
    label: "COMSYS Conference",
    detail: "2027 edition hosted at Alan Turing Institute & Oxford (UK)",
  },
  {
    id: "tracks",
    value: "02",
    label: "Competition Tracks",
    detail: "ML/DL Dehaze-to-Classify track + second track (TBA)",
    isTentative: true,
  },
  {
    id: "team-size",
    value: "1–4",
    label: "Team Size",
    detail: "Student teams & interdisciplinary collaborations encouraged",
    isTentative: true,
  },
];

/* -------------------------------------------------------------------------- */
/* 4. COMPETITION TRACKS (User-confirmed: Track 01 ML/DL Dehaze+Classify)     */
/* -------------------------------------------------------------------------- */
export const tracks: TrackItem[] = [
  {
    id: "ml-dl-dehaze-classify",
    code: "TRACK 01",
    title: "ML / DL & Computer Vision",
    subtitle: "Image Dehazing → Downstream Classification",
    icon: "Eye",
    statusBadge: "Confirmed Domain • Details TBA",
    isConfirmedFocus: true,
    shortDescription:
      "A two-stage deep learning and computer vision pipeline challenge: participants first restore degraded, hazy input images via image dehazing, and then perform accurate image classification on the dehazed representations.",
    keywords: [
      "Image Dehazing",
      "Image Classification",
      "Deep Learning",
      "Computer Vision",
    ],
    pipeline: [
      { step: "01", label: "Hazy Image Input" },
      { step: "02", label: "Dehazing & Restoration" },
      { step: "03", label: "Feature Extraction" },
      { step: "04", label: "Classification & Scoring" },
    ],
    problemStatementNote:
      "Dataset specification, class taxonomy, evaluation metrics (e.g., restoration quality & classification accuracy/F1), and submission notebook guidelines will be released prior to Round 1.",
    isLocked: true,
  },
  {
    id: "track-02-tba",
    code: "TRACK 02",
    title: "Track II — To Be Announced",
    subtitle: "Second Competition Track Under Finalization",
    icon: "HelpCircle",
    statusBadge: "Track TBA",
    isConfirmedFocus: false,
    shortDescription:
      "The theme, problem statement, and deliverables for the second track of COMSYS Hackathon 2027 are currently under committee review. This page will update automatically as soon as the track is officially finalized.",
    keywords: ["Coming Soon", "Committee Review", "Official Brief TBA"],
    problemStatementNote:
      "Register for launch alerts to receive the official Track 02 announcement, rules, and resource kit the moment they are published.",
    isLocked: true,
  },
];

/* -------------------------------------------------------------------------- */
/* 5. PAST COMSYS HACKATHON EDITIONS (Verified from comsystrust.org)          */
/* -------------------------------------------------------------------------- */
export const pastEditions: PastEdition[] = [
  {
    edition: "COMSYS Hackathon-1",
    year: "2023",
    association: "COMSYS-2023 · CodeClub JU",
    venue: "IIT Mandi, Himachal Pradesh",
    stats: "682 Registrations · 360+ Teams",
    summary:
      "Round 1 featured tweet classification (NLP/LLM) and footballer market value regression. Round 2 challenged finalists on atmospheric CO₂ prediction from climate data.",
    sourceUrl: "https://comsystrust.org/hackathon-1/",
  },
  {
    edition: "COMSYS Hackathon-2",
    year: "2023",
    association: "ICDEC-2023 · CodeClub JU",
    venue: "Mizoram University, Aizawl",
    stats: "217 Teams · 2 Rounds",
    summary:
      "Two-round applied ML competition progressing from Feature Selection in Round 1 to a Speech Recognition challenge in Round 2.",
    sourceUrl: "https://comsystrust.org/hackathon-2/",
  },
  {
    edition: "COMSYS Hackathon-3",
    year: "2024",
    association: "Foundation Day · CodeClub JU",
    venue: "Kolkata, West Bengal (Offline)",
    stats: "11 Feb 2024 · 2 Rounds",
    summary:
      "Hosted offline for COMSYS Educational Trust Foundation Day, combining machine learning pipelines with web and mobile application development.",
    sourceUrl: "https://comsystrust.org/hackathon-3/",
  },
  {
    edition: "COMSYS Hackathon-4",
    year: "2024",
    association: "COMSYS Series · Springer LNNS",
    venue: "Online / Hybrid",
    stats: "Multimodal ML · Published",
    summary:
      "Themed 'Igniting Minds Through Frames and Waves', focusing on multimodal signal and vision challenges with proceedings in Springer LNNS.",
    sourceUrl: "https://comsysconf.org",
  },
  {
    edition: "COMSYS Hackathon-5",
    year: "2025",
    association: "COMSYS 2025 Series",
    venue: "Mid-2025 (May–July)",
    stats: "FACECOM · Robust Vision",
    summary:
      "Robust face intelligence under adverse conditions — face recognition and gender classification across fog, rain, blur, low-light, and overexposed inputs.",
    sourceUrl: "https://comsysconf.org",
  },
  {
    edition: "COMSYS Hackathon-6",
    year: "2025",
    association: "ICDEC-2025",
    venue: "Late 2025 (Winners Dec 2025)",
    stats: "VoiceHack · SoundSniff",
    summary:
      "'VoiceHack: Hack the Fake, Save the Real' — audio deepfake detection, gender-aware authenticity verification, and speaker attribution benchmarks.",
    sourceUrl: "https://icdec.org",
  },
];

/* -------------------------------------------------------------------------- */
/* 6. MULTI-STAGE TIMELINE                                                    */
/* -------------------------------------------------------------------------- */
export const timeline: TimelinePhase[] = [
  {
    phase: "Phase 01",
    title: "Registration Opens",
    dateLabel: "TBA • 2027",
    description:
      "Form your team, select your preferred track, and submit your official entry once the registration portal (Unstop / official form) goes live.",
    deliverable: "Team registration & track choice",
    status: "upcoming",
  },
  {
    phase: "Phase 02",
    title: "Problem Statements & Dataset Release",
    dateLabel: "TBA • 2027",
    description:
      "Official release of the Track 01 ML/DL dehaze-and-classify dataset and evaluation protocol, alongside the confirmed Track 02 brief.",
    deliverable: "Dataset access & baseline guidelines",
    status: "upcoming",
  },
  {
    phase: "Phase 03",
    title: "Round 1 — Solution Submission",
    dateLabel: "TBA • 2027",
    description:
      "Teams submit reproducible code/notebooks, prediction outputs, and a concise methodology report detailing architecture and experiments.",
    deliverable: "Code repo, predictions & report",
    status: "upcoming",
  },
  {
    phase: "Phase 04",
    title: "Shortlisting & Final Evaluation",
    dateLabel: "TBA • 2027",
    description:
      "Top-performing teams advance to present their technical approach, ablation insights, and live demonstration before the faculty and industry jury.",
    deliverable: "Live presentation & technical Q&A",
    status: "upcoming",
  },
  {
    phase: "Phase 05",
    title: "Results & Valedictory Ceremony",
    dateLabel: "TBA • 2027",
    description:
      "Announcement of winning teams, awards, and official COMSYS Educational Trust certificates across both tracks.",
    deliverable: "Awards, honors & certificates",
    status: "upcoming",
  },
];

/* -------------------------------------------------------------------------- */
/* 7. PRIZES & PERKS                                                          */
/* -------------------------------------------------------------------------- */
export const prizes: PrizeTier[] = [
  {
    id: "winner",
    rank: 1,
    label: "1st Place • Winner",
    title: "Champion Team",
    amount: "TBA",
    highlight: true,
    perks: [
      "Cash prize & winner citation (details TBA)",
      "Official COMSYS Certificate of Excellence",
      "Recognition on COMSYS Trust portals",
    ],
  },
  {
    id: "first-runner-up",
    rank: 2,
    label: "2nd Place • Runner-Up",
    title: "First Runner-Up",
    amount: "TBA",
    perks: [
      "Cash prize & runner-up citation (details TBA)",
      "Official COMSYS Merit Certificate",
      "Showcase highlight among finalists",
    ],
  },
  {
    id: "second-runner-up",
    rank: 3,
    label: "3rd Place • Runner-Up",
    title: "Second Runner-Up",
    amount: "TBA",
    perks: [
      "Cash prize & finalist citation (details TBA)",
      "Official COMSYS Merit Certificate",
      "Archive listing under 2027 edition",
    ],
  },
];

export const specialAwards: PerkItem[] = [
  {
    title: "Track-Wise Recognition",
    description:
      "Dedicated honors for standout performance in the Track 01 ML/DL Dehaze-to-Classify challenge and Track 02.",
  },
  {
    title: "Verified Certificates",
    description:
      "Participation and Merit certificates issued under the COMSYS Educational Trust banner for eligible submissions.",
  },
  {
    title: "Academic & Jury Feedback",
    description:
      "Constructive evaluation from faculty researchers and domain practitioners during the finalist presentation round.",
  },
  {
    title: "Research Visibility",
    description:
      "Opportunity to showcase strong technical pipelines within the wider COMSYS computing and academic community.",
  },
];

/* -------------------------------------------------------------------------- */
/* 8. RULES, ELIGIBILITY & JUDGING CRITERIA                                   */
/* -------------------------------------------------------------------------- */
export const rulesAndEligibility: RuleCategory[] = [
  {
    title: "Eligibility & Team Formation",
    points: [
      "Open to undergraduate, postgraduate, and research students (final eligibility rules confirmed at launch).",
      "Tentative team size is 1–4 members. Inter-college teams are welcome subject to official guidelines.",
      "Each participant may register in only one team per track.",
    ],
  },
  {
    title: "Reproducibility & Academic Integrity",
    points: [
      "All ML/DL pipelines must be reproducible — include training/inference scripts, environment specs, and random seeds.",
      "Pretrained backbones and open-source libraries are permitted unless restricted by the official Track 01 rulebook, and must be clearly cited.",
      "Plagiarism, label leakage, or falsified metrics will result in immediate disqualification.",
    ],
  },
  {
    title: "Submission Standards",
    points: [
      "Submissions must follow the published output format (code repository, notebook/demo, and concise methodology brief).",
      "For Track 01, both dehazing quality and downstream classification performance are part of the evaluation narrative.",
      "Final submissions must be uploaded prior to the official deadline; late edits are not accepted.",
    ],
  },
  {
    title: "Code of Conduct",
    points: [
      "Maintain professional, inclusive, and respectful conduct toward fellow participants, mentors, and judges.",
      "Teams retain authorship credit for their original code and reports.",
      "All shortlisting and award decisions by the COMSYS evaluation committee are final.",
    ],
  },
];

export const judgingCriteria: JudgingCriterion[] = [
  {
    label: "Quantitative Performance",
    weight: "35%",
    description:
      "Measured benchmark results on held-out evaluation sets (e.g., restoration fidelity & classification accuracy/F1 for Track 01).",
  },
  {
    label: "Methodology & Technical Rigor",
    weight: "30%",
    description:
      "Soundness of the end-to-end architecture, preprocessing/augmentation choices, ablation analysis, and generalization.",
  },
  {
    label: "Reproducibility & Code Quality",
    weight: "20%",
    description:
      "Clean repository structure, clear documentation, deterministic scripts, and ability to run inference cleanly.",
  },
  {
    label: "Presentation & Clarity",
    weight: "15%",
    description:
      "Quality of technical write-up, visual error analysis, and precision during jury Q&A.",
  },
];

/* -------------------------------------------------------------------------- */
/* 9. SPONSORS & PARTNERS                                                     */
/* -------------------------------------------------------------------------- */
export const sponsorTiers = [
  {
    tier: "Title & Industry Sponsors",
    description:
      "Flagship association with COMSYS Hackathon 2027, keynote visibility, and support for prize pools and compute credits.",
  },
  {
    tier: "Track & Technology Partners",
    description:
      "Support Track 01 (ML/DL & Computer Vision) or Track 02 with GPU resources, benchmark datasets, or technical mentorship.",
  },
  {
    tier: "Academic & Student Chapters",
    description:
      "University clubs, research labs, and developer communities collaborating on outreach and problem-setting.",
  },
];

export const sponsors: SponsorItem[] = [
  // Add confirmed sponsors here and set `featureFlags.sponsorsRevealed` to `true`.
];

/* -------------------------------------------------------------------------- */
/* 10. TRUST LEADERSHIP (Verified from comsystrust.org) & 2027 JURY           */
/* -------------------------------------------------------------------------- */
export const trustLeadership: TrustMember[] = [
  {
    name: "Prof. Debotosh Bhattacharjee",
    role: "President",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-debotosh-bhattacharjee/",
  },
  {
    name: "Prof. Ram Sarkar",
    role: "Secretary",
    affiliation: "COMSYS Educational Trust",
  },
  {
    name: "Prof. Dipak Kumar Kole",
    role: "Treasurer",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-dipak-kumar-kole/",
  },
  {
    name: "Dr. Mita Nasipuri",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/dr-mita-nasipuri/",
  },
  {
    name: "Prof. Subhadip Basu",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
  },
  {
    name: "Prof. Nibaran Das",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-nibaran-das/",
  },
  {
    name: "Dr. Swagata Mandal",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/dr-swagata-mandal/",
  },
];

export const teamMembers: TeamMember[] = [
  // Add confirmed 2027 hackathon problem-setters, mentors & judges here,
  // then flip `featureFlags.juryRevealed` to `true`.
];

/* -------------------------------------------------------------------------- */
/* 11. FREQUENTLY ASKED QUESTIONS                                             */
/* -------------------------------------------------------------------------- */
export const faqs: FAQItem[] = [
  {
    question: "What is the confirmed ML/DL track about?",
    answer:
      "Track 01 is an ML/DL and Computer Vision challenge centered on a two-stage dehaze-to-classify pipeline: teams first remove haze/degradation from input images and then classify the restored images accurately. Exact datasets, class labels, and evaluation metrics will be published when Round 1 opens.",
  },
  {
    question: "What will Track 02 be?",
    answer:
      "The second track is not finalized yet and is intentionally marked TBA so we only publish verified details. Subscribe via “Get Notified” to receive an alert as soon as the committee announces Track 02.",
  },
  {
    question: "When will official dates, venue, and registration links be published?",
    answer:
      "Dates, mode (Online / Hybrid), venue, and registration links (Unstop / official form) are currently TBA for the 2027 edition. Keep an eye on this site, comsystrust.org, and comsysconf.org for official announcements.",
  },
  {
    question: "How is COMSYS Hackathon 2027 related to the COMSYS Trust & Conference?",
    answer:
      "COMSYS Educational Trust (Kolkata, est. 2022) runs the international COMSYS and ICDEC conference series and previously organized COMSYS Hackathon-1 (IIT Mandi, 2023), Hackathon-2 (ICDEC-2023, Mizoram University), and Hackathon-3 (Foundation Day, 2024).",
  },
  {
    question: "What is the expected team size?",
    answer:
      "The tentative team size is 1–4 members per team. Final rules regarding solo participation and inter-college teams will be confirmed alongside registration.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "Registration terms and fee details (if any) will be announced together with the official registration portal. COMSYS Educational Trust aims to keep student competitions accessible.",
  },
  {
    question: "Can we use pretrained models for the dehazing and classification task?",
    answer:
      "Generally yes, provided the exact rules published with the Track 01 dataset allow them and all pretrained checkpoints, libraries, and external data (if allowed) are disclosed clearly. Final constraints will be detailed in the Track 01 rulebook.",
  },
  {
    question: "Will participants receive certificates?",
    answer:
      "Yes. Eligible participants who submit valid, original solutions receive verified Participation Certificates, while top finishers receive Merit / Excellence certificates from COMSYS Educational Trust.",
  },
  {
    question: "How can we contact the organizers or propose a sponsorship?",
    answer:
      "You can email COMSYS Educational Trust directly at comsyseducationaltrust@gmail.com for participant inquiries, academic partnerships, or sponsorship opportunities.",
  },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */
export function isCountdownActive(): boolean {
  if (!featureFlags.showLiveCountdown || !eventMeta.targetDateISO) {
    return false;
  }
  const timestamp = Date.parse(eventMeta.targetDateISO);
  return !Number.isNaN(timestamp);
}

export function getPrimaryRegistrationUrl(): string | null {
  return eventMeta.registrationUrl || eventMeta.unstopOrDevfolioUrl || null;
}
