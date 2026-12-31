import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { SectionRail } from './components/SectionRail';
import { LightboxModal } from './components/LightboxModal';
import { Toast } from './components/Toast';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { OrgExperienceSection } from './sections/OrgExperienceSection';
import { WorkExperienceSection } from './sections/WorkExperienceSection';
import { HotelProjectSection } from './sections/HotelProjectSection';
import { WebPlatformsSection } from './sections/WebPlatformsSection';
import { PublicImpactSection } from './sections/PublicImpactSection';
import { CertificatesSection } from './sections/CertificatesSection';
import { CreativePracticeSection } from './sections/CreativePracticeSection';
import { ContactSection } from './sections/ContactSection';
import { SECTION_ORDER, type LightboxItem } from './data/portfolio';

export function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('home');
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Scroll-spy tracking all 11 sections in order
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_ORDER.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenLightbox = useCallback((items: LightboxItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handleCopy = useCallback(async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label.charAt(0) + label.slice(1).toLowerCase()} copied to clipboard`);
    } catch {
      setToast(`Selected ${label.toLowerCase()}: ${value}`);
    }
    window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#fbf5f0] text-[#2f1b22]">
        <Navbar activeSectionId={activeSectionId} />
        <SectionRail activeSectionId={activeSectionId} />

        <main className="w-full">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <OrgExperienceSection onOpenLightbox={handleOpenLightbox} />
          <WorkExperienceSection onOpenLightbox={handleOpenLightbox} />
          <HotelProjectSection onOpenLightbox={handleOpenLightbox} />
          <WebPlatformsSection onOpenLightbox={handleOpenLightbox} />
          <PublicImpactSection onOpenLightbox={handleOpenLightbox} />
          <CertificatesSection onOpenLightbox={handleOpenLightbox} />
          <CreativePracticeSection />
          <ContactSection onCopy={handleCopy} />
        </main>

        <LightboxModal
          items={lightboxItems}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={setLightboxIndex}
        />

        <Toast message={toast} />
      </div>
    </MotionConfig>
  );
}

export default App;
