import icubeLogo from '../assets/images/logos/icube-logo.png';
import svceLogo from '../assets/images/logos/svce-logo.png';
import scienceClubLogo from '../assets/images/logos/science-club-logo.png';
import studentCouncilLogo from '../assets/images/logos/student-council-logo.png';

import winner01 from '../assets/images/winners/winner-01.jpg';
import winner02 from '../assets/images/winners/winner-02.jpg';
import winner03 from '../assets/images/winners/winner-03.jpg';
import winner04 from '../assets/images/winners/winner-04.jpg';
import winner05 from '../assets/images/winners/winner-05.jpg';
import winner06 from '../assets/images/winners/winner-06.jpg';
import winner07 from '../assets/images/winners/winner-07.jpg';
import winner08 from '../assets/images/winners/winner-08.jpg';
import winner09 from '../assets/images/winners/winner-09.jpg';
import winner10 from '../assets/images/winners/winner-10.jpg';

export const BRAND_ASSETS = {
  icubeLogo,
  svceLogo,
  scienceClubLogo,
  studentCouncilLogo,
};

/**
 * Central Event Configuration
 * Update `registrationDeadline` and `eventEndDate` for future editions.
 */
export const EVENT_CONFIG = {
  title: 'iCUBE 5.0',
  initiativeTitle: 'AVENGERS: DOOMSDAY — THE iCUBE INITIATIVE',
  editionSubtitle: 'ONE LAST MISSION. INFINITE POSSIBILITIES.',
  heroSubheading: 'THE MULTIVERSE NEEDS INNOVATORS.',
  tagline: 'IDEATE. INNOVATE. INVESTIGATE.',
  doomsdayConcept: 'WHEN THE MULTIVERSE COLLAPSES, INNOVATION BECOMES THE LAST HOPE.',
  location: 'SVCE | SRIPERUMBUDUR',
  locationFull: 'SVCE, Sriperumbudur (Outskirts of Chennai)',
  datesDisplay: '2–3 FEBRUARY 2027',
  datesFull: '2 February 2027 – 3 February 2027',
  eventStartDate: '2027-02-02T00:00:00+05:30',
  eventEndDate: '2027-02-03T23:59:59+05:30',
  registrationDeadline: '2027-02-02T00:00:00+05:30',
  prizePool: 100000,
  prizePoolDisplay: '₹1,00,000',
  primaryRegisterUrl: 'https://forms.gle/6TeJd9LYdjkBRGCa6',
  brochureUrl:
    'https://github.com/Science-club-SVCE/iCUBE-5.0/releases/download/v1.0/iCUBE_5.0_Brochure.pdf',
  rulebookUrl:
    'https://github.com/Science-club-SVCE/iCUBE-5.0/releases/download/v1.0/i-cube.5.0.RuleBook.pdf',
  abstractTemplateUrl:
    'https://docs.google.com/presentation/d/1FFrj1dgCJUVGpREbbBOpYtsb-bF2UPkYTA5vHR2foiE/edit?usp=sharing',
  mapsUrl:
    'https://www.google.com/maps/place/Sri+Venkateswara+College+of+Engineering+(SVCE)/@12.9869803,79.9720389,15z/data=!4m7!3m6!1s0x3a528cd0cfb6e7ab:0x3294da3faad96a9!4b1!8m2!3d12.9869803!4d79.9720389!16zL20vMDMzcTdm?entry=ttu',
  email: 'icube@svce.ac.in',
  social: {
    linkedinScienceClub: 'https://www.linkedin.com/in/science-club-188144214',
    instagramStudentCouncil:
      'https://www.instagram.com/svce_studentcouncil?igsh=MTJvM3ZvNTU1enF1ZQ==',
    instagramIcube:
      'https://www.instagram.com/icube_science_club?igsh=MWVkYTlsbDh1Y2Rhdw==',
  },
};

export const ABOUT_ORGANIZERS = [
  {
    id: 'science-club',
    title: 'SVCE SCIENCE CLUB',
    badge: 'DIVISION 01 // PHYSICS · CHEMISTRY · MATHEMATICS',
    logo: scienceClubLogo,
    description:
      'The SVCE Science Club was started by the institution with a purpose to cultivate interest among the student community to acquire scientific knowledge. Our club is an integration of three subjects, namely Physics, Chemistry, and Mathematics. The door of the club is open to all the students who want to explore their interests in science. Students are provided with opportunities to engage with fellow students, professors, and eminent personalities of the field in meaningful and prudential ways.',
  },
  {
    id: 'student-council',
    title: 'SVCE STUDENT COUNCIL',
    badge: 'DIVISION 02 // APEX STUDENT BODY (4000+ STUDENTS)',
    logo: studentCouncilLogo,
    description:
      'The Student Council is the apex student body for 4000+ students studying in SVCE. The Student Council is in charge of the smooth conduct of college-level events including Freshers Day, Ice Breaker sessions, Teachers Day, Sports Day, College Culturals and Student Research Day. Under the mentoring of Principal Prof. Ganesh Vaidyanathan, the Student Council has brought forward several initiatives, each empowering hundreds of students.',
  },
];

export const CORE_PRINCIPLES = [
  {
    id: 'ideate',
    number: '01',
    title: 'IDEATE',
    description:
      'Forming new ideas and exploring possibilities beyond conventional thinking.',
  },
  {
    id: 'innovate',
    number: '02',
    title: 'INNOVATE',
    description:
      'Transforming ideas into feasible, creative, and impactful solutions.',
  },
  {
    id: 'investigate',
    number: '03',
    title: 'INVESTIGATE',
    description:
      'Scrutinizing solutions based on scientific facts, creativity, and novelty.',
  },
];

export const EVENTS_DATA = [
  {
    id: 'innowel',
    name: 'InnoWel',
    fullName: 'InnoWel – Innovate for Wellbeing',
    category: 'PROBLEM STATEMENT BASED CHALLENGE',
    description:
      'Not only do you get to learn while making your own project, but you can also check out other projects once the hackathon is over to see what others did differently.',
    registerUrl: 'https://forms.gle/6TeJd9LYdjkBRGCa6',
    abstractTemplateUrl:
      'https://docs.google.com/presentation/d/1FFrj1dgCJUVGpREbbBOpYtsb-bF2UPkYTA5vHR2foiE/edit?usp=sharing',
    hasProblemStatements: true,
    highlights: [
      '30 curated real-world problem statements across AI, IoT, Healthcare, Sustainability & Security',
      'Hardware, Software, Prototype, Hypothesis Design & Simulation accepted',
      'Team size: 5 to 6 members from any engineering stream & year',
    ],
  },
  {
    id: 'idea-o-lite',
    name: 'Idea-O-Lite',
    fullName: 'Idea-O-Lite – Ideate to Illuminate',
    category: 'ENGINEERING SUSTAINABILITY FOR A CIRCULAR WORLD',
    description:
      'This theme focuses on the Circular Economy: the idea that products should be designed to be reused, repaired, or recycled rather than ending up in a landfill. It requires a mix of physical hardware, smart monitoring, and logistics/policy planning. Products should be software and/or hardware based.',
    registerUrl: 'https://forms.gle/HpdLYYR63y71bXVi9',
    abstractTemplateUrl:
      'https://docs.google.com/presentation/d/1FFrj1dgCJUVGpREbbBOpYtsb-bF2UPkYTA5vHR2foiE/edit?usp=sharing',
    brochureUrl:
      'https://github.com/Science-club-SVCE/iCUBE-5.0/releases/download/v1.0/iCUBE_5.0_Brochure.pdf',
    rulebookUrl:
      'https://github.com/Science-club-SVCE/iCUBE-5.0/releases/download/v1.0/i-cube.5.0.RuleBook.pdf',
    hasProblemStatements: false,
    highlights: [
      'Circular Economy focus: reuse, repair, and recycle by design',
      'Blend of physical hardware, smart monitoring, and logistics/policy planning',
      'Software and/or hardware solutions judged on feasibility & impact',
    ],
  },
];

export const INNOWEL_PROBLEM_STATEMENTS = [
  {
    id: 1,
    title: 'PS-01: Enhance Urban Living Through AI-Driven Traffic Management System',
    description:
      'Traffic congestion is a major issue in cities, causing delays and pollution. Your task is to create a system using AI and IoT to monitor traffic with sensors and cameras, analyze patterns, and optimize signal timings. The system should provide live updates through an app or dashboard and suggest alternative routes to improve traffic flow.',
  },
  {
    id: 2,
    title: 'PS-02: Evaluating and Enhancing Electric Vehicle Sustainability',
    description:
      'Electric vehicles are considered a cleaner alternative, but their long-term sustainability remains uncertain. The task is to analyze environmental impacts focusing on battery lifecycle, recycling, and disposal, and propose solutions to enhance EV sustainability.',
  },
  {
    id: 3,
    title: 'PS-03: Smart Campus Management Solution',
    description:
      'Develop a technology-driven campus management solution using IoT, mobile applications, or data analytics to improve energy usage, attendance systems, navigation, or overall campus efficiency.',
  },
  {
    id: 4,
    title: 'PS-04: Disaster Resilient Infrastructure Monitoring System',
    description:
      'Design an IoT- and AI-based system to continuously monitor infrastructure such as bridges and buildings, predict failures, and provide early warnings to reduce disaster risks.',
  },
  {
    id: 5,
    title: 'PS-05: Agriculture Drone for Sustainable Farming Practices',
    description:
      'Design a drone-based precision farming system to monitor crop health, detect pests, optimize water and fertilizer usage, and support sustainable agriculture.',
  },
  {
    id: 6,
    title: 'PS-06: AI-Powered Platform for Mental Health and Well-being',
    description:
      'Develop an AI-powered platform that supports mental health awareness and early detection of anxiety or depression using mood tracking, text, or voice analysis, along with virtual support tools.',
  },
  {
    id: 7,
    title: 'PS-07: Blockchain-Powered Decentralized Identity Verification Platform',
    description:
      'Create a blockchain-based decentralized identity verification system that ensures secure, tamper-proof, and privacy-preserving identity management.',
  },
  {
    id: 8,
    title: 'PS-08: Efficient Energy Storage for Remote Locations Using Alternative Sources',
    description:
      'Design a compact, safe, and efficient energy storage solution for renewable energy sources suitable for remote locations with inconsistent power availability.',
  },
  {
    id: 9,
    title: 'PS-09: AI-Based Real-Time Threat Detection System',
    description:
      'Develop an AI-powered system to detect phishing websites, malicious emails, and cyber threats in real time and provide immediate alerts.',
  },
  {
    id: 10,
    title: 'PS-10: Smart Traffic Management System for Smart Cities',
    description:
      'Design an IoT- and AI-based traffic management system that gathers real-time data, predicts congestion, optimizes signals, and suggests alternate routes.',
  },
  {
    id: 11,
    title: 'PS-11: AI-Based Crop Disease Detection and Remedy System',
    description:
      'Develop an AI system using smartphone images to detect crop diseases, identify disease types, and suggest appropriate remedies for farmers.',
  },
  {
    id: 12,
    title: 'PS-12: Adaptive Lighting System for Night Driving Safety',
    description:
      'Design an adaptive vehicle lighting system that adjusts headlight intensity and direction based on speed, road curvature, and surrounding traffic.',
  },
  {
    id: 13,
    title: 'PS-13: Disaster Management System Using IoT and AI',
    description:
      'Develop an IoT- and AI-based disaster alert and response system that predicts impact, sends real-time alerts, and optimizes resource allocation.',
  },
  {
    id: 14,
    title: 'PS-14: AI-Powered Self-Watering and Plant Health Monitoring System',
    description:
      'Design an automated system that waters plants based on soil moisture and monitors plant health using image analysis.',
  },
  {
    id: 15,
    title: 'PS-15: Safe and Economic Hazardous Waste Disposal and Recycling Methodology',
    description:
      'Propose a safe, economical, and environmentally compliant method for hazardous waste disposal or recycling.',
  },
  {
    id: 16,
    title: 'PS-16: AI-Driven Carbon Emission Tracking and Reduction Tool',
    description:
      'Develop an AI-based tool to track vehicle emissions in real time and provide eco-friendly driving recommendations.',
  },
  {
    id: 17,
    title: 'PS-17: Predictive Maintenance System for Commercial Vehicles',
    description:
      'Design an IoT- and ML-based system to predict maintenance needs of commercial vehicles and reduce breakdowns.',
  },
  {
    id: 18,
    title: 'PS-18: Blockchain-Based Voting System for Secure Elections',
    description:
      'Design a blockchain-based electronic voting system that ensures secure, transparent, and tamper-proof elections.',
  },
  {
    id: 19,
    title: 'PS-19: AI-Driven Library Management System',
    description:
      'Develop an AI-powered library system that automates book classification, enables natural language search, and improves user experience.',
  },
  {
    id: 20,
    title: 'PS-20: Conversational Agent for Legal Advice Using Prompt Engineering',
    description:
      'Build a conversational AI agent using large language models to provide accurate and context-aware legal guidance.',
  },
  {
    id: 21,
    title: 'PS-21: Elderly Care Solutions Platform',
    description:
      'Develop a platform connecting elderly individuals with caregivers to assist with daily needs such as medication reminders and companionship.',
  },
  {
    id: 22,
    title: 'PS-22: Stem Cell-Based Treatment Delivery Device for Infectious Diseases',
    description:
      'Design a medical device that delivers stem cell-based treatments precisely to infected areas for improved therapeutic outcomes.',
  },
  {
    id: 23,
    title: 'PS-23: IoT-Based Network Traffic Management System',
    description:
      'Design an IoT-based system to monitor and optimize network data flow, predict failures, and improve reliability.',
  },
  {
    id: 24,
    title: 'PS-24: Smart Sensors for Predictive Maintenance in Industries',
    description:
      'Develop a smart sensor system that predicts industrial equipment failures using AI and real-time data.',
  },
  {
    id: 25,
    title: 'PS-25: Smart Grid Technology and Integration',
    description:
      'Design a smart grid system integrating renewable energy sources with real-time monitoring and dynamic load balancing.',
  },
  {
    id: 26,
    title: 'PS-26: Advanced Signal Processing for Healthcare Diagnostics',
    description:
      'Develop advanced signal processing techniques to improve accuracy of medical diagnostics such as ECG, EEG, or MRI.',
  },
  {
    id: 27,
    title: 'PS-27: Development of Organoids Using 3D Bioprinting',
    description:
      'Design a methodology using 3D bioprinting to develop functional organoids for medical research and drug testing.',
  },
  {
    id: 28,
    title: 'PS-28: Sustainable Urban Drainage Systems (SUDS)',
    description:
      'Design an innovative urban drainage system integrating green infrastructure and IoT-based monitoring.',
  },
  {
    id: 29,
    title: 'PS-29: IoT-Based Smart Metering System for Utilities',
    description:
      'Develop an IoT-based smart metering system for utilities to monitor consumption, detect anomalies, and improve efficiency.',
  },
  {
    id: 30,
    title: 'PS-30: Biodegradable Bio-Sorbent Device for Efficient Oil Spill Cleanup',
    description:
      'Design a device that deploys biodegradable bio-sorbents for efficient and environmentally friendly oil spill cleanup.',
  },
];

export const TIMELINE_MILESTONES = [
  {
    id: 'phase-0',
    phase: 'PHASE 0',
    title: 'Registration Starts',
    date: '20 December 2025',
    isoDate: '2025-12-20T00:00:00+05:30',
    description:
      'Registration portal opens for participants to enroll in the event. Interested teams can begin submitting their details and abstracts from this date. Early registration is encouraged to ensure smooth participation and timely updates regarding the event.',
  },
  {
    id: 'phase-1',
    phase: 'PHASE 1',
    title: 'Registration Closes',
    date: '19 January 2026',
    isoDate: '2026-01-19T20:00:00+05:30',
    description:
      'Registration phase for the participants. Once the registrations end, the shortlisting phase begins. From this point on, no more registrations from participants will be entertained.',
  },
  {
    id: 'phase-2',
    phase: 'PHASE 2',
    title: 'Phase 1 Results',
    date: '23 January 2026',
    isoDate: '2026-01-23T18:00:00+05:30',
    description:
      'Release of shortlisted teams. The shortlisted teams will be qualified for the final phase based on the abstract. Fees will be collected from those advancing to Phase 2.',
  },
  {
    id: 'phase-3',
    phase: 'PHASE 3',
    title: 'Phase 2 Results',
    date: '24 January 2026',
    isoDate: '2026-01-24T18:00:00+05:30',
    description:
      'Announcement of teams advancing to the final phase after Phase 2 evaluation.',
  },
  {
    id: 'finale',
    phase: 'FINALE',
    title: 'Grand Finale',
    date: '2–3 February 2026',
    isoDate: '2026-02-03T18:00:00+05:30',
    description:
      'The Grand Finale of both InnoWel and Idea-O-Lite. Participants build, analyze, implement, debug, and present their applications.',
  },
  {
    id: 'legacy',
    phase: 'HONORS',
    title: 'Awards & Top Performer Internships',
    date: 'Finale Culmination',
    isoDate: '2026-02-03T20:00:00+05:30',
    description:
      'Separate cash awards allocated from the ₹1,00,000 total prize pool for InnoWel and Idea-O-Lite, participation certificates for shortlisted finalists, and internship offers for top performers.',
  },
];

export const WINNER_IMAGES = [
  { id: 1, src: winner01, alt: 'Previous Edition Winners — Moment 1' },
  { id: 2, src: winner02, alt: 'Previous Edition Winners — Moment 2' },
  { id: 3, src: winner03, alt: 'Previous Edition Winners — Moment 3' },
  { id: 4, src: winner04, alt: 'Previous Edition Winners — Moment 4' },
  { id: 5, src: winner05, alt: 'Previous Edition Winners — Moment 5' },
  { id: 6, src: winner06, alt: 'Previous Edition Winners — Moment 6' },
  { id: 7, src: winner07, alt: 'Previous Edition Winners — Moment 7' },
  { id: 8, src: winner08, alt: 'Previous Edition Winners — Moment 8' },
  { id: 9, src: winner09, alt: 'Previous Edition Winners — Moment 9' },
  { id: 10, src: winner10, alt: 'Previous Edition Winners — Moment 10' },
];

export const CONTACT_PERSONS = [
  {
    name: 'Purvasri S',
    role: 'President – SVCE Science Club',
    phone: '+91 91762 47824',
    tel: 'tel:+919176247824',
  },
  {
    name: 'Kavya K P',
    role: 'Vice President – SVCE Science Club',
    phone: '+91 7397 434 582',
    tel: 'tel:+917397434582',
  },
  {
    name: 'Bhargavi',
    role: 'President – SVCE Student Council',
    phone: '+91 93602 86533',
    tel: 'tel:+919360286533',
  },
  {
    name: 'Mithun S',
    role: 'Vice President – SVCE Student Council',
    phone: '+91 70103 41676',
    tel: 'tel:+917010341676',
  },
];
