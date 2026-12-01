'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ActionModal, type ActionIntent } from '@/components/action-modal';
import { CateringEvents, type CateringEventsProps } from '@/components/catering-events';
import { ContactSection, type ContactSectionProps } from '@/components/contact-section';
import { DiningLounge, type DiningLoungeProps } from '@/components/dining-lounge';
import { EventInquiryModal } from '@/components/event-inquiry-modal';
import {
  LocationGate,
  type LocationGateCard,
  type LocationGateNavLink,
} from '@/components/location-gate';
import type { LocationGateSocialLinks } from '@/lib/settings';
import { OurStory, type OurStoryProps } from '@/components/our-story';
import { lockBodyScroll, unlockBodyScroll } from '@/lib/scroll-lock';
import { readLocationCookie, writeLocationCookie } from '@/lib/location-cookie';
import { WeekendThali, type WeekendThaliProps } from '@/components/weekend-thali';

type WeekendThaliData = Omit<WeekendThaliProps, 'onReserveClick'>;
type DiningLoungeData = DiningLoungeProps;
type OurStoryData = Omit<OurStoryProps, 'onCtaClick'>;
type CateringEventsData = Omit<CateringEventsProps, 'onInquiryClick'>;
type ContactSectionData = Omit<
  ContactSectionProps,
  'selectedLocation' | 'onReserveClick' | 'onOrderClick'
>;

export function HomeSectionsClient({
  weekendThali,
  diningLounge,
  ourStory,
  cateringEvents,
  contact,
  locationGate,
}: {
  weekendThali?: WeekendThaliData;
  diningLounge?: DiningLoungeData;
  ourStory?: OurStoryData;
  cateringEvents?: CateringEventsData;
  contact?: ContactSectionData;
  locationGate?: {
    logoUrl?: string;
    cards?: [LocationGateCard, LocationGateCard];
    navLinks?: LocationGateNavLink[];
    socialLinks?: LocationGateSocialLinks;
  };
}) {
  const router = useRouter();
  const [isGateOpen, setIsGateOpen] = useState(true);
  // When true, the gate disappears with no exit transition — used only when a
  // returning visitor's 24h cookie dismisses it on first load.
  const [gateInstant, setGateInstant] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(
    () => locationGate?.cards?.[0]?.name ?? '',
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedIndexRef = useRef(0);
  const hasCards = Boolean(locationGate?.cards?.some((c) => c.name));

  const [actionState, setActionState] = useState<{
    isOpen: boolean;
    intent: ActionIntent;
    location: string | null;
  }>({
    isOpen: false,
    intent: 'reserve',
    location: null,
  });

  const [inquiryOpen, setInquiryOpen] = useState(false);

  // On first load, a returning visitor's 24h cookie closes the gate instantly.
  // Reading the cookie is a one-time sync with the browser, hence the effect.
  /* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    if (!hasCards) return;
    const savedIndex = readLocationCookie();
    if (savedIndex === null) return;
    const card = locationGate?.cards?.[savedIndex];
    if (card?.name) {
      setSelectedLocation(card.name);
      setSelectedIndex(savedIndex);
      selectedIndexRef.current = savedIndex;
    }
    setGateInstant(true);
    setIsGateOpen(false);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */

  useEffect(() => {
    const handleDismissGate = () => {
      writeLocationCookie(selectedIndexRef.current);
      setIsGateOpen(false);
    };
    window.addEventListener('samudhra:dismiss-gate', handleDismissGate);
    return () => window.removeEventListener('samudhra:dismiss-gate', handleDismissGate);
  }, []);

  useEffect(() => {
    if (!isGateOpen) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isGateOpen]);

  useEffect(() => {
    if (!isGateOpen) {
      window.dispatchEvent(new CustomEvent('samudhra:gate-closed'));
    }
  }, [isGateOpen]);

  function handleSelectLocation(location: string, index = 0) {
    setSelectedLocation(location);
    setSelectedIndex(index);
    selectedIndexRef.current = index;
    writeLocationCookie(index);
    setGateInstant(false);
    setIsGateOpen(false);
  }

  function handleReopenGate() {
    setGateInstant(false);
    setIsGateOpen(true);
  }

  function handleNavigate(href: string) {
    writeLocationCookie(selectedIndexRef.current);
    setIsGateOpen(false);
    if (href.startsWith('#')) {
      const id = href.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (href.startsWith('/')) {
      router.push(href);
    }
  }

  function handleOpenMenu() {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('samudhra:open-menu'));
    }
  }

  function openAction(intent: ActionIntent, location: string | null = null) {
    setActionState({
      isOpen: true,
      intent,
      location: location || selectedLocation,
    });
  }

  function closeAction() {
    setActionState((prev) => ({ ...prev, isOpen: false }));
  }

  return (
    <>
      {/* 00. Initial Welcome / Location Selection Gate */}
      <LocationGate
        isOpen={isGateOpen}
        instant={gateInstant}
        onSelectLocation={handleSelectLocation}
        onNavigate={handleNavigate}
        onOpenMenu={handleOpenMenu}
        logoUrl={locationGate?.logoUrl}
        cards={locationGate?.cards}
        navLinks={locationGate?.navLinks}
        socialLinks={locationGate?.socialLinks}
      />

      {/* Fixed location switcher — square icon button that expands on hover to show full label. */}
      {hasCards && !isGateOpen ? (
        <button
          type="button"
          onClick={handleReopenGate}
          aria-label="Change location"
          className="group fixed right-5 bottom-5 z-40 inline-flex h-12 min-w-12 items-center justify-center rounded-[10px] border border-heath/15 bg-heath px-3.5 text-serenade shadow-[0_14px_34px_-12px_rgba(29,5,6,0.65)] transition-all duration-300 hover:gap-2.5 hover:bg-zest hover:px-4 hover:text-heath sm:right-7 sm:bottom-7"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5 shrink-0">
            <path d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[11px] font-medium tracking-[0.18em] uppercase opacity-0 transition-all duration-300 group-hover:max-w-[180px] group-hover:opacity-100">
            {selectedLocation || 'Location'}
          </span>
        </button>
      ) : null}

      {/* 03. Weekend Thali */}
      <WeekendThali {...weekendThali} onReserveClick={() => openAction('reserve', selectedLocation)} />

      {/* 04. Dining & Lounge */}
      <DiningLounge {...diningLounge} />

      {/* 05. Our Story */}
      <OurStory {...ourStory} />

      {/* 06. Catering & Events */}
      <CateringEvents {...cateringEvents} onInquiryClick={() => setInquiryOpen(true)} />

      {/* 07. Contact & Locations */}
      <ContactSection
        {...contact}
        selectedLocation={selectedLocation}
        selectedIndex={selectedIndex}
        onReserveClick={(loc) => openAction('reserve', loc || selectedLocation)}
        onOrderClick={(loc) => openAction('order', loc || selectedLocation)}
      />

      {/* Interactive Reservation / Ordering Dialog */}
      <ActionModal
        key={`${actionState.isOpen}-${actionState.location}`}
        isOpen={actionState.isOpen}
        intent={actionState.intent}
        initialLocation={actionState.location}
        onClose={closeAction}
      />

      {/* Interactive Event Inquiry Dialog */}
      <EventInquiryModal
        key={String(inquiryOpen)}
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
}
