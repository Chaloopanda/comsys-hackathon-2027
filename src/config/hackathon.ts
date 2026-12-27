/**
 * ============================================================================
 * COMSYS HACKATHON 2027 — SINGLE SOURCE OF TRUTH CONFIGURATION
 * ============================================================================
 *
 * Grounded in official COMSYS Educational Trust records:
 * - Trust Portal:      https://comsystrust.org
 * - Conference Portal: https://comsysconf.org
 * - Official Motto:    "Always Ahead in Technology"
 *
 * Updating TBA details once finalized:
 * 1. Event dates: Set `eventMeta.targetDateISO` (e.g. "2027-02-11T09:00:00+05:30"),
 *    update `dateDisplay`, and flip `featureFlags.showLiveCountdown` to `true`.
 * 2. Registration: Paste Unstop / Devfolio / Google Form URL into
 *    `eventMeta.registrationUrl`. All primary CTAs switch to "Register now".
 * 3. Track 02: Update `tracks[1]` once confirmed, and flip
 *    `featureFlags.tracksRevealed` to `true` when official datasets release.
 * 4. Prizes: Update `prizes` amounts and flip `featureFlags.prizesRevealed`.
 * 5. Notify Me form: Add a Formspree or Web3Forms endpoint to
 *    `eventMeta.notifyEndpoint`. While `null`, the modal honestly explains
 *    that no live signup endpoint is connected and directs users to email.
 */

export type SocialPlatform = "website" | "email";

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
  /** ISO 8601 date string for optional countdown. Leave `null` while TBA. */
  targetDateISO: string | null;
  dateDisplay: string;
  venue: string;
  mode: string;
  teamSizeLabel: string;
  teamSizeShort: string;
  registrationStatus: string;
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
  juryRevealed: boolean;
}

export interface PipelineStep {
  step: string;
  label: string;
  detail: string;
}

export interface TrackItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  statusNote: string;
  isConfirmedFocus: boolean;
  shortDescription: string;
  pipeline?: PipelineStep[];
  problemStatementNote: string;
}

export interface EligibilityFact {
  label: string;
  value: string;
  note: string;
}

export interface PastEdition {
  edition: string;
  number: string;
  year: string;
  association: string;
  venue: string;
  stats: string;
  summary: string;
  sourceUrl: string;
  sourceLabel: string;
  /** Distinguish dedicated hackathon archive pages from parent conference portals. */
  isDirectArchive: boolean;
}

export interface TimelinePhase {
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PrizeTier {
  id: string;
  rank: number;
  label: string;
  title: string;
  amount: string | null;
  citation: string;
}

export interface RecognitionItem {
  title: string;
  description: string;
}

export interface RuleCategory {
  title: string;
  points: string[];
}

export interface JudgingCriterion {
  label: string;
  weight: number;
  description: string;
}

export interface SponsorItem {
  name: string;
  tier: "Title" | "Platinum" | "Gold" | "Academic" | "Community";
  websiteUrl: string;
  tagline: string;
}

export interface TrustMember {
  name: string;
  role: string;
  affiliation: string;
  profileUrl?: string;
  profileLabel?: string;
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

export interface PhotoCredit {
  id: string;
  title: string;
  author: string;
  originalUrl: string;
  licence: string;
  licenceUrl: string;
  modification: string;
}

/* -------------------------------------------------------------------------- */
/* 1. EVENT METADATA                                                          */
/* -------------------------------------------------------------------------- */
export const eventMeta: EventMeta = {
  name: "COMSYS Hackathon 2027",
  shortName: "COMSYS ’27",
  editionLabel: "2027 Edition",
  motto: "Always Ahead in Technology",
  tagline: "Two independent tracks in computing and applied research.",
  subheadline:
    "Academic computer vision and applied computing competition organized by COMSYS Educational Trust, Kolkata.",
  organizer: "COMSYS Educational Trust",
  organizerUrl: "https://comsystrust.org",
  conferenceUrl: "https://comsysconf.org",
  trustRegn: "Regn No. IV-190200076 / 2022 · Date: 11/02/2022",
  registeredAddress:
    "Flat – A, 2nd Floor, 45A, K.M. Naskar Road, Wireless Office, Regent Park, Kolkata – 700040, West Bengal, India",
  eyebrowText: "COMSYS Educational Trust · Kolkata",
  targetDateISO: null, // EDIT HERE: e.g. "2027-02-11T09:00:00+05:30"
  dateDisplay: "Dates to be announced",
  venue: "To be announced",
  mode: "Online / Hybrid (to be confirmed)",
  teamSizeLabel: "1–4 members (tentative)",
  teamSizeShort: "1–4 members",
  registrationStatus: "Registration not yet open",
  registrationUrl: null, // EDIT HERE: Unstop / Devfolio / Google Form URL
  unstopOrDevfolioUrl: null,
  notifyEndpoint: null, // EDIT HERE: Optional Formspree / Web3Forms POST URL
  sponsorProspectusUrl: null,
  contactEmail: "comsyseducationaltrust@gmail.com",
  sponsorEmail: "comsyseducationaltrust@gmail.com",
  siteUrl: "https://comsys-hackathon-2027.vercel.app",
  socialLinks: [
    {
      platform: "website",
      label: "COMSYS Educational Trust",
      href: "https://comsystrust.org",
    },
    {
      platform: "website",
      label: "COMSYS Conference",
      href: "https://comsysconf.org",
    },
    {
      platform: "email",
      label: "comsyseducationaltrust@gmail.com",
      href: "mailto:comsyseducationaltrust@gmail.com",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 2. FEATURE FLAGS                                                           */
/* -------------------------------------------------------------------------- */
export const featureFlags: FeatureFlags = {
  showLiveCountdown: false,
  tracksRevealed: false,
  prizesRevealed: false,
  sponsorsRevealed: false,
  juryRevealed: false,
};

/* -------------------------------------------------------------------------- */
/* 3. COMPETITION TRACKS                                                      */
/* -------------------------------------------------------------------------- */
export const tracks: TrackItem[] = [
  {
    id: "ml-dl-dehaze-classify",
    code: "Track 01",
    title: "Image Dehazing & Classification",
    subtitle: "Machine learning, deep learning, and computer vision",
    statusNote: "Confirmed theme · Dataset and metrics pending release",
    isConfirmedFocus: true,
    shortDescription:
      "A two-stage vision pipeline. Teams restore atmospheric haze from degraded input images, then classify what the restored image depicts.",
    pipeline: [
      {
        step: "01",
        label: "Hazy input",
        detail: "Degraded RGB frames with low contrast and atmospheric scattering.",
      },
      {
        step: "02",
        label: "Image restoration",
        detail: "Learned or physics-guided dehazing that recovers structural detail.",
      },
      {
        step: "03",
        label: "Feature extraction",
        detail: "Representations built from the restored output for downstream tasks.",
      },
      {
        step: "04",
        label: "Classification & evaluation",
        detail: "Label prediction scored alongside restoration quality and reproducibility.",
      },
    ],
    problemStatementNote:
      "Official dataset, class labels, baseline notebooks, and scoring weights (restoration fidelity and classification accuracy/F1) will be released before Round 1.",
  },
  {
    id: "track-02-tba",
    code: "Track 02",
    title: "Second Track",
    subtitle: "Independent theme · Awaiting confirmation",
    statusNote: "Under committee review",
    isConfirmedFocus: false,
    shortDescription:
      "A standalone competition track with its own problem statement, deliverables, and review panel. Full details publish once approved by the organizing committee.",
    pipeline: [
      {
        step: "01",
        label: "Scope & theme",
        detail: "Independent topic currently being finalized by the committee.",
      },
      {
        step: "02",
        label: "Official brief & resources",
        detail: "Problem statement, rules, and required resources published at launch.",
      },
      {
        step: "03",
        label: "Submission & review",
        detail: "Evaluated by the track jury under published criteria and deadlines.",
      },
      {
        step: "04",
        label: "Awards & certificates",
        detail: "Dedicated track citations and COMSYS Educational Trust certificates.",
      },
    ],
    problemStatementNote:
      "Join launch alerts to receive the Track 02 brief and submission guidelines as soon as they are announced.",
  },
];

/* -------------------------------------------------------------------------- */
/* 4. ELIGIBILITY & PARTICIPATION SNAPSHOT                                    */
/* -------------------------------------------------------------------------- */
export const eligibilityFacts: EligibilityFact[] = [
  {
    label: "Status",
    value: "Pre-launch",
    note: "Registration opens once official dates and portals are finalized.",
  },
  {
    label: "Team size",
    value: "1–4 members",
    note: "Tentative. Inter-college teams are expected to be permitted.",
  },
  {
    label: "Eligibility",
    value: "Students & researchers",
    note: "Undergraduate, postgraduate, and doctoral students (confirmed at launch).",
  },
  {
    label: "Submission",
    value: "Code + report",
    note: "Reproducible scripts or notebooks, predictions, and a short technical brief.",
  },
];

/* -------------------------------------------------------------------------- */
/* 5. TIMELINE                                                                */
/* -------------------------------------------------------------------------- */
export const timelineStatusNote =
  "Schedule dates and competition mode are not yet announced. The sequence below reflects the standard five-stage COMSYS format.";

export const timeline: TimelinePhase[] = [
  {
    phase: "01",
    title: "Registration opens",
    description:
      "Form a team, choose a track, and submit your entry through the official registration portal once live.",
    deliverable: "Team entry and track selection",
  },
  {
    phase: "02",
    title: "Track briefs release",
    description:
      "Official problem statements, required resources, and evaluation guidelines publish for each track prior to Round 1.",
    deliverable: "Track briefs and guidelines",
  },
  {
    phase: "03",
    title: "Round 1 submission",
    description:
      "Submit reproducible code or notebooks, test predictions, and a concise report covering architecture and experiments.",
    deliverable: "Repository, predictions, and report",
  },
  {
    phase: "04",
    title: "Shortlisting & jury review",
    description:
      "Shortlisted teams present their methodology, ablation analysis, and live demonstration to faculty and industry reviewers.",
    deliverable: "Live presentation and technical Q&A",
  },
  {
    phase: "05",
    title: "Results & valedictory",
    description:
      "Announcement of winning teams, awards, and certificates issued under COMSYS Educational Trust.",
    deliverable: "Awards and certificates",
  },
];

/* -------------------------------------------------------------------------- */
/* 6. RULES, ELIGIBILITY & EVALUATION                                         */
/* -------------------------------------------------------------------------- */
export const rulesAndEligibility: RuleCategory[] = [
  {
    title: "Eligibility & teams",
    points: [
      "Open to undergraduate, postgraduate, and research students. Final rules publish at launch.",
      "Tentative team size is 1–4 members. Inter-college collaboration is welcome subject to the final rulebook.",
      "Each participant may join only one team per track.",
    ],
  },
  {
    title: "Reproducibility & integrity",
    points: [
      "Pipelines must be reproducible: include training and inference code, environment details, and random seeds.",
      "Pretrained backbones and open-source libraries are permitted when allowed by the Track 01 brief and cited explicitly.",
      "Plagiarism, data leakage, or falsified scores result in immediate disqualification.",
    ],
  },
  {
    title: "Submissions",
    points: [
      "Follow the published output format: repository, runnable notebook or demo, and concise methodology report.",
      "For Track 01, both restoration quality and downstream classification performance inform final review.",
      "Submissions close at the official deadline; late edits are not accepted.",
    ],
  },
  {
    title: "Conduct",
    points: [
      "Maintain respectful, inclusive conduct toward participants, mentors, and judges.",
      "Teams retain authorship credit for their original code and written work.",
      "Shortlisting and award decisions by the evaluation committee are final.",
    ],
  },
];

export const judgingCriteria: JudgingCriterion[] = [
  {
    label: "Quantitative performance",
    weight: 35,
    description:
      "Held-out benchmark scores across restoration fidelity and classification accuracy or F1.",
  },
  {
    label: "Methodology & rigor",
    weight: 30,
    description:
      "Sound architecture design, augmentation choices, ablation evidence, and generalization.",
  },
  {
    label: "Reproducibility & code",
    weight: 20,
    description:
      "Clean repository layout, clear setup instructions, and deterministic inference scripts.",
  },
  {
    label: "Presentation & clarity",
    weight: 15,
    description:
      "Written technical brief, error analysis, and precision during jury questions.",
  },
];

/* -------------------------------------------------------------------------- */
/* 7. PRIZES & RECOGNITION                                                    */
/* -------------------------------------------------------------------------- */
export const prizes: PrizeTier[] = [
  {
    id: "winner",
    rank: 1,
    label: "First place",
    title: "Winner",
    amount: null, // EDIT HERE: e.g. "₹50,000" and flip `featureFlags.prizesRevealed`
    citation: "Certificate of Excellence and archive listing under COMSYS Educational Trust.",
  },
  {
    id: "first-runner-up",
    rank: 2,
    label: "Second place",
    title: "First runner-up",
    amount: null,
    citation: "Certificate of Merit and finalist showcase recognition.",
  },
  {
    id: "second-runner-up",
    rank: 3,
    label: "Third place",
    title: "Second runner-up",
    amount: null,
    citation: "Certificate of Merit and 2027 edition archive listing.",
  },
];

export const recognitionItems: RecognitionItem[] = [
  {
    title: "Track-level honors",
    description:
      "Distinct recognition for leading teams in Track 01 (Dehazing & Classification) and Track 02.",
  },
  {
    title: "Verified certificates",
    description:
      "Participation and merit certificates issued under COMSYS Educational Trust for eligible submissions.",
  },
  {
    title: "Faculty & jury feedback",
    description:
      "Direct technical critique from academic researchers and practitioners during final presentations.",
  },
  {
    title: "Archive record",
    description:
      "Winning teams and project summaries documented in the COMSYS hackathon archive.",
  },
];

/* -------------------------------------------------------------------------- */
/* 8. PAST EDITIONS (Verified 2023–2025)                                      */
/* -------------------------------------------------------------------------- */
export const pastEditions: PastEdition[] = [
  {
    edition: "COMSYS Hackathon-1",
    number: "01",
    year: "2023",
    association: "COMSYS-2023 · CodeClub JU",
    venue: "IIT Mandi, Himachal Pradesh",
    stats: "682 registrations · 360+ teams",
    summary:
      "Tweet classification and footballer market-value regression in Round 1, followed by atmospheric CO₂ prediction in Round 2.",
    sourceUrl: "https://comsystrust.org/hackathon-1/",
    sourceLabel: "Archive page",
    isDirectArchive: true,
  },
  {
    edition: "COMSYS Hackathon-2",
    number: "02",
    year: "2023",
    association: "ICDEC-2023 · CodeClub JU",
    venue: "Mizoram University, Aizawl",
    stats: "217 teams · 2 rounds",
    summary:
      "Two-round applied machine learning sequence covering feature selection and speech recognition.",
    sourceUrl: "https://comsystrust.org/hackathon-2/",
    sourceLabel: "Archive page",
    isDirectArchive: true,
  },
  {
    edition: "COMSYS Hackathon-3",
    number: "03",
    year: "2024",
    association: "Foundation Day · CodeClub JU",
    venue: "Kolkata, West Bengal (offline)",
    stats: "11 Feb 2024 · 2 rounds",
    summary:
      "Foundation Day edition combining machine learning pipelines with web and mobile application engineering.",
    sourceUrl: "https://comsystrust.org/hackathon-3/",
    sourceLabel: "Archive page",
    isDirectArchive: true,
  },
  {
    edition: "COMSYS Hackathon-4",
    number: "04",
    year: "2024",
    association: "COMSYS Series · Springer LNNS",
    venue: "Online / Hybrid",
    stats: "Multimodal ML",
    summary:
      "“Igniting Minds Through Frames and Waves” — multimodal signal and vision problems with proceedings in Springer LNNS.",
    sourceUrl: "https://comsysconf.org",
    sourceLabel: "Conference portal",
    isDirectArchive: false,
  },
  {
    edition: "COMSYS Hackathon-5",
    number: "05",
    year: "2025",
    association: "COMSYS 2025 Series",
    venue: "May–July 2025",
    stats: "FACECOM · Adverse vision",
    summary:
      "Face recognition and gender classification under fog, rain, blur, low-light, and overexposed conditions.",
    sourceUrl: "https://comsysconf.org",
    sourceLabel: "Conference portal",
    isDirectArchive: false,
  },
  {
    edition: "COMSYS Hackathon-6",
    number: "06",
    year: "2025",
    association: "ICDEC-2025",
    venue: "Late 2025 (winners Dec 2025)",
    stats: "VoiceHack · SoundSniff",
    summary:
      "Audio deepfake detection, authenticity verification, and speaker attribution benchmarks.",
    sourceUrl: "https://icdec.org",
    sourceLabel: "ICDEC portal",
    isDirectArchive: false,
  },
];

/* -------------------------------------------------------------------------- */
/* 9. SPONSORS & PARTNERS                                                     */
/* -------------------------------------------------------------------------- */
export const sponsorOpportunities = [
  {
    title: "Industry sponsors",
    description: "Support prize pools, compute credits, and finalist sessions.",
  },
  {
    title: "Compute & track partners",
    description: "Provide GPU resources, benchmark tooling, or technical mentorship for Track 01 or Track 02.",
  },
  {
    title: "Academic chapters",
    description: "University labs and student societies collaborating on outreach.",
  },
];

export const sponsors: SponsorItem[] = [];

/* -------------------------------------------------------------------------- */
/* 10. TRUST LEADERSHIP (Verified from comsystrust.org)                       */
/* -------------------------------------------------------------------------- */
export const trustLeadership: TrustMember[] = [
  {
    name: "Prof. Debotosh Bhattacharjee",
    role: "President",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-debotosh-bhattacharjee/",
    profileLabel: "Official profile",
  },
  {
    name: "Prof. Ram Sarkar",
    role: "Secretary",
    affiliation: "COMSYS Educational Trust",
    profileUrl:
      "https://www.linkedin.com/search/results/people/?keywords=Ram%20Sarkar%20Jadavpur%20University",
    profileLabel: "LinkedIn",
  },
  {
    name: "Prof. Dipak Kumar Kole",
    role: "Treasurer",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-dipak-kumar-kole/",
    profileLabel: "Official profile",
  },
  {
    name: "Dr. Mita Nasipuri",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/dr-mita-nasipuri/",
    profileLabel: "Official profile",
  },
  {
    name: "Prof. Subhadip Basu",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://www.linkedin.com/in/subhadipbasu",
    profileLabel: "LinkedIn profile",
  },
  {
    name: "Prof. Nibaran Das",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/prof-nibaran-das/",
    profileLabel: "Official profile",
  },
  {
    name: "Dr. Swagata Mandal",
    role: "Trustee",
    affiliation: "COMSYS Educational Trust",
    profileUrl: "https://comsystrust.org/dr-swagata-mandal/",
    profileLabel: "Official profile",
  },
];

export const teamMembers: TeamMember[] = [];

/* -------------------------------------------------------------------------- */
/* 11. FREQUENTLY ASKED QUESTIONS                                             */
/* -------------------------------------------------------------------------- */
export const faqs: FAQItem[] = [
  {
    question: "What is Track 01 about?",
    answer:
      "Track 01 is an ML/DL and computer vision challenge centered on a two-stage pipeline: remove atmospheric haze from degraded input images, then classify the restored images accurately. Official datasets, class labels, and metrics release before Round 1.",
  },
  {
    question: "What will Track 02 cover?",
    answer:
      "Track 02 is awaiting confirmation from the organizing committee. It is intentionally left unannounced here until official details are approved.",
  },
  {
    question: "When will dates, venue, and registration open?",
    answer:
      "Dates, venue, format (online or hybrid), and registration links have not yet been announced. Updates will appear here and on comsystrust.org and comsysconf.org.",
  },
  {
    question: "Are the Howrah Bridge photos part of the dataset?",
    answer:
      "No. The photographs on this page are Wikimedia Commons images used solely to illustrate atmospheric haze and downstream scene classification. They are not official dataset images, and the Kolkata taxi example does not represent an official class.",
  },
  {
    question: "What is the expected team size?",
    answer:
      "The tentative team size is 1–4 members. Final rules on solo entries and inter-college teams will be confirmed alongside registration.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "Fee terms, if any, will be published together with the registration portal.",
  },
  {
    question: "Can teams use pretrained models?",
    answer:
      "Pretrained backbones and open-source libraries are generally allowed if permitted by the published Track 01 rulebook and cited clearly in your report.",
  },
  {
    question: "Will participants receive certificates?",
    answer:
      "Eligible participants who submit valid, original work receive participation certificates, and top teams receive merit or excellence certificates from COMSYS Educational Trust.",
  },
  {
    question: "How can I reach the organizers or propose a sponsorship?",
    answer:
      "Write to COMSYS Educational Trust at comsyseducationaltrust@gmail.com for participant inquiries, academic partnerships, or sponsorship proposals.",
  },
];

/* -------------------------------------------------------------------------- */
/* 12. PHOTOGRAPHY CREDITS & LICENCES (Wikimedia Commons)                     */
/* -------------------------------------------------------------------------- */
export const photoCredits: PhotoCredit[] = [
  {
    id: "river-view",
    title: "Howrah Bridge at morning",
    author: "sou raja",
    originalUrl:
      "https://commons.wikimedia.org/wiki/File:Howrah_Bridge_at_morning.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    modification:
      "Resized, cropped on the right edge, converted to WebP, and paired with a CSS simulated atmospheric haze overlay.",
  },
  {
    id: "golden-morning",
    title: "Early morning on howrah bridge",
    author: "Pradip paswan",
    originalUrl:
      "https://commons.wikimedia.org/wiki/File:Early_morning_on_howrah_bridge.jpg",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    modification:
      "Resized, cropped to fit, converted to WebP, and paired with a CSS warm light-scattering haze overlay.",
  },
  {
    id: "foggy-bridge",
    title: "Howrah Bridge, Foggy",
    author: "Dey.sandip",
    originalUrl:
      "https://commons.wikimedia.org/wiki/File:Howrah_Bridge,_Foggy.jpg",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    modification: "Resized, cropped to fit, and converted to WebP.",
  },
  {
    id: "evening-taxi",
    title: "Howrah Bridge Evening1",
    author: "Pradip paswan",
    originalUrl:
      "https://commons.wikimedia.org/wiki/File:Howrah_Bridge_Evening1.jpg",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    modification: "Resized, cropped to fit, and converted to WebP.",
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
