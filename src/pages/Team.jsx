import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { supabase } from '../supabase';
import {
  DEFAULT_TEAM_MEMBERS,
  buildTeamGroups,
  getMemberDetails,
} from '../utils/teamConfig';
import './Team.css';

gsap.registerPlugin(ScrollTrigger);

export default function Team() {
  const { slug } = useParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [liveMembers, setLiveMembers] = useState(null);
  const [loadingTeam, setLoadingTeam] = useState(Boolean(supabase));
  const rosterRef = useRef(null);

  useEffect(() => {
    if (!supabase) {
      return undefined;
    }

    let active = true;
    let requestSeq = 0;

    const loadTeamMembers = async () => {
      const currentSeq = ++requestSeq;
      try {
        const { data, error } = await supabase
          .from('team_members')
          .select('*')
          .eq('is_visible', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true });

        if (error) {
          console.warn('Error loading team members from Supabase:', error);
          return;
        }

        if (active && currentSeq === requestSeq && Array.isArray(data)) {
          setLiveMembers((prev) => (data.length > 0 || prev !== null ? data : prev));
        }
      } catch (err) {
        console.warn('Error loading team members from Supabase:', err);
      } finally {
        if (active && currentSeq === requestSeq) {
          setLoadingTeam(false);
        }
      }
    };

    loadTeamMembers();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        loadTeamMembers();
      }
    };
    const handleWindowFocus = () => {
      loadTeamMembers();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleWindowFocus);

    const channel = supabase
      .channel('public-team-members-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'team_members' },
        () => {
          loadTeamMembers();
        }
      )
      .subscribe();

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleWindowFocus);
      supabase.removeChannel(channel);
    };
  }, []);

  const teamGroups = useMemo(
    () => buildTeamGroups(liveMembers || DEFAULT_TEAM_MEMBERS),
    [liveMembers]
  );

  const allMembers = useMemo(
    () =>
      teamGroups.flatMap((group) =>
        group.members.map((m) => getMemberDetails(m, group))
      ),
    [teamGroups]
  );

  const effectiveFilter =
    activeFilter === 'all' || teamGroups.some((g) => g.id === activeFilter)
      ? activeFilter
      : 'all';

  useEffect(() => {
    let ctx = null;
    const frame = requestAnimationFrame(() => {
      if (!slug && rosterRef.current) {
        ctx = gsap.context(() => {
          const mm = gsap.matchMedia();
          mm.add('(min-width: 901px)', () => {
            const stickyEls = gsap.utils.toArray(
              '.bbb-team-group-left',
              rosterRef.current
            );
            stickyEls.forEach((el) => {
              const parent = el.parentElement;
              if (!parent) return;
              ScrollTrigger.create({
                trigger: parent,
                start: 'top 124px',
                end: () => `+=${Math.max(0, parent.offsetHeight - el.offsetHeight)}`,
                pin: el,
                pinSpacing: false,
                invalidateOnRefresh: true,
              });
            });
          });
        }, rosterRef.current);
      }

      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      ctx?.revert();
    };
  }, [teamGroups, effectiveFilter, slug]);

  // DETAIL PAGE VIEW (/team/:slug)
  if (slug) {
    const activeMember = allMembers.find((m) => m.slug === slug);
    if (!activeMember) {
      if (loadingTeam) {
        return (
          <div className="bbb-team-page bbb-team-detail-page">
            <div className="bbb-team-container">
              <div className="bbb-team-detail-backbar">
                <Link to="/team" className="bbb-team-back-link">
                  <span aria-hidden="true">&larr;</span>
                  <span>Back to Our Team</span>
                </Link>
              </div>
              <p className="bbb-team-lead">Loading profile...</p>
            </div>
          </div>
        );
      }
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
                  {activeMember.focusAreas.map((area, idx) => (
                    <li key={`${area}-${idx}`} className="bbb-team-detail-focus-item">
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
    effectiveFilter === 'all'
      ? teamGroups
      : teamGroups.filter((g) => g.id === effectiveFilter);

  const totalMembers = new Set(allMembers.map((m) => m.slug)).size;

  return (
    <div className="bbb-team-page">
      <div className="bbb-team-container">
        {/* HERO / INTRO SPLIT SECTION */}
        <section className="bbb-team-split-section">
          <div className="bbb-team-left">
            <span className="bbb-team-kicker">OUR TEAM</span>
            <h1 className="bbb-team-heading">
              FACILITATORS WHO KEEP LEARNING TOO
            </h1>
          </div>

          <div className="bbb-team-right">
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
              aria-selected={effectiveFilter === 'all'}
              className={`bbb-team-filter-btn ${effectiveFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All ({totalMembers})
            </button>
            {teamGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={effectiveFilter === group.id}
                className={`bbb-team-filter-btn ${effectiveFilter === group.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(group.id)}
              >
                {group.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} ({group.members.length})
              </button>
            ))}
          </div>
        </section>

        {/* TEAM ROSTER */}
        <div className="bbb-team-roster" ref={rosterRef}>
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
                          key={member.id || member.slug}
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
