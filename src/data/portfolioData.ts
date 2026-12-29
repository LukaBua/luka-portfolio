import fig1MonteCarlo from '../assets/figures/fig1_monte_carlo_sweeps.png';
import fig2SefiRecovery from '../assets/figures/fig2_sefi_recovery_trajectory.png';
import shroudxBarnardBlink from '../assets/figures/shroudx_barnard_blink.gif';
import shroudxBarnardDiff from '../assets/figures/shroudx_barnard_diff.png';
import shroudxFlickerScatter from '../assets/figures/shroudx_flicker_scatter.png';
import metucubeRender from '../assets/projects/metucube_render.gif';
import mitTotCameraFront from '../assets/projects/mit_tot_camera_front.jpg';
import mitTotDebugging from '../assets/projects/mit_tot_debugging.jpg';
import mitTotRoverTrack from '../assets/projects/mit_tot_rover_track.jpg';
import type {
  ExperienceEntry,
  LearningEntry,
  ProjectPageData,
  SkillEntry,
  SpokenLanguageEntry,
} from '../types';

export const PROFILE = {
  name: 'Luka Buachidze',
  degree: 'B.Sc. Aerospace Engineering',
  institution: 'Middle East Technical University (METU / ODTÜ)',
  studyPeriod: '2024 – Present · Ankara, Turkey',
  locations: 'Ankara, Turkey (Current) · Tbilisi, Georgia',
  email: 'luka.buachidze@metu.edu.tr',
  githubUrl: 'https://github.com/LukaBua',
  githubHandle: 'github.com/LukaBua',
  linkedinUrl: 'https://linkedin.com/in/lukabuachidze',
  linkedinHandle: 'linkedin.com/in/lukabuachidze',
  originStory:
    "I have always enjoyed everything about hardware—from helping my neighbor fix a chicken coop door when I was 8 to watching Cowboy Bebop and admiring the flying vehicles in Emperors of the Galaxy. That fascination led me to aerospace engineering for its potential in humanity's future, even though the sector is not yet in first-phase development in my country.",
  currentRoleNote:
    'Studying Aerospace Engineering in a 100% English-medium curriculum at METU, serving as Cohort Representative (2024–25) and International Integration Lead (2025–26). Active in METUCube S3 Lab (Thermal & ADCS Subsystems — see Folio 08).',
  outsideProjectsNote:
    'Outside coursework, I build autonomous robotics, spacecraft GNC simulations, and space-telescope astrometry tools—detailed in Sections 04–07.',
  nextGoalNote:
    'Targeting hands-on spacecraft hardware, thermal control, autonomous GNC, and space systems engineering teams.',
};

export const SKILLS_LIST: SkillEntry[] = [
  // Left Column: Coding (4) + CAD & Fab (3)
  {
    name: 'Python',
    icon: 'python',
    category: 'Coding',
    level: 'Advanced',
    evidence: '6-DoF Monte Carlo simulators, FastAPI astronomical APIs & image pipelines',
  },
  {
    name: 'C / C++',
    icon: 'cpp',
    category: 'Coding',
    level: 'Intermediate',
    evidence: 'Bare-metal ARM Cortex-M quantized inference & embedded motor firmware',
  },
  {
    name: 'TypeScript & React',
    icon: 'typescript',
    category: 'Coding',
    level: 'Intermediate',
    evidence: 'Scientific FITS web explorers & interactive telemetry interfaces',
  },
  {
    name: 'LaTeX',
    icon: 'latex',
    category: 'Coding',
    level: 'Intermediate',
    evidence: 'AIAA two-column technical manuscripts & structured engineering reports',
  },
  {
    name: 'SolidWorks',
    icon: 'solidworks',
    category: 'CAD & Fabrication',
    level: 'Intermediate',
    evidence: 'Full-chassis robotics assemblies & DFM tolerance checks',
  },
  {
    name: 'Fusion 360',
    icon: 'fusion',
    category: 'CAD & Fabrication',
    level: 'Intermediate',
    evidence: '3-axis CNC CAM toolpaths & mechanical enclosure modeling',
  },
  {
    name: 'CNC / Laser / PCB Fab',
    icon: 'cnc',
    category: 'CAD & Fabrication',
    level: 'Advanced',
    evidence: 'Industrial CNC milling, laser structural cutting & motherboard printing',
  },

  // Right Column: Simulation & Analysis (4) + Soft Skills (2)
  {
    name: 'PyTorch & Deep RL (PPO)',
    icon: 'pytorch',
    category: 'Simulation & Analysis',
    level: 'Intermediate',
    evidence: 'Stateless control policies & post-training INT8 weight quantization',
  },
  {
    name: 'MATLAB',
    icon: 'matlab',
    category: 'Simulation & Analysis',
    level: 'Intermediate',
    evidence: 'Numerical ODE solvers, linear algebra & aerospace performance analysis',
  },
  {
    name: 'Astropy / IRSA / WCS',
    icon: 'astropy',
    category: 'Simulation & Analysis',
    level: 'Intermediate',
    evidence: 'FITS calibration, 32-bit flag decoding, TAN reprojection & Gaia cross-matching',
  },
  {
    name: 'Excel',
    icon: 'excel',
    category: 'Simulation & Analysis',
    level: 'Intermediate',
    evidence: 'Engineering trade matrices & CubeSat thermal subsystem budgeting',
  },
  {
    name: 'Venture & Team Leadership',
    icon: 'leadership',
    category: 'Soft Skills',
    level: 'Advanced',
    evidence: 'Coordinating multi-disciplinary engineering teams & student cohorts',
  },
  {
    name: 'Mentoring & Judging',
    icon: 'mentoring',
    category: 'Soft Skills',
    level: 'Advanced',
    evidence: 'Advising student builders on hardware scoping & technical evaluations',
  },
];

export const SPOKEN_LANGUAGES: SpokenLanguageEntry[] = [
  { language: 'Georgian', flag: 'ge', level: 'Native', evidence: 'Primary mother tongue' },
  { language: 'English', flag: 'gb', level: 'Fluent (C1–C2)', evidence: '100% English degree · AA ENG 101/211' },
  { language: 'Russian', flag: 'ru', level: 'B2', evidence: 'Upper-intermediate working proficiency' },
  { language: 'Turkish', flag: 'tr', level: 'Conversational', evidence: 'Daily operations · TURK 105' },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'cyber-infinity',
    logo: 'cyber-infinity',
    role: 'Founder & CEO',
    company: 'Cyber Infinity',
    dates: '2023 – 2024',
    location: 'Tbilisi, Georgia',
    summary:
      'Founded a robotics venture developing AI-powered commercial promoter robots from blank-sheet CAD to active commercial operation.',
    bullets: [
      'Secured $2,000+ in non-dilutive grant funding and transitioned the physical robot into live customer environments.',
      'Owned 100% of the electro-mechanical lifecycle: chassis CAD, drivetrain tolerances, embedded control firmware, and indoor obstacle avoidance.',
    ],
    tools: ['SolidWorks', 'Embedded C/C++', 'Motor Control & Navigation'],
    growth: 'Grew from solo mechanical prototyping to leading grant acquisition, deployment logistics, and live commercial service.',
  },
  {
    id: 'bog',
    logo: 'bog',
    role: 'Digital Banking Backend Intern',
    company: 'Bank of Georgia',
    dates: 'Jul 2025 – Aug 2025',
    location: 'Tbilisi, Georgia',
    summary:
      'Built an automated ad-image cropping and rescaling prototype in Python that engineering translated into production within 1 month.',
    bullets: [
      'Completed the 1-month sprint from business-requirement specs and test-case design to a working Python media pipeline.',
      'Showcased the live demo to the team lead and backend engineers, who adopted and translated the prototype logic into production.',
    ],
    tools: ['Python', 'Automated Image Processing', 'Technical Specs & Test Suites'],
    growth: 'Progressed from translating business constraints into test specs to delivering a demo accepted by production engineers.',
  },
  {
    id: 'gita',
    logo: 'gita',
    role: 'Engineering Intern',
    company: "Georgia's Innovation & Technology Agency (GITA)",
    dates: 'Jun 2023 – Nov 2023',
    location: 'Georgia (FabLab)',
    summary:
      'Fabricated multidisciplinary robotics and medical device prototypes while advising undergraduate engineering teams.',
    bullets: [
      'Mentored and advised 25+ undergraduate students on rapid prototyping, 2D/3D CAD modeling, and design-for-manufacturing (DFM).',
      'Operated industrial 3-axis CNC mills, laser cutters, and PCB motherboard printers across 6 months of physical hardware builds.',
    ],
    tools: ['Fusion 360', 'SolidWorks', '3-Axis CNC / Laser / PCB Fab'],
    growth: 'Advanced from machine operator to guiding 25+ builders through mechanical tolerances and multi-platform fabrication.',
  },
];

export const PROJECT_ADCS: ProjectPageData = {
  pageNumber: '05',
  sectionCode: 'PROJECT 01 // SPACECRAFT GNC',
  title: 'Radiation-Tolerant CubeSat Attitude Control (ADCS)',
  date: 'Oct 2026',
  roleLabel: 'Lead Simulation & Flight-Control Author (4-Author Research Paper)',
  metricsStrip: [
    { label: 'MONTE CARLO', value: '1,400 Flights' },
    { label: '1000x STORM CAP', value: '35.07° Max' },
    { label: 'MEAN ERR DELTA', value: '-46.8% vs PID' },
    { label: 'EMBEDDED SIZE', value: '5.3 KB INT8' },
    { label: 'RW EFFORT', value: '-30% Torque' },
  ],
  boxes: {
    problem: {
      headline: 'Solar storms reset satellites and spin them out',
      points: [
        'Radiation hits low-orbit CubeSats and triggers sudden computer reboots that wipe controller memory.',
        'Standard PID control over-corrects after a reboot, pushing wheels to their limit (151° worst-case loss).',
      ],
    },
    approach: {
      headline: 'Pair precise control with a storm-proof AI backup',
      points: [
        'Simulated realistic orbital physics (gravity, drag, magnetic fields & solar pressure) in 3D.',
        'Used PID for calm pointing, switching automatically to a memoryless AI policy during radiation resets.',
      ],
    },
    result: {
      headline: '4.3× safer during extreme storms & MCU-ready',
      points: [
        'Across 1,400 flights, peak storm error stayed at 35° with 47% lower average error and 30% less torque.',
        'Compressed to just 5.3 KB — fast enough to run in real time on a low-power spacecraft chip (0.41 ms).',
      ],
    },
    learnt: {
      headline: 'Never test flight control alone',
      points: [
        'Real satellites share one chip across radio comms, sensor logging, and attitude control.',
        'Next step: co-simulate operating-system crashes and comms delays alongside the control loop.',
      ],
    },
  },
  media: [
    {
      id: 'adcs-sefi',
      title: 'FIG 01 // 1000x Solar Storm SEFI Recovery Trajectory',
      caption: 'Attitude error, body angular rate, RW motor torque vs 5.0 mN·m limit & wheel momentum.',
      src: fig2SefiRecovery,
      badge: '35.07° CAP',
      surface: 'light',
      fit: 'contain',
    },
    {
      id: 'adcs-mc',
      title: 'FIG 02 // 1,400-Flight Monte Carlo Sweep (0x–1000x Flux)',
      caption: 'Settling time, mean pointing error & control effort across radiation intensity scales.',
      src: fig1MonteCarlo,
      badge: 'N=1,400 MC',
      surface: 'light',
      fit: 'contain',
    },
  ],
};

export const PROJECT_SHROUDX: ProjectPageData = {
  pageNumber: '06',
  sectionCode: 'PROJECT 02 // ASTROMETRY PIPELINE',
  title: 'ShroudX — NASA SPHEREx Sky-Motion Viewer',
  date: 'Nov 2026',
  roleLabel: 'Team Lead (5-Member METU AEE/CENG NASA Space Apps Team)',
  metricsStrip: [
    { label: 'COVERAGE', value: '0.75–5.00 µm (6 Det)' },
    { label: 'DEMO CACHE', value: '18.10 MB / 227 FITS' },
    { label: 'EPS IND B PM', value: '4.61 ± 0.15 "/yr (0.76σ)' },
    { label: 'ROUTES', value: '9 Endpoints + GIF' },
  ],
  boxes: {
    problem: {
      headline: 'Make NASA telescope data easy to inspect',
      points: [
        'Raw SPHEREx infrared images contain background glow and confusing pixel flags that erase real stars.',
        'We needed a public web tool where anyone can enter coordinates and see stars move over time.',
      ],
    },
    approach: {
      headline: 'Automated sky-cleaning, alignment & comparison',
      points: [
        'Built a Python backend that downloads NASA images, removes background glare, and stacks matching colors.',
        'Aligned frames to a common sky grid and cross-checked measured star motion against the Gaia catalog.',
      ],
    },
    result: {
      headline: 'Live sky-motion viewer matching NASA/Gaia data',
      points: [
        'Measured nearby star motion accurately within 0.76σ of official Gaia catalog benchmarks.',
        'Shipped a React web explorer that exports animated Blink GIFs (<10 MB) and Difference maps.',
      ],
    },
    learnt: {
      headline: 'Honest limits beat forced answers',
      points: [
        'Clearly flagging noisy or saturated stars builds far more scientific trust than hiding bad data.',
        'Heavy image processing needs caching ready before dozens of judges open the site at once.',
      ],
    },
  },
  lostMarks: {
    title: 'WHERE I LOST MARKS // HACKATHON POST-MORTEM',
    points: [
      'Unfinished scope: our offline moving-object finder stayed separate from the main web UI.',
      'Color flicker: ~8.5% brightness wobble across narrow infrared bands remained unresolved.',
      'Small server (1 vCPU / 1 GB RAM): live page slowed down when judges loaded images together.',
    ],
  },
  media: [
    {
      id: 'shroudx-flicker',
      title: 'Stationary-Star Chromatic vs Temporal Scatter (204 Frames)',
      caption: '2.0 px aperture photometry on 5 isolated Gaia DR3 stars quantifying residual color flicker.',
      src: shroudxFlickerScatter,
      badge: 'FLICKER STUDY',
      surface: 'light',
      fit: 'contain',
    },
    {
      id: 'shroudx-diff',
      title: "Barnard's Star — Diff Mode",
      caption: 'Epoch B–A shift + hatched core (8.85±0.32 "/yr).',
      src: shroudxBarnardDiff,
      badge: 'DIFF PNG',
      surface: 'dark',
      fit: 'contain',
    },
    {
      id: 'shroudx-blink',
      title: "Barnard's Star — Blink GIF",
      caption: 'Detector 2 blink frames (2025–2026).',
      src: shroudxBarnardBlink,
      badge: 'BLINK GIF',
      surface: 'dark',
      fit: 'contain',
    },
  ],
  repoUrl: 'https://github.com/LukaBua/ShroudX',
  repoLabel: 'github.com/LukaBua/ShroudX',
};

export const PROJECT_MIT_TOT: ProjectPageData = {
  pageNumber: '07',
  sectionCode: 'PROJECT 03 // AUTONOMOUS ROBOTICS',
  title: 'Autonomous Obstacle-Avoiding & Tracking Robot (MIT ToT)',
  date: '2023',
  roleLabel: 'Sole Builder · Ranked #1 Overall (Youngest Participant)',
  metricsStrip: [
    { label: 'COHORT RANK', value: '#1 Overall' },
    { label: 'AWARD', value: 'Best Prototype (1*)' },
    { label: 'INSTRUCTION', value: '2 MIT PhD Mentors' },
    { label: 'AGE', value: 'Youngest Admitted' },
  ],
  boxes: {
    problem: {
      headline: 'Track targets and avoid obstacles autonomously',
      points: [
        'Strict competition deadline with compact onboard hardware inside an MIT-led robotics cohort.',
        'The rover had to follow color targets and dodge obstacles under uneven indoor arena lighting.',
      ],
    },
    approach: {
      headline: 'Vision camera + live on-track sensor tuning',
      points: [
        'Mounted a servo-aimed USB camera alongside obstacle sensors on a custom 4-wheel rover.',
        'Tuned color thresholds and steering response directly on the real track instead of guessing.',
      ],
    },
    result: {
      headline: 'Fault-free run during final evaluation',
      points: [
        'Completed autonomous tracking and obstacle avoidance cleanly with zero hardware or code faults.',
        'Led the cohort in both mechanical reliability and live responsiveness.',
      ],
    },
    learnt: {
      headline: 'Real floors beat desk assumptions',
      points: [
        'Lab settings break under floor glare and wheel slip — live tuning locked in reliability.',
        'Good placement of sensors and wiring matters just as much as the control code.',
      ],
    },
  },
  media: [
    {
      id: 'mit-debug',
      title: 'Live Track Calibration & Debugging',
      caption: 'On-floor live tuning of tracking thresholds and steering gains directly on the competition track.',
      src: mitTotDebugging,
      badge: 'FIELD DEBUG',
      surface: 'dark',
      fit: 'cover',
    },
    {
      id: 'mit-cam',
      title: 'Optical Vision Camera',
      caption: 'Calibrated front vision lens on rover.',
      src: mitTotCameraFront,
      badge: 'VISION',
      surface: 'dark',
      fit: 'cover',
    },
    {
      id: 'mit-rover',
      title: 'Full Rover on Track',
      caption: 'Obstacle sensors, compute & servo mount.',
      src: mitTotRoverTrack,
      badge: '#1 PROTOTYPE',
      surface: 'dark',
      fit: 'cover',
    },
  ],
};

export const METUCUBE_DATA = {
  title: 'METUCube — The First CubeSat of METU',
  subtitle: 'S3 Lab (Small Space Systems Laboratory) · Active Thermal & ADCS Subsystems Member',
  renderSrc: metucubeRender,
  specs: [
    { label: 'CLASS / MASS', value: '3U · ~2.8 kg' },
    { label: 'ORBIT', value: '~550 km SSO' },
    { label: 'LIFETIME', value: '3 Years' },
    { label: 'PAYLOAD', value: 'MS + LWIR' },
    { label: 'FOCUS', value: 'Disaster Monitor' },
  ],
  overview:
    "METU's first full-scale satellite development effort, engineered in-house by S3 Lab students in a Sun-Synchronous Orbit for global disaster coverage and multi-day revisit.",
  objectives: [
    {
      num: '01',
      title: 'Post-Disaster Assessment',
      desc: 'Floods, earthquakes & wildfires — damage estimation, recovery planning & recurrence prevention.',
    },
    {
      num: '02',
      title: 'Early Warning (Onboard AI)',
      desc: 'Investigating near real-time wildfire detection via onboard data & deep learning analysis.',
    },
    {
      num: '03',
      title: 'Environmental Monitoring',
      desc: 'Continuous observation of forests, farmland & water bodies for food security and pollution tracking.',
    },
  ],
  payloads: [
    {
      tag: 'OPTICAL',
      name: 'Multispectral Imaging (4-Cam)',
      detail: 'Red, Green, Blue & Near-IR bands combined for vegetation, soil & water analysis at 35 m resolution.',
    },
    {
      tag: 'INFRARED',
      name: 'Thermal LWIR Camera',
      detail: 'Long-wave infrared heat-signature sensing for wildfire, drought & volcanic activity monitoring.',
    },
  ],
  myRole: {
    heading: 'Thermal & ADCS Subsystems Contributor',
    points: [
      'Performed orbital Tmin / Tmax extreme temperature calculations supporting passive thermal survival margins.',
      'Executed technical report revisions and cross-checked subsystem documentation for engineering consistency.',
      'Ran verification simulation checks against prior thermal & ADCS baseline models documented by the team.',
      'Supporting ongoing Thermal Subsystem analysis alongside dual-subsystem exposure in ADCS.',
    ],
  },
  baselineRef: {
    citation: 'Ref: Özdemir et al., AIAC-2025-152 (13th Ankara Int. Aerospace Conf., Sept 2025)',
    note: 'Prior published CDR baseline: passive thermal (−10°C to +50°C via 6-node MATLAB + ESATAN), 47.5 Wh LiPo / 19 solar cells, Al 6061-T6 frame, RPi CM5 + NASA cFS OBC, in-house sun sensor & 0.19 A·m² magnetorquers.',
  },
  partners: [
    { role: 'FUNDING & REVIEW', name: 'APSCO' },
    { role: 'HOST DEPT.', name: 'METU Aerospace' },
    { role: 'TECH SUPPORT', name: 'TÜBİTAK UZAY' },
    { role: 'PROJECT MGMT.', name: 'TUA' },
  ],
};

export const LEARNING_ENTRIES: LearningEntry[] = [
  {
    id: 'space-apps-kaspi',
    title: 'NASA Space Apps Challenge — Local Judge & Mentor',
    provider: 'NASA Space Apps Local Event · Kaspi, Georgia',
    date: '2022',
    format: 'In-Person Judging & Mentoring',
    keyTask: 'Mentored competing student teams on scoping and scored prototypes on the judging panel.',
    constraint: '48-hour hackathon feasibility, scientific clarity, and team skill variance.',
    tools: 'Rapid prototyping guidance, structured technical judging rubrics',
    output: 'Guided local teams to working demos and delivered formal judging evaluations.',
  },
  {
    id: 'citython-kutaisi',
    title: 'Citython Kutaisi — Technical Mentor',
    provider: 'Citython Innovation Hackathon · Kutaisi, Georgia',
    date: '2023',
    format: 'In-Person Judging & Mentoring',
    keyTask: 'Advised teams on system architecture, realistic scoping, and live debugging.',
    constraint: 'Urban mobility problem constraints and strict delivery deadlines.',
    tools: 'Architecture review, software/hardware scoping & technical pitch feedback',
    output: 'Helped student teams trim bloated scope into shippable hackathon prototypes.',
  },
];

export const METU_COURSEWORK_SUMMARY =
  'METU B.Sc. Aerospace Engineering (2024–Present · In-Person · QS Europe #124 / #1 in Turkey): ES 361 Computing Methods, AEE 231 Thermodynamics, AEE 172 Aircraft Performance, AEE 261 Statics, METE 230 Materials, MATH 119/120, PHYS 105/106, CENG 240 / ME 105.';
