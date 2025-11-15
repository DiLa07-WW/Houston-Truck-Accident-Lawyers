import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ContentSection from './components/ContentSection';
import WhatToDoSection from './components/WhatToDoSection';
import Footer from './components/Footer';
import PracticeAreas from './components/PracticeAreas';
import ProvenResults from './components/ProvenResults';
import FullWidthCTA from './components/FullWidthCTA';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BlogSection from './components/BlogSection';
import FinalContact from './components/FinalCTA';
import FloatingCTA from './components/FloatingCTA';
import BlogContent from './components/BlogContent';

const App: React.FC = () => {
  const [activePost, setActivePost] = useState<string | null>(null);

  useEffect(() => {
    const anchors = document.querySelectorAll('a[href^="#"]');

    const handleClick = (e: Event) => {
      e.preventDefault();
      const target = e.currentTarget as HTMLAnchorElement;
      const href = target.getAttribute('href');
      if (href) {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
          });
        }
      }
    };

    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });

    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
    };
  }, []);

  const handleShowPost = (postId: string) => {
    setActivePost(postId);
    window.scrollTo(0, 0);
  };

  const handleShowMainContent = () => {
    setActivePost(null);
    window.scrollTo(0, 0);
  };


  return (
    <div className="bg-slate-900 text-white">
      {activePost ? (
        <BlogContent postId={activePost} onBack={handleShowMainContent} />
      ) : (
        <>
          <Header />
          <main>
            <Hero />
            <TrustBar />
            <PracticeAreas />
            <ProvenResults />
            <ContentSection />
            <WhatToDoSection />
            <FullWidthCTA />
            <Testimonials />
            <FAQ />
            <BlogSection onReadMore={handleShowPost} />
            <FinalContact />
          </main>
          <FloatingCTA />
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
