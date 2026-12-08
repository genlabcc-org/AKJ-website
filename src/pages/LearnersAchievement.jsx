import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '../supabase';
import {
  normalizeAchievementCategoryId,
  getAchievementGradeStages,
  getAchievementStageLabel,
  DEFAULT_CATEGORY_DEFINITIONS,
  DEFAULT_ACHIEVEMENTS_SEED,
} from '../utils/achievementConfig';
import './LearnersAchievement.css';

const GRADE_FILTER_OPTIONS = [
  { id: 'all', label: 'All Grades (EY1 – Grade 10)' },
  { id: 'ey', label: 'Early Years (EY1, EY2, EY3)' },
  { id: 'primary', label: 'Primary (Grades 1–5)' },
  { id: 'lower-sec', label: 'Lower Secondary (Grades 6–8)' },
  { id: 'igcse', label: 'Upper Secondary (Grades 9–10)' },
];

function AchievementCard({ card, onOpenModal }) {
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descRef = useRef(null);

  const stageLabel = card.stage || getAchievementStageLabel(card.grade);
  const cardTitle = card.title || card.focus || `${stageLabel} Milestone`;
  const cardDesc = card.description || card.highlight || '';
  const cardPhoto = card.photo || card.image;

  useEffect(() => {
    const el = descRef.current;
    if (!el || expanded) return;

    const checkOverflow = () => {
      setIsOverflowing(el.scrollHeight > el.clientHeight + 2);
    };

    checkOverflow();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(checkOverflow);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [cardDesc, expanded]);

  return (
    <article
      className={`bbb-learner-card ${cardPhoto ? 'has-image' : ''} ${expanded ? 'is-expanded' : ''}`}
      onClick={() => {
        if (cardPhoto) {
          onOpenModal({
            ...card,
            stageLabel,
            cardTitle,
            cardDesc,
            cardPhoto,
          });
        }
      }}
      style={{ cursor: cardPhoto ? 'pointer' : 'default' }}
    >
      {cardPhoto && (
        <div className="bbb-learner-photo-wrap">
          <img
            src={cardPhoto}
            alt={`${cardTitle} - ${card.grade}`}
            className="bbb-learner-photo"
            loading="lazy"
          />
        </div>
      )}
      <div className="bbb-learner-card-content">
        <div className="bbb-learner-card-header">
          <span className="bbb-learner-stage-pill">{stageLabel}</span>
          <span className="bbb-learner-grades-tag">{card.grade}</span>
        </div>

        <div className="bbb-learner-card-body" data-no-gsap-text="true">
          <h2 className="bbb-learner-card-title">{cardTitle}</h2>
          <p
            ref={descRef}
            className={`bbb-learner-card-desc ${expanded ? 'expanded' : 'clamped'}`}
          >
            {cardDesc}
          </p>
          {(isOverflowing || expanded) && (
            <button
              type="button"
              className="bbb-learner-readmore-btn"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((prev) => !prev);
              }}
              aria-expanded={expanded}
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function LearnersAchievement() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeGradeFilter, setActiveGradeFilter] = useState('all');
  const [liveAchievements, setLiveAchievements] = useState([]);
  const [loadingAchievements, setLoadingAchievements] = useState(Boolean(supabase));
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  useEffect(() => {
    if (!selectedAchievement) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedAchievement(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAchievement]);

  // Load published achievements from Supabase database
  useEffect(() => {
    if (!supabase) {
      setLoadingAchievements(false);
      return;
    }
    let active = true;

    const loadAchievements = async () => {
      try {
        const { data, error } = await supabase
          .from('achievements')
          .select('*')
          .eq('status', 'Published')
          .order('id', { ascending: false });

        if (active && !error && Array.isArray(data)) {
          setLiveAchievements(data);
        }
      } catch (err) {
        console.warn('Error loading achievements from Supabase:', err);
      } finally {
        if (active) setLoadingAchievements(false);
      }
    };

    loadAchievements();
    return () => {
      active = false;
    };
  }, []);

  // Group live achievements by normalized category ID
  const achievementsByCategory = useMemo(() => {
    const grouped = {};
    liveAchievements.forEach((item) => {
      const catId = normalizeAchievementCategoryId(item.category);
      if (!grouped[catId]) grouped[catId] = [];
      grouped[catId].push(item);
    });
    return grouped;
  }, [liveAchievements]);

  // Merge dynamic database content with category frameworks
  // If database has records for a category, live records are rendered;
  // otherwise, default seed milestones provide the baseline.
  const renderedCategories = useMemo(() => {
    return DEFAULT_CATEGORY_DEFINITIONS.map((catDef) => {
      const liveForCat = achievementsByCategory[catDef.id] || [];
      const defaultForCat = DEFAULT_ACHIEVEMENTS_SEED.filter(
        (seed) => normalizeAchievementCategoryId(seed.category) === catDef.id
      );

      // Raw cards for this category: live database achievements take precedence if available
      const rawCards = liveForCat.length > 0 ? liveForCat : defaultForCat;

      // Filter by active grade tab (supports multi-grade selections spanning stages)
      const filteredCards = rawCards.filter((card) => {
        if (activeGradeFilter === 'all') return true;
        const stages = getAchievementGradeStages(card.grade);
        return stages.includes(activeGradeFilter);
      });

      return {
        ...catDef,
        cards: filteredCards,
        hasLiveRecords: liveForCat.length > 0,
        totalCardsCount: rawCards.length,
      };
    }).filter((cat) => {
      const matchesCategory = activeCategory === 'all' || cat.id === activeCategory;
      return matchesCategory && cat.cards.length > 0;
    });
  }, [achievementsByCategory, activeCategory, activeGradeFilter]);

  return (
    <div className="bbb-learners-page">
      <div className="bbb-learners-container">
        {/* EDITORIAL HERO SPLIT SECTION (MATCHING ABOUT & TEAM) */}
        <section className="bbb-learners-split-section">
          <div className="bbb-learners-left">
            <span className="bbb-learners-kicker">
              LEARNERS&apos; ACHIEVEMENT CORNER
            </span>
            <h1 className="bbb-learners-heading">
              EVERY CHILD HAS SOMETHING TO BE PROUD OF
            </h1>
          </div>

          <div className="bbb-learners-right">
            <p className="bbb-learners-lead">
              Every child has something to be proud of. This is where we
              celebrate it, from a first painting in EY1 to an IGCSE project in
              Grade 10.
            </p>

            <div className="bbb-learners-framework-card">
              <span className="bbb-framework-tag">CAMBRIDGE JOURNEY</span>
              <p className="bbb-framework-text">
                Celebrating learner milestones across Academics, Arts &amp; Creativity,
                Sports, Competitions, Clubs, and Leadership &amp; Service.
              </p>
            </div>
          </div>
        </section>

        {/* BROWSE FILTERS (BY CATEGORY & BY GRADE) */}
        <section className="bbb-learners-filter-section">
          <div className="bbb-learners-filter-header">
            <span className="bbb-learners-filter-label">BROWSE BY CATEGORY:</span>
            <span className="bbb-learners-total-count">
              {loadingAchievements
                ? 'LOADING ACHIEVEMENTS...'
                : liveAchievements.length > 0
                  ? `6 CAMBRIDGE CATEGORIES · ${liveAchievements.length} LIVE FROM DATABASE`
                  : '6 CAMBRIDGE CATEGORIES · CLOUD-CONNECTED'}
            </span>
          </div>

          <div className="bbb-learners-filter-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`bbb-learners-filter-btn ${
                activeCategory === 'all' ? 'active' : ''
              }`}
              onClick={() => setActiveCategory('all')}
            >
              All (6)
            </button>
            {DEFAULT_CATEGORY_DEFINITIONS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`bbb-learners-filter-btn ${
                  activeCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="bbb-learners-grade-row">
            <span className="bbb-learners-grade-label">BROWSE BY GRADE:</span>
            <div className="bbb-learners-grade-tabs">
              {GRADE_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`bbb-learners-grade-btn ${
                    activeGradeFilter === opt.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveGradeFilter(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 2-COLUMN GROUPED SECTIONS (IDENTICAL LAYOUT TO TEAM PAGE) */}
        <div className="bbb-learners-roster">
          {renderedCategories.map((cat) => (
            <section
              key={cat.id}
              className="bbb-learners-group-section"
              id={cat.id}
            >
              <div className="bbb-learners-group-row">
                {/* LEFT: TITLE & GRADE SCOPE AT SAME LEVEL */}
                <div className="bbb-learners-group-left">
                  <div className="bbb-learners-group-header">
                    <span className="bbb-learners-group-title">
                      {cat.title}
                    </span>
                    <span className="bbb-learners-group-count">
                      ({cat.scope})
                    </span>
                  </div>
                  <p className="bbb-learners-group-desc">{cat.desc}</p>
                </div>

                {/* RIGHT: DYNAMIC ACHIEVEMENT CARDS GRID */}
                <div className="bbb-learners-group-right">
                  <div className="bbb-learners-cards-grid">
                    {cat.cards.map((card, idx) => (
                      <AchievementCard
                        key={card.id ?? `${cat.id}-${card.grade}-${idx}`}
                        card={card}
                        onOpenModal={setSelectedAchievement}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL FOR ACHIEVEMENT PHOTO (Portaled to document.body so position:fixed centers in viewport regardless of ScrollSmoother transform) */}
      {selectedAchievement &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="bbb-achievement-modal-backdrop"
            onClick={() => setSelectedAchievement(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="bbb-achievement-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="bbb-achievement-modal-close"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Close achievement detail"
              >
                &times;
              </button>
              {selectedAchievement.cardPhoto && (
                <div className="bbb-achievement-modal-media">
                  <img
                    src={selectedAchievement.cardPhoto}
                    alt={`${selectedAchievement.cardTitle} - ${selectedAchievement.grade}`}
                  />
                </div>
              )}
              <div className="bbb-achievement-modal-body">
                <div className="bbb-learner-card-header">
                  <span className="bbb-learner-stage-pill">
                    {selectedAchievement.stageLabel ||
                      selectedAchievement.category}
                  </span>
                  <span className="bbb-learner-grades-tag">
                    {selectedAchievement.grade}
                  </span>
                </div>
                {selectedAchievement.cardTitle && (
                  <h3
                    className="bbb-learner-card-title"
                    style={{ marginBottom: '10px' }}
                  >
                    {selectedAchievement.cardTitle}
                  </h3>
                )}
                <p className="bbb-achievement-modal-desc">
                  {selectedAchievement.cardDesc}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
