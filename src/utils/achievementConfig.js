export const ACHIEVEMENT_CATEGORIES = [
  'Academics',
  'Arts & Creativity',
  'Sports',
  'Competitions',
  'Clubs',
  'Leadership & Service',
];

export const ACHIEVEMENT_GRADE_GROUPS = [
  {
    group: 'Early Years (Ages 3–6)',
    options: ['EY1 (Pre-KG)', 'EY2 (LKG)', 'EY3 (UKG)', 'Early Years (All)', 'EY1, EY2, EY3'],
  },
  {
    group: 'Cambridge Primary (Ages 5–11)',
    options: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Primary (All)', 'Grade 1 – Grade 5'],
  },
  {
    group: 'Cambridge Lower Secondary (Ages 11–14)',
    options: ['Grade 6', 'Grade 7', 'Grade 8', 'Lower Secondary (All)', 'Grade 6 – Grade 8'],
  },
  {
    group: 'Cambridge Upper Secondary / IGCSE (Ages 14–16)',
    options: ['Grade 9', 'Grade 10', 'Upper Secondary (All)', 'Grade 9 – Grade 10'],
  },
];

export function normalizeAchievementCategoryId(category) {
  const val = String(category || '').trim().toLowerCase();
  if (val.includes('academic')) return 'academics';
  if (val.includes('art') || val.includes('creativ')) return 'arts-creativity';
  if (val.includes('sport')) return 'sports';
  if (val.includes('compet')) return 'competitions';
  if (val.includes('club')) return 'clubs';
  if (val.includes('lead') || val.includes('service')) return 'leadership-service';
  return 'academics';
}

export function getAchievementGradeStage(grade) {
  const val = String(grade || '').trim().toLowerCase();
  if (
    val.includes('ey') ||
    val.includes('pre-kg') ||
    val.includes('lkg') ||
    val.includes('ukg') ||
    val.includes('early')
  ) {
    return 'ey';
  }
  if (/grade\s*[1-5]\b/.test(val) || val.includes('primary')) {
    return 'primary';
  }
  if (/grade\s*[6-8]\b/.test(val) || val.includes('lower')) {
    return 'lower-sec';
  }
  if (/grade\s*(9|10)\b/.test(val) || val.includes('upper') || val.includes('igcse')) {
    return 'igcse';
  }
  return 'primary';
}

export function getAchievementStageLabel(grade) {
  const stage = getAchievementGradeStage(grade);
  switch (stage) {
    case 'ey':
      return 'Early Years';
    case 'primary':
      return 'Primary';
    case 'lower-sec':
      return 'Lower Secondary';
    case 'igcse':
      return 'Upper Secondary';
    default:
      return 'Milestone';
  }
}

export const DEFAULT_CATEGORY_DEFINITIONS = [
  {
    id: 'academics',
    title: 'ACADEMICS',
    scope: 'EY1 – GRADE 10',
    desc: 'Celebrating intellectual curiosity, scientific enquiry and independent project work from foundational years to IGCSE.',
  },
  {
    id: 'arts-creativity',
    title: 'ARTS & CREATIVITY',
    scope: 'EY1 – GRADE 10',
    desc: 'From a first painting in EY1 to mature visual arts, design and performance projects in Grade 10.',
  },
  {
    id: 'sports',
    title: 'SPORTS',
    scope: 'EY1 – GRADE 10',
    desc: 'Nurturing physical fitness, gross motor coordination, teamwork and athletic perseverance across all grades.',
  },
  {
    id: 'competitions',
    title: 'COMPETITIONS',
    scope: 'EY1 – GRADE 10',
    desc: 'Opportunities for learners to challenge themselves, build confidence and represent the school with pride.',
  },
  {
    id: 'clubs',
    title: 'CLUBS',
    scope: 'EY1 – GRADE 10',
    desc: 'Co-curricular passion spaces where learners explore robotics, coding, astronomy, reading and specialised interests.',
  },
  {
    id: 'leadership-service',
    title: 'LEADERSHIP & SERVICE',
    scope: 'EY1 – GRADE 10',
    desc: 'Developing empathy, social responsibility and active global citizenship from early peer support to campus leadership.',
  },
];

export const DEFAULT_ACHIEVEMENTS_SEED = [
  // Academics
  {
    category: 'Academics',
    grade: 'EY1, EY2, EY3',
    title: 'Early Enquiry & Number Sense',
    description: 'Curiosity-led exploration, tactile counting, talk and guided observation.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Academics',
    grade: 'Grade 1 – Grade 5',
    title: 'Foundational Mastery',
    description: 'Strong foundations in English, Mathematics and Cambridge Science with hands-on investigation.',
    photo: '/images/s14.JPG',
    status: 'Published',
  },
  {
    category: 'Academics',
    grade: 'Grade 6 – Grade 8',
    title: 'Analytical & Experimental Enquiry',
    description: 'Deeper analytical thinking, laboratory experiments, and cross-disciplinary projects.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Academics',
    grade: 'Grade 9 – Grade 10',
    title: 'IGCSE Research & Projects',
    description: 'Rigorous coursework, extended investigations, and internationally recognised academic excellence.',
    photo: '',
    status: 'Published',
  },

  // Arts & Creativity
  {
    category: 'Arts & Creativity',
    grade: 'EY1, EY2, EY3',
    title: 'First Paintings & Mark-Making',
    description: 'Free sensory painting, colour mixing, fine motor exploration and joyful creative play.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Arts & Creativity',
    grade: 'Grade 1 – Grade 5',
    title: 'Visual Arts & Craftsmanship',
    description: 'Technique building in sketching, clay, mixed-media composition and choral music.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Arts & Creativity',
    grade: 'Grade 6 – Grade 8',
    title: 'Creative Interpretation',
    description: 'Thematic installations, theatrical performance, and digital design portfolio pieces.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Arts & Creativity',
    grade: 'Grade 9 – Grade 10',
    title: 'IGCSE Art & Design Portfolios',
    description: 'Independent studio practice, conceptual art studies, and exhibition curation.',
    photo: '',
    status: 'Published',
  },

  // Sports
  {
    category: 'Sports',
    grade: 'EY1, EY2, EY3',
    title: 'Motor Skills & Playful Movement',
    description: 'Balance, spatial awareness, obstacle play and joyful physical activity.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Sports',
    grade: 'Grade 1 – Grade 5',
    title: 'Athletics & Team Fundamentals',
    description: 'Track and field, gymnastics, ball games, and learning sportsmanship and team cooperation.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Sports',
    grade: 'Grade 6 – Grade 8',
    title: 'Discipline & Competitive Games',
    description: 'Inter-house tournaments, endurance building, tactical play, and individual athletics.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Sports',
    grade: 'Grade 9 – Grade 10',
    title: 'Athletic Leadership & Representation',
    description: 'School squad representation, advanced fitness conditioning, and tournament leadership.',
    photo: '',
    status: 'Published',
  },

  // Competitions
  {
    category: 'Competitions',
    grade: 'EY1, EY2, EY3',
    title: 'Early Expression & Rhyme',
    description: 'Classroom recitation, storytelling, and joyful early stage participation.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Competitions',
    grade: 'Grade 1 – Grade 5',
    title: 'Spelling Bees, Elocution & Quizzes',
    description: 'District spelling bees, public speaking contests, mental math challenges and science quizzes.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Competitions',
    grade: 'Grade 6 – Grade 8',
    title: 'Olympiads, Debates & MUN',
    description: 'Subject Olympiads, inter-school debates, Model United Nations and creative writing cups.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Competitions',
    grade: 'Grade 9 – Grade 10',
    title: 'Regional & National Contests',
    description: 'National hackathons, Cambridge challenge competitions, and external scholarly events.',
    photo: '',
    status: 'Published',
  },

  // Clubs
  {
    category: 'Clubs',
    grade: 'EY1, EY2, EY3',
    title: 'Early Coding & Nature Club',
    description: 'Bee-Bot navigation, campus nature walks, gardening and hands-on discovery.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Clubs',
    grade: 'Grade 1 – Grade 5',
    title: 'Robotics, Chess & Book Club',
    description: 'Introductory block coding, strategic chess puzzles, and reader discussion circles.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Clubs',
    grade: 'Grade 6 – Grade 8',
    title: 'STEM, Astronomy & Media',
    description: 'Telescope stargazing sessions, sensor prototyping, and campus newsletter reporting.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Clubs',
    grade: 'Grade 9 – Grade 10',
    title: 'Student-Led Societies',
    description: 'Peer tutoring societies, debate clubs, coding symposiums, and community outreach circles.',
    photo: '',
    status: 'Published',
  },

  // Leadership & Service
  {
    category: 'Leadership & Service',
    grade: 'EY1, EY2, EY3',
    title: 'Classroom Care & Sharing',
    description: 'Tidying together, empathy exercises, taking turns, and helping classmates.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Leadership & Service',
    grade: 'Grade 1 – Grade 5',
    title: 'Class Monitors & Peer Buddies',
    description: 'Welcoming younger learners, library stewardship, and environmental clean-up drives.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Leadership & Service',
    grade: 'Grade 6 – Grade 8',
    title: 'Student Council & Initiatives',
    description: 'Organising house events, campus sustainability drives, and peer conflict resolution.',
    photo: '',
    status: 'Published',
  },
  {
    category: 'Leadership & Service',
    grade: 'Grade 9 – Grade 10',
    title: 'Prefectorial Board & Community Action',
    description: 'Head learners, house captains, mentoring younger grades, and local community service projects.',
    photo: '',
    status: 'Published',
  },
];
