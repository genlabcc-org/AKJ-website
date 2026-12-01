import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import './Team.css';

const TEAM_GROUPS = [
  {
    id: 'leadership',
    title: 'LEADERSHIP',
    subtitle: 'Strategic Vision & Educational Governance',
    members: [
      {
        slug: 'adv-j-jin-jefrin-jose',
        name: 'Adv. J Jin Jefrin Jose',
        qualifications: 'B.A., B.L.',
        role: 'Chairman',
        group: 'Leadership',
        initials: 'JJ',
        photo: '/akj team/jin.jpeg',
        stage: 'Whole-School Governance (EY1 to Grade 10)',
        quote:
          "Education is the foundation on which every child's future is built, and I believe it must be within reach of every child who walks through our gates. At AKJ, our aim is simple: to provide quality education for all, regardless of background, and to ensure that every learner leaves us curious, confident and ready for the world.",
        bio: [
          'I may not be on campus every day, but the work of this school is always on my mind. Quality does not happen by chance. It is the result of careful planning, dedicated facilitators, supportive families and a clear commitment to doing things well, even when no one is watching. I have seen what happens when children are given the time, the care and the encouragement they need, and I am convinced that this is what makes a school truly worthwhile.',
          'Our Cambridge pathway gives us a shared standard to work towards, but standards alone are not enough. We must keep learning, keep listening and keep improving, so that each child receives the attention they deserve. My hope is that AKJ will be known not only for its results, but for the way it helps every learner discover their own potential and grow into a responsible, reflective and caring member of society.',
          'To the parents who entrust us with their children, thank you. To our facilitators and staff, thank you for the commitment you bring each day. Together, let us keep building a school where quality education is not a privilege for a few, but a promise kept for all.',
        ],
        focusAreas: [
          'Institutional Vision & Strategic Governance',
          'Cambridge International Pathway Stewardship',
          'Campus Infrastructure & Learner Welfare',
          'Community & Parent Partnership',
        ],
      },
      {
        slug: 'ms-geetha-viswanathan',
        name: 'Ms. Geetha Viswanathan',
        qualifications: 'M.Phil., M.A., B.Ed., B.A.',
        role: 'Director / Principal',
        group: 'Leadership',
        initials: 'GV',
        photo: '/akj team/geetha.jpeg',
        stage: 'Academic & School Leadership (EY1 to Grade 10)',
        quote:
          "Every child who walks into a classroom carries curiosity, and my life's work has been to protect that curiosity and help it grow. I have always treated every child with love and patience, because I believe no learner should ever feel left out. For more than sixteen years I have worked with the Cambridge approach, from the early years and primary classroom to leading and training the teachers who guide young learners every day. Along the way I started and developed my own curriculum and teaching methodology, built on the belief that a good curriculum is only as strong as the people who bring it to life.",
        bio: [
          'Cambridge is special because it asks children to think, not just to memorise. A child is encouraged to ask questions, explain their thinking, try again when something does not work and learn from their mistakes. These habits shape confident, responsible and reflective people who can solve problems they have never seen before, here in Thuckalay and anywhere in the world.',
          'My dream for AKJ is simple: every child, regardless of background, should have access to a quality international education such as Cambridge CAIE. I want our facilitators supported with regular training, our classrooms to be places of active learning and joy, and our learners measured by what they understand, not only by the marks they score. Progress should be checked all through the year, so that no child is left behind.',
          'The early years are where a lifelong love of learning begins. Children who are given play, stories, questions and encouragement at the start of their journey carry those gifts with them into the higher grades and beyond. Our youngest learners deserve as much care as our oldest, and I am committed to giving them both.',
          'To the parents who trust us with their children, thank you. Your partnership makes every achievement possible. To our facilitators, thank you for the dedication you show each day, often in ways no one sees. Together, let us build a school where children are not just taught, but truly prepared for life.',
        ],
        focusAreas: [
          'Whole-School Academic Leadership',
          'Cambridge Curriculum & Assessment Quality',
          'Facilitator Mentoring & Professional Development',
          'Holistic Learner Growth & Pastoral Care',
        ],
      },
    ],
  },
  {
    id: 'administration',
    title: 'ADMINISTRATION',
    subtitle: 'Academic Leadership & Operations',
    members: [
      {
        slug: 'ms-shunmugha-priya-r',
        name: 'Ms. Shunmugha Priya R',
        role: 'Academic Head',
        group: 'Administration',
        initials: 'SP',
        photo: '/akj team/priya.jpeg',
        stage: 'Curriculum Planning & Academic Excellence',
        quote:
          'I lead with purpose and inspire with passion, empowering young minds to explore, innovate, create and shine. I believe in nurturing curiosity, celebrating individuality and helping every learner discover their true potential. I work to build a culture of creativity, collaboration and continuous learning, where every idea is valued and every voice is heard. My vision is to inspire confidence, encourage independent thinking and shape responsible individuals ready to make a meaningful difference in the world.',
        bio: [
          'As Academic Head, Ms. Shunmugha Priya R oversees curriculum planning, instructional quality, and academic progression across Early Years, Primary, and Lower Secondary programmes at AKJ International School.',
          'She collaborates daily with subject facilitators and stage coordinators to align lesson design with Cambridge learning objectives and active-learning methodologies.',
        ],
        focusAreas: [
          'Cambridge Lesson Design & Alignment',
          'Formative & Summative Assessment Review',
          'Peer Observation & Facilitator Coaching',
          'Student Academic Progression Tracking',
        ],
      },
      {
        slug: 'mr-avinash-r-g',
        name: 'Mr. Avinash R G',
        role: 'Executive Director',
        group: 'Administration',
        initials: 'AR',
        photo: '/akj team/avinash.jpeg',
        stage: 'Institutional Strategy & Campus Operations',
        quote:
          'A thriving school combines strong academic standards with modern systems, safe spaces, and seamless support for students, parents, and educators.',
        bio: [
          'Mr. Avinash R G serves as Executive Director at AKJ International School, driving institutional growth, administrative excellence, technology integration, and student enrichment initiatives.',
          'He ensures that every operational and academic department works cohesively to provide families and learners with a responsive, future-ready schooling experience.',
        ],
        focusAreas: [
          'Executive Operations & Institutional Planning',
          'Digital Campus & Learning Technology',
          'Student Enrichment & Co-Curricular Systems',
          'Stakeholder & Parent Experience',
        ],
      },
      {
        slug: 'mr-satheendiran-s',
        name: 'Mr. Satheendiran S',
        role: 'Operations Manager',
        group: 'Administration',
        initials: 'SS',
        photo: '/akj team/satheendran.jpeg',
        stage: 'Campus Facilities, Safety & Logistics',
        quote:
          'Success comes from dedication, responsibility and the ability to turn plans into action.',
        bio: [
          'Hello! I am Satheendiran S, an experienced Operations Manager with 14 years of professional experience in administration and organizational management. I have experience in coordinating daily operations, managing administrative activities, maintaining records and ensuring the smooth functioning of the organization.',
          'I believe effective management requires proper planning, teamwork, clear communication and timely decision-making. I am committed to handling responsibilities efficiently, solving challenges and maintaining high standards of work. My goal is to contribute my knowledge and experience towards organizational growth and continuous improvement.',
        ],
        focusAreas: [
          'Campus Safety & Security Compliance',
          'Facilities & Infrastructure Maintenance',
          'Transport & Daily Logistics Management',
          'Organizational Growth & Continuous Improvement',
        ],
      },
      {
        slug: 'ms-nima-s',
        name: 'Ms. Nima S',
        role: 'Inventory & Resources Manager',
        group: 'Administration',
        initials: 'NS',
        photo: '/akj team/nima.jpeg',
        stage: 'Learning Resources & Classroom Provisioning',
        quote:
          'Every resource well kept is a step towards a better learning environment. I take care that the right materials reach the right hands at the right time, so our facilitators and learners can focus on what matters most.',
        bio: [
          'Ms. Nima S oversees academic inventory, laboratory and activity kits, library materials, and classroom resource distribution at AKJ International School.',
          'She partners with coordinators and facilitators so every learning space is equipped for inquiry-led Cambridge lessons.',
        ],
        focusAreas: [
          'Academic & Lab Resource Management',
          'Classroom Material Provisioning',
          'Library & Learning Kit Inventory',
          'Vendor & Procurement Coordination',
        ],
      },
    ],
  },
  {
    id: 'coordinators',
    title: 'COORDINATORS',
    subtitle: 'Early Years Leadership & Stage Coordination',
    members: [
      {
        slug: 'ms-divya-m',
        name: 'Ms. Divya M',
        role: 'Early Years Coordinator',
        group: 'Coordinators',
        initials: 'DM',
        photo: '/akj team/divya.jpeg',
        stage: 'Cambridge Early Years (EY1, EY2, EY3)',
        quote:
          'I am an enthusiastic Early Years Coordinator who believes in the magic of little beginnings. Through joyful experiences and meaningful connections, we learn, grow and shine together.',
        bio: [
          'Ms. Divya M leads the Early Years programme at AKJ International School, shaping play-based, inquiry-rich environments for children aged 3 to 6.',
          'She works closely with Early Years facilitators to nurture curiosity, early literacy, motor skills, and emotional readiness for Primary school.',
        ],
        focusAreas: [
          'Cambridge Early Years Framework',
          'Play-Based & Sensory Learning Design',
          'Early Literacy, Phonics & Number Sense',
          'Smooth Transition from EY3 to Grade 1',
        ],
      },
    ],
  },
  {
    id: 'facilitators',
    title: 'FACILITATORS',
    subtitle: 'Primary, Secondary & Specialist Educators',
    members: [
      {
        slug: 'ms-ananthi-v',
        name: 'Ms. Ananthi V',
        role: 'Mathematics Facilitator',
        group: 'Facilitators',
        initials: 'AV',
        photo: '/akj team/ananthi.jpeg',
        stage: 'Cambridge Mathematics',
        quote:
          'With over six years of teaching experience, I strive to make Mathematics meaningful, engaging and accessible to every learner. I believe every number tells a story, and every learner has the potential to solve it. My classroom encourages curiosity, logical thinking and confidence through joyful, hands-on learning.',
        focusAreas: [
          'Conceptual Mathematics & Problem Solving',
          'Hands-On Numeracy & Logical Thinking',
          'Differentiated Learner Support',
          'Continuous Formative Assessment & Feedback',
        ],
      },
      {
        slug: 'ms-adansia-mary-b',
        name: 'Ms. Adansia Mary B',
        role: 'English Facilitator',
        group: 'Facilitators',
        initials: 'AM',
        photo: '/akj team/adansia.jpeg',
        stage: 'Cambridge English',
        quote:
          'I am a dedicated educator with three years of Cambridge teaching experience. I believe in creating a positive, student-centred learning environment that inspires curiosity, creativity, confidence and lifelong learning.',
        focusAreas: [
          'Reading, Writing & Communication Skills',
          'Student-Centred Cambridge Pedagogy',
          'Creative Expression & Comprehension',
          'Lifelong Learning & Confidence Building',
        ],
      },
      {
        slug: 'ms-jeba-jincy-r',
        name: 'Ms. Jeba Jincy R',
        role: 'Science Facilitator',
        group: 'Facilitators',
        initials: 'JJ',
        photo: '/akj team/jeba.jpeg',
        stage: 'Cambridge Science & Scientific Enquiry',
        quote:
          'Reading the minds of little ones is harder than breaking stones, but I have the confidence to make it possible. My role is not only to share knowledge but to guide children to think independently, think critically and explore new ideas. I encourage children to ask questions, experiment and learn through real-life experiences, believing every child is unique and capable of great things.',
        focusAreas: [
          'Scientific Enquiry & Experimentation',
          'Critical & Independent Thinking',
          'Real-Life Experiential Learning',
          'Curiosity & Discovery-Led Science',
        ],
      },
      {
        slug: 'saranya-g-r',
        name: 'Ms. Saranya G R',
        role: 'Primary ICT Facilitator',
        group: 'Facilitators',
        initials: 'SG',
        photo: '/akj team/saranya.jpeg',
        stage: 'Cambridge Primary ICT',
        quote:
          'I currently serve as a Primary ICT Facilitator. I believe every child is a curious learner and an active explorer. I aim to make ICT engaging through hands-on activities and practical experiences, helping students develop digital skills, think creatively, solve problems and become confident, independent learners.',
        focusAreas: [
          'Digital Literacy & Computational Thinking',
          'Hands-On Practical ICT Activities',
          'Creative Problem Solving with Technology',
          'Responsible Digital Citizenship',
        ],
      },
      {
        slug: 'shanolija-f',
        name: 'Ms. Shanolija F',
        role: 'Physics Facilitator',
        group: 'Facilitators',
        initials: 'SF',
        photo: '/akj team/shano.jpeg',
        stage: 'Cambridge Science & Physics',
        quote:
          'I am a passionate Science Educator who believes learning should be meaningful, creative and enjoyable. Through innovative teaching, hands-on experiences and student-centred methods, I aim to inspire curiosity, develop critical thinking and nurture confident young minds.',
        focusAreas: [
          'Inquiry-Based Physics & Science',
          'Laboratory Investigation & Experiments',
          'Analytical & Critical Thinking',
          'Student-Centred Scientific Discovery',
        ],
      },
      {
        slug: 'abisha-a',
        name: 'Ms. Abisha A',
        role: 'Primary Mathematics Facilitator',
        group: 'Facilitators',
        initials: 'AA',
        photo: '/akj team/abisha.jpeg',
        stage: 'Cambridge Primary Mathematics',
        quote:
          'I currently serve as a Primary Mathematics Facilitator. I believe every child is a natural explorer, and my goal is to nurture that curiosity. By combining hands-on inquiry with structured thinking, I help young learners build confidence, ask meaningful questions, develop problem-solving skills and discover the joy of Mathematics.',
        focusAreas: [
          'Primary Mathematics & Number Sense',
          'Hands-On Inquiry & Structured Thinking',
          'Mathematical Problem Solving',
          'Building Confidence in Young Learners',
        ],
      },
      {
        slug: 'nisha-l',
        name: 'Ms. Nishamol L',
        role: 'Hindi Facilitator',
        group: 'Facilitators',
        initials: 'NL',
        photo: '/akj team/nisha.jpeg',
        stage: 'Hindi Language & Expression',
        quote:
          'Taking Little Minds Beyond Words! Every child is an explorer, and every new word is a discovery. I make Hindi learning an exciting journey through imagination, communication, creativity and exploration. My mission is to turn curiosity into knowledge, words into confidence and learning into unforgettable experiences.',
        focusAreas: [
          'Hindi Vocabulary, Reading & Fluency',
          'Imaginative Storytelling & Expression',
          'Interactive Language Communication',
          'Creative Cultural Appreciation',
        ],
      },
      {
        slug: 'akilsha-a',
        name: 'Ms. Akilsha A',
        role: 'Tamil Facilitator',
        group: 'Facilitators',
        initials: 'AK',
        photo: '/akj team/akilsha.jpeg',
        stage: 'Tamil Language & Heritage',
        quote:
          'I believe Tamil is not just a language to learn, but a world to explore. Through stories, games, creativity and joyful experiences, I bring Tamil to life in my classroom. I help children discover words, express ideas, explore our culture and learn with curiosity and confidence, turning every lesson into an experience.',
        focusAreas: [
          'Tamil Literature, Stories & Expression',
          'Activity & Game-Based Language Learning',
          'Cultural Heritage & Vocabulary Growth',
          'Confident Speaking & Reading Skills',
        ],
      },
      {
        slug: 'sheeba-g',
        name: 'Sheeba G',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'SG',
        stage: 'Cambridge Primary & Lower Secondary',
      },
      {
        slug: 'mr-abinesh-t',
        name: 'Mr. T. Abinesh',
        role: 'Physical Educator',
        group: 'Facilitators',
        initials: 'TA',
        stage: 'Physical Education, Sports & Wellness',
        quote:
          'Physical education is more than building strength and stamina; it is about nurturing discipline, resilience, teamwork, and confidence, empowering every student to grow in body, mind, and character.',
      },
    ],
  },
  {
    id: 'early-years',
    title: 'EARLY YEARS FACILITATORS',
    subtitle: 'Foundational Learning, Play & Discovery',
    members: [
      {
        slug: 'joyel-jebakani-j',
        name: 'Ms. Joyel J',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'JJ',
        photo: '/akj team/joyel jeba.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
        quote:
          'I am an Early Years Facilitator who aims to create joyful, engaging spaces where young minds feel empowered through knowledge, creativity and innovation. I believe education should be meaningful, and that every child is unique and deserves the chance to thrive.',
      },
      {
        slug: 'anesha-ragavi-r-v',
        name: 'Ms. Anesha Ragavi R V',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'AR',
        photo: '/akj team/aneesha.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
        quote:
          'In the early years, every moment is magic. I believe in learning through play, stories and laughter, where children grow not by pressure but by love. My classroom is a place where little hands create big dreams, questions are celebrated and every child learns to believe in themselves. I nurture young learners to become kind, confident and happy individuals.',
      },
      {
        slug: 'pathalis-anusha-d',
        name: 'Ms. Anusha D',
        role: 'Early Years Educator',
        group: 'Early Years Facilitators',
        initials: 'AD',
        photo: '/akj team/anusha.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
        quote:
          'I believe every child is born with a spark, and my purpose is to help that spark grow into a bright light. As an Early Years Educator, I bring patience, love and joyful learning to every day, creating a safe space where little minds feel free to ask, imagine and discover.',
      },
      {
        slug: 'shyla-f',
        name: 'Ms. Shyla F',
        role: 'Kindergarten Teacher',
        group: 'Early Years Facilitators',
        initials: 'SF',
        photo: '/akj team/shyla.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
        quote:
          'I am a dedicated Kindergarten Teacher with four years of experience, committed to creating a joyful and engaging learning environment. I use activity-based learning to nurture young minds and foster creativity, confidence and holistic development.',
      },
      {
        slug: 'jeba-shiny',
        name: 'Ms. Jeba Shiny',
        role: 'Early Years & Primary Facilitator',
        group: 'Early Years Facilitators',
        initials: 'JS',
        photo: '/akj team/jeba shiny.jpeg',
        stage: 'Cambridge Early Years & Primary',
        quote:
          "Little Steps Today, Limitless Possibilities Tomorrow. I believe the early years are a transformative phase in which curiosity is nurtured, imagination is encouraged and the foundations for lifelong learning are laid. It is a privilege to be part of each child's learning journey, guiding young minds with warmth and patience so that every experience is meaningful, engaging and joyful.",
      },
    ],
  },
  {
    id: 'front-office',
    title: 'FRONT OFFICE',
    subtitle: 'Student Admissions & Parent Relations',
    members: [
      {
        slug: 'ms-kanmani-p',
        name: 'Ms. Kanmani P',
        role: 'Front Office Administrator',
        group: 'Front Office',
        initials: 'KP',
        photo: '/akj team/kanmani.jpeg',
        stage: 'Admissions Desk & Family Relations',
        quote:
          'Effective administration brings people, processes and purpose together, creating an environment where learning and excellence flourish. Every connection matters, every detail counts, and every interaction is an opportunity to strengthen the school community.',
        bio: [
          'Ms. Kanmani P manages the Front Office at AKJ International School, serving as the first point of contact for prospective parents, current families, and campus visitors.',
          'She coordinates campus tour schedules, admission inquiries, and daily communication between families and the school administration.',
        ],
        focusAreas: [
          'Parent & Visitor Welcome Desk',
          'Admission Inquiry & Campus Tour Scheduling',
          'School-Home Communication Support',
          'Front Office Administration',
        ],
      },
    ],
  },
];

function getMemberDetails(member, groupObj) {
  const isPE = member.role === 'Physical Educator' || member.role === 'PE Facilitator';

  const defaultQuote =
    member.group === 'Early Years Facilitators'
      ? 'Through guided play, stories, and hands-on discovery, we help young learners build curiosity, language, and joyful confidence every day.'
      : isPE
        ? 'Physical education builds teamwork, resilience, discipline, and healthy habits that strengthen every aspect of a student’s life.'
        : 'At AKJ International School, our role as facilitators is to guide children to ask thoughtful questions, explore ideas actively, and build genuine understanding.';

  const defaultBio =
    member.group === 'Early Years Facilitators'
      ? [
          `${member.name} serves as ${member.role} at AKJ International School, guiding young learners across the foundational Cambridge Early Years stages (${member.stage || 'EY1–EY3'}).`,
          'In the classroom, lessons are built around interactive play, phonics, early numeracy, creative expression, and gentle social-emotional growth so every child feels secure and excited to learn.',
        ]
      : isPE
        ? [
            `${member.name} serves as Physical Educator at AKJ International School, leading physical education, structured sports, fitness conditioning, and team games across grades.`,
            'Sessions focus on motor coordination, sportsmanship, collaborative team play, and physical wellbeing as an integral part of holistic Cambridge education.',
          ]
        : [
            `${member.name} serves as ${member.role} in the ${groupObj.title.toLowerCase()} department at AKJ International School, facilitating active, student-centered learning aligned with the Cambridge pathway.`,
            'Through inquiry-based lessons, collaborative discussions, and continuous formative feedback, students are encouraged to think independently and apply their knowledge with confidence.',
          ];

  const defaultFocus =
    member.group === 'Early Years Facilitators'
      ? [
          'Inquiry-Led Play & Discovery Learning',
          'Foundational Literacy, Phonics & Numeracy',
          'Social-Emotional & Motor Skill Development',
          'Individualized Early Learner Care',
        ]
      : isPE
        ? [
            'Physical Fitness & Motor Skill Development',
            'Team Sports & Fair Play Leadership',
            'Health, Wellness & Active Lifestyle Habits',
            'Inter-House Sports & Campus Athletics',
          ]
        : [
            'Cambridge Active Learning & Inquiry',
            'Critical Thinking & Classroom Dialogue',
            'Differentiated Learner Guidance',
            'Continuous Formative Assessment & Feedback',
          ];

  return {
    ...member,
    groupId: groupObj.id,
    groupTitle: groupObj.title,
    groupSubtitle: groupObj.subtitle,
    stage: member.stage || groupObj.subtitle,
    quote: member.quote || defaultQuote,
    bio: member.bio || defaultBio,
    focusAreas: member.focusAreas || defaultFocus,
  };
}

export default function Team() {
  const { slug } = useParams();
  const [activeFilter, setActiveFilter] = useState('all');

  const allMembers = TEAM_GROUPS.flatMap((group) =>
    group.members.map((m) => getMemberDetails(m, group))
  );

  // DETAIL PAGE VIEW (/team/:slug)
  if (slug) {
    const activeMember = allMembers.find((m) => m.slug === slug);
    if (!activeMember) {
      return <Navigate to="/team" replace />;
    }

    return (
      <div className="bbb-team-page bbb-team-detail-page">
        <div className="bbb-team-container">
          {/* TOP BACK BAR */}
          <div className="bbb-team-detail-backbar">
            <Link to="/team" className="bbb-team-back-link">
              <span aria-hidden="true">&larr;</span>
              <span>Back to Our Team</span>
            </Link>
            <span className="bbb-team-detail-centre">
              AKJ INTERNATIONAL SCHOOL · CENTRE NO. IA998
            </span>
          </div>

          {/* MAIN PROFILE SPLIT SECTION */}
          <section className="bbb-team-detail-hero">
            {/* LEFT: PORTRAIT CARD */}
            <div className="bbb-team-detail-media-col">
              <div className="bbb-team-detail-photo-frame">
                {activeMember.photo ? (
                  <img
                    src={activeMember.photo}
                    alt={activeMember.name}
                    className="bbb-team-detail-photo"
                  />
                ) : (
                  <div className="bbb-team-detail-placeholder" aria-hidden="true">
                    <div className="bbb-team-detail-avatar">
                      <span>{activeMember.initials}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="bbb-team-detail-quickmeta">
                <div className="bbb-team-detail-meta-item">
                  <span className="bbb-team-detail-meta-label">DEPARTMENT</span>
                  <strong className="bbb-team-detail-meta-val">{activeMember.group}</strong>
                </div>
                <div className="bbb-team-detail-meta-item">
                  <span className="bbb-team-detail-meta-label">ROLE / DESIGNATION</span>
                  <strong className="bbb-team-detail-meta-val">{activeMember.role}</strong>
                </div>
                {activeMember.qualifications && (
                  <div className="bbb-team-detail-meta-item">
                    <span className="bbb-team-detail-meta-label">QUALIFICATIONS</span>
                    <strong className="bbb-team-detail-meta-val">{activeMember.qualifications}</strong>
                  </div>
                )}
                <div className="bbb-team-detail-meta-item">
                  <span className="bbb-team-detail-meta-label">PATHWAY FOCUS</span>
                  <strong className="bbb-team-detail-meta-val">{activeMember.stage}</strong>
                </div>
              </div>
            </div>

            {/* RIGHT: EDITORIAL BIOGRAPHY & FOCUS AREAS */}
            <div className="bbb-team-detail-content-col">
              <span className="bbb-team-detail-kicker">{activeMember.groupTitle}</span>
              <h1 className="bbb-team-detail-name">{activeMember.name}</h1>
              <p className="bbb-team-detail-role">
                {activeMember.role}
                {activeMember.qualifications && (
                  <span className="bbb-team-detail-qual"> · {activeMember.qualifications}</span>
                )}
              </p>

              <blockquote className="bbb-team-detail-quote">
                &ldquo;{activeMember.quote}&rdquo;
              </blockquote>

              <div className="bbb-team-detail-bio">
                {activeMember.bio.map((paragraph, idx) => (
                  <p key={idx} className="bbb-team-detail-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bbb-team-detail-focus-box">
                <h2 className="bbb-team-detail-subheading">KEY FOCUS &amp; RESPONSIBILITIES</h2>
                <ul className="bbb-team-detail-focus-list">
                  {activeMember.focusAreas.map((area) => (
                    <li key={area} className="bbb-team-detail-focus-item">
                      <span className="bbb-team-detail-focus-dot" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bbb-team-detail-actions">
                <Link to="/contact" className="bbb-team-pill-btn">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 2L12 12M12 12V4M12 12H4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="square"
                    />
                  </svg>
                  <span>Connect with our team</span>
                </Link>

                <Link to="/admission" className="bbb-team-secondary-btn">
                  <span>Explore Admissions</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // DIRECTORY ROSTER VIEW (/team)
  const filteredGroups =
    activeFilter === 'all'
      ? TEAM_GROUPS
      : TEAM_GROUPS.filter((g) => g.id === activeFilter);

  const totalMembers = allMembers.length;

  return (
    <div className="bbb-team-page">
      <div className="bbb-team-container">
        {/* HERO / INTRO SPLIT SECTION */}
        <section className="bbb-team-split-section">
          <div className="bbb-team-left">
            <span className="bbb-team-kicker">OUR TEAM</span>
          </div>

          <div className="bbb-team-right">
            <h1 className="bbb-team-heading">
              FACILITATORS WHO KEEP LEARNING TOO
            </h1>
            <p className="bbb-team-lead">
              At AKJ, we call our teachers facilitators, because their job
              isn&apos;t just to deliver a lesson. It&apos;s to guide each child
              to think, question and grow. Our facilitators are trained in the
              Cambridge approach and keep developing their practice through
              regular Cambridge training, peer mentoring and in-school sessions
              where they reflect on their teaching, learn from each other and try
              new ideas in the classroom.
            </p>

            <div className="bbb-team-handbook-card">
              <span className="bbb-handbook-tag">PEDAGOGICAL FRAMEWORK</span>
              <p className="bbb-handbook-citation">
                Handbook ref: p. 21 — <em>Teacher professional development</em>;
                p. 12 — <em>The teacher as activator</em>.
              </p>
            </div>
          </div>
        </section>

        {/* TEAM FILTER PILLS */}
        <section className="bbb-team-filter-section">
          <div className="bbb-team-filter-header">
            <span className="bbb-team-filter-label">BROWSE DEPARTMENTS:</span>
            <span className="bbb-team-total-count">{totalMembers} TEAM MEMBERS</span>
          </div>
          <div className="bbb-team-filter-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={`bbb-team-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All ({totalMembers})
            </button>
            {TEAM_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === group.id}
                className={`bbb-team-filter-btn ${activeFilter === group.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(group.id)}
              >
                {group.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} ({group.members.length})
              </button>
            ))}
          </div>
        </section>

        {/* TEAM ROSTER */}
        <div className="bbb-team-roster">
          {filteredGroups.map((group) => (
            <section key={group.id} className="bbb-team-group-section" id={group.id}>
              <div className="bbb-team-group-row">
                {/* LEFT: GROUP IDENTIFIER */}
                <div className="bbb-team-group-left">
                  <div className="bbb-team-group-header">
                    <span className="bbb-team-kicker">{group.title}</span>
                    <span className="bbb-team-group-count">
                      ({group.members.length} {group.members.length === 1 ? 'MEMBER' : 'MEMBERS'})
                    </span>
                  </div>
                  <p className="bbb-team-group-desc">{group.subtitle}</p>
                </div>

                {/* RIGHT: CLICKABLE MEMBER CARDS */}
                <div className="bbb-team-group-right">
                  <div className="bbb-team-cards-grid">
                    {group.members.map((rawMember) => {
                      const member = getMemberDetails(rawMember, group);
                      return (
                        <Link
                          key={member.slug}
                          to={`/team/${member.slug}`}
                          className="bbb-team-card bbb-team-card-link"
                        >
                          <div className="bbb-team-photo-wrap">
                            {member.photo ? (
                              <img
                                src={member.photo}
                                alt={member.name}
                                className="bbb-team-photo"
                                loading="lazy"
                              />
                            ) : (
                              <div className="bbb-team-photo-placeholder" aria-hidden="true">
                                <div className="bbb-team-avatar">
                                  <span>{member.initials}</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="bbb-team-card-body">
                            <span className="bbb-team-card-dept">{member.group}</span>
                            <h2 className="bbb-team-card-name">{member.name}</h2>
                            <p className="bbb-team-card-role">
                              {member.role}
                              {member.qualifications && (
                                <span className="bbb-team-card-qual"> · {member.qualifications}</span>
                              )}
                            </p>
                            {member.quote && (
                              <p className="bbb-team-card-quote">
                                &ldquo;{member.quote}&rdquo;
                              </p>
                            )}
                            <span className="bbb-team-card-cta">Read profile &rarr;</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* BOTTOM CALLOUT / CONTACT */}
        <section className="bbb-team-footer-callout">
          <div className="bbb-team-callout-inner">
            <span className="bbb-team-kicker">CONNECT WITH OUR FACILITATORS</span>
            <h2 className="bbb-team-callout-heading">
              EXPERIENCE THE CAMBRIDGE LEARNING ENVIRONMENT AT AKJ
            </h2>
            <p className="bbb-team-callout-lead">
              Our leadership and academic team are always pleased to discuss curriculum, admissions, and how we guide your child to question, think and grow.
            </p>
            <Link to="/contact" className="bbb-team-pill-btn">
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2 2L12 12M12 12V4M12 12H4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />
              </svg>
              <span>Get in touch with our team</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
