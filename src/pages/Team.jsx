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
        role: 'Chairman',
        group: 'Leadership',
        initials: 'JJ',
        photo: '/akj team/jin.jpeg',
        stage: 'Whole-School Governance (EY1 to Grade 10)',
        quote:
          'Our mission at AKJ International School is to bring world-class Cambridge education to every learner—nurturing confident thinkers who lead with integrity and purpose.',
        bio: [
          'As Chairman of AKJ International School, Adv. J Jin Jefrin Jose leads the institution’s long-term vision, strategic governance, and commitment to delivering an authentic Cambridge pathway from Early Years (EY1) through Grade 10 (IGCSE).',
          'Under his stewardship, AKJ International School has built a learner-centered campus environment where infrastructure, educator development, and international academic standards work together to empower every child.',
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
        role: 'Director / Principal',
        group: 'Leadership',
        initials: 'GV',
        photo: '/akj team/geetha.jpeg',
        stage: 'Academic & School Leadership (EY1 to Grade 10)',
        quote:
          'When children are encouraged to question, reflect, and collaborate, learning becomes a lifelong habit rather than preparation for a single exam.',
        bio: [
          'Ms. Geetha Viswanathan serves as Director and Principal of AKJ International School, guiding the school’s academic direction, pedagogical culture, and Cambridge programme implementation across all stages.',
          'She works closely with coordinators, facilitators, and families to ensure that every classroom reflects the Cambridge learner attributes—confident, responsible, reflective, innovative, and engaged.',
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
          'Every lesson should invite students to think critically, express their reasoning clearly, and connect classroom concepts to the real world.',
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
          'Safe, well-organized campus operations allow facilitators and students to focus entirely on discovery, creativity, and learning.',
        bio: [
          'Mr. Satheendiran S manages daily campus operations, safety protocols, transport coordination, and facility readiness across AKJ International School.',
          'His work ensures a secure, welcoming, and smoothly functioning physical environment for students, staff, and visiting families.',
        ],
        focusAreas: [
          'Campus Safety & Security Compliance',
          'Facilities & Infrastructure Maintenance',
          'Transport & Daily Logistics Management',
          'Event & Campus Readiness Support',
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
          'Hands-on learning depends on having the right books, kits, and classroom resources ready whenever curiosity strikes.',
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
    subtitle: 'Curriculum, Examinations & Co-Curricular',
    members: [
      {
        slug: 'ms-ananthi-v',
        name: 'Ms. Ananthi V',
        role: 'Exams Officer',
        group: 'Coordinators',
        initials: 'AV',
        photo: '/akj team/ananthi.jpeg',
        stage: 'Cambridge Assessments & Examination Standards',
        quote:
          'Clear, well-structured assessment helps learners see how far they have progressed and where their next breakthrough lies.',
        bio: [
          'As Exams Officer at AKJ International School (Centre No. IA998), Ms. Ananthi V coordinates internal benchmarks and Cambridge assessment schedules with rigor and transparency.',
          'She supports facilitators and learners with clear assessment guidelines, academic Integrity protocols, and constructive feedback cycles.',
        ],
        focusAreas: [
          'Cambridge Assessment Administration',
          'Examination Compliance & Centre Standards',
          'Academic Progress Reporting',
          'Student & Parent Assessment Guidance',
        ],
      },
      {
        slug: 'ms-adansia-mary-b',
        name: 'Ms. Adansia Mary B',
        role: 'Primary & Lower Secondary Coordinator',
        group: 'Coordinators',
        initials: 'AM',
        photo: '/akj team/adansia.jpeg',
        stage: 'Cambridge Primary & Lower Secondary (Grades 1–8)',
        quote:
          'Across Primary and Lower Secondary, our goal is to build deep conceptual understanding so students step into higher grades with confidence.',
        bio: [
          'Ms. Adansia Mary B coordinates the Cambridge Primary and Lower Secondary stages at AKJ International School, supporting smooth vertical progression from Grade 1 through Grade 8.',
          'She mentors subject facilitators in active pedagogy, collaborative project work, and differentiated learner support.',
        ],
        focusAreas: [
          'Grades 1–8 Curriculum Continuity',
          'Active Learning & Inquiry Implementation',
          'Interdisciplinary Projects & Reviews',
          'Learner Mentoring & Parent Communication',
        ],
      },
      {
        slug: 'ms-divya-m',
        name: 'Ms. Divya M',
        role: 'Early Years Coordinator',
        group: 'Coordinators',
        initials: 'DM',
        photo: '/akj team/divya.jpeg',
        stage: 'Cambridge Early Years (EY1, EY2, EY3)',
        quote:
          'In the Early Years, play, conversation, and joyful exploration lay the strongest foundation for language, numeracy, and social confidence.',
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
      {
        slug: 'ms-jeba-jincy-r',
        name: 'Ms. Jeba Jincy R',
        role: 'Co-curricular Coordinator',
        group: 'Coordinators',
        initials: 'JJ',
        photo: '/akj team/jeba.jpeg',
        stage: 'Friday Clubs, Campus Events & Student Leadership',
        quote:
          'Beyond textbooks, clubs, stage performances, and collaborative events teach children how to lead, create, and support one another.',
        bio: [
          'Ms. Jeba Jincy R coordinates AKJ International School’s weekly Friday clubs, cultural celebrations, assemblies, and student leadership programmes.',
          'She ensures that every learner has opportunities to explore arts, public speaking, teamwork, and creative expression throughout the school year.',
        ],
        focusAreas: [
          'Weekly Friday Clubs & Enrichment',
          'School Events, Assemblies & Showcases',
          'Student Leadership & Confidence Building',
          'Creative Arts & Collaborative Activities',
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
        slug: 'saranya-g-r',
        name: 'Saranya G R',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'SG',
        photo: '/akj team/saranya.jpeg',
        stage: 'Cambridge Primary & Lower Secondary',
      },
      {
        slug: 'shanolija-f',
        name: 'Shanolija F',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'SF',
        photo: '/akj team/shano.jpeg',
        stage: 'Cambridge Primary & Lower Secondary',
      },
      {
        slug: 'abisha-a',
        name: 'Abisha A',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'AA',
        photo: '/akj team/abisha.jpeg',
        stage: 'Cambridge Primary & Lower Secondary',
      },
      {
        slug: 'nisha-l',
        name: 'Nisha L',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'NL',
        photo: '/akj team/nisha.jpeg',
        stage: 'Cambridge Primary & Lower Secondary',
      },
      {
        slug: 'akilsha-a',
        name: 'Akilsha A',
        role: 'Facilitator',
        group: 'Facilitators',
        initials: 'AK',
        photo: '/akj team/akilsha.jpeg',
        stage: 'Cambridge Primary & Lower Secondary',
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
        name: 'Mr. Abinesh T',
        role: 'PE Facilitator',
        group: 'Facilitators',
        initials: 'AT',
        stage: 'Physical Education, Sports & Wellness',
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
        name: 'Joyel Jebakani J',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'JJ',
        photo: '/akj team/joyel jeba.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
      },
      {
        slug: 'anesha-ragavi-r-v',
        name: 'Anesha Ragavi R V',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'AR',
        photo: '/akj team/aneesha.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
      },
      {
        slug: 'pathalis-anusha-d',
        name: 'Pathalis Anusha D',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'PA',
        photo: '/akj team/anusha.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
      },
      {
        slug: 'shyla-f',
        name: 'Shyla F',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'SF',
        photo: '/akj team/shyla.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
      },
      {
        slug: 'jeba-shiny',
        name: 'Jeba Shiny',
        role: 'Early Years Facilitator',
        group: 'Early Years Facilitators',
        initials: 'JS',
        photo: '/akj team/jeba shiny.jpeg',
        stage: 'Cambridge Early Years (EY1–EY3)',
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
          'Every family visiting AKJ International School deserves a warm welcome, clear information, and attentive support at every step.',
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
  const defaultQuote =
    member.group === 'Early Years Facilitators'
      ? 'Through guided play, stories, and hands-on discovery, we help young learners build curiosity, language, and joyful confidence every day.'
      : member.role === 'PE Facilitator'
        ? 'Physical education builds teamwork, resilience, discipline, and healthy habits that strengthen every aspect of a student’s life.'
        : 'At AKJ International School, our role as facilitators is to guide children to ask thoughtful questions, explore ideas actively, and build genuine understanding.';

  const defaultBio =
    member.group === 'Early Years Facilitators'
      ? [
          `${member.name} is an Early Years Facilitator at AKJ International School, guiding young learners across the foundational Cambridge Early Years stages (EY1 to EY3).`,
          'In the classroom, lessons are built around interactive play, phonics, early numeracy, creative expression, and gentle social-emotional growth so every child feels secure and excited to learn.',
        ]
      : member.role === 'PE Facilitator'
        ? [
            `${member.name} serves as PE Facilitator at AKJ International School, leading physical education, structured sports, fitness conditioning, and team games across grades.`,
            'Sessions focus on motor coordination, sportsmanship, collaborative team play, and physical wellbeing as an integral part of holistic Cambridge education.',
          ]
        : [
            `${member.name} serves as a ${member.role} in the ${groupObj.title.toLowerCase()} department at AKJ International School, facilitating active, student-centered learning aligned with the Cambridge pathway.`,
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
      : member.role === 'PE Facilitator'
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
              <p className="bbb-team-detail-role">{activeMember.role}</p>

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

        {/* TEAM ROSTER (LISTED IN EXACT USER ORDER) */}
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
                    {group.members.map((member) => (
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
                          <p className="bbb-team-card-role">{member.role}</p>
                          <span className="bbb-team-card-cta">View profile &rarr;</span>
                        </div>
                      </Link>
                    ))}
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
