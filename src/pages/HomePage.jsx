import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import CourtsSection from '../components/sections/CourtsSection';
import FacilitiesSection from '../components/sections/FacilitiesSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import BookingSection from '../components/sections/BookingSection';
import UpdatesCommunitySection from '../components/sections/UpdatesCommunitySection';
import GallerySection from '../components/sections/GallerySection';
import RulesSection from '../components/sections/RulesSection';
import ReviewsSection from '../components/sections/ReviewsSection';
import ContactSection from '../components/sections/ContactSection';
import MobileActionBar from '../components/layout/MobileActionBar';
import {
  clearHashFromUrl,
  ensureHomeScroll,
  isPageReload,
  scrollToHome,
} from '../utils/scrollHome';

export default function HomePage() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (isPageReload()) {
      clearHashFromUrl();
      ensureHomeScroll();
      return undefined;
    }

    if (!location.hash) {
      ensureHomeScroll();
      return undefined;
    }

    if (navigationType === 'POP') {
      clearHashFromUrl();
      scrollToHome();
      return undefined;
    }

    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.hash, location.pathname, navigationType]);

  return (
    <>
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CourtsSection />
        <FacilitiesSection />
        <ExperienceSection />
        <BookingSection />
        <UpdatesCommunitySection />
        <GallerySection />
        <RulesSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <MobileActionBar />
    </>
  );
}
