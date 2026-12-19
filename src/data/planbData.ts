import heroBg from '@/src/assets/planb/hero-bg.png';
import policyFellowshipImg from '@/src/assets/planb/policy-fellowship.webp';
import aiFellowshipImg from '@/src/assets/planb/ai-fellowship.webp';
import pdpProgramImg from '@/src/assets/planb/pdp-program.webp';
import policyMasterclassImg from '@/src/assets/planb/policy-masterclass.webp';
import founderHimanshuImg from '@/src/assets/planb/founder-himanshu.webp';
import communityGroupImg from '@/src/assets/planb/community-group.webp';
import teamGraduationImg from '@/src/assets/planb/team-graduation.webp';
import iimBangaloreImg from '@/src/assets/planb/iim-bangalore.webp';
import footerSkylineSvg from '@/src/assets/planb/footer-skyline.svg';
import rashtrapatiBhavanBannerImg from '@/src/assets/planb/rashtrapati-bhavan-banner.jpg';
import csePlanBLogo from '@/src/assets/planb/cse-planb-logo.png';

import adda247Logo from '@/src/assets/planb/partners/adda247.svg';
import cashfreeLogo from '@/src/assets/planb/partners/cashfree.svg';
import drishtiLogo from '@/src/assets/planb/partners/drishti.webp';
import fastIndiaLogo from '@/src/assets/planb/partners/fast-india.png';
import goStopsLogo from '@/src/assets/planb/partners/gostops.svg';
import jecrcLogo from '@/src/assets/planb/partners/jecrc.webp';
import koshaLogo from '@/src/assets/planb/partners/kosha.svg';
import marziLogo from '@/src/assets/planb/partners/marzi.webp';
import quantelLogo from '@/src/assets/planb/partners/quantel.png';
import shiplogLogo from '@/src/assets/planb/partners/shiplog.webp';
import skinElementsLogo from '@/src/assets/planb/partners/skin-elements.webp';
import unjobLogo from '@/src/assets/planb/partners/unjob.png';
import cardboardLogo from '@/src/assets/planb/partners/cardboard.svg';

import avatar1 from '@/src/assets/planb/fellows/avatar-1.webp';
import avatar2 from '@/src/assets/planb/fellows/avatar-2.webp';
import avatar3 from '@/src/assets/planb/fellows/avatar-3.webp';
import avatar4 from '@/src/assets/planb/fellows/avatar-4.webp';
import avatar5 from '@/src/assets/planb/fellows/avatar-5.webp';
import avatar6 from '@/src/assets/planb/fellows/avatar-6.webp';
import avatar7 from '@/src/assets/planb/fellows/avatar-7.webp';
import avatar8 from '@/src/assets/planb/fellows/avatar-8.webp';

export const ASSETS = {
  heroBg,
  policyFellowshipImg,
  aiFellowshipImg,
  pdpProgramImg,
  policyMasterclassImg,
  founderHimanshuImg,
  communityGroupImg,
  teamGraduationImg,
  iimBangaloreImg,
  footerSkylineSvg,
  rashtrapatiBhavanBannerImg,
  csePlanBLogo,
};

export interface CurriculumModule {
  number: string;
  weekRange: string;
  title: string;
  summary: string;
  topics: string[];
  deliverable: string;
}

export interface PlanBProgram {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  price: string;
  mrp: string;
  format: string;
  highlights: string[];
  url: string;
  isFlagship?: boolean;
  tag?: string;
}

export type CompanionProgram = PlanBProgram;

export interface HiringPartner {
  name: string;
  sector: string;
  logo: string;
}

export interface FellowStory {
  id: string;
  name: string;
  initials: string;
  track: 'Public Policy' | 'AI & Research';
  background: string;
  quote: string;
  avatar: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  organization: string;
  category: 'Fellowships' | 'Jobs' | 'Internships';
  sector: string;
  location: string;
  mode: string;
  summary: string;
  skillsRequired: string[];
  applicationTip: string;
  officialPortal: string;
}

export interface ResourceGuide {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: { heading: string; points: string[] }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_HIGHLIGHTS = [
  { value: '50,000+', label: 'Members in Plan B Community' },
  { value: '2,000+', label: 'Aspirants Trained & Mentored' },
  { value: '300+', label: 'Aspirants Placed Through Plan B' },
  { value: '50+', label: 'Hiring & Ecosystem Partners' },
];

export const FELLOWSHIP_DELIVERABLES = [
  '8-Week Fellowship with 7 Structured Curriculum Modules',
  'Weekly Live Classes, Peer Reviews, and Graded Assignments',
  'Expert Guest Sessions with Practicing Policy Professionals',
  'Practical AI Workflows Tailored for Policy Research & Drafting',
  'Personal Branding & LinkedIn Positioning Starting Week 1',
  'Individual Research Paper & Parliamentary Research Pack',
  'Contribution to a Cohort-Wide Research Publication',
  'Policy Hiring Kit: Custom CV, Writing Sample & Mock Interviews',
];

export const FELLOWSHIP_GLANCE = [
  { label: 'Provider', value: 'CSEWhy (BBV Mediatech Private Limited)' },
  { label: 'Format', value: 'Online — 8-week cohort with weekly live classes' },
  { label: 'Language', value: 'English' },
  { label: 'Program Fee', value: '₹5,055 (Inclusive of taxes · MRP ₹11,000)' },
  { label: 'Career Support', value: 'Policy Hiring Kit, portfolio review & curated role alerts' },
];

export const FELLOWSHIP_MODULES: CurriculumModule[] = [
  {
    number: '01',
    weekRange: 'Week 1',
    title: 'Public Policy Foundations & Communication',
    summary:
      'Translate UPSC GS polity and governance concepts into crisp policy memos, executive briefs, and stakeholder communications.',
    topics: [
      'How ministries, think tanks, and policy consultancies actually operate',
      'Difference between academic essays and actionable policy briefs',
      'Framing problem statements, trade-offs, and evidence chains',
    ],
    deliverable: '2-Page Executive Policy Brief on a contemporary governance challenge',
  },
  {
    number: '02',
    weekRange: 'Week 2',
    title: 'Economics, Data & Public Finance',
    summary:
      'Build fluency in fiscal analysis, Union and State budget tracking, and interpreting public datasets for policy decisions.',
    topics: [
      'Reading Union Budget allocations, Economic Survey tables, and CAG findings',
      'Cost-benefit reasoning and outcome budgeting fundamentals',
      'Visualizing socio-economic indicators cleanly for decision-makers',
    ],
    deliverable: 'Budget & Public Finance Analysis Note with data charts',
  },
  {
    number: '03',
    weekRange: 'Week 3',
    title: 'AI-Assisted Policy Research',
    summary:
      'Deploy practical AI research workflows to synthesize legislation, compare committee reports, and verify primary citations responsibly.',
    topics: [
      'Structured literature mapping across PRS, NITI Aayog, and RBI publications',
      'Prompting frameworks for rapid policy synthesis without losing rigor',
      'Citation verification, hallucination audits, and editorial standards',
    ],
    deliverable: 'AI-Assisted Policy Literature Matrix with verified primary sources',
  },
  {
    number: '04',
    weekRange: 'Week 4',
    title: 'Law, Regulation & Parliament',
    summary:
      'Master legislative tracking, Parliamentary Standing Committee briefs, and regulatory impact assessments.',
    topics: [
      'Anatomy of a Bill, subordinate legislation, and gazette notifications',
      'Drafting Parliamentary Questions, Zero Hour notes, and MP research packs',
      'Regulatory governance across digital, fintech, and environmental sectors',
    ],
    deliverable: 'Complete Parliamentary Research Pack for a live or recent Bill',
  },
  {
    number: '05',
    weekRange: 'Week 5',
    title: 'Global Policy & Comparative Research',
    summary:
      'Benchmark Indian policy interventions against international frameworks across OECD, ASEAN, and Global South contexts.',
    topics: [
      'Cross-country policy transfer and contextual adaptation in India',
      'Climate diplomacy, trade governance, and multilateral institutions',
      'Structuring comparative case studies for think-tank publications',
    ],
    deliverable: 'Comparative Policy Case Study benchmarking two jurisdictions',
  },
  {
    number: '06',
    weekRange: 'Week 6–7',
    title: 'Policy Design, Implementation & Evaluation',
    summary:
      'Bridge the gap between policy intent and last-mile delivery through theory of change, monitoring, and impact evaluation.',
    topics: [
      'Designing Theory of Change and KPI dashboards for state programs',
      'Diagnosing administrative bottlenecks in district-level implementation',
      'Drafting an original Individual Research Paper for cohort publication',
    ],
    deliverable: 'Individual Research Paper submitted to the Cohort Research Publication',
  },
  {
    number: '07',
    weekRange: 'Week 8',
    title: 'Personal Branding & Policy Career Preparation',
    summary:
      'Package your proof of work into a recruiter-ready CV, curated writing portfolio, outreach system, and interview readiness.',
    topics: [
      'Converting UPSC attempt experience into strengths on a Policy CV',
      'Publishing policy commentary on LinkedIn and building a credible voice',
      'Cold outreach, fellowship applications, and case-interview practice',
    ],
    deliverable: 'Complete Policy Hiring Kit (CV + Portfolio + Interview Prep)',
  },
];

export const COMPANION_PROGRAMS: PlanBProgram[] = [
  {
    id: 'ai-fellowship',
    title: 'AI Creator Fellowship',
    subtitle: 'Build practical AI and digital workflow skills alongside exam preparation without disrupting your study schedule.',
    image: aiFellowshipImg,
    price: '₹5,100',
    mrp: '₹12,000',
    format: 'Recorded + Live Classes · Lifetime Access',
    highlights: [
      'AI workflows for research, writing, and productivity',
      'Hands-on digital creation and automation assignments',
      'Portfolio-ready capstone projects',
    ],
    url: 'https://www.csewhy.com/planb/aiFellowship',
  },
  {
    id: 'pdp-program',
    title: 'Personality Development Program',
    subtitle: 'A 35-day structured communication lab built to sharpen clarity, interview presence, and confident articulation.',
    image: pdpProgramImg,
    price: '₹2,525',
    mrp: '₹8,000',
    format: '35-Day Practical Cohort · 6 Modules',
    highlights: [
      'Structured speaking practice and peer feedback',
      'Handling unexpected interview and panel questions',
      'Real-world communication drills for UPSC & corporate roles',
    ],
    url: 'https://www.csewhy.com/planb/personality-development-program',
  },
  {
    id: 'policy-masterclass',
    title: 'Public Policy Career Masterclass',
    subtitle: 'A focused 100-minute live orientation into India’s public policy ecosystem, roles, and entry pathways.',
    image: policyMasterclassImg,
    price: '₹101',
    mrp: '₹500',
    format: '100-Minute Live Online Session',
    highlights: [
      'Public Policy Career Roadmap & Ecosystem Map',
      'Customised Policy Resume Template included',
      'Guide to Government, Think Tank & MNC Policy Roles',
    ],
    url: 'https://www.csewhy.com/planb/public-policy-masterclass',
  },
];

export const PLANB_PROGRAMMES: PlanBProgram[] = [
  {
    id: 'public-policy-fellowship',
    isFlagship: true,
    tag: 'Flagship Programme',
    title: 'Public Policy Fellowship',
    subtitle:
      'An 8-week live online cohort bridging Civil Services preparation and professional careers in public policy, research, and social impact.',
    image: policyFellowshipImg,
    price: '₹5,055',
    mrp: '₹11,000',
    format: '8-Week Live Cohort · 7 Modules',
    highlights: [
      'Policy briefs, public finance & legislative research',
      'AI-assisted policy synthesis & cohort publication',
      'Policy Hiring Kit: Custom CV, portfolio & interview prep',
    ],
    url: 'https://www.csewhy.com/planb/public-policy-fellowship',
  },
  ...COMPANION_PROGRAMS,
];

export const HIRING_PARTNERS: HiringPartner[] = [
  { name: 'Adda247', sector: 'Ed-Tech', logo: adda247Logo },
  { name: 'Cashfree', sector: 'Fintech & Payments', logo: cashfreeLogo },
  { name: 'Drishti IAS', sector: 'Education & Research', logo: drishtiLogo },
  { name: 'FAST India', sector: 'Science & Policy', logo: fastIndiaLogo },
  { name: 'GoStops', sector: 'Hospitality & Ops', logo: goStopsLogo },
  { name: 'JECRC', sector: 'Higher Education', logo: jecrcLogo },
  { name: 'Kosha', sector: 'Consumer Brand', logo: koshaLogo },
  { name: 'Marzi', sector: 'Health & Wellness', logo: marziLogo },
  { name: 'Quantel', sector: 'Advisory & Consulting', logo: quantelLogo },
  { name: 'Shiplog', sector: 'Logistics Tech', logo: shiplogLogo },
  { name: 'Skin Elements', sector: 'D2C Commerce', logo: skinElementsLogo },
  { name: 'UnJob', sector: 'Talent Platform', logo: unjobLogo },
  { name: 'Cardboard', sector: 'Product & Tech', logo: cardboardLogo },
];

export const WHY_PILLARS = [
  {
    number: '01',
    title: 'The Exam Reality Requires Resilience',
    description:
      'Civil Services cycles stretch across years with intense competition. Building practical professional skills alongside your prep ensures a long journey never stalls your career.',
  },
  {
    number: '02',
    title: 'UPSC Knowledge Is Already Valuable',
    description:
      'Your grasp of Indian polity, economics, law, ethics, and structured synthesis maps directly onto public policy, social consulting, CSR, and governance research.',
  },
  {
    number: '03',
    title: 'Proof of Work Opens Doors',
    description:
      'Recruiters and think tanks look beyond syllabus completion. Written policy briefs, parliamentary research packs, and published analysis turn your knowledge into verifiable evidence.',
  },
];

export const TARGET_PERSONAS = [
  {
    title: 'The Parallel Preparer',
    description:
      'Continuing UPSC attempts while building an employable skill set and safety net in weekends and structured hours.',
  },
  {
    title: 'The Transitioning Aspirant',
    description:
      'Ready to pivot into meaningful work in think tanks, state advisory units, CSR teams, or impact consulting without starting from zero.',
  },
  {
    title: 'The Policy Enthusiast',
    description:
      'Drawn to governance, law, and public problem-solving—wanting to contribute to public institutions directly through policy roles.',
  },
];

export const FIT_CHECKLIST = {
  rightForYou: [
    'You want to convert UPSC GS knowledge into practical professional deliverables.',
    'You want credible career pathways in public policy, research, consulting, or CSR.',
    'You want to build a verifiable portfolio—policy briefs, research packs, and CV—without pausing your goals.',
    'You value structured mentorship and peer accountability over scattered self-study.',
  ],
  notPriority: [
    'You are in the final sprint before an exam and cannot dedicate weekly hours to assignments.',
    'You already hold a clear alternative career track with active portfolio outputs.',
    'You prefer to postpone career exploration completely until after your final attempt.',
  ],
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    verb: 'Apply',
    title: 'Join the Upcoming Cohort',
    description:
      'Select the Public Policy Fellowship or begin with the orientation masterclass. Align your weekly learning schedule with your ongoing preparation.',
  },
  {
    step: '02',
    verb: 'Learn',
    title: 'Master Policy, Data & AI',
    description:
      'Attend live weekend-friendly sessions across 7 modules covering policy writing, public finance, legislative tracking, and AI-assisted research.',
  },
  {
    step: '03',
    verb: 'Build',
    title: 'Ship Verifiable Proof of Work',
    description:
      'Publish an individual research paper, complete a Parliamentary Research Pack, contribute to the cohort publication, and refine your Policy Hiring Kit.',
  },
  {
    step: '04',
    verb: 'Earn',
    title: 'Transition Into Real Roles',
    description:
      'Apply confidently to fellowships, research associate positions, CSR roles, and consulting teams across think tanks, nonprofits, and partner organizations.',
  },
];

export const FOUNDER_PROFILE = {
  name: 'Himanshu Poswal',
  role: 'Founder, CSE Plan B',
  image: '/assets/aistudio/himanshu sir.png',
  credentials: ['Ex-UPSC Aspirant', 'Incubated at IIM Bangalore', 'Backed by Google for Startups'],
  headline: 'Built by someone who has lived the uncertainty of the preparation room.',
  paragraphs: [
    'When we started CSEWhy, our goal was simple: no aspirant should feel lost in scattered study material regardless of the city they prepare from. As our community grew to hundreds of thousands of learners across India, another truth became impossible to ignore.',
    'Every year, capable, hardworking aspirants spend their prime twenties mastering governance, economics, and public administration—yet struggle to translate that depth into dignified professional work when the exam cycle does not go their way.',
    'Plan B was created to fix that gap. Not as a distraction from your ambition, and never as a shortcut, but as a structured bridge from exam preparation to real-world public policy, research, and impact careers.',
  ],
  quote: '“You do not need to clear a single exam to start solving real problems for India.”',
};

export const FELLOW_STORIES: FellowStory[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    initials: 'PS',
    track: 'Public Policy',
    background: 'Former UPSC Aspirant · Policy Research Track',
    quote:
      "UPSC wasn't working out for me, and I felt lost. This fellowship helped me turn my UPSC knowledge into a potential career in Public Policy. I finally have direction!",
    avatar: avatar1,
  },
  {
    id: 'rahul',
    name: 'Rahul Verma',
    initials: 'RV',
    track: 'Public Policy',
    background: 'Policy & Governance Cohort',
    quote:
      "I realised you don't need to clear UPSC to contribute to governance. Public Policy opens doors to research, government programmes and policy development.",
    avatar: avatar2,
  },
  {
    id: 'ananya',
    name: 'Ananya Joshi',
    initials: 'AJ',
    track: 'Public Policy',
    background: 'Social Impact & Research Cohort',
    quote:
      'I thought my dream of contributing to society was over after UPSC setbacks. But Public Policy opened up a completely new career path for me.',
    avatar: avatar3,
  },
  {
    id: 'neha',
    name: 'Neha Rawat',
    initials: 'NR',
    track: 'Public Policy',
    background: 'Polity & Economics Track',
    quote:
      'This fellowship helped me connect polity, economics and governance with real-world careers. I finally have a Plan B that genuinely interests me!',
    avatar: avatar4,
  },
  {
    id: 'arjun',
    name: 'Arjun Negi',
    initials: 'AN',
    track: 'AI & Research',
    background: 'Policy Research Portfolio Track',
    quote:
      "Through policy research, AI tools and practical assignments, I'm building my research portfolio. It feels good to finally have direction in life!",
    avatar: avatar5,
  },
  {
    id: 'vinayak',
    name: 'Vinayak P. Jayan',
    initials: 'VJ',
    track: 'Public Policy',
    background: 'Plan B Cohort Member',
    quote:
      "It's not just a fellowship; it's a community and a gateway to new opportunities. Truly grateful to be part of this learning journey.",
    avatar: avatar6,
  },
  {
    id: 'saurabh',
    name: 'Saurabh K. Singh',
    initials: 'SS',
    track: 'AI & Research',
    background: 'AI & Policy Workflows Cohort',
    quote:
      'Joining the AI Fellowship has been an incredible experience. The constant guidance, honest feedback and support have helped me create with confidence.',
    avatar: avatar7,
  },
  {
    id: 'aditya',
    name: 'Aditya Mehta',
    initials: 'AM',
    track: 'AI & Research',
    background: 'Applied Research Track',
    quote:
      "I've learned how to turn my ideas into reality. With constant guidance and support, I can genuinely see how much I've improved.",
    avatar: avatar8,
  },
];

export const OPPORTUNITY_BOARD: OpportunityItem[] = [
  {
    id: 'opp-lamf',
    title: 'Legislative Assistant to Member of Parliament (LAMP) Fellowship',
    organization: 'PRS Legislative Research',
    category: 'Fellowships',
    sector: 'Parliament & Legislation',
    location: 'New Delhi',
    mode: 'Full-Time · 11 Months',
    summary:
      'Work directly with a Member of Parliament on legislative research, Parliamentary Questions, Standing Committee briefs, and Bill analysis.',
    skillsRequired: ['Parliamentary Research', 'Bill Analysis', 'Policy Writing'],
    applicationTip:
      'Your Module 4 Parliamentary Research Pack serves as a directly relevant 500-word analytical writing sample.',
    officialPortal: 'https://prsindia.org/lamp',
  },
  {
    id: 'opp-fast',
    title: 'Research & Science Policy Associate',
    organization: 'FAST India (Foundation for Advancing Science & Technology)',
    category: 'Jobs',
    sector: 'Science & Tech Policy',
    location: 'New Delhi / Hybrid',
    mode: 'Full-Time',
    summary:
      'Support R&D ecosystem studies, state-level innovation benchmarks, and policy briefs with government and academic stakeholders.',
    skillsRequired: ['Primary Research', 'Public Finance', 'Stakeholder Synthesis'],
    applicationTip:
      'Highlight quantitative budget tracking from Module 2 and comparative frameworks from Module 5.',
    officialPortal: 'https://www.fast-india.org/',
  },
  {
    id: 'opp-niti',
    title: 'Public Policy & Governance Internship',
    organization: 'National & State Policy Think Tanks',
    category: 'Internships',
    sector: 'Public Policy & Governance',
    location: 'New Delhi / Remote',
    mode: 'Part-Time / Full-Time · 8–12 Weeks',
    summary:
      'Assist senior fellows on white papers, state programme evaluations, and regulatory consultations across urban, health, and digital governance.',
    skillsRequired: ['Policy Briefs', 'AI-Assisted Literature Review', 'Data Interpretation'],
    applicationTip:
      'Attach your published Cohort Research Paper alongside a tailored 1-page Policy CV from Module 7.',
    officialPortal: 'https://www.csewhy.com/planb/public-policy-fellowship',
  },
  {
    id: 'opp-mgf',
    title: 'Mahatma Gandhi National Fellowship (MGNF) & State Fellowships',
    organization: 'State Skill & District Governance Missions',
    category: 'Fellowships',
    sector: 'District Administration & Livelihoods',
    location: 'District Headquarters across India',
    mode: 'Full-Time · Field & Advisory',
    summary:
      'Partner with district collectors and state departments to design skill development plans, audit last-mile delivery, and improve program outcomes.',
    skillsRequired: ['Program Implementation', 'Monitoring & Evaluation', 'Field Diagnostics'],
    applicationTip:
      'Draw on Module 6 implementation diagnostics and UPSC governance insight during case interviews.',
    officialPortal: 'https://www.csewhy.com/planb',
  },
  {
    id: 'opp-csr',
    title: 'Social Impact & CSR Programme Analyst',
    organization: 'Corporate Foundations & Impact Consultancies',
    category: 'Jobs',
    sector: 'CSR & Development Consulting',
    location: 'Bengaluru / Mumbai / Delhi NCR',
    mode: 'Full-Time',
    summary:
      'Evaluate NGO partner proposals, track education and sustainability grants, and author impact assessment reports for leadership boards.',
    skillsRequired: ['Theory of Change', 'Impact Evaluation', 'Executive Communication'],
    applicationTip:
      'Use your Module 6 Theory of Change project to demonstrate structured impact measurement.',
    officialPortal: 'https://www.csewhy.com/planb',
  },
  {
    id: 'opp-edtech',
    title: 'Editorial & Academic Research Analyst',
    organization: 'Drishti IAS / Adda247 & Policy Media Partners',
    category: 'Jobs',
    sector: 'Policy & Education Research',
    location: 'Delhi NCR / Hybrid',
    mode: 'Full-Time / Contract',
    summary:
      'Produce evidence-backed current affairs briefings, socio-economic explainers, and structured research notes for large learner cohorts.',
    skillsRequired: ['Structured Synthesis', 'Citation Audits', 'Clear Writing'],
    applicationTip:
      'Showcase your fast, verified AI-assisted research workflow from Module 3 and writing samples.',
    officialPortal: 'https://www.csewhy.com/planb',
  },
];

export const COMMUNITY_HIGHLIGHTS = [
  {
    id: 'cohort-wall',
    title: 'Cohort Meetups & Policy Discussions',
    caption:
      'Learners, mentors, and team members gathering in person to exchange policy briefs, review career portfolios, and share honest preparation journeys.',
    image: communityGroupImg,
    alt: 'CSEWhy learners and mentors gathered together at the CSEWhy hub',
    tag: 'Community Meetups',
  },
  {
    id: 'graduation-team',
    title: 'Mentorship, Field Trips & Cohort Bonds',
    caption:
      'Team members and mentors connecting beyond the desk—turning solitary civil services preparation into shared purpose and long-term peer support.',
    image: teamGraduationImg,
    alt: 'CSEWhy mentors and team members outdoors during a community trip',
    tag: 'Community & Reflections',
  },
  {
    id: 'campus-study',
    title: 'From Preparation Rooms to Policy Institutions',
    caption:
      'Rooted in India’s governance ecosystem, Plan B helps aspirants step into policy corridors with practical research artefacts already in hand.',
    image: heroBg,
    alt: 'Student holding Public Policy notes in front of classical institutional columns',
    tag: 'Policy Immersion',
  },
];

export const FREE_RESOURCES: ResourceGuide[] = [
  {
    id: 'policy-roadmap',
    title: 'UPSC-to-Public Policy Career Roadmap',
    category: 'Career Guide',
    readTime: '6 min guide',
    summary:
      'A practical breakdown of how UPSC GS papers map to India’s policy job market—think tanks, state fellowships, CSR, and legislative research.',
    sections: [
      {
        heading: '1. Map Your UPSC Subjects to Real Roles',
        points: [
          'GS Paper II (Polity & Governance) -> Legislative research, Parliament support, state governance fellowships.',
          'GS Paper III (Economy & Environment) -> Fiscal policy analysts, energy/climate think tanks, CSR sustainability.',
          'Essay & Ethics -> Strategic communications, advocacy briefs, and stakeholder engagement.',
        ],
      },
      {
        heading: '2. Build Three Essential Proof-of-Work Artefacts',
        points: [
          'One 2-page Policy Brief focused on a measurable administrative problem and realistic recommendation.',
          'One Parliamentary Research Note analyzing a Bill or Standing Committee report.',
          'One clean 1-page Policy CV highlighting research outputs rather than exam attempt counts.',
        ],
      },
    ],
  },
  {
    id: 'policy-brief-template',
    title: '2-Page Executive Policy Brief Template',
    category: 'Writing Framework',
    readTime: 'Template',
    summary:
      'The exact structure policy researchers use to turn dense 100-page committee reports into sharp recommendations decision-makers actually read.',
    sections: [
      {
        heading: 'Recommended Structure',
        points: [
          'Executive Summary (120 words): State the core problem, who is affected, and your single primary recommendation.',
          'Context & Evidence (300 words): Cite 2–3 authoritative primary sources (PRS, RBI, Economic Survey, CAG).',
          'Policy Options & Trade-offs (350 words): Compare status quo vs two actionable alternatives on cost and feasibility.',
          'Implementation Roadmap (200 words): Identify the nodal ministry/department, timeline, and risk mitigation.',
        ],
      },
    ],
  },
  {
    id: 'policy-cv-checklist',
    title: 'Policy Hiring Kit & CV Checklist',
    category: 'Application Prep',
    readTime: 'Checklist',
    summary:
      'How to frame a UPSC preparation gap constructively on a professional resume without underselling analytical rigor.',
    sections: [
      {
        heading: 'Framing Preparation Years Professionally',
        points: [
          'Lead with verifiable deliverables: policy memos, budget analyses, and published articles.',
          'Use action-oriented language: "Synthesized 40+ legislative reports", "Evaluated state fiscal data".',
          'Never leave unexplained multi-year gaps; document research projects, mentorship, or fellowship cohorts.',
          'Always attach a clean 500–800 word writing sample when applying to research or fellowship openings.',
        ],
      },
    ],
  },
  {
    id: 'parliamentary-starter',
    title: 'Parliamentary Research Starter Guide',
    category: 'Research Method',
    readTime: '5 min guide',
    summary:
      'Where to find authentic primary legislative sources—Bills, Lok Sabha Debates, Standing Committee reports, and budget documents.',
    sections: [
      {
        heading: 'Primary Sources Every Policy Fellow Uses',
        points: [
          'PRS Legislative Research Bill Track for plain-English legislative summaries and comparisons.',
          'Digital Sansad & Lok Sabha/Rajya Sabha Question archives for ministry-wise policy commitments.',
          'Union Budget Expenditure Profiles (indiabudget.gov.in) for scheme-level funding trends.',
          'NITI Aayog & Comptroller and Auditor General (CAG) reports for implementation audits.',
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I have to give up my UPSC preparation to join the Public Policy Fellowship?',
    answer:
      'No. Plan B is specifically designed to run alongside your UPSC preparation. Weekly live classes and practical assignments are structured around an aspirant’s study schedule, helping you build a career safety net and real-world portfolio without abandoning your primary goal.',
  },
  {
    id: 'faq-2',
    question: 'How does the Public Policy Fellowship turn UPSC knowledge into career skills?',
    answer:
      'UPSC aspirants already study polity, economics, law, governance, and current affairs—but employers hire for practical outputs. Across 8 weeks and 7 modules, you convert that knowledge into policy briefs, public finance notes, a Parliamentary Research Pack, AI-assisted literature reviews, and a published cohort research paper.',
  },
  {
    id: 'faq-3',
    question: 'What is included in the 8-week Public Policy Fellowship curriculum?',
    answer:
      'The fellowship covers seven modules: Public Policy Foundations & Communication; Economics, Data & Public Finance; AI-Assisted Policy Research; Law, Regulation & Parliament; Global Policy & Comparative Research; Policy Design, Implementation & Evaluation; and Personal Branding & Policy Career Preparation.',
  },
  {
    id: 'faq-4',
    question: 'Do I get placement support or a job guarantee after the fellowship?',
    answer:
      'We never make unrealistic placement guarantees. Instead, every fellow completes a verified Policy Hiring Kit (tailored CV, writing samples, and interview prep), builds public proof of work from Week 1, and receives structured guidance and curated access to verified roles, fellowships, and partner opportunities.',
  },
  {
    id: 'faq-5',
    question: 'Who teaches and mentors in the Public Policy Fellowship?',
    answer:
      'The program is led by CSEWhy (founded by Himanshu Poswal, backed by Google for Startups and incubated at IIM Bangalore) alongside experienced policy practitioners, researchers, and guest mentors working in public policy, governance, and applied AI.',
  },
  {
    id: 'faq-6',
    question: 'What is the fee and how can I inspect the detailed syllabus before enrolling?',
    answer:
      'The Public Policy Fellowship fee is ₹5,055 (inclusive of all taxes, discounted from MRP ₹11,000). You can preview and download the complete 8-week module-by-module brochure directly on this page or attend the ₹101 Public Policy Career Masterclass first.',
  },
];
