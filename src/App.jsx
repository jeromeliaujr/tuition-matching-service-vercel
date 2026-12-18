import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Eye,
  GraduationCap,
  Home,
  Info,
  Lock,
  MapPin,
  Menu,
  MessageSquare,
  MoreVertical,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Unlock,
  User,
  Users,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';

// ============================================================================
// EDITORIAL CONSTANTS & FILTER OPTIONS
// ============================================================================

const SUBJECT_FILTERS = [
  'Math',
  'Science',
  'English',
  'Humanities',
  'Languages',
  'Coding'
];

const REQUEST_LEVELS = [
  'Primary (PSLE)',
  'Lower Sec',
  'Upper Sec (O-Level)',
  'IP Stream',
  'JC (A-Level)',
  'IB Diploma'
];

const REQUEST_SUBJECTS = [
  'E-Math',
  'A-Math',
  'Physics',
  'Chemistry',
  'Biology',
  'Science',
  'English',
  'General Paper',
  'Economics',
  'Chinese',
  'Coding'
];

const PRESET_QUESTIONS = [
  'Are you available Sat 10am–12pm?',
  'Do you teach IP / IB syllabus and provide worksheets?',
  'Can we arrange an online 1st lesson first?'
];

const INITIAL_TUTORS = [
  {
    id: 't1',
    name: 'Ms. Rachel Tan',
    avatarInitials: 'RT',
    palette: { bg: '#E8EDF2', accent: '#16293E', hair: '#2B2118', skin: '#F2D5BF', shirt: '#1E3A54' },
    isExMoe: true,
    isVerified: true,
    gender: 'Female',
    rate: 85,
    experienceYears: 9,
    rating: 4.9,
    reviewCount: 28,
    modes: ['Home', 'Online'],
    areas: ['Bukit Timah', 'Bishan', 'Novena'],
    subjects: ['Math', 'Science'],
    levels: ['Upper Sec (O-Level)', 'IP Stream', 'JC (A-Level)'],
    fitTags: ['IP & O-Level Specialist', 'Own Exam Worksheets'],
    availability: ['Sat AM', 'Sun PM', 'Tue/Thu after 7pm'],
    teachingStyle: 'Structured & Exam-Focused',
    whatsapp: '+65 9182 4401',
    telegram: '@racheltan_edu',
    byosSlug: 'rachel-tan',
    bio: 'Former MOE Secondary & IP Mathematics teacher (Raffles Institution feeder track) specialising in turning conceptual gaps into clear examination frameworks.',
    credentialsList: [
      'PGDE (Secondary), National Institute of Education (NIE)',
      'Ex-MOE Mathematics Teacher • 5 yrs (2017–2022)',
      'B.Sc. (Hons) Applied Mathematics, NUS (First Class)',
      'A-Level: H2 Math A • O-Level: A-Math A1, E-Math A1'
    ],
    reviews: [
      {
        id: 'r101',
        author: 'Mrs. Eleanor Lim',
        roleTag: 'Verified Parent • Sec 4 IP A-Math',
        rating: 5,
        date: '2026-12-08',
        comment: 'Clear lesson roadmap from the first session. My daughter finally understands calculus applications instead of memorising steps.'
      },
      {
        id: 'r102',
        author: 'Jason Goh',
        roleTag: 'Verified Student • JC1 H2 Math',
        rating: 5,
        date: '2026-11-19',
        comment: 'Her curated topical drills mirror actual promo paper phrasing. Very calm when breaking down tough vectors questions.'
      },
      {
        id: 'r103',
        author: 'Mr. Kenneth Ong',
        roleTag: 'Verified Parent • Sec 3 Pure Chem & A-Math',
        rating: 5,
        date: '2026-10-03',
        comment: 'Punctual, transparent notes after every lesson, and gave realistic expectations ahead of weighted assessments.'
      }
    ]
  },
  {
    id: 't2',
    name: 'Mr. Daniel Koh',
    avatarInitials: 'DK',
    palette: { bg: '#EFEBE2', accent: '#1E4D57', hair: '#1F1B18', skin: '#E9C8B0', shirt: '#1E4D57' },
    isExMoe: false,
    isVerified: true,
    gender: 'Male',
    rate: 60,
    experienceYears: 5,
    rating: 4.8,
    reviewCount: 16,
    modes: ['Home', 'Online'],
    areas: ['Hougang', 'Serangoon', 'Tampines'],
    subjects: ['Math', 'Science', 'Coding'],
    levels: ['Primary (PSLE)', 'Lower Sec', 'Upper Sec (O-Level)'],
    fitTags: ['Patient & Foundational', 'Python & Math Olympiad'],
    availability: ['Wed/Fri 6–9pm', 'Sun AM'],
    teachingStyle: 'Patient & Foundational',
    whatsapp: '+65 9640 7723',
    telegram: '@danielkoh_sg',
    byosSlug: 'daniel-koh',
    bio: 'Full-time educator and NUS Computer Science graduate helping Primary & Secondary learners build durable problem-solving habits without burnout.',
    credentialsList: [
      'B.Comp. (Hons) Computer Science, NUS',
      'Full-Time Science & Math Tutor • 5 yrs',
      'A-Level: H2 Physics A, H2 Math A, H2 Computing A',
      'PSLE Score: 263 (Math A*, Science A*)'
    ],
    reviews: [
      {
        id: 'r201',
        author: 'Mdm. Chua',
        roleTag: 'Verified Parent • P6 Math & Science',
        rating: 5,
        date: '2026-12-02',
        comment: 'Patient with careless mistakes and explains open-ended Science answer keywords very clearly.'
      },
      {
        id: 'r202',
        author: 'Wei Ting',
        roleTag: 'Verified Parent • Sec 2 G3 Science',
        rating: 5,
        date: '2026-10-27',
        comment: 'Great rapport with my son. Weekly check-ins helped us track topic mastery ahead of EOY.'
      }
    ]
  },
  {
    id: 't3',
    name: 'Ms. Priya Nair',
    avatarInitials: 'PN',
    palette: { bg: '#F4EDE6', accent: '#6B4E37', hair: '#1B1411', skin: '#B98360', shirt: '#2E3B4E' },
    isExMoe: true,
    isVerified: true,
    gender: 'Female',
    rate: 95,
    experienceYears: 11,
    rating: 5.0,
    reviewCount: 22,
    modes: ['Online', 'Home'],
    areas: ['Holland Village', 'Clementi', 'Tanglin'],
    subjects: ['English', 'Humanities'],
    levels: ['IP Stream', 'JC (A-Level)', 'IB Diploma'],
    fitTags: ['Ex-MOE GP & English', 'Essay Line-Editing'],
    availability: ['Mon/Thu evenings', 'Sat PM'],
    teachingStyle: 'Critical Thinking & Essay Craft',
    whatsapp: '+65 8211 5539',
    telegram: '@priyanair_gp',
    byosSlug: 'priya-nair',
    bio: 'Former MOE JC General Paper and Literature lecturer guiding IB, IP, and A-Level students on structured argumentation and crisp academic prose.',
    credentialsList: [
      'M.A. English Literature, NTU / NIE',
      'Ex-MOE JC General Paper Lecturer • 6 yrs (2015–2021)',
      'IB Diploma Examiner Workshop (Extended Essay)',
      'A-Level: H2 Literature A, General Paper A'
    ],
    reviews: [
      {
        id: 'r301',
        author: 'Dr. H. Menon',
        roleTag: 'Verified Parent • IB Year 5 HL English',
        rating: 5,
        date: '2026-12-12',
        comment: 'Sharp line-by-line feedback. Worth every dollar for essay structure and analytical depth.'
      },
      {
        id: 'r302',
        author: 'Sophia L.',
        roleTag: 'Verified Student • JC2 General Paper',
        rating: 5,
        date: '2026-11-04',
        comment: 'Taught me how to frame Singapore-centric examples naturally without forcing statistics.'
      }
    ]
  },
  {
    id: 't4',
    name: 'Mr. Marcus Lim',
    avatarInitials: 'ML',
    palette: { bg: '#E6ECEE', accent: '#1E4D57', hair: '#201D1A', skin: '#EBCAB3', shirt: '#3B4C5E' },
    isExMoe: false,
    isVerified: true,
    gender: 'Male',
    rate: 50,
    experienceYears: 3,
    rating: 4.7,
    reviewCount: 9,
    modes: ['Online', 'Home'],
    areas: ['Bishan', 'Toa Payoh', 'Ang Mo Kio'],
    subjects: ['Languages', 'Humanities', 'English'],
    levels: ['Primary (PSLE)', 'Lower Sec', 'Upper Sec (O-Level)'],
    fitTags: ['Higher Chinese Oral', 'Bilingual Explanations'],
    availability: ['Tue/Fri 7pm', 'Sun 2–6pm'],
    teachingStyle: 'Conversational & Confidence-Building',
    whatsapp: '+65 9033 1284',
    telegram: '@marcuslim_hcl',
    byosSlug: 'marcus-lim',
    bio: 'SMU Economics scholar passionate about helping students enjoy Higher Chinese oral discussions, comprehension precision, and situational writing.',
    credentialsList: [
      'B.Sc. Economics (Year 4), SMU (Dean’s List)',
      'Higher Chinese Oral & Compo Tutor • 3 yrs',
      'O-Level: Higher Chinese A1, English A1, Social Studies A1'
    ],
    reviews: [
      {
        id: 'r401',
        author: 'Mrs. Grace Yeo',
        roleTag: 'Verified Parent • Sec 3 Higher Chinese',
        rating: 5,
        date: '2026-11-28',
        comment: 'My daughter no longer dreads oral practice. Very encouraging and shares practical current-affairs vocabulary.'
      }
    ]
  }
];

const INITIAL_REQUESTS = [
  {
    id: 'REQ-409',
    status: 'OPEN',
    parentName: 'Mrs. Michelle Wong',
    levels: ['Upper Sec (O-Level)', 'IP Stream'],
    subjects: ['A-Math', 'Chemistry'],
    mode: 'Home',
    location: 'Bukit Timah (Beauty World MRT)',
    minBudget: 75,
    maxBudget: 95,
    frequency: '1x / week • 2 hrs',
    startDate: 'Jan 2027 (Sat 10am)',
    tutorTier: 'Ex-MOE / Full-Time',
    genderPref: 'Female Preferred',
    urgency: 'Urgent (5d expiry)',
    specialNeeds: 'Needs patient pacing on organic chemistry mechanisms.',
    goals: 'Build early Sec 4 mastery ahead of Term 2 weighted assessments.',
    applicants: 4,
    postedAt: '18 mins ago'
  },
  {
    id: 'REQ-408',
    status: 'OPEN',
    parentName: 'Alex Tan (Student 17)',
    levels: ['JC (A-Level)'],
    subjects: ['General Paper', 'Economics'],
    mode: 'Online',
    location: 'Online',
    minBudget: 65,
    maxBudget: 90,
    frequency: '1x / week • 1.5 hrs',
    startDate: 'This Weekend',
    tutorTier: 'Any Verified',
    genderPref: 'No Preference',
    urgency: 'Standard (14d expiry)',
    specialNeeds: 'Prefers Google Docs live essay annotations.',
    goals: 'Sharpen evaluation paragraphs and Singapore case-study synthesis.',
    applicants: 3,
    postedAt: '2 hrs ago'
  },
  {
    id: 'REQ-407',
    status: 'FILLED',
    parentName: 'Mr. David Lau',
    levels: ['Primary (PSLE)'],
    subjects: ['Math', 'Science'],
    mode: 'Home',
    location: 'Hougang (Kovan MRT)',
    minBudget: 45,
    maxBudget: 60,
    frequency: '2x / week • 1.5 hrs',
    startDate: 'Started Dec 2026',
    tutorTier: 'Full-Time / Undergrad',
    genderPref: 'No Preference',
    urgency: 'Standard (14d expiry)',
    specialNeeds: 'Visual learner; prefers worked diagrams over long worksheets.',
    goals: 'Close P5 heuristics and Science open-ended gaps before P6.',
    applicants: 7,
    postedAt: 'Yesterday'
  }
];

const INITIAL_RELAY_QUESTIONS = [
  {
    id: '#Q101',
    fromLabel: 'Mrs. Michelle Wong',
    context: 'Sec 4 IP A-Math • REQ-409',
    tutorId: 't1',
    tutorName: 'Ms. Rachel Tan',
    question: 'Are you free Sat 10am–12pm near Beauty World MRT and do you provide IP worksheets?',
    status: 'PENDING',
    reply: '',
    sentAt: '12 mins ago',
    repliedAt: '',
    maskedDetected: false
  }
];

// ============================================================================
// UTILITY HELPERS (Pure, Deterministic, Zero Side Effects)
// ============================================================================

const sortReviewsNewestFirst = (reviews) =>
  [...reviews].sort((a, b) => b.date.localeCompare(a.date));

const toSlugHashtag = (str) =>
  `#${String(str).toLowerCase().replace(/[^a-z0-9]/g, '')}`;

const getChannelPostTime = (postedAt) => {
  if (postedAt === 'Just now') return '01:29';
  if (postedAt === '18 mins ago') return '01:11';
  if (postedAt === '2 hrs ago') return '23:29';
  if (postedAt === 'Yesterday') return '16:40';
  return '12:00';
};

// Automatically scrubs SG phone numbers, emails, and Telegram @handles before 1st Lesson is paid
const scrubContactInfo = (rawText) => {
  let maskedDetected = false;
  let cleaned = String(rawText);

  const phoneRegex = /(\+65[\s-]?)?[689]\d{3}[\s-]?\d{4}/g;
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const handleRegex = /(^|\s)@[a-zA-Z0-9_]{3,}/g;

  if (phoneRegex.test(cleaned)) {
    maskedDetected = true;
    cleaned = cleaned.replace(phoneRegex, '[number hidden]');
  }
  if (emailRegex.test(cleaned)) {
    maskedDetected = true;
    cleaned = cleaned.replace(emailRegex, '[email hidden]');
  }
  if (handleRegex.test(cleaned)) {
    maskedDetected = true;
    cleaned = cleaned.replace(handleRegex, '$1[@handle hidden]');
  }

  return { cleaned, maskedDetected };
};

// Editorial Illustrated Human Portrait SVG (Zero external network image dependencies)
function EditorialPortrait({ palette, name }) {
  const { bg, accent, hair, skin, shirt } = palette;
  return (
    <svg
      viewBox="0 0 80 80"
      role="img"
      aria-label={name}
      className="w-14 h-14 rounded-2xl flex-shrink-0 border border-[#16293E]/10"
    >
      <rect width="80" height="80" rx="16" fill={bg} />
      <circle cx="64" cy="18" r="10" fill={accent} fillOpacity="0.08" />
      <path d="M12 80 C14 58, 28 52, 40 52 C52 52, 66 58, 68 80 Z" fill={shirt} />
      <path d="M33 52 L40 62 L47 52 Z" fill="#FAF9F6" />
      <rect x="35" y="42" width="10" height="12" rx="4" fill={skin} />
      <ellipse cx="40" cy="30" rx="18" ry="18" fill={hair} />
      <ellipse cx="40" cy="33" rx="13.5" ry="15" fill={skin} />
      <path d="M26 30 C27 16, 53 16, 54 30 C51 22, 34 21, 26 30 Z" fill={hair} />
      <circle cx="35.2" cy="33" r="1.4" fill="#2A2420" />
      <circle cx="44.8" cy="33" r="1.4" fill="#2A2420" />
      <path d="M35.5 39.5 Q40 42.5 44.5 39.5" fill="none" stroke="#8C5A48" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

// ============================================================================
// MAIN UNIFIED PROTOTYPE APPLICATION
// ============================================================================

export default function App() {
  // Top-level Surface Switcher: 'website' | 'bot' | 'channel'
  const [surface, setSurface] = useState('website');
  // Unified website mode: 'family' (Find a Tutor) | 'tutor' (Teach)
  const [webMode, setWebMode] = useState('family');
  const [parentTab, setParentTab] = useState('browse'); // 'browse' | 'request' | 'bookings'
  const [tutorTab, setTutorTab] = useState('jobs'); // 'jobs' | 'profile'

  // Role & PDPA Age-Gate State
  const [userRole, setUserRole] = useState('parent'); // 'guest' | 'parent' | 'student13_17' | 'studentUnder13' | 'student18' | 'tutor'
  const [showRoleModal, setShowRoleModal] = useState(false);

  // Core Marketplace Data
  const [tutors, setTutors] = useState(INITIAL_TUTORS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [appliedJobIds, setAppliedJobIds] = useState(['REQ-408']);
  const [activeBooking, setActiveBooking] = useState(null);

  // Automated Relay Bot (@SGTutor_Bot)
  const [relayQuestions, setRelayQuestions] = useState(INITIAL_RELAY_QUESTIONS);
  const [botInput, setBotInput] = useState('');
  const [botReplyingTo, setBotReplyingTo] = useState(null);
  const [showBotMenu, setShowBotMenu] = useState(false);
  const [botSystemLog, setBotSystemLog] = useState([]);

  // Native Telegram Broadcast Channel (@SGTutor_Jobs)
  const [channelSearchOpen, setChannelSearchOpen] = useState(false);
  const [channelSearchQuery, setChannelSearchQuery] = useState('');
  const [channelMuted, setChannelMuted] = useState(false);

  // Family Directory Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [exMoeOnly, setExMoeOnly] = useState(false);
  const [maxRate, setMaxRate] = useState(120);
  const [genderFilter, setGenderFilter] = useState('Any');
  const [modeFilter, setModeFilter] = useState('Any');
  const [showRefineModal, setShowRefineModal] = useState(false);

  // Tutor Profile, Reviews & Custom Request Drafts
  const [profileTutorId, setProfileTutorId] = useState(null);
  const [reviewDraft, setReviewDraft] = useState({ rating: 5, roleTag: 'Verified Parent', subject: 'A-Math', comment: '' });

  // Custom Request Form State
  const [reqLevels, setReqLevels] = useState(['Upper Sec (O-Level)']);
  const [reqSubjects, setReqSubjects] = useState(['A-Math']);
  const [reqMode, setReqMode] = useState('Home');
  const [reqLocation, setReqLocation] = useState('Bishan / Marymount MRT');
  const [reqMinBudget, setReqMinBudget] = useState(65);
  const [reqMaxBudget, setReqMaxBudget] = useState(90);
  const [reqFrequency, setReqFrequency] = useState('1x / week • 2 hrs');
  const [reqStartDate, setReqStartDate] = useState('Next Week (Sat AM)');
  const [reqTutorTier, setReqTutorTier] = useState('Ex-MOE / Full-Time');
  const [reqGenderPref, setReqGenderPref] = useState('No Preference');
  const [reqUrgency, setReqUrgency] = useState('Standard (14d expiry)');
  const [reqSpecialNeeds, setReqSpecialNeeds] = useState('');
  const [reqGoals, setReqGoals] = useState('');

  // Active Modals & Bottom Sheets
  const [detailsJob, setDetailsJob] = useState(null);
  const [askModalContext, setAskModalContext] = useState(null);
  const [askQuestionText, setAskQuestionText] = useState('');
  const [bookingTutor, setBookingTutor] = useState(null);
  const [bookingSlot, setBookingSlot] = useState('Sat 10:00 AM – 12:00 PM');
  const [bookingMode, setBookingMode] = useState('Home');
  const [paymentMethod, setPaymentMethod] = useState('PayNow');
  const [parentApprovedHome, setParentApprovedHome] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [issueReason, setIssueReason] = useState('Tutor No-Show');

  // Tutor Self-Profile Sync Controls
  const [newCredentialInput, setNewCredentialInput] = useState('');
  const [singpassVerified, setSingpassVerified] = useState(true);

  // Floating Toast Feedback
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'navy') => {
    setToast({ message, tone, id: Date.now() });
    window.clearTimeout(window.__sgTutorToastTimer);
    window.__sgTutorToastTimer = window.setTimeout(() => setToast(null), 4200);
  };

  // ============================================================================
  // DERIVED & MEMOIZED SELECTORS
  // ============================================================================

  const profileTutor = useMemo(
    () => tutors.find((t) => t.id === profileTutorId) || null,
    [tutors, profileTutorId]
  );

  const myTutorProfile = useMemo(
    () => tutors.find((t) => t.id === 't1') || tutors[0],
    [tutors]
  );

  const filteredTutors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tutors.filter((t) => {
      if (exMoeOnly && !t.isExMoe) return false;
      if (t.rate > maxRate) return false;
      if (genderFilter !== 'Any' && t.gender !== genderFilter) return false;
      if (modeFilter !== 'Any' && !t.modes.includes(modeFilter)) return false;
      if (selectedSubjects.length > 0) {
        const hasAnySubject = selectedSubjects.some((subj) => t.subjects.includes(subj));
        if (!hasAnySubject) return false;
      }
      if (q) {
        const hay = [
          t.name,
          t.bio,
          t.teachingStyle,
          ...t.subjects,
          ...t.levels,
          ...t.areas,
          ...t.credentialsList
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tutors, searchQuery, selectedSubjects, exMoeOnly, maxRate, genderFilter, modeFilter]);

  const activeRefineCount = useMemo(() => {
    let count = 0;
    if (maxRate < 120) count += 1;
    if (genderFilter !== 'Any') count += 1;
    if (modeFilter !== 'Any') count += 1;
    if (exMoeOnly) count += 1;
    return count;
  }, [maxRate, genderFilter, modeFilter, exMoeOnly]);

  const pendingBotCount = useMemo(
    () => relayQuestions.filter((q) => q.status === 'PENDING').length,
    [relayQuestions]
  );

  const openJobsCount = useMemo(
    () => requests.filter((r) => r.status === 'OPEN').length,
    [requests]
  );

  const filteredChannelPosts = useMemo(() => {
    const q = channelSearchQuery.trim().toLowerCase().replace(/^#/, '');
    if (!q) return requests;
    const qNorm = q.replace(/[^a-z0-9]/g, '');
    return requests.filter((r) => {
      const haystack = [
        r.id,
        r.status,
        r.mode,
        r.location,
        r.tutorTier,
        r.genderPref,
        r.urgency,
        ...r.subjects,
        ...r.levels
      ]
        .join(' ')
        .toLowerCase();
      const normalizedHay = haystack.replace(/[^a-z0-9]/g, '');
      return haystack.includes(q) || (qNorm && normalizedHay.includes(qNorm));
    });
  }, [requests, channelSearchQuery]);

  // ============================================================================
  // INTERACTIVE MARKETPLACE HANDLERS
  // ============================================================================

  const handleSwitchWebMode = (nextMode) => {
    setWebMode(nextMode);
    if (nextMode === 'tutor') {
      setUserRole('tutor');
    } else if (userRole === 'tutor') {
      setUserRole('parent');
    }
  };

  const toggleMultiItem = (list, setter, item) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const handleCopyText = async (text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      showToast(`Copied ${label} to clipboard.`, 'teal');
    } catch {
      showToast(`${label}: ${text}`, 'navy');
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!profileTutor || !reviewDraft.comment.trim()) return;
    const newReview = {
      id: `r-${Date.now()}`,
      author: userRole === 'student13_17' || userRole === 'student18' ? 'Verified Student' : 'Mrs. Tan',
      roleTag: `${reviewDraft.roleTag} • ${reviewDraft.subject}`,
      rating: Number(reviewDraft.rating),
      date: '2026-12-19',
      comment: reviewDraft.comment.trim()
    };
    setTutors((prev) =>
      prev.map((t) => {
        if (t.id !== profileTutor.id) return t;
        const updatedReviews = sortReviewsNewestFirst([newReview, ...t.reviews]);
        const avg = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
        return {
          ...t,
          reviews: updatedReviews,
          reviewCount: t.reviewCount + 1,
          rating: Number(avg.toFixed(1))
        };
      })
    );
    setReviewDraft((prev) => ({ ...prev, comment: '' }));
    showToast('Review posted! Shown first in newest-to-oldest order.', 'teal');
  };

  const handleOpenAskModal = (payload) => {
    if (userRole === 'studentUnder13') {
      setShowRoleModal(true);
      showToast('Under-13 students need a parent account to message tutors.', 'amber');
      return;
    }
    setAskModalContext(payload);
    setAskQuestionText('');
  };

  const handleSendRelayQuestion = (e) => {
    e.preventDefault();
    if (!askModalContext || !askQuestionText.trim()) return;
    const nextNum = 101 + relayQuestions.length;
    const ticketId = `#Q${nextNum}`;
    const { cleaned, maskedDetected } = scrubContactInfo(askQuestionText.trim());
    const newTicket = {
      id: ticketId,
      fromLabel:
        askModalContext.fromLabel ||
        (userRole === 'student13_17'
          ? 'Independent Student (13–17)'
          : userRole === 'student18'
          ? 'Adult Student (18+)'
          : 'Mrs. Lin (Parent)'),
      context: askModalContext.context,
      tutorId: askModalContext.tutorId,
      tutorName: askModalContext.tutorName,
      question: cleaned,
      status: 'PENDING',
      reply: '',
      sentAt: 'Just now',
      repliedAt: '',
      maskedDetected
    };
    setRelayQuestions((prev) => [newTicket, ...prev]);
    setAskModalContext(null);
    setAskQuestionText('');
    showToast(
      maskedDetected
        ? `Sent ${ticketId} to @SGTutor_Bot (contact info auto-masked!).`
        : `Sent ${ticketId} to @SGTutor_Bot — switch to tab 2 to reply!`,
      maskedDetected ? 'amber' : 'teal'
    );
  };

  const handleBotReply = (ticketId, presetReply = null) => {
    const rawReply = presetReply !== null ? presetReply : botInput.trim();
    if (!rawReply) return;

    const { cleaned, maskedDetected } = scrubContactInfo(rawReply);

    setRelayQuestions((prev) =>
      prev.map((q) =>
        q.id === ticketId
          ? {
              ...q,
              status: 'ANSWERED',
              reply: cleaned,
              repliedAt: 'Just now',
              maskedDetected: q.maskedDetected || maskedDetected
            }
          : q
      )
    );
    setBotInput('');
    if (botReplyingTo === ticketId) {
      setBotReplyingTo(null);
    }
    showToast(
      maskedDetected
        ? `Reply delivered to parent for ${ticketId} (contact details auto-masked).`
        : `Reply for ${ticketId} relayed instantly to parent via Email/WhatsApp link!`,
      maskedDetected ? 'amber' : 'teal'
    );
  };

  const handleBotCommand = (cmd) => {
    setShowBotMenu(false);
    if (cmd === '/jobs') {
      setSurface('channel');
      return;
    }
    if (cmd === '/site') {
      setSurface('website');
      handleSwitchWebMode('tutor');
      setTutorTab('jobs');
      return;
    }
    const ts = '01:29';
    let replyText = '';
    if (cmd === '/pending') {
      const pending = relayQuestions.filter((q) => q.status === 'PENDING');
      replyText =
        pending.length > 0
          ? `You have ${pending.length} unanswered question(s): ${pending
              .map((q) => q.id)
              .join(', ')}. Tap an inline button above or hit Reply to answer.`
          : 'All caught up! Zero pending #Q questions right now.';
    } else if (cmd === '/bookings') {
      replyText = activeBooking
        ? `Latest paid match (${activeBooking.id}): ${activeBooking.parentName}\nWhatsApp: ${activeBooking.parentWhatsapp}\nTelegram: ${activeBooking.parentTelegram}`
        : 'No paid bookings unlocked yet. Once a parent pays the 1st Lesson on sg.tutor, their direct WhatsApp & Telegram will drop in here.';
    } else {
      replyText =
        'Available commands:\n/pending — Check unanswered #Q questions\n/bookings — View unlocked paid contacts\n/jobs — Open @SGTutor_Jobs channel\n/site — Open sg.tutor website';
    }
    setBotSystemLog((prev) => [
      ...prev,
      { id: `sys-${Date.now()}-u`, from: 'user', text: cmd, time: ts },
      { id: `sys-${Date.now()}-b`, from: 'bot', text: replyText, time: ts }
    ]);
  };

  const handleBotComposerSubmit = (e) => {
    e.preventDefault();
    const text = botInput.trim();
    if (!text) return;

    if (text.startsWith('/')) {
      handleBotCommand(text.split(' ')[0].toLowerCase());
      setBotInput('');
      return;
    }

    const targetId =
      botReplyingTo || relayQuestions.find((q) => q.status === 'PENDING')?.id;
    if (!targetId) {
      setBotSystemLog((prev) => [
        ...prev,
        { id: `sys-${Date.now()}-u`, from: 'user', text, time: '01:29' },
        {
          id: `sys-${Date.now()}-b`,
          from: 'bot',
          text: 'No pending #Q questions right now. New parent questions will appear here automatically — tap Menu for commands.',
          time: '01:29'
        }
      ]);
      setBotInput('');
      return;
    }
    handleBotReply(targetId, text);
  };

  const handlePublishRequest = (e) => {
    e.preventDefault();
    if (userRole === 'studentUnder13') {
      setShowRoleModal(true);
      showToast('Under-13 students need a parent account to post a tuition request.', 'amber');
      return;
    }
    if (reqLevels.length === 0 || reqSubjects.length === 0) {
      showToast('Select at least one level and one subject.', 'amber');
      return;
    }
    const nextId = `REQ-${410 + requests.length}`;
    const newReq = {
      id: nextId,
      status: 'OPEN',
      parentName:
        userRole === 'student13_17'
          ? 'Student (13–17)'
          : userRole === 'student18'
          ? 'Adult Student (18+)'
          : 'Mrs. Lin (Parent)',
      levels: [...reqLevels],
      subjects: [...reqSubjects],
      mode: reqMode,
      location: reqMode === 'Online' ? 'Online' : reqLocation.trim() || 'Central SG',
      minBudget: Number(reqMinBudget) || 50,
      maxBudget: Number(reqMaxBudget) || 85,
      frequency: reqFrequency,
      startDate: reqStartDate,
      tutorTier: reqTutorTier,
      genderPref: reqGenderPref,
      urgency: reqUrgency,
      specialNeeds: reqSpecialNeeds.trim() || 'None specified',
      goals: reqGoals.trim() || 'Build syllabus mastery and exam confidence.',
      applicants: 0,
      postedAt: 'Just now'
    };
    setRequests((prev) => [newReq, ...prev]);
    setParentTab('bookings');
    showToast(`Published ${nextId} live to Tutor Jobs & @SGTutor_Jobs!`, 'teal');
  };

  const handleApplyJob = (jobId) => {
    if (appliedJobIds.includes(jobId)) return;
    setAppliedJobIds((prev) => [...prev, jobId]);
    setRequests((prev) =>
      prev.map((r) => (r.id === jobId ? { ...r, applicants: r.applicants + 1 } : r))
    );
    showToast(`1-Tap Application sent for ${jobId}!`, 'teal');
  };

  const handleOpenBooking = (tutor) => {
    if (userRole === 'studentUnder13') {
      setShowRoleModal(true);
      showToast('Under-13 learners must book through a Parent account (PDPA).', 'amber');
      return;
    }
    setBookingTutor(tutor);
    setBookingMode(tutor.modes[0] || 'Home');
    setParentApprovedHome(false);
    setProfileTutorId(null);
  };

  const handleConfirmBookingPayment = (e) => {
    e.preventDefault();
    if (!bookingTutor) return;
    if (userRole === 'student13_17' && bookingMode === 'Home' && !parentApprovedHome) {
      showToast('Please send/confirm the Parental Home-Visit Approval first.', 'amber');
      return;
    }
    const total = bookingTutor.rate * 2;
    const bookingId = `BK-${202 + Math.floor(total % 90)}`;
    setActiveBooking({
      id: bookingId,
      tutorId: bookingTutor.id,
      tutorName: bookingTutor.name,
      tutorWhatsapp: bookingTutor.whatsapp,
      tutorTelegram: bookingTutor.telegram,
      parentName: userRole === 'student13_17' ? 'Student (Parent-Approved)' : 'Mrs. Lin',
      parentWhatsapp: '+65 9876 5432',
      parentTelegram: '@mrslin_sg',
      slot: bookingSlot,
      mode: bookingMode,
      method: paymentMethod,
      total,
      status: 'HELD'
    });

    setRequests((prev) => {
      const openIdx = prev.findIndex((r) => r.status === 'OPEN');
      if (openIdx === -1) return prev;
      return prev.map((r, idx) => (idx === openIdx ? { ...r, status: 'FILLED' } : r));
    });

    setBookingTutor(null);
    setParentTab('bookings');
    showToast(
      `Paid S$${total} via ${paymentMethod}! Contacts unlocked & @SGTutor_Jobs edited to [FILLED].`,
      'teal'
    );
  };

  const handleReleaseBookingPayout = () => {
    if (!activeBooking) return;
    setActiveBooking((prev) => (prev ? { ...prev, status: 'RELEASED' } : null));
    showToast('24h check-in confirmed! Payout scheduled to tutor bank account.', 'teal');
  };

  const handleSubmitIssue = (e) => {
    e.preventDefault();
    if (!activeBooking) return;
    setActiveBooking((prev) => (prev ? { ...prev, status: 'DISPUTED', issueReason } : null));
    setShowIssueModal(false);
    showToast(`Payout paused (${issueReason}). Our team will review relay logs.`, 'amber');
  };

  const handleToggleMyExMoe = () => {
    setTutors((prev) =>
      prev.map((t) => (t.id === 't1' ? { ...t, isExMoe: !t.isExMoe } : t))
    );
    showToast('Updated Ex-MOE badge — synced live to Parent Directory!', 'teal');
  };

  const handleAddMyCredential = (e) => {
    e.preventDefault();
    if (!newCredentialInput.trim()) return;
    const item = newCredentialInput.trim();
    setTutors((prev) =>
      prev.map((t) =>
        t.id === 't1' ? { ...t, credentialsList: [item, ...t.credentialsList] } : t
      )
    );
    setNewCredentialInput('');
    showToast('Achievement added — now shown first on your Directory card!', 'teal');
  };

  const roleBadgeLabel =
    userRole === 'parent'
      ? 'Parent'
      : userRole === 'student13_17'
      ? 'Student 13–17'
      : userRole === 'studentUnder13'
      ? 'Under 13'
      : userRole === 'student18'
      ? 'Student 18+'
      : userRole === 'tutor'
      ? 'Tutor'
      : 'Guest';

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#ECE9E1] text-[#16293E] font-sans flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-serif { font-family: 'Fraunces', Georgia, serif; }
        .font-sans { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        .tabular-nums { font-variant-numeric: tabular-nums; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Top Surface Switcher Bar (Simulator Navigation Only) */}
      <header className="sticky top-0 z-30 bg-[#16293E] text-[#FAF9F6] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-serif text-base font-bold tracking-tight text-[#E5D3B3]">
              sg.tutor
            </span>
          </div>

          <nav className="flex items-center gap-1 bg-white/10 p-1 rounded-xl" aria-label="Surface Switcher">
            <button
              type="button"
              onClick={() => setSurface('website')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                surface === 'website'
                  ? 'bg-[#FAF9F6] text-[#16293E] shadow-xs'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              1. Web App
            </button>
            <button
              type="button"
              onClick={() => setSurface('bot')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                surface === 'bot'
                  ? 'bg-[#FAF9F6] text-[#16293E] shadow-xs'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <span>2. Tutor Bot</span>
              {pendingBotCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] leading-none rounded-full bg-[#B08D57] text-white tabular-nums">
                  {pendingBotCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSurface('channel')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                surface === 'channel'
                  ? 'bg-[#FAF9F6] text-[#16293E] shadow-xs'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <span>3. Job Channel</span>
              <span className="px-1.5 py-0.5 text-[10px] leading-none rounded-full bg-[#1E4D57] text-white tabular-nums">
                {openJobsCount}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Preview Workspace (Phone centered strictly across mobile, tablet & desktop) */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-0 sm:px-6 py-0 sm:py-6 flex flex-col items-center lg:grid lg:grid-cols-[minmax(0,1fr)_410px_minmax(0,1fr)] lg:items-start gap-6">
        {/* Balanced Left Spacer on Desktop so the Phone stays in the exact center */}
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Mobile-First Device Frame */}
        <section className="w-full sm:w-[410px] mx-auto sm:rounded-[30px] sm:border-[6px] sm:border-[#16293E] sm:shadow-2xl bg-[#FAF9F6] flex flex-col overflow-hidden min-h-[calc(100vh-56px)] sm:min-h-0 sm:h-[760px] relative">
          {/* ================================================================= */}
          {/* SURFACE 1: UNIFIED sg.tutor WEBSITE (Parent/Student + Tutor)      */}
          {/* ================================================================= */}
          {surface === 'website' && (
            <div className="flex-1 flex flex-col min-h-0 bg-[#FAF9F6]">
              {/* Website Header with Find a Tutor / Teach Toggle */}
              <div className="bg-white border-b border-[#16293E]/10 px-4 py-3 flex-shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleSwitchWebMode('family');
                      setParentTab('browse');
                    }}
                    className="font-serif text-xl font-bold tracking-tight text-[#16293E] cursor-pointer"
                  >
                    sg.tutor
                  </button>

                  <div className="flex items-center gap-1.5">
                    <div className="bg-[#F2EFE8] p-0.5 rounded-lg flex items-center text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => handleSwitchWebMode('family')}
                        className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          webMode === 'family'
                            ? 'bg-[#16293E] text-white'
                            : 'text-[#4F5D6B] hover:text-[#16293E]'
                        }`}
                      >
                        Find a Tutor
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchWebMode('tutor')}
                        className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          webMode === 'tutor'
                            ? 'bg-[#16293E] text-white'
                            : 'text-[#4F5D6B] hover:text-[#16293E]'
                        }`}
                      >
                        Teach
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowRoleModal(true)}
                      className="px-2 py-1.5 rounded-lg border border-[#16293E]/15 text-[10.5px] font-semibold text-[#16293E] hover:bg-[#FAF9F6] flex items-center gap-1 cursor-pointer"
                      title="Switch role / PDPA age check"
                    >
                      <User className="w-3 h-3" />
                      <span className="hidden xs:inline">{roleBadgeLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Contextual Sub-Navigation */}
                {webMode === 'family' ? (
                  <div className="flex items-center gap-1 mt-2.5 border-t border-[#16293E]/6 pt-2">
                    {[
                      { id: 'browse', label: 'Browse Tutors', icon: Search },
                      { id: 'request', label: 'Post Request', icon: Plus },
                      {
                        id: 'bookings',
                        label: `Bookings & Q&A${relayQuestions.length ? ` (${relayQuestions.length})` : ''}`,
                        icon: Calendar
                      }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = parentTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setParentTab(tab.id)}
                          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#16293E]/8 text-[#16293E]'
                              : 'text-[#5C6670] hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <Icon className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center gap-1 mt-2.5 border-t border-[#16293E]/6 pt-2">
                    {[
                      { id: 'jobs', label: `Open Jobs (${openJobsCount})`, icon: Briefcase },
                      { id: 'profile', label: 'My Profile & Certs', icon: Award }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = tutorTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setTutorTab(tab.id)}
                          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#16293E]/8 text-[#16293E]'
                              : 'text-[#5C6670] hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Scrollable Website Body */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {/* ---------- FAMILY: BROWSE DIRECTORY ---------- */}
                {webMode === 'family' && parentTab === 'browse' && (
                  <>
                    <div className="space-y-1">
                      <h1 className="font-serif text-[21px] leading-tight font-bold text-[#16293E]">
                        Verified Singapore Tutors
                      </h1>
                      <p className="text-xs text-[#5C6670]">
                        Zero sign-up to browse • OpenCerts &amp; Ex-MOE checked • 24h 1st Lesson hold
                      </p>
                    </div>

                    {/* Search + Refine */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 relative">
                        <Search className="w-3.5 h-3.5 text-[#7A8694] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search name, subject, MRT, IP/IB..."
                          className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#16293E]/15 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#16293E]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowRefineModal(true)}
                        className="px-3 py-2 rounded-xl bg-white border border-[#16293E]/15 text-xs font-semibold text-[#16293E] flex items-center gap-1.5 cursor-pointer hover:bg-[#F5F2EB] flex-shrink-0"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Refine</span>
                        {activeRefineCount > 0 && (
                          <span className="w-4 h-4 rounded-full bg-[#B08D57] text-white text-[10px] flex items-center justify-center tabular-nums">
                            {activeRefineCount}
                          </span>
                        )}
                      </button>
                    </div>

                    {/* Quick Filter Chips */}
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                      <button
                        type="button"
                        onClick={() => setExMoeOnly((v) => !v)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap cursor-pointer transition-colors ${
                          exMoeOnly
                            ? 'bg-[#16293E] text-[#E5D3B3] border-[#16293E]'
                            : 'bg-[#F7F1E5] text-[#7D5E2A] border-[#B08D57]/35 hover:bg-[#EFE4CE]'
                        }`}
                      >
                        Ex-MOE Only
                      </button>
                      {SUBJECT_FILTERS.map((subj) => {
                        const selected = selectedSubjects.includes(subj);
                        return (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => toggleMultiItem(selectedSubjects, setSelectedSubjects, subj)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border whitespace-nowrap cursor-pointer transition-colors ${
                              selected
                                ? 'bg-[#16293E] text-white border-[#16293E]'
                                : 'bg-white text-[#3F4A56] border-[#16293E]/15 hover:bg-[#F5F2EB]'
                            }`}
                          >
                            {subj}
                          </button>
                        );
                      })}
                    </div>

                    {/* Result Count */}
                    <div className="flex items-center justify-between text-[11px] text-[#5C6670]">
                      <span>
                        Showing <strong className="text-[#16293E]">{filteredTutors.length}</strong>{' '}
                        verified tutor(s)
                      </span>
                      {(selectedSubjects.length > 0 || activeRefineCount > 0 || searchQuery) && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSubjects([]);
                            setExMoeOnly(false);
                            setMaxRate(120);
                            setGenderFilter('Any');
                            setModeFilter('Any');
                            setSearchQuery('');
                          }}
                          className="font-semibold text-[#1E4D57] hover:underline cursor-pointer"
                        >
                          Reset filters
                        </button>
                      )}
                    </div>

                    {/* Tutor Cards */}
                    <div className="space-y-3.5">
                      {filteredTutors.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-[#16293E]/12 p-6 text-center space-y-2">
                          <p className="text-sm font-semibold text-[#16293E]">
                            No tutors match those filters
                          </p>
                          <p className="text-xs text-[#5C6670]">
                            Broadcast your exact requirements so verified tutors apply directly.
                          </p>
                          <button
                            type="button"
                            onClick={() => setParentTab('request')}
                            className="mt-1 px-4 py-2 rounded-xl bg-[#16293E] text-white text-xs font-semibold cursor-pointer"
                          >
                            Post a Custom Request
                          </button>
                        </div>
                      ) : (
                        filteredTutors.map((tutor) => (
                          <article
                            key={tutor.id}
                            className="bg-white rounded-2xl border border-[#16293E]/12 p-4 space-y-3 hover:border-[#16293E]/25 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <EditorialPortrait palette={tutor.palette} name={tutor.name} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <h2 className="text-[15px] font-bold text-[#16293E] leading-snug">
                                    {tutor.name}
                                  </h2>
                                  <div className="text-right flex-shrink-0">
                                    <p className="text-[15px] font-bold text-[#16293E] tabular-nums leading-none">
                                      S${tutor.rate}
                                      <span className="text-[10.5px] font-medium text-[#5C6670]">
                                        /hr
                                      </span>
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center flex-nowrap gap-1.5 mt-1 overflow-hidden">
                                  {tutor.isExMoe && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16293E] text-[#E5D3B3] text-[10px] font-semibold whitespace-nowrap flex-shrink-0">
                                      <Award className="w-2.5 h-2.5" />
                                      Ex-MOE
                                    </span>
                                  )}
                                  {tutor.isVerified && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F7F1E5] border border-[#B08D57]/35 text-[#7D5E2A] text-[10px] font-semibold whitespace-nowrap flex-shrink-0">
                                      <ShieldCheck className="w-2.5 h-2.5" />
                                      Verified
                                    </span>
                                  )}
                                </div>

                                <p className="text-[11.5px] text-[#3F4A56] mt-1.5 leading-snug">
                                  {tutor.credentialsList[0]}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#5C6670] pt-2 border-t border-[#16293E]/8">
                              <span className="inline-flex items-center gap-1 font-semibold text-[#16293E] tabular-nums">
                                <Star className="w-3 h-3 fill-[#B08D57] text-[#B08D57]" />
                                {tutor.rating.toFixed(1)} ({tutor.reviewCount})
                              </span>
                              <span>{tutor.experienceYears} yrs exp.</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {tutor.modes.includes('Online') ? `${tutor.areas[0]} / Online` : tutor.areas[0]}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              <span className="px-2 py-0.5 rounded-md bg-[#FAF9F6] border border-[#16293E]/10 text-[10.5px] font-medium text-[#3F4A56]">
                                {tutor.teachingStyle}
                              </span>
                              {tutor.availability.slice(0, 2).map((slot) => (
                                <span
                                  key={slot}
                                  className="px-2 py-0.5 rounded-md bg-[#F2F5F7] text-[10.5px] text-[#1E4D57] font-medium"
                                >
                                  {slot}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => setProfileTutorId(tutor.id)}
                                className="flex-1 py-2 rounded-xl border border-[#16293E]/18 text-[#16293E] text-xs font-semibold hover:bg-[#FAF9F6] cursor-pointer"
                              >
                                View Profile
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleOpenAskModal({
                                    tutorId: tutor.id,
                                    tutorName: tutor.name,
                                    context: `${tutor.subjects.join(' / ')} Inquiry`
                                  })
                                }
                                className="p-2 rounded-xl border border-[#16293E]/18 text-[#1E4D57] hover:bg-[#EEF3F5] cursor-pointer"
                                title="Ask a pre-booking question via @SGTutor_Bot"
                                aria-label={`Ask ${tutor.name} a question`}
                              >
                                <MessageSquare className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenBooking(tutor)}
                                className="flex-1 py-2 rounded-xl bg-[#16293E] text-white text-xs font-semibold hover:bg-[#0F1E2E] cursor-pointer"
                              >
                                Book 1st Lesson
                              </button>
                            </div>
                          </article>
                        ))
                      )}
                    </div>
                  </>
                )}

                {/* ---------- FAMILY: POST CUSTOM REQUEST ---------- */}
                {webMode === 'family' && parentTab === 'request' && (
                  <form onSubmit={handlePublishRequest} className="space-y-4">
                    <div>
                      <h1 className="font-serif text-[21px] font-bold text-[#16293E] leading-tight">
                        Broadcast a Request
                      </h1>
                      <p className="text-xs text-[#5C6670] mt-0.5">
                        Published live to Tutor Open Jobs &amp; <strong>@SGTutor_Jobs</strong>.
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-wide text-[#5C6670]">
                        Level &amp; Stream (Multi-select)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {REQUEST_LEVELS.map((lvl) => {
                          const active = reqLevels.includes(lvl);
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => toggleMultiItem(reqLevels, setReqLevels, lvl)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                                active
                                  ? 'bg-[#16293E] text-white border-[#16293E]'
                                  : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                              }`}
                            >
                              {lvl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-2">
                      <label className="text-[11px] font-bold uppercase tracking-wide text-[#5C6670]">
                        Subjects Needed (Multi-select)
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {REQUEST_SUBJECTS.map((subj) => {
                          const active = reqSubjects.includes(subj);
                          return (
                            <button
                              key={subj}
                              type="button"
                              onClick={() => toggleMultiItem(reqSubjects, setReqSubjects, subj)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                                active
                                  ? 'bg-[#1E4D57] text-white border-[#1E4D57]'
                                  : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                              }`}
                            >
                              {subj}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-3">
                      <div>
                        <label className="text-[11px] font-bold uppercase tracking-wide text-[#5C6670]">
                          Lesson Mode
                        </label>
                        <div className="grid grid-cols-2 gap-2 mt-1.5">
                          {['Home', 'Online'].map((mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setReqMode(mode)}
                              className={`py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                reqMode === mode
                                  ? 'bg-[#16293E] text-white border-[#16293E]'
                                  : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                              }`}
                            >
                              {mode === 'Home' ? <Home className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                              <span>{mode === 'Home' ? 'Physical (Home)' : 'Online'}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {reqMode === 'Home' && (
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Area / Nearest MRT (Address stays hidden until paid)
                          </label>
                          <input
                            type="text"
                            value={reqLocation}
                            onChange={(e) => setReqLocation(e.target.value)}
                            placeholder="e.g., Bishan MRT / Hougang Ave 8"
                            className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#16293E]"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Min Budget (S$/hr)
                          </label>
                          <input
                            type="number"
                            value={reqMinBudget}
                            onChange={(e) => setReqMinBudget(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl tabular-nums"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Max Budget (S$/hr)
                          </label>
                          <input
                            type="number"
                            value={reqMaxBudget}
                            onChange={(e) => setReqMaxBudget(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl tabular-nums"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Frequency
                          </label>
                          <select
                            value={reqFrequency}
                            onChange={(e) => setReqFrequency(e.target.value)}
                            className="w-full px-2.5 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                          >
                            <option>1x / week • 1.5 hrs</option>
                            <option>1x / week • 2 hrs</option>
                            <option>2x / week • 1.5 hrs</option>
                            <option>2x / week • 2 hrs</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Listing Expiry
                          </label>
                          <select
                            value={reqUrgency}
                            onChange={(e) => setReqUrgency(e.target.value)}
                            className="w-full px-2.5 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                          >
                            <option>Standard (14d expiry)</option>
                            <option>Urgent (5d expiry)</option>
                            <option>Urgent (3d expiry)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Preferred Start
                          </label>
                          <input
                            type="text"
                            value={reqStartDate}
                            onChange={(e) => setReqStartDate(e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                            Tutor Preference
                          </label>
                          <select
                            value={reqTutorTier}
                            onChange={(e) => setReqTutorTier(e.target.value)}
                            className="w-full px-2.5 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                          >
                            <option>Any Verified</option>
                            <option>Ex-MOE / Full-Time</option>
                            <option>Ex-MOE Only</option>
                            <option>Undergraduate</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                          Gender Preference (Home Comfort)
                        </label>
                        <select
                          value={reqGenderPref}
                          onChange={(e) => setReqGenderPref(e.target.value)}
                          className="w-full px-2.5 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                        >
                          <option>No Preference</option>
                          <option>Female Preferred</option>
                          <option>Male Preferred</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                          Special Needs / Learning Style (Optional)
                        </label>
                        <input
                          type="text"
                          value={reqSpecialNeeds}
                          onChange={(e) => setReqSpecialNeeds(e.target.value)}
                          placeholder="e.g., Needs patient pacing, ADHD-friendly breaks..."
                          className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#3F4A56] mb-1">
                          Goals for Next Term
                        </label>
                        <textarea
                          rows={2}
                          value={reqGoals}
                          onChange={(e) => setReqGoals(e.target.value)}
                          placeholder="e.g., Strengthen foundations before Term 2 WA..."
                          className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#16293E] text-white text-xs font-bold hover:bg-[#0F1E2E] cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Publish Request to Tutors &amp; @SGTutor_Jobs</span>
                    </button>
                  </form>
                )}

                {/* ---------- FAMILY: BOOKINGS, DIRECT UNLOCK & Q&A ---------- */}
                {webMode === 'family' && parentTab === 'bookings' && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-serif text-[21px] font-bold text-[#16293E] leading-tight">
                        Bookings &amp; Relay Q&amp;A
                      </h1>
                      <p className="text-xs text-[#5C6670] mt-0.5">
                        Direct WhatsApp &amp; Telegram unlock immediately after 1st Lesson payment.
                      </p>
                    </div>

                    {activeBooking ? (
                      <div className="bg-white rounded-2xl border border-[#1E4D57]/30 p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wide text-[#1E4D57]">
                              Protected Payment Hold • {activeBooking.id}
                            </p>
                            <h2 className="text-sm font-bold text-[#16293E] mt-0.5">
                              {activeBooking.tutorName}
                            </h2>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              activeBooking.status === 'RELEASED'
                                ? 'bg-[#E3F1EA] text-[#1E4D57]'
                                : activeBooking.status === 'DISPUTED'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-[#F7F1E5] text-[#7D5E2A]'
                            }`}
                          >
                            {activeBooking.status === 'RELEASED'
                              ? 'PAID OUT'
                              : activeBooking.status === 'DISPUTED'
                              ? 'PAUSED'
                              : '24H HOLD'}
                          </span>
                        </div>

                        <p className="text-xs text-[#3F4A56]">
                          Slot: <strong>{activeBooking.slot}</strong> ({activeBooking.mode}) •{' '}
                          <span className="tabular-nums font-semibold">
                            S${activeBooking.total}
                          </span>{' '}
                          via {activeBooking.method}
                        </p>

                        <div className="bg-[#EEF5F2] border border-[#1E4D57]/20 rounded-xl p-3 space-y-1.5">
                          <p className="text-[11px] font-bold text-[#1E4D57] flex items-center gap-1">
                            <Unlock className="w-3.5 h-3.5" />
                            <span>Direct Contacts Unlocked (No more bot relay needed)</span>
                          </p>
                          <div className="flex items-center justify-between text-xs">
                            <span>
                              WhatsApp: <strong>{activeBooking.tutorWhatsapp}</strong>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(activeBooking.tutorWhatsapp, 'WhatsApp')}
                              className="text-[#1E4D57] hover:underline font-semibold text-[11px] cursor-pointer"
                            >
                              Copy
                            </button>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span>
                              Telegram: <strong>{activeBooking.tutorTelegram}</strong>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(activeBooking.tutorTelegram, 'Telegram')}
                              className="text-[#1E4D57] hover:underline font-semibold text-[11px] cursor-pointer"
                            >
                              Copy
                            </button>
                          </div>
                        </div>

                        {activeBooking.status === 'HELD' && (
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={handleReleaseBookingPayout}
                              className="flex-1 py-2 rounded-xl bg-[#1E4D57] text-white text-xs font-semibold hover:bg-[#163A42] cursor-pointer flex items-center justify-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Confirm Completed</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowIssueModal(true)}
                              className="px-3 py-2 rounded-xl border border-amber-400 bg-amber-50 text-amber-800 text-xs font-semibold cursor-pointer"
                            >
                              Report Issue
                            </button>
                          </div>
                        )}
                        {activeBooking.status === 'DISPUTED' && (
                          <p className="text-[11px] text-amber-800 bg-amber-50 rounded-lg px-2.5 py-2 border border-amber-200">
                            Payout paused due to <strong>{activeBooking.issueReason}</strong>. Our
                            team is reviewing your relay records.
                          </p>
                        )}
                        {activeBooking.status === 'RELEASED' && (
                          <button
                            type="button"
                            onClick={() => setProfileTutorId(activeBooking.tutorId)}
                            className="w-full py-2 rounded-xl border border-[#16293E]/18 text-xs font-semibold text-[#16293E] hover:bg-[#FAF9F6] cursor-pointer"
                          >
                            Leave a Verified Review
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="bg-white rounded-2xl border border-[#16293E]/12 p-4 text-center space-y-2">
                        <CreditCard className="w-5 h-5 text-[#B08D57] mx-auto" />
                        <p className="text-xs font-semibold text-[#16293E]">
                          No active 1st Lesson booking yet
                        </p>
                        <p className="text-[11px] text-[#5C6670]">
                          Pick a tutor and pay via PayNow hold to unlock their direct WhatsApp &amp;
                          Telegram immediately.
                        </p>
                      </div>
                    )}

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xs font-bold uppercase tracking-wide text-[#5C6670]">
                          Pre-Booking Q&amp;A (@SGTutor_Bot)
                        </h2>
                        <button
                          type="button"
                          onClick={() => setSurface('bot')}
                          className="text-[11px] font-semibold text-[#1E4D57] hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>Open Bot</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {relayQuestions.map((ticket) => (
                          <div
                            key={ticket.id}
                            className="p-3 rounded-xl bg-[#FAF9F6] border border-[#16293E]/10 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10.5px]">
                              <span className="font-bold text-[#16293E]">
                                {ticket.id} • {ticket.tutorName}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded-full font-semibold ${
                                  ticket.status === 'ANSWERED'
                                    ? 'bg-[#E3F1EA] text-[#1E4D57]'
                                    : 'bg-[#F7F1E5] text-[#7D5E2A]'
                                }`}
                              >
                                {ticket.status === 'ANSWERED' ? 'Answered' : 'Awaiting Reply'}
                              </span>
                            </div>
                            <p className="text-xs text-[#2E3A46]">
                              <strong>Q:</strong> {ticket.question}
                            </p>
                            {ticket.status === 'ANSWERED' ? (
                              <div className="bg-white rounded-lg p-2 border border-[#1E4D57]/15 text-xs text-[#16293E]">
                                <strong>A:</strong> {ticket.reply}
                                {ticket.maskedDetected && (
                                  <p className="mt-1 text-[10.5px] text-amber-800 flex items-center gap-1">
                                    <Lock className="w-3 h-3 flex-shrink-0" />
                                    <span>Contact info masked until 1st Lesson is paid.</span>
                                  </p>
                                )}
                              </div>
                            ) : (
                              <p className="text-[10.5px] text-[#5C6670]">
                                Routed privately to tutor on <strong>@SGTutor_Bot</strong>.
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xs font-bold uppercase tracking-wide text-[#5C6670]">
                          Live Broadcast Requests
                        </h2>
                        <button
                          type="button"
                          onClick={() => setSurface('channel')}
                          className="text-[11px] font-semibold text-[#1E4D57] hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>@SGTutor_Jobs</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="divide-y divide-[#16293E]/8">
                        {requests.slice(0, 4).map((req) => (
                          <div key={req.id} className="py-2.5 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#16293E] truncate">
                                {req.subjects.join(', ')} • {req.levels[0]}
                              </p>
                              <p className="text-[10.5px] text-[#5C6670] truncate">
                                {req.id} • {req.mode === 'Online' ? 'Online' : req.location} •{' '}
                                {req.applicants} applicant(s)
                              </p>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 ${
                                req.status === 'OPEN'
                                  ? 'bg-[#E3F1EA] text-[#1E4D57]'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {req.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------- TUTOR MODE: OPEN JOBS ---------- */}
                {webMode === 'tutor' && tutorTab === 'jobs' && (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h1 className="font-serif text-[21px] font-bold text-[#16293E] leading-tight">
                          Open Tuition Requests
                        </h1>
                        <p className="text-xs text-[#5C6670]">
                          25% Month-1 fee (vs. 50% agency cut)
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded-full bg-[#E3F1EA] text-[#1E4D57] text-[10px] font-bold whitespace-nowrap">
                        Live Feed
                      </span>
                    </div>

                    {activeBooking && (
                      <div className="bg-[#EEF5F2] rounded-2xl border border-[#1E4D57]/25 p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10.5px] font-bold text-[#1E4D57] flex items-center gap-1">
                            <Unlock className="w-3.5 h-3.5" />
                            PAID MATCH UNLOCKED • {activeBooking.id}
                          </span>
                          <span className="text-xs font-bold text-[#16293E] tabular-nums">
                            S${activeBooking.total}
                          </span>
                        </div>
                        <p className="text-xs text-[#2E3A46]">
                          <strong>{activeBooking.parentName}</strong> • WhatsApp:{' '}
                          <strong>{activeBooking.parentWhatsapp}</strong> • Telegram:{' '}
                          <strong>{activeBooking.parentTelegram}</strong>
                        </p>
                        <p className="text-[11px] text-[#4F5F69]">
                          Slot: {activeBooking.slot} ({activeBooking.mode})
                        </p>
                      </div>
                    )}

                    <div className="space-y-3">
                      {requests.map((job) => {
                        const isOpen = job.status === 'OPEN';
                        const hasApplied = appliedJobIds.includes(job.id);
                        return (
                          <article
                            key={job.id}
                            className={`bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-2.5 ${
                              isOpen ? '' : 'opacity-70'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold ${
                                      isOpen
                                        ? 'bg-[#E3F1EA] text-[#1E4D57]'
                                        : 'bg-gray-100 text-gray-600'
                                    }`}
                                  >
                                    {job.status}
                                  </span>
                                  <span className="text-[10.5px] text-[#5C6670] font-mono">
                                    {job.id}
                                  </span>
                                </div>
                                <h2 className="text-[14px] font-bold text-[#16293E] mt-1 leading-snug">
                                  {job.subjects.join(', ')}
                                </h2>
                                <p className="text-[11px] text-[#5C6670]">
                                  {job.levels.join(' / ')}
                                </p>
                              </div>
                              <p className="text-[13px] font-bold text-[#16293E] tabular-nums whitespace-nowrap flex-shrink-0">
                                S${job.minBudget}–{job.maxBudget}/hr
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-1.5 text-[10.5px]">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F3F5F8] text-[#263B52] font-medium">
                                <MapPin className="w-2.5 h-2.5" />
                                {job.mode === 'Online' ? 'Online' : job.location}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF9F6] border border-[#16293E]/10 text-[#3F4A56]">
                                <Clock className="w-2.5 h-2.5" />
                                {job.frequency}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => setDetailsJob(job)}
                                className="px-3 py-1.5 rounded-xl border border-[#16293E]/15 text-xs font-semibold text-[#16293E] hover:bg-[#FAF9F6] flex items-center gap-1 cursor-pointer"
                              >
                                <span>Details</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleOpenAskModal({
                                    tutorId: myTutorProfile.id,
                                    tutorName: myTutorProfile.name,
                                    context: `${job.subjects.join(', ')} • ${job.id}`,
                                    fromLabel: job.parentName
                                  })
                                }
                                className="px-2.5 py-1.5 rounded-xl border border-[#16293E]/15 text-xs font-semibold text-[#1E4D57] hover:bg-[#EEF3F5] cursor-pointer"
                                title="Send clarification via @SGTutor_Bot"
                              >
                                Ask Bot
                              </button>
                              <button
                                type="button"
                                disabled={!isOpen || hasApplied}
                                onClick={() => handleApplyJob(job.id)}
                                className={`flex-1 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-colors ${
                                  !isOpen
                                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                                    : hasApplied
                                    ? 'bg-[#E3F1EA] text-[#1E4D57] cursor-default'
                                    : 'bg-[#16293E] text-white hover:bg-[#0F1E2E] cursor-pointer'
                                }`}
                              >
                                {hasApplied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Applied</span>
                                  </>
                                ) : isOpen ? (
                                  <span>1-Tap Apply</span>
                                ) : (
                                  <span>Closed</span>
                                )}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ---------- TUTOR MODE: MY PROFILE & CERTS ---------- */}
                {webMode === 'tutor' && tutorTab === 'profile' && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-serif text-[21px] font-bold text-[#16293E] leading-tight">
                        My Profile &amp; Credentials
                      </h1>
                      <p className="text-xs text-[#5C6670] mt-0.5">
                        Changes sync live to <strong>{myTutorProfile.name}</strong> in the Parent
                        Directory.
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#16293E]/12 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-[#16293E]">Ex-MOE Educator Badge</p>
                          <p className="text-[11px] text-[#5C6670]">
                            Toggle to preview live badge sync on Parent Web.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleToggleMyExMoe}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                            myTutorProfile.isExMoe
                              ? 'bg-[#16293E] text-[#E5D3B3]'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {myTutorProfile.isExMoe ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      <div className="border-t border-[#16293E]/8 pt-3 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-[#16293E]">
                            OpenCerts + Singpass Check
                          </p>
                          <p className="text-[11px] text-[#5C6670]">
                            Auto-matches local degrees &amp; SEAB grades.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSingpassVerified((v) => !v);
                            showToast('Verification badge status refreshed.', 'teal');
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-semibold cursor-pointer ${
                            singpassVerified
                              ? 'bg-[#E3F1EA] text-[#1E4D57]'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          <ShieldCheck className="w-3 h-3" />
                          <span>{singpassVerified ? 'Verified' : 'Pending'}</span>
                        </button>
                      </div>
                    </div>

                    <form
                      onSubmit={handleAddMyCredential}
                      className="bg-white rounded-2xl border border-[#16293E]/12 p-4 space-y-2.5"
                    >
                      <label className="text-xs font-bold text-[#16293E]">
                        Achievements &amp; Exam Grades
                      </label>
                      <ul className="space-y-1.5 text-xs text-[#3F4A56]">
                        {myTutorProfile.credentialsList.map((cred, idx) => (
                          <li key={`${cred}-${idx}`} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B08D57] flex-shrink-0 mt-0.5" />
                            <span className={idx === 0 ? 'font-semibold text-[#16293E]' : ''}>
                              {cred}
                              {idx === 0 && (
                                <span className="ml-1.5 text-[9.5px] uppercase tracking-wide text-[#1E4D57] bg-[#E3F1EA] px-1.5 py-0.5 rounded">
                                  Latest
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={newCredentialInput}
                          onChange={(e) => setNewCredentialInput(e.target.value)}
                          placeholder="Add newest qualification / award..."
                          className="flex-1 min-w-0 px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#16293E]"
                        />
                        <button
                          type="submit"
                          className="px-3 py-2 rounded-xl bg-[#16293E] text-white text-xs font-semibold cursor-pointer flex-shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    </form>

                    <div className="bg-[#F7F1E5] rounded-2xl border border-[#B08D57]/35 p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-[#7D5E2A]">
                        <Users className="w-4 h-4" />
                        <p className="text-xs font-bold">0% Fee Bring Your Own Students</p>
                      </div>
                      <p className="text-[11px] text-[#5B4725] leading-relaxed">
                        Invite your existing students for PayNow holds, automated receipts, and
                        Verified Reviews (0% matching fee).
                      </p>
                      <div className="flex items-center justify-between gap-2 bg-white rounded-xl border border-[#B08D57]/30 px-3 py-2">
                        <span className="text-xs font-mono text-[#16293E] truncate">
                          sg.tutor/book/{myTutorProfile.byosSlug}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(`https://sg.tutor/book/${myTutorProfile.byosSlug}`, 'BYOS Link')
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E4D57] cursor-pointer flex-shrink-0"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* SURFACE 2: PRIVATE AUTOMATED RELAY BOT (@SGTutor_Bot)             */}
          {/* ================================================================= */}
          {surface === 'bot' && (
            <div className="flex-1 sm:h-[760px] flex flex-col bg-[#D7E2E9] text-[#1D2D3E] relative">
              <div className="bg-[#263B52] text-white px-3.5 py-2.5 flex items-center justify-between flex-shrink-0 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#1E4D57] border border-white/20 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-4 h-4 text-[#E5D3B3]" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-[14px] font-semibold leading-tight truncate">
                      @SGTutor_Bot
                    </h1>
                    <p className="text-[11px] text-white/70 leading-tight mt-0.5">bot</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleBotCommand('/help')}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/85 cursor-pointer"
                  aria-label="Bot info and commands"
                  title="Show bot commands"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 flex flex-col"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(38, 59, 82, 0.085) 1px, transparent 0)',
                  backgroundSize: '18px 18px'
                }}
              >
                <span className="self-center px-2.5 py-0.5 rounded-full bg-[#263B52]/35 text-white text-[10.5px] font-medium">
                  Today
                </span>

                <div className="max-w-[88%] self-start">
                  <div className="bg-white rounded-2xl rounded-bl-[4px] px-3 py-2 text-[12.5px] leading-[1.4] shadow-[0_1px_1px_rgba(22,41,62,0.12)]">
                    <p className="font-semibold text-[#16293E]">sg.tutor Relay Bot</p>
                    <p className="mt-1 text-[#1D2D3E]">
                      Your private 1-to-1 chat for tagged <strong>#Q</strong> parent questions and
                      booking-paid contact unlocks. Phone numbers and @handles are automatically
                      hidden until the 1st Lesson is paid.
                    </p>
                    <p className="mt-1 text-[#4F5F69]">
                      Public job posts live separately in <strong>@SGTutor_Jobs</strong> so you can
                      mute jobs without missing private questions.
                    </p>
                    <div className="flex justify-end mt-1">
                      <span className="text-[10px] text-[#7D8B99] tabular-nums">09:00</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1 mt-1">
                    <button
                      type="button"
                      onClick={() => setSurface('channel')}
                      className="relative py-1.5 px-2.5 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>@SGTutor_Jobs</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-80 absolute top-1 right-1" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSurface('website');
                        handleSwitchWebMode('tutor');
                        setTutorTab('jobs');
                      }}
                      className="relative py-1.5 px-2.5 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>Open sg.tutor</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-80 absolute top-1 right-1" />
                    </button>
                  </div>
                </div>

                {[...relayQuestions].reverse().map((ticket) => (
                  <div key={ticket.id} className="space-y-1.5 flex flex-col">
                    <div className="max-w-[88%] self-start">
                      <div className="bg-white rounded-2xl rounded-bl-[4px] px-3 py-2 text-[12.5px] leading-[1.4] shadow-[0_1px_1px_rgba(22,41,62,0.12)]">
                        <p className="font-semibold text-[#16293E]">
                          New Question <span className="font-mono text-[#1E4D57]">{ticket.id}</span>
                        </p>
                        <p className="text-[11.5px] text-[#4F5F69] mt-0.5">
                          From: <strong className="text-[#1D2D3E]">{ticket.fromLabel}</strong>
                          <br />
                          Case: {ticket.context} → {ticket.tutorName}
                        </p>
                        <p className="mt-1.5 pl-2 border-l-2 border-[#1E4D57]/55 text-[#16293E]">
                          &ldquo;{ticket.question}&rdquo;
                        </p>
                        <div className="flex items-center justify-between gap-3 mt-1.5">
                          <span className="text-[10.5px] text-[#5C6E7E]">
                            {ticket.status === 'PENDING'
                              ? 'Tap a button or Reply below'
                              : 'Answered'}
                          </span>
                          <span className="text-[10px] text-[#7D8B99] tabular-nums">
                            {ticket.sentAt === 'Just now' ? '01:29' : '01:17'}
                          </span>
                        </div>
                      </div>

                      {ticket.status === 'PENDING' && (
                        <div className="mt-1 space-y-1">
                          <div className="grid grid-cols-2 gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                handleBotReply(
                                  ticket.id,
                                  'Yes, available Sat 10am & worksheets included!'
                                )
                              }
                              className="py-1.5 px-2 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium cursor-pointer transition-colors"
                            >
                              Yes, free Sat 10am
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleBotReply(
                                  ticket.id,
                                  'Available Sun afternoon instead — okay?'
                                )
                              }
                              className="py-1.5 px-2 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium cursor-pointer transition-colors"
                            >
                              Suggest Sun PM
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                handleBotReply(ticket.id, 'Yes, experienced with IP/IB syllabus.')
                              }
                              className="py-1.5 px-2 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium cursor-pointer transition-colors"
                            >
                              IP / IB experienced
                            </button>
                            <button
                              type="button"
                              onClick={() => setBotReplyingTo(ticket.id)}
                              className={`py-1.5 px-2 rounded-lg text-white text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                                botReplyingTo === ticket.id
                                  ? 'bg-[#1E4D57]'
                                  : 'bg-[#263B52]/70 hover:bg-[#263B52]/85'
                              }`}
                            >
                              <Reply className="w-3 h-3" />
                              <span>Reply</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {ticket.status === 'ANSWERED' && (
                      <>
                        <div className="max-w-[85%] self-end bg-[#E3F1EA] rounded-2xl rounded-br-[4px] px-3 py-2 text-[12.5px] leading-[1.4] shadow-[0_1px_1px_rgba(22,41,62,0.1)]">
                          <div className="pl-2 border-l-2 border-[#1E4D57] mb-1">
                            <p className="text-[10.5px] font-semibold text-[#1E4D57] leading-tight">
                              @SGTutor_Bot • {ticket.id}
                            </p>
                            <p className="text-[10.5px] text-[#4F5F69] truncate max-w-[200px]">
                              {ticket.question}
                            </p>
                          </div>
                          <p className="text-[#16293E]">{ticket.reply}</p>
                          <div className="flex items-center justify-end gap-1 mt-0.5 text-[10px] text-[#4E7A65] tabular-nums">
                            <span>01:29</span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#1E4D57]" />
                          </div>
                        </div>

                        <div className="max-w-[86%] self-start">
                          <div className="bg-white rounded-2xl rounded-bl-[4px] px-3 py-1.5 text-[11.5px] leading-[1.35] shadow-[0_1px_1px_rgba(22,41,62,0.1)]">
                            <p className="text-[#16293E]">
                              <strong>Delivered</strong> — Reply for{' '}
                              <span className="font-mono">{ticket.id}</span> sent to{' '}
                              {ticket.fromLabel}.
                            </p>
                            {ticket.maskedDetected && (
                              <p className="mt-1 text-[11px] text-[#8A5A00] flex items-center gap-1">
                                <Lock className="w-3 h-3 flex-shrink-0" />
                                <span>Contact info auto-masked until 1st Lesson is paid.</span>
                              </p>
                            )}
                            <div className="flex justify-end mt-0.5">
                              <span className="text-[10px] text-[#7D8B99] tabular-nums">01:29</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSurface('website');
                              handleSwitchWebMode('family');
                              setParentTab('bookings');
                            }}
                            className="relative w-full mt-1 py-1.5 px-2.5 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium cursor-pointer transition-colors"
                          >
                            <span>View Answer on sg.tutor</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-80 absolute top-1 right-1" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}

                {activeBooking && (
                  <div className="max-w-[88%] self-start">
                    <div className="bg-white rounded-2xl rounded-bl-[4px] px-3 py-2 text-[12.5px] leading-[1.4] shadow-[0_1px_1px_rgba(22,41,62,0.12)]">
                      <p className="font-semibold text-[#1E4D57] flex items-center gap-1">
                        <Unlock className="w-3.5 h-3.5" />
                        <span>Booking Paid — {activeBooking.id}</span>
                      </p>
                      <p className="text-[#16293E] mt-1">
                        <strong>{activeBooking.parentName}</strong> paid{' '}
                        <strong>S${activeBooking.total}</strong> (Protected Hold).
                      </p>
                      <p className="text-[11.5px] text-[#3F4A56] mt-1">
                        Bot relay closed for this match. Message directly:
                        <br />
                        WhatsApp: <strong>{activeBooking.parentWhatsapp}</strong>
                        <br />
                        Telegram: <strong>{activeBooking.parentTelegram}</strong>
                        <br />
                        Slot: {activeBooking.slot}
                      </p>
                      <div className="flex justify-end mt-1">
                        <span className="text-[10px] text-[#7D8B99] tabular-nums">01:29</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSurface('website');
                        handleSwitchWebMode('tutor');
                        setTutorTab('jobs');
                      }}
                      className="relative w-full mt-1 py-1.5 px-2.5 rounded-lg bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white text-[11px] font-medium cursor-pointer transition-colors"
                    >
                      <span>View Booking on sg.tutor</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-80 absolute top-1 right-1" />
                    </button>
                  </div>
                )}

                {botSystemLog.map((msg) =>
                  msg.from === 'user' ? (
                    <div
                      key={msg.id}
                      className="max-w-[75%] self-end bg-[#E3F1EA] rounded-2xl rounded-br-[4px] px-3 py-1.5 text-[12.5px] shadow-[0_1px_1px_rgba(22,41,62,0.1)]"
                    >
                      <p className="font-mono text-[#1E4D57]">{msg.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-0.5 text-[10px] text-[#4E7A65] tabular-nums">
                        <span>{msg.time}</span>
                        <CheckCheck className="w-3.5 h-3.5 text-[#1E4D57]" />
                      </div>
                    </div>
                  ) : (
                    <div
                      key={msg.id}
                      className="max-w-[88%] self-start bg-white rounded-2xl rounded-bl-[4px] px-3 py-2 text-[12px] leading-[1.4] whitespace-pre-line shadow-[0_1px_1px_rgba(22,41,62,0.1)]"
                    >
                      <p className="text-[#16293E]">{msg.text}</p>
                      <div className="flex justify-end mt-0.5">
                        <span className="text-[10px] text-[#7D8B99] tabular-nums">{msg.time}</span>
                      </div>
                    </div>
                  )
                )}
              </div>

              {showBotMenu && (
                <div className="mx-2 mb-1 bg-white rounded-xl border border-[#263B52]/15 shadow-lg overflow-hidden divide-y divide-gray-100 flex-shrink-0 text-xs">
                  {[
                    { cmd: '/pending', desc: 'Unanswered #Q parent questions' },
                    { cmd: '/bookings', desc: 'Paid matches & unlocked contacts' },
                    { cmd: '/jobs', desc: 'Jump to @SGTutor_Jobs channel' },
                    { cmd: '/site', desc: 'Open sg.tutor website' },
                    { cmd: '/help', desc: 'How the relay bot works' }
                  ].map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => handleBotCommand(item.cmd)}
                      className="w-full px-3.5 py-2 flex items-center justify-between hover:bg-[#F3F6F9] text-left cursor-pointer"
                    >
                      <span className="font-mono font-semibold text-[#1E4D57]">{item.cmd}</span>
                      <span className="text-[11px] text-[#5C6670]">{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}

              {botReplyingTo && (
                <div className="bg-white border-t border-[#263B52]/12 px-3 py-1.5 flex items-center gap-2 flex-shrink-0">
                  <Reply className="w-4 h-4 text-[#1E4D57] flex-shrink-0" />
                  <div className="flex-1 min-w-0 pl-2 border-l-2 border-[#1E4D57]">
                    <p className="text-[10.5px] font-semibold text-[#1E4D57] leading-tight">
                      Reply to {botReplyingTo}
                    </p>
                    <p className="text-[10.5px] text-[#5C6670] truncate">
                      {relayQuestions.find((q) => q.id === botReplyingTo)?.question}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBotReplyingTo(null)}
                    className="p-1 text-[#7D8B99] hover:text-[#16293E] cursor-pointer"
                    aria-label="Cancel reply"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <form
                onSubmit={handleBotComposerSubmit}
                className="bg-white border-t border-[#263B52]/12 px-2.5 py-2 flex items-center gap-2 flex-shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setShowBotMenu((v) => !v)}
                  className="px-2.5 py-1.5 rounded-full bg-[#263B52] hover:bg-[#1E3247] text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer flex-shrink-0"
                  aria-label="Toggle bot commands menu"
                >
                  <Menu className="w-3.5 h-3.5" />
                  <span>Menu</span>
                </button>
                <input
                  type="text"
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  placeholder={
                    botReplyingTo
                      ? `Reply to ${botReplyingTo} (try 9123 4567)`
                      : 'Message (or tap Reply above)'
                  }
                  className="flex-1 min-w-0 px-3 py-1.5 text-[12.5px] bg-[#F1F4F7] rounded-full focus:outline-none focus:ring-1 focus:ring-[#1E4D57]"
                />
                <button
                  type="submit"
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors ${
                    botInput.trim()
                      ? 'bg-[#1E4D57] text-white hover:bg-[#163940]'
                      : 'bg-[#E3E9EE] text-[#6B7B8C]'
                  }`}
                  aria-label="Send message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* ================================================================= */}
          {/* SURFACE 3: ONE-WAY BROADCAST JOB CHANNEL (@SGTutor_Jobs)          */}
          {/* ================================================================= */}
          {surface === 'channel' && (
            <div className="flex-1 sm:h-[760px] flex flex-col bg-[#D7E2E9] text-[#1D2D3E]">
              {channelSearchOpen ? (
                <div className="bg-[#1F3247] text-white px-3 py-2.5 flex items-center gap-2 flex-shrink-0">
                  <Search className="w-4 h-4 text-white/75 flex-shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    value={channelSearchQuery}
                    onChange={(e) => setChannelSearchQuery(e.target.value)}
                    placeholder="Search posts or #open, #filled, #amath..."
                    className="flex-1 min-w-0 bg-white/15 text-white placeholder-white/60 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setChannelSearchQuery('');
                      setChannelSearchOpen(false);
                    }}
                    className="p-1 text-white/80 hover:text-white cursor-pointer"
                    aria-label="Close channel search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="bg-[#1F3247] text-white px-3.5 py-2.5 flex items-center justify-between flex-shrink-0 shadow-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#B08D57]/25 border border-[#E5D3B3]/40 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-4 h-4 text-[#E5D3B3]" />
                    </div>
                    <div className="min-w-0">
                      <h1 className="text-[14px] font-semibold leading-tight truncate">
                        @SGTutor_Jobs
                      </h1>
                      <p className="text-[11px] text-white/70 leading-tight mt-0.5 flex items-center gap-1">
                        <span>2,480 subscribers</span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChannelSearchOpen(true)}
                    className="p-1.5 rounded-full hover:bg-white/10 text-white/85 cursor-pointer"
                    aria-label="Search channel messages"
                    title="Native Telegram channel search"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="bg-white border-b border-[#263B52]/12 px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] flex-shrink-0">
                <div className="min-w-0 border-l-2 border-[#B08D57] pl-2 flex-1">
                  <p className="font-semibold text-[#1E4D57] text-[10px] flex items-center gap-1 leading-none">
                    <Pin className="w-2.5 h-2.5" />
                    <span>Pinned message</span>
                  </p>
                  <p className="text-[#3F4A56] truncate mt-0.5">
                    Tap{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setChannelSearchOpen(true);
                        setChannelSearchQuery('#open');
                      }}
                      className="text-[#1E4D57] font-semibold hover:underline cursor-pointer"
                    >
                      #open
                    </button>{' '}
                    to filter active jobs • Private Q&amp;A in{' '}
                    <button
                      type="button"
                      onClick={() => setSurface('bot')}
                      className="text-[#1E4D57] font-semibold hover:underline cursor-pointer"
                    >
                      @SGTutor_Bot
                    </button>
                  </p>
                </div>
              </div>

              {channelSearchQuery.trim() && (
                <div className="bg-[#EEF3F6] border-b border-[#263B52]/10 px-3.5 py-1 flex items-center justify-between text-[10.5px] text-[#3F4A56] flex-shrink-0">
                  <span>
                    Showing <strong>{filteredChannelPosts.length}</strong> match(es) for{' '}
                    <strong className="text-[#1E4D57]">{channelSearchQuery}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setChannelSearchQuery('')}
                    className="font-semibold text-[#1E4D57] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}

              <div
                className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 flex flex-col"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(38, 59, 82, 0.085) 1px, transparent 0)',
                  backgroundSize: '18px 18px'
                }}
              >
                {filteredChannelPosts.length === 0 ? (
                  <div className="bg-white/90 rounded-2xl p-5 self-center text-center text-xs text-[#5C6670] shadow-xs max-w-[85%]">
                    No channel posts matched <strong>{channelSearchQuery}</strong>.
                  </div>
                ) : (
                  (() => {
                    const chronological = [...filteredChannelPosts].reverse();
                    let lastDateGroup = '';
                    return chronological.map((post, idx) => {
                      const dateGroup = post.postedAt === 'Yesterday' ? 'Yesterday' : 'Today';
                      const showDatePill = dateGroup !== lastDateGroup;
                      lastDateGroup = dateGroup;
                      const isOpen = post.status === 'OPEN';
                      const statusTag = isOpen ? '#open' : '#filled';
                      const extraTags = [
                        statusTag,
                        post.mode === 'Online'
                          ? '#online'
                          : toSlugHashtag(post.location.split('(')[0]),
                        ...post.subjects.slice(0, 2).map(toSlugHashtag)
                      ];

                      return (
                        <React.Fragment key={post.id}>
                          {showDatePill && (
                            <span className="self-center px-2.5 py-0.5 rounded-full bg-[#263B52]/35 text-white text-[10.5px] font-medium">
                              {dateGroup}
                            </span>
                          )}
                          <article className="max-w-[90%] self-start w-full">
                            <div
                              className={`bg-white rounded-2xl rounded-bl-[4px] px-3 py-2 text-[12.5px] leading-[1.42] shadow-[0_1px_1px_rgba(22,41,62,0.12)] ${
                                isOpen ? '' : 'opacity-85'
                              }`}
                            >
                              <p className="font-bold text-[#16293E]">
                                [{post.status}] {post.id} • {post.subjects.join(', ')}
                              </p>
                              <p className="text-[#2E3A46] mt-1">
                                Level: {post.levels.join(' / ')}
                                <br />
                                Location: {post.mode === 'Online' ? 'Online' : post.location}
                                <br />
                                Rate: <strong>S${post.minBudget}–{post.maxBudget}/hr</strong> •{' '}
                                {post.frequency}
                                <br />
                                Pref: {post.tutorTier} • {post.genderPref} • {post.urgency}
                              </p>

                              <div className="flex flex-wrap gap-x-2 gap-y-0.5 mt-1.5 text-[11.5px]">
                                {extraTags.map((tag) => (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={() => {
                                      setChannelSearchOpen(true);
                                      setChannelSearchQuery(tag);
                                    }}
                                    className="text-[#1E6B8A] hover:underline font-medium cursor-pointer"
                                  >
                                    {tag}
                                  </button>
                                ))}
                              </div>

                              <div className="flex items-center justify-end gap-1.5 mt-1 text-[10px] text-[#7D8B99] tabular-nums">
                                <Eye className="w-3 h-3" />
                                <span>{140 + idx * 67 + post.applicants * 11}</span>
                                <span>
                                  {post.status === 'FILLED' ? 'edited ' : ''}
                                  {getChannelPostTime(post.postedAt)}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setSurface('website');
                                handleSwitchWebMode('tutor');
                                setTutorTab('jobs');
                                setDetailsJob(post);
                              }}
                              className={`relative w-full mt-1 py-1.5 px-3 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                                isOpen
                                  ? 'bg-[#263B52]/70 hover:bg-[#263B52]/85 text-white'
                                  : 'bg-[#263B52]/35 hover:bg-[#263B52]/50 text-white/95'
                              }`}
                            >
                              <span>
                                {isOpen ? 'View & Apply on sg.tutor' : 'Closed — View on sg.tutor'}
                              </span>
                              <ExternalLink className="w-2.5 h-2.5 opacity-80 absolute top-1 right-1" />
                            </button>
                          </article>
                        </React.Fragment>
                      );
                    });
                  })()
                )}
              </div>

              <div className="bg-white border-t border-[#263B52]/12 px-4 py-2.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setChannelMuted((m) => !m);
                    showToast(
                      channelMuted
                        ? 'Unmuted @SGTutor_Jobs notifications.'
                        : 'Muted @SGTutor_Jobs — private alerts in @SGTutor_Bot stay ON.',
                      'navy'
                    );
                  }}
                  className="w-full py-1 rounded-lg text-[12px] font-semibold uppercase tracking-wider text-[#1E4D57] hover:bg-[#F3F5F8] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {channelMuted ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Unmute</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Mute</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Toast Notification Overlay */}
          {toast && (
            <div className="pointer-events-none absolute bottom-16 left-3 right-3 z-50 flex justify-center">
              <div
                className={`px-3.5 py-2 rounded-xl shadow-lg text-xs font-semibold text-white text-center leading-snug ${
                  toast.tone === 'teal'
                    ? 'bg-[#1E4D57]'
                    : toast.tone === 'amber'
                    ? 'bg-[#8A5A00]'
                    : 'bg-[#16293E]'
                }`}
              >
                {toast.message}
              </div>
            </div>
          )}
        </section>

        {/* Desktop Demo Guide Sidebar (Fits neatly right of centered phone) */}
        <aside className="hidden lg:block w-full max-w-[300px] justify-self-start bg-white rounded-2xl border border-[#16293E]/12 p-5 shadow-sm space-y-4 sticky top-20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#B08D57]">
              Demo Guide
            </p>
            <h2 className="font-serif text-lg font-bold text-[#16293E] mt-0.5">
              3 Separate Surfaces
            </h2>
            <p className="text-xs text-[#5C6670] mt-1 leading-relaxed">
              Every action takes place on <strong>sg.tutor</strong>, while Telegram is cleanly
              split into a <strong>private bot</strong> and a <strong>one-way job channel</strong>.
            </p>
          </div>

          <ol className="space-y-3 text-xs text-[#2E3A46]">
            <li className="flex gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#16293E] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                1
              </span>
              <div>
                <p className="font-semibold text-[#16293E]">sg.tutor Website (All Actions)</p>
                <p className="text-[11px] text-[#5C6670]">
                  Parents browse, ask questions, post requests, and pay. Tutors apply and manage
                  credentials in one unified site.
                </p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#16293E] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                2
              </span>
              <div>
                <p className="font-semibold text-[#16293E]">@SGTutor_Bot (Real Telegram UI)</p>
                <p className="text-[11px] text-[#5C6670]">
                  Private 1-to-1 chat with translucent inline buttons, <strong>Menu</strong> slash
                  commands (<code>/pending</code>, <code>/bookings</code>), and one bottom reply bar
                  (try typing <code>9123 4567</code> to test masking).
                </p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#16293E] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                3
              </span>
              <div>
                <p className="font-semibold text-[#16293E]">@SGTutor_Jobs (One-Way Channel)</p>
                <p className="text-[11px] text-[#5C6670]">
                  No fake tabs—uses real Telegram <strong>#open</strong> / <strong>#filled</strong>{' '}
                  clickable hashtag search, view counts, auto-edited posts, and a read-only{' '}
                  <strong>MUTE</strong> bar.
                </p>
              </div>
            </li>
            <li className="flex gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#16293E] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                4
              </span>
              <div>
                <p className="font-semibold text-[#16293E]">Pay 1st Lesson → Direct Handoff</p>
                <p className="text-[11px] text-[#5C6670]">
                  Booking a 1st Lesson edits the channel post to <strong>[FILLED]</strong> and drops
                  real WhatsApp &amp; Telegram contacts into <strong>@SGTutor_Bot</strong>.
                </p>
              </div>
            </li>
          </ol>

          <div className="pt-3 border-t border-[#16293E]/10 text-[11px] text-[#5C6670] space-y-1">
            <p className="font-semibold text-[#16293E]">Why Split Bot vs. Job Channel:</p>
            <p>• Tutors can mute public jobs while keeping private Q&amp;A loud</p>
            <p>• Zero reply clutter inside the public job feed</p>
            <p>• Uses 100% native Telegram features (no impossible tabs)</p>
            <p>• Both run free on Telegram (S$0 alert cost)</p>
          </div>
        </aside>
      </main>

      {/* ================================================================= */}
      {/* MODAL 1: REFINE DIRECTORY FILTERS                                 */}
      {/* ================================================================= */}
      {showRefineModal && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#16293E]">Refine Directory</h3>
              <button
                type="button"
                onClick={() => setShowRefineModal(false)}
                className="p-1 text-[#5C6670] hover:text-[#16293E] cursor-pointer"
                aria-label="Close refine modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between font-semibold text-[#16293E] mb-1">
                  <span>Max Hourly Rate</span>
                  <span className="tabular-nums">S${maxRate}/hr</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={120}
                  step={5}
                  value={maxRate}
                  onChange={(e) => setMaxRate(Number(e.target.value))}
                  className="w-full accent-[#16293E]"
                />
              </div>

              <div>
                <p className="font-semibold text-[#16293E] mb-1.5">Tutor Gender (Home Comfort)</p>
                <div className="grid grid-cols-3 gap-2">
                  {['Any', 'Female', 'Male'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGenderFilter(g)}
                      className={`py-2 rounded-xl font-semibold border cursor-pointer ${
                        genderFilter === g
                          ? 'bg-[#16293E] text-white border-[#16293E]'
                          : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-[#16293E] mb-1.5">Lesson Mode</p>
                <div className="grid grid-cols-3 gap-2">
                  {['Any', 'Home', 'Online'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setModeFilter(m)}
                      className={`py-2 rounded-xl font-semibold border cursor-pointer ${
                        modeFilter === m
                          ? 'bg-[#16293E] text-white border-[#16293E]'
                          : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between pt-2 border-t border-[#16293E]/10 cursor-pointer">
                <span className="font-semibold text-[#16293E]">Ex-MOE Teachers Only</span>
                <input
                  type="checkbox"
                  checked={exMoeOnly}
                  onChange={(e) => setExMoeOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#16293E]"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => setShowRefineModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#16293E] text-white text-xs font-bold cursor-pointer"
            >
              Show {filteredTutors.length} Tutor(s)
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 2: TUTOR PROFILE, CREDENTIALS & CHRONOLOGICAL REVIEWS       */}
      {/* ================================================================= */}
      {profileTutor && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md max-h-[90vh] bg-[#FAF9F6] rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-white px-5 py-4 border-b border-[#16293E]/10 flex items-center justify-between flex-shrink-0">
              <h3 className="font-serif text-lg font-bold text-[#16293E]">{profileTutor.name}</h3>
              <button
                type="button"
                onClick={() => setProfileTutorId(null)}
                className="p-1 text-[#5C6670] hover:text-[#16293E] cursor-pointer"
                aria-label="Close profile"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <EditorialPortrait palette={profileTutor.palette} name={profileTutor.name} />
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {profileTutor.isExMoe && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#16293E] text-[#E5D3B3] text-[10px] font-semibold">
                        <Award className="w-2.5 h-2.5" /> Ex-MOE
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F7F1E5] border border-[#B08D57]/35 text-[#7D5E2A] text-[10px] font-semibold">
                      <ShieldCheck className="w-2.5 h-2.5" /> Verified
                    </span>
                  </div>
                  <p className="text-[#3F4A56] leading-relaxed">{profileTutor.bio}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-2">
                <h4 className="font-bold text-[#16293E] flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#B08D57]" />
                  <span>Verified Credentials &amp; Grades</span>
                </h4>
                <ul className="space-y-1.5 text-[#3F4A56]">
                  {profileTutor.credentialsList.map((cred, idx) => (
                    <li key={`${cred}-${idx}`} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4D57] flex-shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {profileTutor.fitTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-[#F2F5F7] text-[#1E4D57] text-[10.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-[#16293E]">
                    Verified Reviews ({profileTutor.reviewCount})
                  </h4>
                  <span className="text-[10.5px] text-[#5C6670]">Newest first</span>
                </div>
                <div className="divide-y divide-[#16293E]/8">
                  {sortReviewsNewestFirst(profileTutor.reviews).map((rev) => (
                    <div key={rev.id} className="py-2.5 first:pt-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#16293E]">{rev.author}</span>
                        <span className="text-[10px] text-[#5C6670] tabular-nums">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-[#B08D57] font-bold">
                          {'★'.repeat(rev.rating)}
                        </span>
                        <span className="text-[#1E4D57] font-medium">{rev.roleTag}</span>
                      </div>
                      <p className="text-[#3F4A56] leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleSubmitReview}
                className="bg-white rounded-2xl border border-[#16293E]/12 p-3.5 space-y-2.5"
              >
                <h4 className="font-bold text-[#16293E]">Add a Verified Review (Live Demo)</h4>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={reviewDraft.rating}
                    onChange={(e) => setReviewDraft((p) => ({ ...p, rating: e.target.value }))}
                    className="px-2.5 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#16293E]/15"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                  <input
                    type="text"
                    value={reviewDraft.subject}
                    onChange={(e) => setReviewDraft((p) => ({ ...p, subject: e.target.value }))}
                    placeholder="Subject e.g. Sec 4 A-Math"
                    className="px-2.5 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#16293E]/15"
                  />
                </div>
                <textarea
                  rows={2}
                  value={reviewDraft.comment}
                  onChange={(e) => setReviewDraft((p) => ({ ...p, comment: e.target.value }))}
                  placeholder="Share honest lesson feedback..."
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF9F6] border border-[#16293E]/15 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-[#1E4D57] text-white font-semibold cursor-pointer"
                >
                  Submit Review (Sorts to Top)
                </button>
              </form>
            </div>

            <div className="bg-white px-5 py-3 border-t border-[#16293E]/10 flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  const payload = {
                    tutorId: profileTutor.id,
                    tutorName: profileTutor.name,
                    context: `${profileTutor.subjects.join(' / ')} Inquiry`
                  };
                  setProfileTutorId(null);
                  handleOpenAskModal(payload);
                }}
                className="px-3.5 py-2.5 rounded-xl border border-[#16293E]/18 text-xs font-semibold text-[#1E4D57] cursor-pointer"
              >
                Ask Bot
              </button>
              <button
                type="button"
                onClick={() => handleOpenBooking(profileTutor)}
                className="flex-1 py-2.5 rounded-xl bg-[#16293E] text-white text-xs font-bold cursor-pointer"
              >
                Book 1st Lesson • S${profileTutor.rate}/hr
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 3: ASSIGNMENT DETAILS BOTTOM SHEET                          */}
      {/* ================================================================= */}
      {detailsJob && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      detailsJob.status === 'OPEN'
                        ? 'bg-[#E3F1EA] text-[#1E4D57]'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {detailsJob.status}
                  </span>
                  <span className="font-mono text-xs text-[#5C6670]">{detailsJob.id}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#16293E] mt-1">
                  {detailsJob.subjects.join(', ')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailsJob(null)}
                className="p-1 text-[#5C6670] hover:text-[#16293E] cursor-pointer"
                aria-label="Close job details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="divide-y divide-[#16293E]/8 text-xs">
              {[
                ['Levels / Stream', detailsJob.levels.join(' / ')],
                ['Rate Range', `S$${detailsJob.minBudget}–${detailsJob.maxBudget}/hr`],
                ['Mode & Area', detailsJob.mode === 'Online' ? 'Online' : detailsJob.location],
                ['Frequency', detailsJob.frequency],
                ['Start / Slot', detailsJob.startDate],
                ['Tutor Preference', `${detailsJob.tutorTier} • ${detailsJob.genderPref}`],
                ['Listing Expiry', detailsJob.urgency],
                ['Special Needs', detailsJob.specialNeeds],
                ['Goals', detailsJob.goals]
              ].map(([label, val]) => (
                <div key={label} className="py-2 flex items-start justify-between gap-4">
                  <dt className="text-[#5C6670] flex-shrink-0">{label}</dt>
                  <dd className="text-[#16293E] font-medium text-right">{val}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const target = detailsJob;
                  setDetailsJob(null);
                  handleOpenAskModal({
                    tutorId: myTutorProfile.id,
                    tutorName: myTutorProfile.name,
                    context: `${target.subjects.join(', ')} • ${target.id}`,
                    fromLabel: target.parentName
                  });
                }}
                className="px-3.5 py-2.5 rounded-xl border border-[#16293E]/18 text-xs font-semibold text-[#1E4D57] cursor-pointer"
              >
                Ask Bot
              </button>
              <button
                type="button"
                disabled={detailsJob.status !== 'OPEN' || appliedJobIds.includes(detailsJob.id)}
                onClick={() => {
                  handleApplyJob(detailsJob.id);
                  setDetailsJob(null);
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold ${
                  detailsJob.status !== 'OPEN'
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : appliedJobIds.includes(detailsJob.id)
                    ? 'bg-[#E3F1EA] text-[#1E4D57] cursor-default'
                    : 'bg-[#16293E] text-white hover:bg-[#0F1E2E] cursor-pointer'
                }`}
              >
                {appliedJobIds.includes(detailsJob.id)
                  ? 'Applied ✓'
                  : detailsJob.status === 'OPEN'
                  ? '1-Tap Apply Now'
                  : 'Listing Closed'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 4: ASK VIA AUTOMATED RELAY BOT (@SGTutor_Bot)               */}
      {/* ================================================================= */}
      {askModalContext && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleSendRelayQuestion}
            className="w-full sm:max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-3.5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#1E4D57]">
                  Private @SGTutor_Bot Relay
                </p>
                <h3 className="font-serif text-lg font-bold text-[#16293E] mt-0.5">
                  Ask {askModalContext.tutorName}
                </h3>
                <p className="text-[11px] text-[#5C6670]">{askModalContext.context}</p>
              </div>
              <button
                type="button"
                onClick={() => setAskModalContext(null)}
                className="p-1 text-[#5C6670] hover:text-[#16293E] cursor-pointer"
                aria-label="Close question modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESET_QUESTIONS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAskQuestionText(preset)}
                  className="px-2.5 py-1 rounded-full bg-[#F3F6F9] hover:bg-[#E4EBEF] text-[10.5px] font-medium text-[#16293E] text-left cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={askQuestionText}
              onChange={(e) => setAskQuestionText(e.target.value)}
              placeholder="Ask about schedule, syllabus, or materials (try typing 9123 4567 to test auto-masking)..."
              className="w-full px-3 py-2 text-xs bg-[#FAF9F6] border border-[#16293E]/15 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#1E4D57] resize-none"
            />

            <p className="text-[10.5px] text-[#5C6670] flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-[#1E4D57] flex-shrink-0" />
              <span>Phone numbers &amp; @handles are automatically hidden until paid.</span>
            </p>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1E4D57] text-white text-xs font-bold hover:bg-[#163A42] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Tagged #Q Question</span>
            </button>
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 5: BOOK 1ST LESSON (PAYNOW PROTECTED HOLD)                  */}
      {/* ================================================================= */}
      {bookingTutor && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleConfirmBookingPayment}
            className="w-full sm:max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-3.5 shadow-2xl text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#B08D57]">
                  1st Lesson Protected Payment Hold
                </p>
                <h3 className="font-serif text-lg font-bold text-[#16293E] mt-0.5">
                  {bookingTutor.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingTutor(null)}
                className="p-1 text-[#5C6670] cursor-pointer"
                aria-label="Close booking checkout"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {bookingTutor.modes.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setBookingMode(m)}
                  className={`py-2 rounded-xl font-semibold border cursor-pointer ${
                    bookingMode === m
                      ? 'bg-[#16293E] text-white border-[#16293E]'
                      : 'bg-[#FAF9F6] text-[#3F4A56] border-[#16293E]/15'
                  }`}
                >
                  {m} Tuition
                </button>
              ))}
            </div>

            <div>
              <label className="block font-semibold text-[#16293E] mb-1">1st Lesson Slot</label>
              <select
                value={bookingSlot}
                onChange={(e) => setBookingSlot(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF9F6] border border-[#16293E]/15"
              >
                <option>Sat 10:00 AM – 12:00 PM</option>
                <option>Sun 2:00 PM – 4:00 PM</option>
                <option>Thu 7:00 PM – 9:00 PM</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#16293E] mb-1">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'PayNow', sub: 'Default • 1.3% fee' },
                  { id: 'Card', sub: '3.4% + S$0.50' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-2 rounded-xl border text-left cursor-pointer ${
                      paymentMethod === opt.id
                        ? 'border-[#1E4D57] bg-[#EEF5F2]'
                        : 'border-[#16293E]/15 bg-[#FAF9F6]'
                    }`}
                  >
                    <p className="font-bold text-[#16293E]">{opt.id}</p>
                    <p className="text-[10px] text-[#5C6670]">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {userRole === 'student13_17' && bookingMode === 'Home' && (
              <label className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={parentApprovedHome}
                  onChange={(e) => setParentApprovedHome(e.target.checked)}
                  className="mt-0.5 accent-[#1E4D57]"
                />
                <span className="text-[11px] text-amber-900">
                  <strong>PDPA Under-18 Safety:</strong> Parent approval link confirmed for this
                  home tuition visit.
                </span>
              </label>
            )}

            <div className="bg-[#FAF9F6] rounded-xl p-3 space-y-1 border border-[#16293E]/10">
              <div className="flex justify-between">
                <span>1st Lesson (2 hrs × S${bookingTutor.rate})</span>
                <strong className="tabular-nums">S${bookingTutor.rate * 2}</strong>
              </div>
              <div className="flex justify-between text-[#5C6670]">
                <span>Parent booking fee</span>
                <span>S$0</span>
              </div>
              <p className="text-[10.5px] text-[#1E4D57] pt-1">
                Held safely by licensed partner for 24h after lesson. Direct WhatsApp &amp; Telegram
                unlock instantly upon payment.
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#16293E] text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>Pay S${bookingTutor.rate * 2} &amp; Unlock Contacts</span>
            </button>
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 6: SIGN IN & PDPA AGE-GATE ROLE SWITCHER                    */}
      {/* ================================================================= */}
      {showRoleModal && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-3.5 shadow-2xl text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#16293E]">Switch Role / Age Gate</h3>
              <button
                type="button"
                onClick={() => setShowRoleModal(false)}
                className="p-1 text-[#5C6670] cursor-pointer"
                aria-label="Close role modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[11px] text-[#5C6670] leading-relaxed">
              Preview Singapore PDPA minor safety rules across every user role.
            </p>
            <div className="space-y-2">
              {[
                { id: 'parent', title: 'Parent Account', desc: 'Full browsing, requests & 1st Lesson checkout.' },
                { id: 'student13_17', title: 'Student (13–17 yrs)', desc: 'Plain-language consent + parent approval required for Home tuition.' },
                { id: 'studentUnder13', title: 'Student (Under 13)', desc: 'Blocked from self-booking; routed to Parent account setup.' },
                { id: 'student18', title: 'Adult Student (18+)', desc: 'Self-serve Poly, Uni & Adult learner access.' },
                { id: 'tutor', title: 'Tutor Account', desc: 'Switches sg.tutor header into Teach mode.' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setUserRole(opt.id);
                    if (opt.id === 'tutor') {
                      setWebMode('tutor');
                    } else {
                      setWebMode('family');
                    }
                    setShowRoleModal(false);
                    showToast(`Switched preview role to ${opt.title}.`, 'navy');
                  }}
                  className={`w-full text-left p-3 rounded-xl border cursor-pointer transition-colors ${
                    userRole === opt.id
                      ? 'border-[#16293E] bg-[#F5F2EB]'
                      : 'border-[#16293E]/12 bg-white hover:bg-[#FAF9F6]'
                  }`}
                >
                  <p className="font-bold text-[#16293E]">{opt.title}</p>
                  <p className="text-[10.5px] text-[#5C6670] mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
            {userRole === 'studentUnder13' && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2 text-[11px]">
                <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>
                  Under Singapore PDPA children&apos;s data guidelines, learners under 13 require a
                  parent or guardian to register and manage bookings.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODAL 7: REPORT 24-HOUR HOLD ISSUE                                */}
      {/* ================================================================= */}
      {showIssueModal && (
        <div className="fixed inset-0 z-50 bg-[#16293E]/55 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleSubmitIssue}
            className="w-full sm:max-w-sm bg-white rounded-t-3xl sm:rounded-2xl p-5 space-y-3.5 shadow-2xl text-xs"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#16293E]">Pause 24h Payment Hold</h3>
              <button
                type="button"
                onClick={() => setShowIssueModal(false)}
                className="p-1 text-[#5C6670] cursor-pointer"
                aria-label="Close issue modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {['Tutor No-Show', 'Late Cancellation (<24h)', 'Credential Mismatch'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setIssueReason(r)}
                  className={`w-full text-left px-3 py-2 rounded-xl border font-semibold cursor-pointer ${
                    issueReason === r
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-[#16293E]/15 text-[#3F4A56]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#8A5A00] text-white font-bold cursor-pointer"
            >
              Pause Payout for Review
            </button>
          </form>
        </div>
      )}
    </div>
  );
}