export const INITIAL_NEXT_VISIT = {
  title: 'Brace Adjustment #2',
  dentist: 'Dr. Reyes',
  date: 'Oct 24, 2026',
  time: '10:00 AM',
  daysAway: 5,
  carePrep: [
    'Brush thoroughly before your visit',
    'Avoid sticky or hard foods for 24 hrs prior',
    'Bring your retainer case',
  ],
};

export const INITIAL_FOLLOW_UP = {
  title: 'Next Brace Adjustment #3',
  recommendedDate: 'Nov 21',
};

export const INITIAL_TIMELINE = [
  {
    status: 'done',
    title: 'Initial Consultation',
    date: 'Aug 2, 2026',
    note: 'Full exam completed, treatment plan set.',
    dentist: 'Dr. Reyes',
    room: 'Room 2A',
    clinicalNotes:
      'Panoramic X-ray & digital 3D scan taken. Comprehensive upper/lower orthodontic plan approved.',
    aftercare:
      'Aftercare: Review your treatment plan and maintain routine brushing & flossing.',
  },
  {
    status: 'done',
    title: 'Braces Fitted',
    date: 'Aug 20, 2026',
    note: 'Upper + lower brackets placed.',
    dentist: 'Dr. Reyes',
    room: 'Room 2A',
    clinicalNotes:
      'Bonded ceramic/metal brackets on upper and lower arches; placed initial .014 NiTi archwire.',
    aftercare:
      'Aftercare: Stick to soft foods for 48 hours and use wax if mild cheek irritation occurs.',
  },
  {
    status: 'done',
    title: 'Brace Adjustment #1',
    date: 'Sep 24, 2026',
    note: 'Wire tightened, no issues.',
    dentist: 'Dr. Reyes',
    room: 'Room 2A',
    clinicalNotes:
      'Upgraded to .016 NiTi wire and replaced ligature ties. Good oral hygiene noted; no loose brackets.',
    aftercare:
      'Aftercare: Avoid hard or sticky foods for 48 hours; use wax if mild cheek irritation occurs.',
  },
  {
    status: 'active',
    title: 'Brace Adjustment #2',
    date: 'Oct 24, 2026',
    note: 'Upcoming with Dr. Reyes.',
  },
  {
    status: 'future',
    title: 'Brace Adjustment #3',
    date: 'Nov 21, 2026 (est.)',
  },
  {
    status: 'future',
    title: 'Debonding & Retainer Fitting',
    date: 'Feb 2028 (est.)',
  },
];

export const SERVICES = [
  {
    id: 'brace_adjust',
    name: 'Brace Adjustment',
    mins: 30,
    cat: 'Braces',
    displayCat: 'Orthodontics',
    dentist: 'Dr. Reyes',
    keywords: ['braces', 'tighten', 'wire', 'adjustment', 'ortho'],
    description:
      'Your orthodontist checks tooth movement, replaces worn elastics, and gently tightens the archwire to keep alignment on track.',
    prepTip: 'Brush thoroughly beforehand and bring your retainer case.',
  },
  {
    id: 'broken_bracket',
    name: 'Broken Bracket / Poking Wire',
    mins: 20,
    cat: 'Urgent',
    displayCat: 'Urgent',
    dentist: 'Dr. Reyes',
    urgent: true,
    keywords: ['urgent', 'pain', 'poking', 'loose bracket', 'emergency'],
    description:
      'Quick comfort repair to re-bond a loose bracket or trim and tuck a sharp wire irritating your cheek or gums.',
    prepTip: 'Use orthodontic wax over sharp spots until your visit.',
  },
  {
    id: 'retainer_check',
    name: 'Retainer Check',
    mins: 20,
    cat: 'Braces',
    displayCat: 'Orthodontics',
    dentist: 'Dr. Reyes',
    keywords: ['retainer', 'fit', 'loose', 'ortho', 'alignment'],
    description:
      'Ensures your retainer fits snugly and continues holding your teeth in their corrected positions.',
    prepTip: 'Bring both upper and lower retainers to the clinic.',
  },
  {
    id: 'cleaning',
    name: 'Routine Cleaning',
    mins: 30,
    cat: 'General',
    displayCat: 'General',
    dentist: 'Dr. Santos',
    keywords: ['plaque', 'tartar', 'hygiene', 'polish', 'cleaning'],
    description:
      'Gentle ultrasonic scaling and polishing to remove plaque, tartar buildup, and surface stains along the gumline.',
    prepTip: 'Let us know if you have sensitive gums or cold sensitivity.',
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    mins: 60,
    cat: 'General',
    displayCat: 'General',
    dentist: 'Dr. Santos',
    keywords: ['yellow', 'stains', 'brighten', 'bleach', 'whitening'],
    description:
      'In-clinic brightening treatment that safely lifts deep coffee, tea, and everyday discoloration in a single session.',
    prepTip: 'Avoid coffee, tea, and red wine for 24 hours after treatment.',
  },
  {
    id: 'checkup',
    name: 'Dental Checkup',
    mins: 30,
    cat: 'General',
    displayCat: 'General',
    dentist: 'Dr. Santos',
    keywords: ['exam', 'cavity', 'checkup', 'toothache', 'sensitivity'],
    description:
      'Comprehensive tooth-by-tooth and gum exam to catch cavities, enamel wear, or early sensitivity before they worsen.',
    prepTip: 'Note any specific toothache or hot/cold triggers.',
  },
  {
    id: 'extraction',
    name: 'Tooth Extraction',
    mins: 45,
    cat: 'Surgery',
    displayCat: 'Surgery',
    dentist: 'Dr. Cruz',
    keywords: ['surgery', 'wisdom tooth', 'pull', 'severe pain', 'extraction'],
    description:
      'Comfortable, numbed removal of a damaged, decayed, or impacted tooth to relieve pain and protect surrounding teeth.',
    prepTip: 'Disclose blood thinners or current medications in your notes.',
  },
  {
    id: 'wisdom',
    name: 'Wisdom Tooth Consultation',
    mins: 30,
    cat: 'Surgery',
    displayCat: 'Surgery',
    dentist: 'Dr. Cruz',
    keywords: ['wisdom', 'jaw pain', 'swelling', 'impacted', 'surgery'],
    description:
      'Evaluation of wisdom tooth position, crowding, and gum inflammation to decide if monitoring or removal is best.',
    prepTip: 'Avoid eating for 2 hours prior if imaging is planned.',
  },
  {
    id: 'surgery_followup',
    name: 'Surgery Follow-Up',
    mins: 20,
    cat: 'Surgery',
    displayCat: 'Surgery',
    dentist: 'Dr. Cruz',
    keywords: ['stitches', 'healing', 'post-op', 'swelling', 'follow-up'],
    description:
      'Short healing check after an extraction or oral procedure to inspect tissue recovery and remove sutures if needed.',
    prepTip: 'Note any lingering swelling or discomfort since your visit.',
  },
];

export const DENTISTS = [
  {
    name: 'Dr. Reyes',
    specialty: 'Orthodontist',
    clinic: 'BrightSmile Clinic',
    rating: 4.9,
    location: 'Room 2A',
    color: '#007AFF',
  },
  {
    name: 'Dr. Santos',
    specialty: 'General Dentist',
    clinic: 'BrightSmile Clinic',
    rating: 4.8,
    location: 'Room 1B',
    color: '#5856D6',
  },
  {
    name: 'Dr. Cruz',
    specialty: 'Oral Surgeon',
    clinic: 'BrightSmile Clinic',
    rating: 4.7,
    location: 'Room 3C',
    color: '#FF3B30',
  },
];

export const CAT_COLORS = {
  General: '#007AFF',
  Braces: '#5856D6',
  Surgery: '#FF3B30',
  Urgent: '#FF9500',
};

export const PREP_NOTES = {
  extraction: 'Please disclose any blood thinners or current medications in the notes below.',
  wisdom: 'List your current medications and avoid eating for 2 hours before your visit.',
  surgery_followup: 'Note any swelling, pain, or discomfort since your procedure.',
  broken_bracket: 'Describe what feels loose, sharp, or poking so we can prepare the right tools.',
  whitening: 'Avoid coffee, tea, red wine, and smoking for 24 hours after your visit.',
};

export const BOOKED_SLOTS = ['9:00 AM', '9:30 AM', '1:00 PM'];

export const ALL_SLOTS = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
];

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const WEEKDAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export const DENTAL_INSIGHTS = [
  {
    id: 'acid_wait',
    category: 'Enamel Care',
    readTime: '2 min read',
    title: 'Wait 30 minutes after coffee or citrus before brushing',
    fact: 'Acidic drinks temporarily soften tooth enamel for about 20–30 minutes.',
    tip: 'Rinse with plain water right after drinking, then brush once saliva naturally re-hardens your enamel.',
  },
  {
    id: 'floss_first',
    category: 'Gum Health',
    readTime: '2 min read',
    title: 'Floss before you brush at night',
    fact: 'Nearly 40% of tooth surfaces sit between teeth where bristles cannot reach.',
    tip: 'Flossing first clears trapped debris so fluoride toothpaste can coat and protect between teeth.',
  },
  {
    id: 'angle_45',
    category: 'Brushing Technique',
    readTime: '2 min read',
    title: 'Angle your brush 45° toward the gumline',
    fact: 'Hard horizontal scrubbing can cause gum recession and enamel wear over time.',
    tip: 'Use gentle circular strokes at a 45° angle along the gums and around braces brackets for 2 full minutes.',
  },
  {
    id: 'replace_brush',
    category: 'Daily Hygiene',
    readTime: '1 min read',
    title: 'Swap your toothbrush every 3 months',
    fact: 'Worn, splayed bristles remove significantly less plaque and can irritate gums.',
    tip: 'Replace your brush or electric head every 3 months—or sooner if bristles flare out or after a cold.',
  },
  {
    id: 'water_rinse',
    category: 'Smart Habits',
    readTime: '1 min read',
    title: 'Swish water after snacks, tea, or sweets',
    fact: 'Bacteria feed on leftover sugars and produce enamel-eroding acid within minutes.',
    tip: 'A quick rinse with water dilutes acids, washes away staining pigments, and keeps breath fresh.',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_upcoming',
    title: 'Upcoming Visit Reminder',
    body: 'Brace Adjustment #2 with Dr. Reyes is in 5 days (Oct 24 at 10:00 AM).',
    time: '2h ago',
    type: 'appointment',
    unread: true,
  },
  {
    id: 'notif_prep',
    title: 'Pre-Visit Care Checklist',
    body: 'Remember to avoid sticky foods 24 hrs prior and bring your retainer case.',
    time: '1d ago',
    type: 'prep',
    unread: true,
  },
  {
    id: 'notif_timeline',
    title: 'Treatment Milestone Logged',
    body: 'Brace Adjustment #1 was marked completed by Dr. Reyes.',
    time: 'Sep 24',
    type: 'timeline',
    unread: false,
  },
];

export const PATIENT_PROFILE = {
  fullName: 'Sarah Mendoza',
  patientId: 'BL-2026-0418',
  phone: '+63 917 555 0142',
  email: 'sarah.m@email.com',
  branch: 'BrightSmile Clinic — Main',
  plan: 'SmileCare Orthodontic Plan',
  allergies: 'No known drug allergies',
};
