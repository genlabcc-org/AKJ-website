import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import HeroVideo from '../components/HeroVideo';
import AgencyIntro from '../components/AgencyIntro';
import CaseStudies from '../components/CaseStudies';
import HomeVideos from '../components/HomeVideos';
import NewsFlash from '../components/NewsFlash';
import { supabase, normalizeBlogRow } from '../supabase';
import './Home.css';

export default function Home() {
  const [recentBlogs, setRecentBlogs] = useState([]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    const loadRecentBlogs = async () => {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('status', 'Published')
        .order('id', { ascending: false })
        .limit(3);

      if (active && !error && data) {
        setRecentBlogs(data.map(normalizeBlogRow));
      }
    };

    loadRecentBlogs();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <PageHero
        title={
          <>
            <span className="site-hero-mainline">Cambridge journey.</span>
            <span className="site-hero-subline">Building minds beyond borders.</span>
          </>
        }
        subtitle="A Cambridge school in Thuckalay . EY1 to Grade 10"
      />

      {/* HERO VIDEO */}
      <HeroVideo src="/akj%20video%20for%20website.mp4" />

      {/* AGENCY INTRO */}
      <AgencyIntro />

      {/* CASE STUDIES (TANGIBLE CASE STUDIES) */}
      <CaseStudies />

      {/* VIDEOS (FROM ADMIN VIDEOS PANEL) */}
      <HomeVideos />

      {/* BLOG (LATEST 3 FROM ADMIN BLOGS) */}
      <NewsFlash blogs={recentBlogs} />
    </div>
  );
}
