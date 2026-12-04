// Centralized Notification Store Configuration & Seed Data
// Single Source of Truth for Header Slider, Home Notice Board, College Pages & Admin Dashboard

export const INSTITUTION_CONFIG = {
  all: {
    id: 'all',
    label: 'All Institutions',
    shortLabel: 'Campus Wide',
    tabLabel: 'All Institutions',
    badgeClass: 'bg-slate-900 text-white border-slate-800',
    pillClass: 'bg-slate-100 text-slate-800 border-slate-200',
    accentColor: '#12161A'
  },
  nursing: {
    id: 'nursing',
    label: "St. Mary's Institute of Nursing",
    shortLabel: 'Nursing',
    tabLabel: 'Nursing',
    badgeClass: 'bg-[#0C2D57] text-white border-[#0C2D57]',
    pillClass: 'bg-blue-50 text-[#0C2D57] border-blue-200',
    accentColor: '#0C2D57'
  },
  pharmacy: {
    id: 'pharmacy',
    label: "St. Mary's Institute of Pharmacy",
    shortLabel: 'Pharmacy',
    tabLabel: 'Pharmacy',
    badgeClass: 'bg-emerald-700 text-white border-emerald-700',
    pillClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accentColor: '#047857'
  },
  'medical-sciences': {
    id: 'medical-sciences',
    label: "St. Mary's Institute of Medical Science",
    shortLabel: 'Medical Science',
    tabLabel: 'Medical Science',
    badgeClass: 'bg-indigo-700 text-white border-indigo-700',
    pillClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    accentColor: '#4338CA'
  }
};

export const NOTIFICATION_CATEGORIES = [
  'Admissions',
  'Examinations',
  'Clinical Rotations',
  'Events',
  'Statutory',
  'General'
];

export const CATEGORY_BADGE_STYLES = {
  Admissions: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
  Examinations: 'bg-blue-100 text-blue-800 border border-blue-200',
  'Clinical Rotations': 'bg-sky-100 text-[#0C2D57] border border-sky-200',
  Events: 'bg-amber-100 text-amber-900 border border-amber-200',
  Statutory: 'bg-rose-100 text-rose-800 border border-rose-200',
  General: 'bg-slate-100 text-slate-800 border border-slate-200'
};

export const PRIORITY_CONFIG = {
  urgent: {
    id: 'urgent',
    label: 'Urgent',
    rank: 3,
    badgeClass: 'bg-rose-600 text-white border-rose-600',
    cardBorderClass: 'border-l-4 border-l-rose-600 bg-rose-50/25'
  },
  important: {
    id: 'important',
    label: 'Important',
    rank: 2,
    badgeClass: 'bg-amber-500 text-slate-950 border-amber-500',
    cardBorderClass: 'border-l-4 border-l-amber-500 bg-amber-50/20'
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    rank: 1,
    badgeClass: 'bg-slate-200 text-slate-700 border-slate-300',
    cardBorderClass: ''
  }
};

export const ADMIN_ROLES = [
  {
    id: 'super-admin',
    name: 'Dr. Xavier (Super Admin)',
    roleTitle: 'Super Administrator',
    authorizedInstitution: 'all',
    canManageAll: true,
    passcode: 'admin2026',
    description: 'Manage circulars across all 3 institutions and campus-wide alerts.'
  },
  {
    id: 'nursing-admin',
    name: 'Dr. Sharmila Jones (Nursing Desk)',
    roleTitle: 'Nursing Administrator',
    authorizedInstitution: 'nursing',
    canManageAll: false,
    passcode: 'nursing2026',
    description: 'Manage Institute of Nursing notices and clinical postings.'
  },
  {
    id: 'pharmacy-admin',
    name: 'Pharmacy Academic Office',
    roleTitle: 'Pharmacy Administrator',
    authorizedInstitution: 'pharmacy',
    canManageAll: false,
    passcode: 'pharmacy2026',
    description: 'Manage Institute of Pharmacy circulars and lab schedules.'
  },
  {
    id: 'medical-admin',
    name: 'Medical Science Directorate',
    roleTitle: 'Medical Science Administrator',
    authorizedInstitution: 'medical-sciences',
    canManageAll: false,
    passcode: 'medical2026',
    description: 'Manage Institute of Medical Science circulars and updates.'
  }
];

export const FALLBACK_HEADER_ALERTS = [
  {
    id: 'fallback-1',
    institution: 'all',
    category: 'Admissions',
    priority: 'important',
    title: 'Admissions Open for Academic Session 2026–27 across Nursing, Pharmacy & Medical Science',
    description: 'Applications are invited for B.Sc. Nursing, B.Pharm, Pharm.D, and Medical Science programs at St. Mary’s Puliangudi Campus.',
    publishDate: '2026-11-01',
    expiryDate: '2027-08-31',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: false
  },
  {
    id: 'fallback-2',
    institution: 'nursing',
    category: 'Statutory',
    priority: 'normal',
    title: 'Approved by Govt. of Tamil Nadu (G.O. 225), INC New Delhi, TNC Chennai & TN Dr. M.G.R. Medical University',
    description: 'St. Mary’s Institute of Nursing operates under full statutory approvals with 1,200+ bed teaching hospital clinical postings.',
    publishDate: '2026-11-01',
    expiryDate: '2027-08-31',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: false
  }
];

export const initialNotifications = [
  {
    id: 'notif-2026-001',
    institution: 'all',
    category: 'Admissions',
    title: 'Official Notification: Admissions Open for Academic Session 2026–27',
    description:
      'Online and on-campus application forms are now open for B.Sc. Nursing, B.Pharm, Pharm.D, and Medical Sciences degree courses. Merit-cum-means scholarships and hostel seat allotments are processed daily from 8:30 AM to 5:00 PM at our Puliangudi Admission Directorate.',
    publishDate: '2026-11-28',
    expiryDate: '2027-06-30',
    priority: 'urgent',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    posterUrl: '/nursing-campus-building-wide.jpg',
    readMoreUrl: '/colleges/nursing/admissions',
    authorRole: 'Central Admissions Directorate',
    createdAt: '2026-11-28T09:00:00Z'
  },
  {
    id: 'notif-2026-002',
    institution: 'nursing',
    category: 'Clinical Rotations',
    title: 'Clinical Hospital Posting Schedule – Tenkasi Multi-Specialty Hospital',
    description:
      'Clinical rotation batch allocations, ward assignments (Medical-Surgical, ICU, OBG & Pediatrics), and supervised shift rosters for B.Sc. Nursing scholars have been officially published. Students must report in crisp clinical uniform with valid St. Mary’s ID badge.',
    publishDate: '2026-11-25',
    expiryDate: '2027-03-31',
    priority: 'important',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    posterUrl: '/gallery/nursing/st-marys-hospital-clinical-posting-rotations-radiology-ot.jpg',
    readMoreUrl: '/colleges/nursing/academics',
    authorRole: 'Principal’s Office – Nursing',
    createdAt: '2026-11-25T10:30:00Z'
  },
  {
    id: 'notif-2026-003',
    institution: 'nursing',
    category: 'Events',
    title: 'Annual Florence Nightingale Lamp Lighting & Dedication Ceremony',
    description:
      'The formal induction and Nightingale Pledge ceremony for incoming B.Sc. Nursing scholars will be held at the St. Mary’s Central Auditorium, Puliangudi Campus at 10:00 AM. Parents and statutory council guests are cordially invited.',
    publishDate: '2026-11-22',
    expiryDate: '2027-02-28',
    priority: 'important',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    posterUrl: '/gallery/nursing/st-marys-nursing-lamp-lighting-prayer-assembly-ceremony.jpg',
    readMoreUrl: '/colleges/nursing/gallery',
    authorRole: 'Student Cultural & Academic Committee',
    createdAt: '2026-11-22T08:15:00Z'
  },
  {
    id: 'notif-2026-004',
    institution: 'pharmacy',
    category: 'Events',
    title: 'Pharma Fiesta & State-Level Drug Formulation Symposium 2026',
    description:
      'Faculty, B.Pharm, and Pharm.D researchers are invited to submit scientific abstracts and formulation posters for the upcoming State Drug Safety, HPLC Analysis & Novel Drug Delivery Symposium hosted at the Central Instrumentation Facility (CIF).',
    publishDate: '2026-11-20',
    expiryDate: '2027-03-15',
    priority: 'normal',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    posterUrl: '/pharmacy-hero.jpg',
    readMoreUrl: '/colleges/pharmacy',
    authorRole: 'Institute of Pharmacy R&D Cell',
    createdAt: '2026-11-20T11:00:00Z'
  },
  {
    id: 'notif-2026-009',
    institution: 'medical-sciences',
    category: 'Events',
    title: 'Medical Science Diagnostic & Radiology Technology Conclave',
    description:
      'Hands-on technical workshop covering CT imaging protocols, emergency OT workflows, and clinical laboratory instrumentation at the St. Mary’s Super-Specialty Wing.',
    publishDate: '2026-12-05',
    expiryDate: '2027-03-31',
    priority: 'normal',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    posterUrl: '/health-sciences-hero-hd.jpg',
    readMoreUrl: '/colleges/allied-health',
    authorRole: 'Institute of Medical Science Faculty',
    createdAt: '2026-12-02T09:00:00Z'
  },
  {
    id: 'notif-2026-005',
    institution: 'medical-sciences',
    category: 'Examinations',
    title: 'TN Dr. M.G.R. Medical University Practical & Theory Examination Circular',
    description:
      'Statutory university theory timetables, internal assessment submission deadlines, and clinical practical examination batches for Medical Science degree curricula have been released. Collect hall tickets from the academic office 5 days prior.',
    publishDate: '2026-11-18',
    expiryDate: '2027-04-30',
    priority: 'urgent',
    status: 'published',
    showInHeaderSlider: true,
    showInNoticeBoard: true,
    readMoreUrl: '/colleges/allied-health',
    authorRole: 'Controller of Examinations',
    createdAt: '2026-11-18T14:20:00Z'
  },
  {
    id: 'notif-2026-006',
    institution: 'medical-sciences',
    category: 'General',
    title: 'Free Rural Health & Multi-Parameter Diagnostic Screening Camp at Puliangudi',
    description:
      'St. Mary’s Institute of Medical Science and St. Mary’s Maternity General Hospital are hosting a free community diagnostic camp covering cardiology ECG, radiology screening, and diabetes profiling for surrounding villages in Tenkasi District.',
    publishDate: '2026-11-15',
    expiryDate: '2027-02-20',
    priority: 'normal',
    status: 'published',
    showInHeaderSlider: false,
    showInNoticeBoard: true,
    readMoreUrl: '/colleges/allied-health',
    authorRole: 'Community Outreach Wing',
    createdAt: '2026-11-15T09:45:00Z'
  },
  {
    id: 'notif-2026-007',
    institution: 'nursing',
    category: 'Statutory',
    title: '100% Ragging-Free Campus & Anti-Ragging Affidavit Submission Notice',
    description:
      'As per Supreme Court of India and INC directives, all newly admitted and senior nursing students must complete their online anti-ragging undertaking and submit signed hard copies to the Anti-Ragging Committee Convener before semester commencement.',
    publishDate: '2026-11-10',
    expiryDate: '2027-05-30',
    priority: 'normal',
    status: 'published',
    showInHeaderSlider: false,
    showInNoticeBoard: true,
    readMoreUrl: '/colleges/nursing/committees',
    authorRole: 'Anti-Ragging Statutory Committee',
    createdAt: '2026-11-10T12:00:00Z'
  },
  {
    id: 'notif-2026-008',
    institution: 'pharmacy',
    category: 'Admissions',
    title: 'GPAT Coaching & Industrial Apprenticeship Orientation for B.Pharm Students',
    description:
      'Registration is open for the intensive GPAT 2027 preparation module and summer pharmaceutical manufacturing plant apprenticeships. Interested students should enroll at the Pharmacy Placement Cell.',
    publishDate: '2026-11-05',
    expiryDate: '2027-03-01',
    priority: 'normal',
    status: 'published',
    showInHeaderSlider: false,
    showInNoticeBoard: true,
    readMoreUrl: '/colleges/pharmacy',
    authorRole: 'Pharmacy Placement Directorate',
    createdAt: '2026-11-05T15:00:00Z'
  }
];

/**
 * Computes effective status by checking expiryDate against current date.
 */
export function getEffectiveStatus(notification, referenceDate = new Date()) {
  if (notification.status === 'draft') return 'draft';
  if (notification.status === 'expired') return 'expired';
  if (notification.expiryDate) {
    const expiry = new Date(notification.expiryDate + 'T23:59:59');
    if (!isNaN(expiry.getTime()) && referenceDate > expiry) {
      return 'expired';
    }
  }
  return 'published';
}

/**
 * Checks whether a notification was published within the last N days (default 14 days for "NEW" badge).
 */
export function isRecentNotification(publishDate, daysThreshold = 14) {
  if (!publishDate) return false;
  const pub = new Date(publishDate);
  if (isNaN(pub.getTime())) return false;
  const now = new Date();
  const diffDays = (now - pub) / (1000 * 60 * 60 * 24);
  return diffDays >= -2 && diffDays <= daysThreshold;
}

/**
 * Formats ISO date string "2026-11-28" into { month: "NOV", day: "28", year: "2026", full: "Nov 28, 2026" }
 */
export function formatNotificationDate(dateStr) {
  if (!dateStr) return { month: 'TBD', day: '--', year: '', full: 'Date TBD' };
  const date = new Date(dateStr + 'T00:00:00');
  if (isNaN(date.getTime())) {
    return { month: 'INFO', day: '--', year: '', full: dateStr };
  }
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = String(date.getDate()).padStart(2, '0');
  const year = String(date.getFullYear());
  const full = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  return { month, day, year, full };
}

/**
 * Sorts notifications by Priority (Urgent -> Important -> Normal) then publishDate descending.
 */
export function sortNotifications(list) {
  return [...list].sort((a, b) => {
    const rankA = PRIORITY_CONFIG[a.priority]?.rank || 1;
    const rankB = PRIORITY_CONFIG[b.priority]?.rank || 1;
    if (rankB !== rankA) return rankB - rankA;
    return new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime();
  });
}
