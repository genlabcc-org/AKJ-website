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
    shortGroup: 'Early Years',
    options: ['EY1 (Pre-KG)', 'EY2 (LKG)', 'EY3 (UKG)'],
  },
  {
    group: 'Cambridge Primary (Ages 5–11)',
    shortGroup: 'Cambridge Primary',
    options: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
  },
  {
    group: 'Cambridge Lower Secondary (Ages 11–14)',
    shortGroup: 'Lower Secondary',
    options: ['Grade 6', 'Grade 7', 'Grade 8'],
  },
  {
    group: 'Cambridge Upper Secondary / IGCSE (Ages 14–16)',
    shortGroup: 'Upper Secondary / IGCSE',
    options: ['Grade 9', 'Grade 10'],
  },
];

const CANONICAL_GRADE_ORDER = ACHIEVEMENT_GRADE_GROUPS.flatMap((grp) => grp.options);

const LEGACY_GRADE_MAP = {
  'ey1 (pre-kg)': ['EY1 (Pre-KG)'],
  ey1: ['EY1 (Pre-KG)'],
  'pre-kg': ['EY1 (Pre-KG)'],
  'ey2 (lkg)': ['EY2 (LKG)'],
  ey2: ['EY2 (LKG)'],
  lkg: ['EY2 (LKG)'],
  'ey3 (ukg)': ['EY3 (UKG)'],
  ey3: ['EY3 (UKG)'],
  ukg: ['EY3 (UKG)'],
  'early years (all)': ['EY1 (Pre-KG)', 'EY2 (LKG)', 'EY3 (UKG)'],
  'ey1, ey2, ey3': ['EY1 (Pre-KG)', 'EY2 (LKG)', 'EY3 (UKG)'],
  'primary (all)': ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
  'grade 1 – grade 5': ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
  'grade 1 - grade 5': ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
  'lower secondary (all)': ['Grade 6', 'Grade 7', 'Grade 8'],
  'grade 6 – grade 8': ['Grade 6', 'Grade 7', 'Grade 8'],
  'grade 6 - grade 8': ['Grade 6', 'Grade 7', 'Grade 8'],
  'upper secondary (all)': ['Grade 9', 'Grade 10'],
  'grade 9 – grade 10': ['Grade 9', 'Grade 10'],
  'grade 9 - grade 10': ['Grade 9', 'Grade 10'],
};

const STAGE_LABELS = {
  ey: 'Early Years',
  primary: 'Primary',
  'lower-sec': 'Lower Secondary',
  igcse: 'Upper Secondary',
};

function sortAndDedupeGrades(grades) {
  const unique = [];
  const seen = new Set();

  for (const item of grades) {
    const trimmed = String(item || '').trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    unique.push(trimmed);
  }

  return unique.sort((a, b) => {
    const idxA = CANONICAL_GRADE_ORDER.indexOf(a);
    const idxB = CANONICAL_GRADE_ORDER.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });
}

export function parseAchievementGrades(gradeValue) {
  if (!gradeValue) return [];

  const tokens = [];
  if (Array.isArray(gradeValue)) {
    tokens.push(...gradeValue);
  } else {
    const raw = String(gradeValue).trim();
    if (!raw) return [];
    const directLegacy = LEGACY_GRADE_MAP[raw.toLowerCase()];
    if (directLegacy) {
      return [...directLegacy];
    }
    tokens.push(...raw.split(',').map((part) => part.trim()).filter(Boolean));
  }

  const expanded = [];
  for (const token of tokens) {
    const trimmed = String(token || '').trim();
    if (!trimmed) continue;
    const mapped = LEGACY_GRADE_MAP[trimmed.toLowerCase()];
    if (mapped) {
      expanded.push(...mapped);
      continue;
    }
    const canonical = CANONICAL_GRADE_ORDER.find(
      (opt) => opt.toLowerCase() === trimmed.toLowerCase()
    );
    expanded.push(canonical || trimmed);
  }

  return sortAndDedupeGrades(expanded);
}

export function formatAchievementGrades(selectedGrades) {
  if (!Array.isArray(selectedGrades)) {
    return String(selectedGrades || '').trim();
  }
  return sortAndDedupeGrades(selectedGrades).join(', ');
}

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

export function getAchievementGradeStages(grade) {
  const val = String(grade || '').trim().toLowerCase();
  if (!val) return ['primary'];

  const stages = [];
  if (
    /\bey\s*[1-3]\b/.test(val) ||
    val.includes('pre-kg') ||
    val.includes('lkg') ||
    val.includes('ukg') ||
    val.includes('early')
  ) {
    stages.push('ey');
  }
  if (/\bgrade\s*[1-5]\b/.test(val) || val.includes('primary')) {
    stages.push('primary');
  }
  if (/\bgrade\s*[6-8]\b/.test(val) || val.includes('lower')) {
    stages.push('lower-sec');
  }
  if (/\bgrade\s*(?:9|10)\b/.test(val) || val.includes('upper') || val.includes('igcse')) {
    stages.push('igcse');
  }

  return stages.length > 0 ? stages : ['primary'];
}

export function getAchievementGradeStage(grade) {
  return getAchievementGradeStages(grade)[0];
}

export function getAchievementStageLabel(grade) {
  const stages = getAchievementGradeStages(grade);
  if (stages.length >= 4) return 'Whole School';
  return stages.map((stage) => STAGE_LABELS[stage] || 'Milestone').join(' · ');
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
