export const institutionInfo = {
  name: "St. Mary’s Medical College",
  shortName: "St. Mary’s",
  tagline: "Inspiring Excellence in Healthcare Education, Research & Compassionate Service",
  established: "2024",
  accreditation: "Recognized by Govt. of Tamil Nadu & Affiliated with The Tamil Nadu Dr. M.G.R. Medical University | INC & PCI Approved",
  logo: "/st-marys-logo.jpg",
  contact: {
    phone: "+91 4636 234 500",
    admissionsPhone: "+91 94431 23456",
    whatsapp: "+91 94431 23456",
    email: "admissions@stmarysmedicalcollege.edu",
    generalEmail: "info@stmarysmedicalcollege.edu",
    institutionName: "St. Mary's Institute of Nursing",
    trustName: "Thangammal Memorial Social Welfare Trust",
    parentUnit: "St. Mary's College of Medical Sciences",
    address: "11 Madurai Main Road, Chinthamani, Puliangudi, Kadayanallur Taluk, Tenkasi District – 627855, Tamil Nadu, India",
    workingHours: "Mon - Sat: 8:30 AM - 5:00 PM",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=St.+Mary's+Institute+of+Nursing,+11+Madurai+Main+Road,+Chinthamani,+Puliangudi,+Tamil+Nadu+627855&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsDirectUrl: "https://www.google.com/maps/search/?api=1&query=St.+Mary's+Institute+of+Nursing,+11+Madurai+Main+Road,+Chinthamani,+Puliangudi,+Tamil+Nadu+627855"
  },
  stats: [
    { label: "Established Year", value: "2024", icon: "Award" },
    { label: "Group of Institutions", value: "3 Colleges", icon: "GraduationCap" },
    { label: "Teaching Hospital Beds", value: "1,200+", icon: "Building2" },
    { label: "Clinical Postings Rate", value: "100%", icon: "TrendingUp" },
  ]
};

export const homeHeroSlides = [
  {
    src: "/nursing-campus-hero-hd.jpg",
    institutionName: "St. Mary’s Institute of Nursing",
    headline: "St. Mary’s Institute of Nursing",
    description:
      "INC & TNC approved nursing education featuring high-fidelity simulation labs, maternal-child care suites, and direct teaching hospital postings.",
    link: "/colleges/nursing",
    objectPosition: "object-[center_88%]",
    alt: "St. Mary's Institute of Nursing main campus building"
  },
  {
    src: "/pharmacy-campus-hero-hd.jpg",
    institutionName: "St. Mary’s Institute of Pharmacy",
    headline: "St. Mary’s Institute of Pharmacy",
    description:
      "PCI approved Pharm.D and B.Pharm degree programs equipped with modern pharmacology, drug formulation, and pharmaceutical analysis laboratories.",
    link: "/colleges/pharmacy",
    objectPosition: "object-[center_90%]",
    alt: "St. Mary's Institute of Pharmacy Block A campus building"
  },
  {
    src: "/medical-sciences-hero-hd.jpg",
    institutionName: "St. Mary’s Institute of Medical Science",
    headline: "St. Mary’s Institute of Medical Science",
    description:
      "Training skilled medical science specialists inside modular operation theatres, diagnostic imaging suites, and intensive clinical care units.",
    link: "/colleges/allied-health",
    objectPosition: "object-[center_20%]",
    alt: "St. Mary's Institute of Medical Sciences main academic building"
  }
];

export const institutionalLeadership = [
  {
    name: "MR. Anthoni Samy",
    role: "FOUNDER",
    designation: "Founder",
    title: "MR. Anthoni Samy - FOUNDER",
    tagline: "Visionary Founder guiding high-standard medical education, compassion, and academic leadership.",
    image: "/leadership/founder-anthoni-v2.jpg",
    badgeColor: "bg-amber-500 text-slate-950"
  },
  {
    name: "MR. James",
    role: "DIRECTOR",
    designation: "Director",
    title: "MR. James - DIRECTOR",
    tagline: "Institutional governance, modern healthcare labs, and dedicated student development.",
    image: "/leadership/director-james-v2.jpg",
    badgeColor: "bg-emerald-700 text-white"
  },
  {
    name: "DR. A. Xavier",
    role: "DIRECTOR",
    designation: "Director",
    title: "DR. A. Xavier - DIRECTOR",
    tagline: "Overseeing academic excellence, hospital affiliations, and statutory council accreditations.",
    image: "/leadership/director-xavier-v2.jpg",
    badgeColor: "bg-emerald-700 text-white"
  }
];

export const constituentColleges = [
  {
    id: "nursing",
    slug: "nursing",
    name: "St. Mary’s Institute of Nursing",
    shortTitle: "College of Nursing",
    code: "SMIN",
    logo: "/nursing-logo.png",
    tagline: "Nurturing Empathetic, Globally Certified Healthcare & Clinical Nursing Leaders",
    accentColor: "navy",
    themeClasses: {
      heroBg: "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950",
      primary: "bg-[#0C2D57] hover:bg-[#071D38] text-white shadow-md shadow-slate-900/10",
      pill: "bg-slate-100 text-slate-800 border-slate-200",
      accentText: "text-[#0C2D57]",
      badge: "bg-[#0C2D57] text-white",
      cardBorder: "border-slate-200",
      lightBg: "bg-slate-50"
    },
    approval: "Govt. of Tamil Nadu G.O.(Ms) No.225 • TNC Chennai Ref: 330/PR-NC/24-25 • TN Dr. M.G.R. Medical University Affln.VI(4)29309/2024 • INC New Delhi File: 18-29/16727",
    establishedYear: "2024",
    heroImage: "/nursing-hero-v3.jpg",
    heroSlides: [
      {
        src: "/nursing-hero-v3.jpg",
        title: "St. Mary's Institute of Nursing Campus Building",
        caption: "St. Mary's Institute of Nursing, Chinthamani, Puliangudi",
        badge: "Campus Building"
      },
      {
        src: "/nursing-hero-hd-2.jpg",
        title: "St. Mary's Nursing Scholars & Clinical Team",
        caption: "Empowering Future Nursing Leaders at St. Mary's Institute of Nursing",
        badge: "Nursing Scholars"
      }
    ],
    description: "Pioneering clinical simulation training, maternal-child ICUs, and global NCLEX readiness with 1,200+ bed teaching hospital postings.",
    recognitions: [
      {
        authority: "Government of Tamil Nadu",
        status: "APPROVED BY GOVERNMENT OF TAMIL NADU",
        reference: "G.O.(Ms) No.225 Dt:23.08.2024",
        badge: "Govt. Order",
        date: "23.08.2024"
      },
      {
        authority: "Tamil Nadu Nurses and Midwives Council, Chennai",
        status: "RECOGNIZED BY THE TAMILNADU NURSES AND MIDWIVES COUNCIL, CHENNAI",
        reference: "Ref No: 330/PR-NC/24-25",
        badge: "State Nursing Council",
        date: "2024–2025"
      },
      {
        authority: "The Tamil Nadu Dr. M.G.R. Medical University, Chennai",
        status: "AFFILIATED TO THE TAMIL NADU DR.M.G.R. MEDICAL UNIVERSITY, CHENNAI",
        reference: "Affln.VI (4)29309/2024",
        badge: "University Affiliation",
        date: "2024"
      },
      {
        authority: "Indian Nursing Council, New Delhi",
        status: "RECOGNIZED BY INDIAN NURSING COUNCIL NEW DELHI",
        reference: "FILE No.: 18-29/16727 – INC Dt:07/08/2025",
        badge: "Apex National Body",
        date: "07.08.2025"
      }
    ],
    vision: "To develop a global leader in quality of Nursing education and practice, promote research activities and turn out intellectually enlightened, morally up right, emotionally balanced and socially committed health care professional.",
    mission: [
      "To provide high-quality education based on holistic, interdisciplinary teaching and globally competitive academic preparation in various health care settings.",
      "To develop nursing leaders in nursing education, practice, administration and research.",
      "To equip the graduate nurses with good knowledge, excellence in skills, and a positive attitude to deliver high quality, evidence- based nursing care."
    ],
    philosophy: [
      "St. Mary’s Institute of Nursing believes in the all round development of the students who will take up leadership at all levels of the health care system.",
      "Our college Supports the concepts of clinical competence, excellence in education, holistic care, professionalism, evidence-based practice and lifelong learning.",
      "Our college incorporates the conceptual frame work that was developed by the faculty to provide direction for the selection and organization of learning experiences to achieve program outcomes."
    ],
    departments: [
      { name: "Medical-Surgical Nursing", desc: "Advanced trauma care, cardiology nursing, oncology care, and intensive surgical recovery." },
      { name: "Obstetrics & Gynecological Nursing", desc: "High-risk maternity suites, neonatal intensive care units (NICU), and labor delivery management." },
      { name: "Child Health (Pediatric) Nursing", desc: "Pediatric intensive care (PICU), childhood developmental assessment, and infant trauma protocol." },
      { name: "Community Health Nursing", desc: "Rural healthcare camps, immunization outreach, and primary health centre field postings." },
      { name: "Mental Health & Psychiatric Nursing", desc: "Clinical neuropsychiatry, de-addiction counseling, and mental health rehabilitation." }
    ],
    specializedLabs: [
      { name: "High-Fidelity Virtual Simulation Hospital", desc: "Wireless robotic manikins with physiological respiratory and hemodynamic feedback for emergency codes." },
      { name: "Foundation & Clinical Skill Stations", desc: "40 fully equipped hospital beds with suction, oxygen manifolds, and patient monitoring stations." },
      { name: "Maternal & Child Health (MCH) Lab", desc: "Simulated labor delivery suites with automatic childbirth simulators and neonatal warmers." },
      { name: "Community Health Demonstration Unit", desc: "Field survey equipment, mobile health check-up kits, and audio-visual health counseling aids." }
    ],
    keyPrograms: [
      { 
        name: "B.Sc. Nursing", 
        duration: "4 Years (Full Time)", 
        seats: "100 Seats", 
        eligibility: "10+2 with Physics, Chemistry, Biology & English (Min 50% aggregate)",
        highlights: ["1,200+ Bed Hospital Postings", "NCLEX-RN & OET Training Cell", "Govt & Overseas Clinical Licensure"],
        status: "available",
        badge: "Currently Available"
      },
      { 
        name: "M.Sc. Nursing", 
        duration: "2 Years (Postgraduate)", 
        seats: "Planned Intake", 
        eligibility: "B.Sc Nursing with minimum 1 year clinical experience",
        highlights: ["Super-specialty Clinical Residencies", "Thesis & Clinical Research Publication", "Academic Professorship Track"],
        status: "upcoming",
        badge: "Upcoming Course"
      }
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "pharmacy",
    slug: "pharmacy",
    name: "St. Mary’s Institute of Pharmacy",
    shortTitle: "Institute of Pharmacy",
    code: "SMIP",
    tagline: "Pioneering Drug Formulation, Industrial Research & Clinical Pharmacotherapy",
    accentColor: "emerald",
    themeClasses: {
      heroBg: "bg-gradient-to-b from-[#032010] via-[#06331a] to-[#031c0e]",
      primary: "bg-emerald-700 hover:bg-emerald-800 text-white",
      pill: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentText: "text-emerald-700",
      badge: "bg-emerald-800 text-white",
      cardBorder: "border-emerald-200",
      lightBg: "bg-[#F0FDF4]"
    },
    approval: "Approved by Pharmacy Council of India (PCI New Delhi) & AICTE | Affiliated with The Tamil Nadu Dr. M.G.R. Medical University",
    establishedYear: "2024",
    heroImage: "/pharmacy-hero.jpg",
    description: "St. Mary's Institute of Pharmacy, Puliangudi is a center of excellence in pharmaceutical innovation. Housing research-grade HPLC, FTIR, dissolution testers, pilot tablet compression machines, and medicinal herbarium, our graduates formulate life-saving drugs or lead clinical rounds in tertiary hospitals.",
    departments: [
      { name: "Department of Pharmaceutics", desc: "Novel drug delivery systems, nano-formulations, sustained release tablets, and industrial scale production." },
      { name: "Department of Pharmacology", desc: "Pre-clinical drug evaluation, toxicology, neuropharmacology, and cardiovascular therapeutic screening." },
      { name: "Pharmaceutical Chemistry & Analysis", desc: "Structure-activity relationship (SAR), spectral analysis, FTIR, HPLC chromatography, and drug assay." },
      { name: "Department of Pharmacognosy", desc: "Herbal medicine isolation, phytochemical screening, and standardized botanical drug extracts." },
      { name: "Department of Pharmacy Practice (Pharm.D)", desc: "Hospital ward rounds, therapeutic drug monitoring (TDM), and patient pharmacotherapy management." }
    ],
    specializedLabs: [
      { name: "Central Instrumentation Facility (CIF)", desc: "High-Performance Liquid Chromatography (HPLC), UV-Vis Spectrophotometers, FTIR, and Lyophilizers." },
      { name: "Machine Room & Pilot Plant", desc: "Rotary tablet compression machines, fluid bed dryers, coating pans, and ampoule filling units." },
      { name: "Aseptic Formulation & Microbiology Lab", desc: "Laminar airflow cabinets, autoclave sterilization suites, and antibiotic bio-assay rooms." },
      { name: "Medicinal Plant Herbarium Garden", desc: "Over 300 authenticated medicinal species for botanical extraction and active compound isolation." }
    ],
    keyPrograms: [
      { 
        name: "Pharm.D (Doctor of Pharmacy)", 
        duration: "6 Years (Incl. 1-Year Clinical Residency)", 
        seats: "30 Seats", 
        eligibility: "10+2 with PCB/PCM or D.Pharm from a PCI-approved institute",
        highlights: ["Hospital Bedside Clinical Rounds", "Therapeutic Drug Monitoring", "Direct Eligibility for USA/Canada Board Exams"]
      },
      { 
        name: "B.Pharm (Bachelor of Pharmacy)", 
        duration: "4 Years (Full Time)", 
        seats: "100 Seats", 
        eligibility: "10+2 with Physics, Chemistry & Biology/Maths (Min 50%)",
        highlights: ["Industrial Apprenticeship with Top Pharma", "Analytical Instrumentation Mastery", "GPAT Entrance Exam Coaching Cell"]
      },
      { 
        name: "M.Pharm (Pharmaceutics / Pharmacology)", 
        duration: "2 Years (Postgraduate)", 
        seats: "30 Seats", 
        eligibility: "B.Pharm with valid GPAT score or State CET",
        highlights: ["Funded Research Thesis", "Patenting & Clinical Trial Protocol Design", "Formulation R&D Placement Pathways"]
      },
      { 
        name: "D.Pharm (Diploma in Pharmacy)", 
        duration: "2 Years", 
        seats: "60 Seats", 
        eligibility: "10+2 with Physics, Chemistry & Biology/Mathematics",
        highlights: ["Registered Pharmacist Licensure", "Retail & Hospital Drug Store Management", "Immediate Pharmacy Placement"]
      }
    ],
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "allied-health",
    slug: "allied-health",
    name: "St. Mary’s Institute of Medical Science",
    shortTitle: "Institute of Medical Science",
    code: "SMIMS",
    tagline: "Mastering Medical Diagnostics, Life Support Systems & Rehabilitative Sciences",
    accentColor: "blue",
    themeClasses: {
      heroBg: "bg-gradient-to-b from-[#04162e] via-[#092b57] to-[#04162e]",
      primary: "bg-blue-700 hover:bg-blue-800 text-white",
      pill: "bg-blue-100 text-blue-800 border-blue-200",
      accentText: "text-blue-700",
      badge: "bg-blue-800 text-white",
      cardBorder: "border-blue-200",
      lightBg: "bg-[#EFF6FF]"
    },
    approval: "Approved by Directorate of Medical Education (DME) & Govt. of Tamil Nadu | Affiliated with The Tamil Nadu Dr. M.G.R. Medical University",
    establishedYear: "2024",
    heroImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1920&q=85",
    description: "St. Mary's Institute of Medical Science prepares the technological backbone of modern healthcare. Providing independent hands-on access to 3T MRI, 128-slice CT scan, cardiac cath labs, hemodialysis units, and sports physiotherapy rehabilitation clinics.",
    departments: [
      { name: "Radiodiagnosis & Imaging Technology", desc: "3T MRI, 128-Slice CT, digital fluoroscopy, ultrasound, and mammography diagnostic interpretation." },
      { name: "Medical Laboratory Technology (MLT)", desc: "Automated clinical biochemistry, flow cytometry, molecular PCR, blood banking, and histopathology." },
      { name: "Operation Theatre & Anaesthesia Tech", desc: "Heart-lung machines, surgical workstations, anaesthesia ventilators, and emergency trauma resuscitation." },
      { name: "Physiotherapy & Rehabilitation (BPT)", desc: "Neuro-rehabilitation, musculoskeletal therapy, sports injury clinic, and cardiopulmonary fitness." },
      { name: "Cardiac Care & Dialysis Technology", desc: "Hemodialysis machines, echocardiography, cardiac catheterization assistance, and telemetry." }
    ],
    specializedLabs: [
      { name: "3T MRI & Multi-Slice CT Imaging Suite", desc: "Full practical scanning hours with digital PACS network and live patient post-processing." },
      { name: "Automated Pathology Core Facility", desc: "Roche & Beckman Coulter biochemistry analyzers, molecular PCR cleanrooms, and blood banking units." },
      { name: "Simulated Surgical ICU & Cath Lab Suite", desc: "Realistic anaesthesia gas delivery simulators, defibrillators, and intra-aortic balloon pumps." },
      { name: "Outpatient Physiotherapy & Rehab Clinic", desc: "Gait analysis tracks, balance platforms, electrotherapy units, and hydrotherapy rehabilitation." }
    ],
    keyPrograms: [
      { 
        name: "B.Sc Medical Laboratory Technology (MLT)", 
        duration: "3 Years + 1 Year Internship", 
        seats: "60 Seats", 
        eligibility: "10+2 with Physics, Chemistry & Biology (Min 50%)",
        highlights: ["Pathology & Blood Bank Certification", "Molecular PCR Diagnostic Mastery", "100% Placement in Hospital Diagnostic Chains"]
      },
      { 
        name: "B.Sc Radiography & Medical Imaging Technology", 
        duration: "3 Years + 1 Year Internship", 
        seats: "50 Seats", 
        eligibility: "10+2 with Physics, Chemistry & Biology/Mathematics",
        highlights: ["Independent Hands-on Hours on 3T MRI & CT", "Radiation Safety Officer (RSO) Certification", "High Overseas Demand (NHS Band 5 / Gulf)"]
      },
      { 
        name: "B.Sc Operation Theatre & Anaesthesia Technology", 
        duration: "3 Years + 1 Year Internship", 
        seats: "50 Seats", 
        eligibility: "10+2 with Science stream (PCB)",
        highlights: ["Emergency OT Management", "Cardiovascular & Neuro-Surgical Assist", "Direct Placement in Super Specialty OTs"]
      },
      { 
        name: "Bachelor of Physiotherapy (BPT)", 
        duration: "4.5 Years (Incl. 6 Months Internship)", 
        seats: "60 Seats", 
        eligibility: "10+2 with Physics, Chemistry & Biology (Min 50%)",
        highlights: ["On-Campus Outpatient Rehab Clinic", "Sports Injury Management & Athlete Training", "Independent Clinical Practice Rights"]
      }
    ],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80"
  }
];

export const accreditationsList = [
  { name: "University Grants Commission", tag: "UGC Approved", badge: "Autonomous Status", logo: "/logos/ugc-logo.svg" },
  { name: "Indian Nursing Council", tag: "INC New Delhi", badge: "Apex Nursing Body", logo: "/logos/inc-logo.svg" },
  { name: "Pharmacy Council of India", tag: "PCI New Delhi", badge: "Statutory Approval", logo: "/logos/pci-logo.svg" },
  { name: "The Tamil Nadu Dr. M.G.R. Medical University", tag: "State Medical University", badge: "Permanent Affiliation", logo: "/logos/tnmgrmu-logo.svg" },
  { name: "Government of Tamil Nadu", tag: "Govt. Approved", badge: "DME Recognition", logo: "/logos/tn-govt-logo.svg" }
];

export const nursingSkillLabImages = [
  {
    title: "Modular Operation Theatre & C-Arm Suite",
    subtitle: "Sterile Laminar Airflow & Fluoroscopic Surgical Workstations",
    tag: "Modular OT",
    image: "/gallery/nursing/st-marys-modular-operation-theatre-c-arm-surgical-suite.jpg",
    alt: "Ultra-modern stainless-steel modular operation theatre with C-arm imaging at St. Mary's Medical College Hospital"
  },
  {
    title: "Nursing Foundation Practical Simulation Lab",
    subtitle: "Patient Simulation Beds & Clinical Mannequins",
    tag: "Foundation Lab",
    image: "/gallery/nursing/st-marys-nursing-foundation-practical-simulation-lab.jpg",
    alt: "Spacious Nursing Foundation Lab with patient simulation beds and mannequins at St. Mary's Institute of Nursing"
  },
  {
    title: "Obstetrics & Gynaecology (OBG) Nursing Lab",
    subtitle: "Maternal-Infant Care & Clinical Delivery Stations",
    tag: "OBG Nursing Lab",
    image: "/gallery/nursing/st-marys-obstetrics-and-gynaecology-nursing-lab.jpg",
    alt: "Obstetrics and Gynaecology Nursing Lab with delivery simulation beds and anatomical models"
  },
  {
    title: "Central Medical Library & Reading Hall",
    subtitle: "Thousands of Health Sciences Books & Silent Study Hall",
    tag: "Central Library",
    image: "/gallery/nursing/st-marys-central-medical-library-reading-hall.jpg",
    alt: "Central medical library reading hall with extensive textbook stacks at St. Mary's Medical College"
  },
  {
    title: "Smart Digital Audiovisual Classroom",
    subtitle: "Interactive Digital Boards & Tiered Ergonomic Seating",
    tag: "Smart Classroom",
    image: "/gallery/nursing/st-marys-nursing-smart-digital-classroom-lecture-hall.jpg",
    alt: "Smart interactive classroom with electronic smart board and faculty lecture for nursing students"
  },
  {
    title: "Multi-Specialty Hospital Postings & Diagnostic Rotations",
    subtitle: "CT Scan, Radiology, Pharmacy & Surgical Ward Immersion",
    tag: "Clinical Rotations",
    image: "/gallery/nursing/st-marys-hospital-clinical-posting-rotations-radiology-ot.jpg",
    alt: "Nursing and allied health students undergoing clinical hospital rotations across CT scan diagnostics and OT wards"
  }
];

export const pharmacySkillLabImages = [
  {
    title: "Central Instrumentation Facility (CIF)",
    subtitle: "High-Performance Liquid Chromatography & FTIR",
    tag: "Analytical Lab",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    alt: "Pharmacy students operating HPLC and UV spectrophotometer in instrumentation lab"
  },
  {
    title: "Industrial Machine Room & Pilot Plant",
    subtitle: "Rotary Tablet Compression & Fluid Bed Dryers",
    tag: "Pilot Plant",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1000&q=80",
    alt: "Industrial tablet compression machine and pilot formulation manufacturing station"
  },
  {
    title: "Aseptic Formulation & Microbiology Lab",
    subtitle: "Laminar Airflow Cabinets & Cleanroom Suites",
    tag: "Sterile Cleanroom",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
    alt: "Aseptic compounding and microbial testing inside sterile laminar airflow station"
  },
  {
    title: "Medicinal Plant Herbarium & Pharmacognosy",
    subtitle: "Over 300 Authenticated Botanical Species",
    tag: "Pharmacognosy",
    image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=1000&q=80",
    alt: "Medicinal botanical plant extraction and herbal drug isolation laboratory"
  },
  {
    title: "Pharmacology & Pre-Clinical Screening Lab",
    subtitle: "Neuropharmacology & Cardiovascular Assay",
    tag: "Pharmacology",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1000&q=80",
    alt: "Pre-clinical pharmacological drug evaluation and bio-screening stations"
  },
  {
    title: "Hospital Pharmacy Practice & Clinical Rounds",
    subtitle: "Therapeutic Drug Monitoring & Patient Care",
    tag: "Clinical Pharmacy",
    image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?auto=format&fit=crop&w=1000&q=80",
    alt: "Pharm.D clinical ward rounds and hospital dispensing simulation station"
  }
];

export const alliedHealthSkillLabImages = [
  {
    title: "3T MRI & Advanced Diagnostic Imaging Suite",
    subtitle: "Cross-Sectional Neuro & Musculoskeletal Imaging",
    tag: "Radiology Lab",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
    alt: "Allied health radiology students operating 3T MRI diagnostic console"
  },
  {
    title: "Automated Clinical Pathology & Hematology Suite",
    subtitle: "Automated Cell Counters & Molecular Diagnostics",
    tag: "Clinical MLT",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
    alt: "Automated hematology analyzers and clinical pathology diagnostic stations"
  },
  {
    title: "Advanced Clinical Simulation Hospital",
    subtitle: "Multi-Disciplinary Trauma & Intensive Care",
    tag: "Skill Simulation",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
    alt: "Supervised allied health clinical training and patient care simulation stations"
  },
  {
    title: "Cardiac Catheterization & Cardiovascular Lab",
    subtitle: "Invasive Hemodynamic & 12-Lead ECG Bay",
    tag: "Cardiac Care",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=80",
    alt: "Cardiovascular technology simulation and ECG patient monitoring equipment"
  },
  {
    title: "Sports Physiotherapy & Biomechanics Clinic",
    subtitle: "Advanced Gait Analysis & Rehabilitation Gym",
    tag: "BPT Physiotherapy",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    alt: "Sports physiotherapy rehabilitation clinic with mobility and manual therapy equipment"
  },
  {
    title: "Operation Theatre Technology & Anesthesia Suite",
    subtitle: "Sterile OT Instrumentation & Anesthesia Station",
    tag: "OT Technology",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    alt: "Operation theatre technician students managing sterile surgical equipment and anesthesia station"
  }
];

export const collegeGalleries = {
  nursing: [
    {
      id: "n-1",
      title: "Main Institutional Campus Building & Portico",
      category: "Campus Infrastructure",
      date: "2026",
      image: "/nursing-campus-building-wide.jpg",
      alt: "St. Mary's Institute of Nursing multi-story modern campus building and entrance portico at Chinthamani, Puliangudi - INC Approved College in Tamil Nadu",
      description: "Exterior perspective of the modern 5-story St. Mary's Institute of Nursing campus building featuring red portico signage, manicured greenery, and spacious architecture in Puliangudi.",
      keywords: ["St. Mary's Institute of Nursing", "Nursing colleges in Tamil Nadu", "Puliangudi nursing college campus", "INC approved nursing college"]
    },
    {
      id: "n-2",
      title: "Modular Operation Theatre & C-Arm Surgical Suite",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/st-marys-modular-operation-theatre-c-arm-surgical-suite.jpg",
      alt: "Ultra-modern stainless-steel modular operation theatre with C-arm surgical imaging and ventilator stations at St. Mary's Medical College Hospital",
      description: "State-of-the-art modular surgical theatre equipped with laminar airflow, C-arm fluoroscopy, surgical lighting, and critical anesthesia workstations for advanced clinical training.",
      keywords: ["Operation theatre training nursing", "Modular OT surgical suite", "St. Mary's clinical posting hospital"]
    },
    {
      id: "n-3",
      title: "Surgical Suite Clinical Immersion & Scrub Nurse Training",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-surgical-operation-theatre-clinical-training.jpg",
      alt: "Nursing scholars in sterile surgical scrubs undergoing clinical operation theatre training with surgeons and patient care instructors",
      description: "Nursing scholars receiving hands-on procedural instruction in sterile surgical draping, instrument sterilization, and perioperative nursing protocols.",
      keywords: ["OT scrub nurse training", "Clinical hospital training nursing", "Surgical nursing practice"]
    },
    {
      id: "n-4",
      title: "Nursing Foundation Practical Simulation Lab",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-foundation-practical-simulation-lab.jpg",
      alt: "Spacious Nursing Foundation Lab with patient simulation beds, clinical mannequins, charting boards, and modern nursing workstations at St. Mary's Institute of Nursing",
      description: "Spacious simulation facility featuring 10+ hospital-standard beds, clinical mannequins, charting stations, and nursing procedure trolleys for foundational practice.",
      keywords: ["Nursing Foundation Lab", "Nursing simulation mannequins", "B.Sc Nursing practical lab Tamil Nadu"]
    },
    {
      id: "n-5",
      title: "Obstetrics & Gynaecology (OBG) Nursing Lab",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/st-marys-obstetrics-and-gynaecology-nursing-lab.jpg",
      alt: "Obstetrics and Gynaecology Nursing Lab with maternal-infant delivery simulation beds, fetal development models, and clinical instruments",
      description: "Dedicated maternal and child health practical lab equipped with delivery tables, newborn resuscitation units, anatomical charts, and obstetrical examination kits.",
      keywords: ["OBG nursing lab", "Maternal and child health simulation", "Midwifery training lab"]
    },
    {
      id: "n-6",
      title: "Multi-Specialty Clinical Postings & Diagnostic Rotations",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/st-marys-hospital-clinical-posting-rotations-radiology-ot.jpg",
      alt: "Nursing and health sciences students undergoing clinical hospital rotations across CT scan diagnostics, pharmacy dispensary, and outpatient care",
      description: "Composite overview of student clinical postings spanning CT scan diagnostics, pharmacy dispensary, radiology imaging, and intensive surgical wards.",
      keywords: ["Hospital clinical rotations nursing", "CT scan radiology posting", "Pharmacy dispensary clinical training"]
    },
    {
      id: "n-7",
      title: "Surgical Table Observation & Patient Care Station",
      category: "Clinical & Labs",
      date: "2026",
      image: "/gallery/nursing/nursing-students-live-surgical-demonstration-training.jpg",
      alt: "Nursing students and surgical faculty reviewing sterile patient prep and vital monitoring equipment in operative care setting",
      description: "Faculty-led clinical demonstration on perioperative patient positioning, surgical tray preparation, and vital sign monitoring.",
      keywords: ["Surgical nursing demonstration", "Sterile surgical tray prep", "Patient monitoring training"]
    },
    {
      id: "n-8",
      title: "Central Medical Library & Silent Reading Hall",
      category: "Library & Academics",
      date: "2026",
      image: "/gallery/nursing/st-marys-central-medical-library-reading-hall.jpg",
      alt: "Spacious central library with extensive medical book stacks, academic journals, and nursing scholars studying at reading tables",
      description: "Airy, well-lit academic library housing thousands of medical textbooks, international nursing journals, reference encyclopedias, and spacious study tables.",
      keywords: ["Medical college library", "Nursing textbooks reading hall", "St. Mary's library Puliangudi"]
    },
    {
      id: "n-9",
      title: "Digital E-Library & Medical Literature Stacks",
      category: "Library & Academics",
      date: "2026",
      image: "/gallery/nursing/st-marys-digital-e-library-medical-book-stacks.jpg",
      alt: "Nursing students referencing medical textbooks and research journals in the St. Mary's digital E-library stacks",
      description: "Comprehensive literature stacks featuring nursing foundation, pharmacology, medical-surgical, and paediatric reference volumes alongside computer e-learning portals.",
      keywords: ["E-library medical literature", "Digital nursing journals", "Medical book stacks"]
    },
    {
      id: "n-10",
      title: "Curriculum Reference & Peer Study Sessions",
      category: "Library & Academics",
      date: "2026",
      image: "/gallery/nursing/nursing-students-reference-books-library-study-session.jpg",
      alt: "Student nurses in uniform reviewing reference books and nursing procedure manuals during a library study session",
      description: "Focused academic study session with nursing scholars preparing for university examinations with prescribed Dr. M.G.R. Medical University textbooks.",
      keywords: ["Nursing study session", "MGR Medical University curriculum reference", "Nursing procedure manuals"]
    },
    {
      id: "n-11",
      title: "Smart Digital Classroom & Audiovisual Lecture Hall",
      category: "Library & Academics",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-smart-digital-classroom-lecture-hall.jpg",
      alt: "Smart interactive digital classroom with electronic smart board and nursing faculty conducting multimedia lecture for students",
      description: "Modern classroom equipped with high-definition digital smart boards, ergonomic tiered seating, and multimedia presentation tools for active medical learning.",
      keywords: ["Smart digital classroom medical college", "Interactive lecture hall nursing", "Multimedia teaching medical sciences"]
    },
    {
      id: "n-12",
      title: "Campus Dining Hall & Hygienic Food Court",
      category: "Campus Infrastructure",
      date: "2026",
      image: "/gallery/nursing/st-marys-medical-college-campus-dining-hall-mess.jpg",
      alt: "Spacious and hygienic student dining hall with stainless steel furniture and modern meal service counters at St. Mary's campus",
      description: "Spotlessly clean dining facility serving nutritious, hygienic vegetarian and non-vegetarian meals prepared in steam-operated modern kitchens.",
      keywords: ["College campus dining hall", "Student hostel mess Puliangudi", "Hygienic food court St. Mary's"]
    },
    {
      id: "n-13",
      title: "Lamp Lighting & Clinical Induction Ceremony",
      category: "Events & Celebrations",
      date: "2026",
      image: "/nursing-slide-ceremony.jpg",
      alt: "St. Mary's Institute of Nursing students taking the solemn Florence Nightingale pledge during the Lamp Lighting and Clinical Induction Ceremony",
      description: "St. Mary's Institute of Nursing students taking the solemn Florence Nightingale Pledge during the Lamp Lighting & Clinical Induction Ceremony.",
      keywords: ["Lamp lighting ceremony nursing", "Florence Nightingale pledge", "Nursing induction ceremony Tamil Nadu"]
    },
    {
      id: "n-14",
      title: "Institutional Assembly & Cultural Celebration",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-students-faculty-cultural-assembly-puliangudi.jpg",
      alt: "St. Mary's Institute of Nursing students and faculty in traditional festive attire gathered outside the main campus building",
      description: "Students, tutors, and clinical faculty gathered at the campus entrance portico during the annual campus celebration and academic assembly.",
      keywords: ["Nursing college cultural day", "Student faculty assembly St. Mary's", "College celebration Puliangudi"]
    },
    {
      id: "n-15",
      title: "World Diabetes Day 2026 – Clinical Excellence Award",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-principal-dr-shermila-jones-world-diabetes-day-award.jpg",
      alt: "Principal Dr. Shermila Jones presenting clinical merit award to nursing scholar during World Diabetes Day 2026 event at St. Mary's Institute of Nursing",
      description: "Principal Dr. Shermila Jones honouring a student nurse for outstanding clinical health screening and community diabetic awareness initiative.",
      keywords: ["Dr. Shermila Jones Principal award", "World Diabetes Day 2026 St. Mary's", "Nursing student merit recognition"]
    },
    {
      id: "n-16",
      title: "World Diabetes Day 2026 – Community Outreach Recognition",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-world-diabetes-day-2026-student-merit-recognition.jpg",
      alt: "Student nurse receiving certificate of appreciation from Principal Dr. Shermila Jones at World Diabetes Day community outreach ceremony",
      description: "Recognition ceremony commending nursing scholars for organizing free public blood glucose screenings and diabetic diet education camps.",
      keywords: ["Community health outreach nursing", "World Diabetes Day ceremony Puliangudi", "St. Mary's Institute of Nursing event"]
    },
    {
      id: "n-17",
      title: "Anti-Drug Awareness Public Rally & Community Campaign",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-anti-drug-awareness-public-rally.jpg",
      alt: "St. Mary's Institute of Nursing students in clinical uniform conducting anti-drug substance abuse awareness public rally with banners and placards in Puliangudi",
      description: "Nursing scholars leading a massive community health and substance abuse prevention rally across Puliangudi town, holding educational awareness placards and public health banners.",
      keywords: ["Anti-drug awareness rally Puliangudi", "St. Mary's Institute of Nursing rally", "Community health nursing campaign", "Substance abuse awareness Tamil Nadu"]
    },
    {
      id: "n-18",
      title: "Ceremonial Kuthuvilakku Lamp Lighting by College Leadership",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-principal-faculty-ceremonial-kuthuvilakku-lighting.jpg",
      alt: "Principal Dr. Shermila Jones, Trustee Dr. A. Xavier, and faculty lighting the ceremonial brass kuthuvilakku lamp at St. Mary's Institute of Nursing",
      description: "Dignitaries and senior faculty members inaugurating the academic session with the traditional lighting of the ceremonial kuthuvilakku, invoking wisdom and healing blessings.",
      keywords: ["Ceremonial lamp lighting nursing college", "Dr. Shermila Jones Principal", "St. Mary's academic inauguration", "Nursing college faculty ceremony"]
    },
    {
      id: "n-19",
      title: "Solemn Prayer Assembly & Florence Nightingale Pledge",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-lamp-lighting-prayer-assembly-ceremony.jpg",
      alt: "Nursing students in pink uniforms gathered in reverent prayer assembly in front of the illuminated floral kuthuvilakku at St. Mary's Institute of Nursing",
      description: "Student nurses in full clinical uniform gathered for morning assembly, spiritual invocation, and dedication to compassionate patient care at the college auditorium.",
      keywords: ["Nursing student prayer assembly", "Florence Nightingale pledge ceremony", "Clinical induction St. Mary's Nursing", "Nursing uniform assembly"]
    },
    {
      id: "n-20",
      title: "Christmas Carol Celebration & Student Choir 2025",
      category: "Events & Celebrations",
      date: "December 2025",
      image: "/gallery/nursing/st-marys-nursing-christmas-carol-festive-choir.jpg",
      alt: "St. Mary's Institute of Nursing choir in Santa hats and red festive attire singing Christmas carols in front of decorated classroom",
      description: "Student nurses choir group performing joyful Christmas carols and seasonal hymns during the campus Christmas celebrations 2025.",
      keywords: ["Nursing college Christmas celebration", "Student choir carols", "St. Mary's festive celebrations Puliangudi"]
    },
    {
      id: "n-21",
      title: "Christmas Festive Assembly & Joyful Seasonal Singing",
      category: "Events & Celebrations",
      date: "December 2025",
      image: "/gallery/nursing/st-marys-nursing-christmas-celebration-student-singing.jpg",
      alt: "Nursing students with colorful festive balloons and Santa caps performing Christmas songs at St. Mary's College auditorium",
      description: "Inter-batch festive gathering with nursing students and faculty celebrating Christmas with seasonal music, balloon decorations, and camaraderie.",
      keywords: ["Campus Christmas celebration", "Student nurses festival assembly", "St. Mary's Christmas carol gathering"]
    },
    {
      id: "n-22",
      title: "Traditional Onam Folk Dance (Thiruvathira) Performance",
      category: "Events & Celebrations",
      date: "September 2025",
      image: "/gallery/nursing/st-marys-nursing-onam-festival-traditional-folk-dance.jpg",
      alt: "Nursing students in traditional Kerala Kasavu sarees performing Thiruvathirakali folk dance at St. Mary's campus courtyard",
      description: "Students gracefully performing traditional Kaikottikali / Thiruvathira folk dance in Kerala Kasavu attire celebrating the harvest festival of Onam.",
      keywords: ["Onam celebration nursing college", "Thiruvathirakali dance St. Mary's", "Kerala Kasavu saree campus dance", "Cultural diversity nursing"]
    },
    {
      id: "n-23",
      title: "Patriotic Human Pyramid & National Festival Acrobatics",
      category: "Events & Celebrations",
      date: "January 2026",
      image: "/gallery/nursing/st-marys-patriotic-independence-day-human-pyramid.jpg",
      alt: "Male health sciences and nursing students forming a multi-tier human pyramid formation outside college entrance portico",
      description: "Athletic students showcasing balance, teamwork, and discipline with a patriotic human pyramid formation during campus national day celebrations.",
      keywords: ["Patriotic human pyramid St. Mary's", "Republic Day college celebration", "Student teamwork acrobatics Puliangudi"]
    },
    {
      id: "n-24",
      title: "Freshers Welcome Day Cultural Gala & Dance",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-freshers-welcome-cultural-dance-gala.jpg",
      alt: "First-year nursing students dancing in festive gowns and traditional dresses under Welcome Freshers balloon decorations",
      description: "Energetic student dance and talent gala welcoming the incoming batch of B.Sc Nursing scholars to the St. Mary's campus family.",
      keywords: ["Freshers Day St. Mary's Institute of Nursing", "Nursing college freshers welcome", "Student cultural dance gala"]
    },
    {
      id: "n-25",
      title: "Freshers Day Traditional Saree Dance Performance",
      category: "Events & Celebrations",
      date: "2026",
      image: "/gallery/nursing/st-marys-nursing-freshers-day-traditional-dance-performance.jpg",
      alt: "Student nurses in elegant traditional pattu sarees performing classical dance on stage during Freshers Day celebration",
      description: "Talented nursing scholars performing synchronized traditional Indian dance under the festive Freshers balloon backdrop.",
      keywords: ["Freshers day traditional dance", "Nursing students stage performance", "St. Mary's cultural talent showcase"]
    }
  ],
  pharmacy: [
    {
      id: "p-1",
      title: "National Pharmacy Week Inauguration & Expo",
      category: "Events & Celebrations",
      date: "November 2025",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
      description: "Pharmaceutical innovations and drug safety exhibition inaugurated by state drug controllers."
    },
    {
      id: "p-2",
      title: "Annual Cultural Fest — Pharma Fiesta Gala",
      category: "Cultural & Annual Day",
      date: "March 2026",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
      description: "Students performing theatrical skits, music, and thematic cultural dances."
    },
    {
      id: "p-3",
      title: "Inter-College Cricket Premier League Championship",
      category: "Sports & Athletics",
      date: "February 2026",
      image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80",
      description: "Institute of Pharmacy cricket team lifting the annual inter-college championship trophy."
    },
    {
      id: "p-4",
      title: "Hands-on HPLC & Spectroscopy Analytical Workshop",
      category: "Workshops & Academic Activities",
      date: "January 2026",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80",
      description: "Live demonstration and calibration of high-performance liquid chromatography and FTIR."
    },
    {
      id: "p-5",
      title: "World Pharmacists Day Rally & Community Awareness",
      category: "Events & Celebrations",
      date: "September 2025",
      image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1000&q=80",
      description: "Awareness walkathon on rational antibiotic use and safe medication adherence."
    },
    {
      id: "p-6",
      title: "Athletic Meet — Track & Field Sprint Events",
      category: "Sports & Athletics",
      date: "February 2026",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
      description: "Track competitions, relay events, and shotput trials during sports week."
    },
    {
      id: "p-7",
      title: "Pharma Annual Day & Academic Honor Awards",
      category: "Cultural & Annual Day",
      date: "April 2026",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
      description: "Felicitation ceremony recognizing university rank holders and merit scholarship recipients."
    },
    {
      id: "p-8",
      title: "Drug Formulation & Pilot Plant Technology Seminar",
      category: "Workshops & Academic Activities",
      date: "December 2025",
      image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=1000&q=80",
      description: "Industrial experts detailing sustained-release tablet compression and dissolution profiles."
    }
  ],
  "allied-health": [
    {
      id: "a-1",
      title: "World Radiography & Diagnostic Imaging Day",
      category: "Events & Celebrations",
      date: "November 2025",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80",
      description: "Diagnostic imaging symposium with demonstrations of 3T MRI and multi-slice CT scanning."
    },
    {
      id: "a-2",
      title: "Institute of Medical Science Annual Cultural Carnival & Talent Spotlight",
      category: "Cultural & Annual Day",
      date: "March 2026",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
      description: "Live stage performances, choreographies, and musical acts by medical science scholars."
    },
    {
      id: "a-3",
      title: "Inter-Department Football Tournament & Sports Day",
      category: "Sports & Athletics",
      date: "February 2026",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80",
      description: "Exciting football clash on the campus grounds between Physiotherapy and Radiology teams."
    },
    {
      id: "a-4",
      title: "Live Sports Injury Rehabilitation & Physio Workshop",
      category: "Workshops & Academic Activities",
      date: "January 2026",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
      description: "Practical biomechanics demonstration and manual therapy techniques for athletic recovery."
    },
    {
      id: "a-5",
      title: "World Health Day Community Diagnostic Screening",
      category: "Events & Celebrations",
      date: "April 2026",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
      description: "Free medical laboratory diagnostics and automated blood profiling camps for nearby villages."
    },
    {
      id: "a-6",
      title: "Campus Badminton Championship & Table Tennis Finals",
      category: "Sports & Athletics",
      date: "February 2026",
      image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1000&q=80",
      description: "Indoor sports finals with active student and faculty participation at the campus sports arena."
    },
    {
      id: "a-7",
      title: "Graduation Gala & Annual Excellence Awards",
      category: "Cultural & Annual Day",
      date: "May 2026",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
      description: "Celebrating outstanding clinical interns and awarding academic medalists."
    },
    {
      id: "a-8",
      title: "Advanced Operation Theatre Technology & Life Support Seminar",
      category: "Workshops & Academic Activities",
      date: "December 2025",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      description: "Sterile surgical protocol and anesthesia workstation management in super-specialty OT."
    }
  ]
};

export const campusNotices = [
  {
    id: "notice-1",
    date: "OCT 28, 2026",
    badge: "Admissions",
    badgeColor: "bg-emerald-100 text-emerald-800",
    isNew: true,
    title: "Official Notification: Admissions Open for Academic Session 2026–27",
    department: "Admissions Directorate",
    description: "Online and on-campus application forms are now open for B.Sc Nursing, B.Pharm, Pharm.D, and Medical Science degree courses.",
    linkText: "Download Prospectus"
  },
  {
    id: "notice-2",
    date: "OCT 25, 2026",
    badge: "Clinical Rotations",
    badgeColor: "bg-blue-100 text-[#0C2D57]",
    isNew: true,
    title: "Clinical Hospital Posting Schedule – Tenkasi Multi-Specialty Hospital",
    department: "Institute of Nursing",
    description: "Clinical rotation batch allocations and supervised shift schedules for third and final-year nursing scholars have been officially published.",
    linkText: "View Schedule"
  },
  {
    id: "notice-3",
    date: "OCT 20, 2026",
    badge: "Academic",
    badgeColor: "bg-blue-100 text-blue-800",
    isNew: false,
    title: "The Tamil Nadu Dr. M.G.R. Medical University Semester Examination Circular",
    department: "Controller of Examinations",
    description: "Statutory university theory and practical examination timetables for Pharmacy and Medical Science degree curricula.",
    linkText: "Download Circular"
  },
  {
    id: "notice-4",
    date: "OCT 14, 2026",
    badge: "Conference",
    badgeColor: "bg-amber-100 text-amber-900",
    isNew: false,
    title: "National Pharmacy Week 2026 – Research Paper Submission Guidelines",
    department: "Institute of Pharmacy",
    description: "Faculty and postgraduate researchers are invited to submit scientific abstracts for the upcoming State Drug Safety & Formulation Symposium.",
    linkText: "Submission Guidelines"
  },
  {
    id: "notice-5",
    date: "OCT 08, 2026",
    badge: "Community Camp",
    badgeColor: "bg-teal-100 text-teal-800",
    isNew: false,
    title: "Free Rural Health & Diagnostic Screening Camp at Puliangudi",
    department: "Institute of Medical Science",
    description: "St. Mary's Medical College is hosting a free multi-parameter diagnostic camp covering cardiology, radiology, and diabetes profiling.",
    linkText: "Event Details"
  }
];

export const upcomingEvents = [
  {
    id: "event-1",
    title: "Annual Florence Nightingale Lamp Lighting & Dedication Ceremony",
    date: "November 14, 2026",
    time: "10:00 AM – 1:00 PM",
    venue: "St. Mary’s Central Auditorium, Puliangudi Campus",
    tag: "Nursing Tradition",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "event-2",
    title: "Pharma Fiesta & State Level Drug Formulation Symposium",
    date: "November 26, 2026",
    time: "9:30 AM – 4:30 PM",
    venue: "Central Instrumentation Facility (CIF), Pharmacy Block",
    tag: "Pharmacy Expo",
    image: "/pharmacy-hero.jpg"
  },
  {
    id: "event-3",
    title: "Medical Science Diagnostic & Radiology Technology Conclave",
    date: "December 02, 2026",
    time: "10:30 AM – 3:30 PM",
    venue: "Super-Specialty Clinical Diagnostics Wing",
    tag: "Medical Science",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
  }
];

// =========================================================================
// ST. MARY'S INSTITUTE OF NURSING - STATUTORY & STUDENT COMMITTEES
// =========================================================================
export const nursingCommittees = [
  {
    id: "anti-ragging",
    title: "Anti-Ragging Committee",
    tagline: "Statutory UGC & INC Compliance for 100% Ragging-Free Campus",
    description: "Strictly enforces a zero-tolerance policy towards ragging, harassment, or intimidation in accordance with Indian Nursing Council and Supreme Court directives. Ensures round-the-clock student safety across campus and residential hostels.",
    badge: "Statutory Council Mandate",
    color: "from-rose-500 to-red-600",
    lightBg: "bg-rose-50",
    border: "border-rose-200",
    textColor: "text-rose-900",
    members: [
      { name: "Dr. Xavier. A", designation: "Trustee", role: "Management Representative", year: "" },
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Chairperson", year: "" },
      { name: "Dr. M. Anbarasi", designation: "Vice Principal", role: "Faculty Convener", year: "" },
      { name: "Mr. Isaikiraj", designation: "Faculty Member", role: "Faculty Representative", year: "" },
      { name: "Miss. M. Anjaneyadevi", designation: "Nursing Tutor", role: "Faculty Representative", year: "" },
      { name: "Mr. Mohammed Ahshin. S", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Mugina. A", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Mahesh. M", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Aayisha Sithika. N", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Miss. Seetha Lakshmi. P", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Miss. Angel Epshiba. V", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" }
    ]
  },
  {
    id: "disciplinary",
    title: "Disciplinary Committee",
    tagline: "Upholding Professional Nursing Ethics, Code of Conduct & Clinical Integrity",
    description: "Monitors student academic discipline, clinical hospital uniform and decorum standards, attendance compliance, and adherence to Nightingale code of ethics.",
    badge: "Campus Governance",
    color: "from-[#0C2D57] to-[#1E3A8A]",
    lightBg: "bg-blue-50/70",
    border: "border-blue-200",
    textColor: "text-[#0C2D57]",
    members: [
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Chairperson", year: "" },
      { name: "Mrs. S. Jeyalakshmi", designation: "Nursing Tutor", role: "Faculty Convener", year: "" },
      { name: "Miss. Sathya", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Kayathri. S", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Monika. S", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Mr. Prakash. K.M", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Mr. Archa.S. Prasad", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Mr. Ajay. M", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" }
    ]
  },
  {
    id: "sports",
    title: "Sports Committee",
    tagline: "Promoting Physical Wellness, Athletic Excellence & Inter-Collegiate Competitions",
    description: "Organizes university athletic meets, sports days, indoor and outdoor tournaments, yoga sessions, and recreational sports leagues for holistic student well-being.",
    badge: "Athletics & Fitness",
    color: "from-emerald-600 to-teal-700",
    lightBg: "bg-emerald-50",
    border: "border-emerald-200",
    textColor: "text-emerald-900",
    members: [
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Patron", year: "" },
      { name: "Mr. T. Arun Aldrin", designation: "Sports Coordinator", role: "Staff In-Charge", year: "" },
      { name: "Mr. Mohammed Ahshin. S", designation: "III Year B.Sc Nursing", role: "Student Secretary", year: "III Year" },
      { name: "Mr. Vinoth. M", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Mr. Mohamed Jameer Jappar. K. J", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Mr. Aamos. A", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Mr. Arul Jebison. J", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Miss. Dhana Sakthi. M", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" }
    ]
  },
  {
    id: "religious-activity",
    title: "Religious Activity Committee",
    tagline: "Fostering Spiritual Growth, Moral Values & Interfaith Inclusivity",
    description: "Coordinates campus prayer fellowships, festive holiday celebrations, moral values orientation, and student pastoral counseling in an inclusive, supportive environment.",
    badge: "Spiritual & Cultural",
    color: "from-amber-500 to-orange-600",
    lightBg: "bg-amber-50",
    border: "border-amber-200",
    textColor: "text-amber-900",
    members: [
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Chairperson", year: "" },
      { name: "Dr. M. Anbarasi", designation: "Vice Principal", role: "Staff Convener", year: "" },
      { name: "Miss. Karthika. K", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Asline. A", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Madathi. P", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Sancia Banu. S.A", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Miss. Veranya. R", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Mr. Arsath. A.A", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" }
    ]
  },
  {
    id: "hostel",
    title: "Hostel Committee",
    tagline: "Ensuring Safe, Comfortable & Hygienic Campus Residential Life",
    description: "Oversees residential hostel administration, student room allotments, South Indian mess menu nutrition, 24/7 CCTV safety, RO drinking water, and quiet study hours.",
    badge: "Residential Welfare",
    color: "from-blue-600 to-cyan-700",
    lightBg: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-900",
    members: [
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Chief Warden", year: "" },
      { name: "Dr. M. Anbarasi", designation: "Vice Principal", role: "Deputy Chief Warden", year: "" },
      { name: "Miss. M. Anjaneyadevi", designation: "Nursing Tutor", role: "Residential Warden", year: "" },
      { name: "Mrs. Rajakani", designation: "Warden", role: "Hostel Warden", year: "" },
      { name: "Aneesh. K", designation: "III Year B.Sc Nursing", role: "Hostel Representative", year: "III Year" },
      { name: "Jerin Epinsiya. I", designation: "III Year B.Sc Nursing", role: "Hostel Representative", year: "III Year" },
      { name: "Jeslin Shershika. J", designation: "III Year B.Sc Nursing", role: "Hostel Representative", year: "III Year" },
      { name: "Jaisuva. R", designation: "II Year B.Sc Nursing", role: "Hostel Representative", year: "II Year" },
      { name: "Jino. I", designation: "II Year B.Sc Nursing", role: "Hostel Representative", year: "II Year" },
      { name: "Pravesha. T", designation: "II Year B.Sc Nursing", role: "Hostel Representative", year: "II Year" }
    ]
  },
  {
    id: "health",
    title: "Health Committee",
    tagline: "Safeguarding Student Health, Clinical Well-being & Emergency Care",
    description: "Conducts regular medical check-ups, annual vaccination drives, emergency clinical hospital referrals, psychological counseling, and occupational health guidance.",
    badge: "Healthcare & Wellness",
    color: "from-teal-600 to-emerald-700",
    lightBg: "bg-teal-50",
    border: "border-teal-200",
    textColor: "text-teal-900",
    members: [
      { name: "Dr. Sharmila Jones", designation: "Principal", role: "Chairperson", year: "" },
      { name: "Mrs. B. Sugashini", designation: "Associate Professor", role: "Health Officer", year: "" },
      { name: "Miss. Pavithra. M", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Selvapriya. K", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Shalima. S", designation: "III Year B.Sc Nursing", role: "Student Member", year: "III Year" },
      { name: "Miss. Malavika", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Mr. Ganesh. D", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" },
      { name: "Miss. Elakkiya. S", designation: "II Year B.Sc Nursing", role: "Student Member", year: "II Year" }
    ]
  }
];

// =========================================================================
// ST. MARY'S INSTITUTE OF NURSING - DISTINGUISHED FACULTY ROSTER
// =========================================================================
export const nursingFaculty = [
  {
    id: "fac-1",
    name: "Dr. M. Anbarasi",
    qualification: "M.Sc (N)., Ph.D(N).",
    designation: "Vice Principal",
    department: "Obstetrics and Gynaecology Nursing",
    category: "Senior Leadership",
    specialization: "High-Risk Pregnancy, Maternal Healthcare & Clinical Nursing Research"
  },
  {
    id: "fac-2",
    name: "Mrs. B. Sugashini",
    qualification: "M.Sc (N).",
    designation: "Associate Professor",
    department: "Medical Surgical Nursing",
    category: "Associate Professor",
    specialization: "Critical Care Nursing, Trauma Care & Cardiovascular Clinical Simulation"
  },
  {
    id: "fac-3",
    name: "Mrs. V. Sherin",
    qualification: "M.Sc (N).",
    designation: "Associate Professor",
    department: "Paediatric Nursing",
    category: "Associate Professor",
    specialization: "Neonatal Intensive Care (NICU) & Child Developmental Assessment"
  },
  {
    id: "fac-4",
    name: "Mrs. Fiona De Simon",
    qualification: "M.Sc (N).",
    designation: "Nursing Tutor",
    department: "Obstetrics and Gynaecology Nursing",
    category: "Nursing Tutor",
    specialization: "Labor Delivery Suite Protocol & Maternal Nutrition Management"
  },
  {
    id: "fac-5",
    name: "Mrs. S. Jeyalakshmi",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Nursing Foundation & Clinical Practice",
    category: "Nursing Tutor",
    specialization: "Foundation Nursing Arts, Bedside Procedure & Patient Safety"
  },
  {
    id: "fac-6",
    name: "Mrs. K. Karthika",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Community Health Nursing",
    category: "Nursing Tutor",
    specialization: "Epidemiological Outreach, Primary Healthcare & Immunization Drives"
  },
  {
    id: "fac-7",
    name: "Mrs. P. Bhavani",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Medical Surgical Nursing",
    category: "Nursing Tutor",
    specialization: "Post-Surgical Recovery Protocol & Clinical Bedside Training"
  },
  {
    id: "fac-8",
    name: "Ms. M. Anjaneyadevi",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Mental Health & Psychiatric Nursing",
    category: "Nursing Tutor",
    specialization: "Psychiatric Clinical Nursing, Mental Wellness & Counseling"
  },
  {
    id: "fac-9",
    name: "Mr. S. Sorimuthuayyanar",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Emergency & Disaster Nursing",
    category: "Nursing Tutor",
    specialization: "Emergency Trauma Protocol, Triage & BLS/ACLS Life Support"
  },
  {
    id: "fac-10",
    name: "Mrs. K. Thirumalaivadivu",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Child Health Nursing",
    category: "Nursing Tutor",
    specialization: "Paediatric Clinical Assessment & Childhood Infection Prevention"
  },
  {
    id: "fac-11",
    name: "Mrs. C. Shiyana Kathrwyn",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Nursing Research & Clinical Statistics",
    category: "Nursing Tutor",
    specialization: "Evidence-Based Clinical Practice & Hospital Nursing Audit"
  },
  {
    id: "fac-12",
    name: "Ms. A. Ranjani",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Nutrition & Dietetics in Nursing",
    category: "Nursing Tutor",
    specialization: "Therapeutic Clinical Nutrition, Patient Diet Planning & Metabolism"
  },
  {
    id: "fac-13",
    name: "Mrs. L. Mahalakshmi",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Pharmacology & Microbiology for Nurses",
    category: "Nursing Tutor",
    specialization: "Clinical Medication Administration, Sterile Techniques & Infection Control"
  },
  {
    id: "fac-14",
    name: "Mrs. S. Poornima",
    qualification: "B.Sc (N).",
    designation: "Nursing Tutor",
    department: "Community Health Nursing",
    category: "Nursing Tutor",
    specialization: "Primary Healthcare, Maternal-Child Welfare & Rural Field Postings"
  }
];

export const campusVideoTour = {
  title: "St. Mary’s Group of Institutions — Campus Tour",
  subtitle: "Chinthamani, Puliangudi Campus Walkthrough",
  youtubeUrl: "https://www.youtube.com/watch?v=vFRS5mNKiwE",
  embedUrl: "https://www.youtube.com/embed/vFRS5mNKiwE?autoplay=1&rel=0",
  backgroundImage: "/nursing-hero-v3.jpg"
};

export const studentTestimonials = [
  {
    id: "test-1",
    quote:
      "\"St. Mary's gave my healthcare career a strong clinical foundation. Supportive faculty, modern simulation laboratories, high-volume teaching hospital postings, and disciplined mentorship shaped me into a confident medical professional.\"",
    name: "Ananya Krishnan",
    initials: "AK",
    role: "B.Sc. Nursing Student, St. Mary’s Institute of Nursing",
    accentBg: "bg-rose-700"
  },
  {
    id: "test-2",
    quote:
      "\"Our pharmaceutical analysis and formulation labs make every practical session engaging and industry-relevant. Faculty mentors guide us through both university research projects and real hospital ward rounds.\"",
    name: "Karthik Subramanian",
    initials: "KS",
    role: "B.Pharm Student, St. Mary’s Institute of Pharmacy",
    accentBg: "bg-teal-700"
  },
  {
    id: "test-3",
    quote:
      "\"Hands-on exposure in the modular operation theatre, diagnostic imaging units, and intensive care postings built real clinical readiness well before graduation.\"",
    name: "Divya Bharathi M.",
    initials: "DB",
    role: "B.Sc. Medical Science Student, St. Mary’s Institute of Medical Science",
    accentBg: "bg-[#0C2D57]"
  }
];
