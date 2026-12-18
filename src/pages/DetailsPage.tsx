import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlessingsSection } from '../components/details/BlessingsSection';
import { FloatingControls, MenuOverlay, PageLanguageChip, SectionRail } from '../components/details/Chrome';
import { ContactSection } from '../components/details/ContactSection';
import { DatesSection } from '../components/details/DatesSection';
import { EventsSection } from '../components/details/EventsSection';
import { FamiliesSection } from '../components/details/FamiliesSection';
import { FamilyListSection } from '../components/details/FamilyListSection';
import { Footer } from '../components/details/Footer';
import { GallerySection } from '../components/details/GallerySection';
import { Hero } from '../components/details/Hero';
import { MameruSection } from '../components/details/MameruSection';
import { PoemSection } from '../components/details/PoemSection';
import { VenueSection } from '../components/details/VenueSection';
import { wedding } from '../data/wedding';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { useScrollSpy } from '../hooks/useScrollSpy';
import type { SectionId } from '../i18n/types';
import { readGuest } from '../lib/guest';
import { useMusic } from '../lib/music';

const showList = (n: number) => n > 0 || import.meta.env.DEV;

/** Route "/details": the full invitation, one well-paced scroll. */
export default function DetailsPage() {
  const guest = useMemo(() => readGuest(), []);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  // Music is heard only on this route: fade in on arrival, fade out on leaving.
  const music = useMusic();
  useEffect(() => {
    music.enter();
    return () => music.leave();
    // Mount/unmount only: enter and leave are stable callbacks from the provider.
  }, []);

  const sections = useMemo<SectionId[]>(
    () => [
      'hero',
      'invitation',
      'dates',
      'families',
      'events',
      ...(wedding.mameru.length > 0 ? (['mameru'] as const) : []),
      ...(showList(wedding.blessings.length) ? (['blessings'] as const) : []),
      ...(showList(wedding.familyList.length) ? (['family'] as const) : []),
      ...(wedding.gallery.length > 0 ? (['gallery'] as const) : []),
      'venue',
      'contact',
    ],
    [],
  );
  const active = useScrollSpy(sections);
  // On arrival the page reads itself down to the end; any touch hands control back.
  useAutoScroll(sections);

  const openMenu = useCallback(() => setMenu(true), []);
  const closeMenu = useCallback(() => setMenu(false), []);

  return (
    <>
      {/* No header bar: a language chip that scrolls away with the hero, and two quiet discs bottom-right. */}
      <PageLanguageChip />
      {/* Early in the tab order (right after the language chip), though it floats bottom-right. */}
      <FloatingControls onMenu={openMenu} menuOpen={menu} menuRef={menuRef} />
      <main id="main">
        <Hero />
        <PoemSection guest={guest} />
        <DatesSection />
        <FamiliesSection />
        <EventsSection />
        <MameruSection />
        <BlessingsSection />
        <FamilyListSection />
        <GallerySection />
        <VenueSection />
        <ContactSection />
      </main>
      <Footer />
      <SectionRail sections={sections} active={active} hidden={menu} />
      <MenuOverlay open={menu} onClose={closeMenu} sections={sections} active={active} returnFocusRef={menuRef} />
    </>
  );
}
