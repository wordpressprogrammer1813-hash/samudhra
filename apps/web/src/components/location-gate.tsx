'use client';

import { useState } from 'react';
import Image from 'next/image';
import { sanitizeHref, sanitizeImageUrl } from '@/lib/safe-url';

export interface LocationGateCard {
  name: string;
  description: string;
  backgroundImage: string;
  reserveLabel: string;
  reservePopupText: string;
  reservePopupCaption: string;
  reservePopupCtaLabel: string;
  orderLabel: string;
  orderPopupText: string;
  orderPopupCaption: string;
  orderPopupCtaLabel: string;
  exploreLabel: string;
  exploreHref: string;
}

const DEFAULT_CARDS: [LocationGateCard, LocationGateCard] = [
  {
    name: '',
    description: '',
    backgroundImage: '',
    reserveLabel: '',
    reservePopupText: '',
    reservePopupCaption: '',
    reservePopupCtaLabel: '',
    orderLabel: '',
    orderPopupText: '',
    orderPopupCaption: '',
    orderPopupCtaLabel: '',
    exploreLabel: '',
    exploreHref: '',
  },
  {
    name: '',
    description: '',
    backgroundImage: '',
    reserveLabel: '',
    reservePopupText: '',
    reservePopupCaption: '',
    reservePopupCtaLabel: '',
    orderLabel: '',
    orderPopupText: '',
    orderPopupCaption: '',
    orderPopupCtaLabel: '',
    exploreLabel: '',
    exploreHref: '',
  },
];

export interface LocationGateNavLink {
  label: string;
  href: string;
}

function CardBackground({ image }: { image: string }) {
  const safeImage = sanitizeImageUrl(image);
  if (safeImage) {
    return (
      <Image
        src={safeImage}
        alt=""
        fill
        sizes="(max-width: 640px) 90vw, 45vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />
    );
  }

  return (
    <div className="absolute inset-0 grid place-items-center bg-heath" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="size-16 text-serenade/15"
      >
        <rect x="3" y="4" width="18" height="16" rx="1.5" />
        <circle cx="8.5" cy="9.5" r="1.5" />
        <path d="m4 17 5-5 3 3 4-4 4 4" />
      </svg>
    </div>
  );
}

export interface LocationGateProps {
  isOpen: boolean;
  /** When true, a close happens with no exit transition (returning-visitor cookie). */
  instant?: boolean;
  onSelectLocation: (location: string, index: number) => void;
  onNavigate: (href: string) => void;
  logoUrl?: string;
  cards?: [LocationGateCard, LocationGateCard];
  socialLinks?: {
    instagramUrl?: string;
    tiktokUrl?: string;
  };
}

export function LocationGate({
  isOpen,
  instant = false,
  onSelectLocation,
  onNavigate,
  logoUrl = '/images/samudhra-logo.png',
  cards = DEFAULT_CARDS,
  socialLinks = {
    instagramUrl: '',
    tiktokUrl: '',
  },
}: LocationGateProps) {
  const [cardOne, cardTwo] = cards;
  const [isRendered, setIsRendered] = useState(isOpen);
  const [popup, setPopup] = useState<{ card: LocationGateCard; kind: 'reserve' | 'order' } | null>(null);
  const safeInstagramUrl = sanitizeHref(socialLinks.instagramUrl, '');
  const safeTiktokUrl = sanitizeHref(socialLinks.tiktokUrl, '');

  // Instant dismiss (cookie) or finished transition → drop from the DOM.
  if (!isOpen && (instant || !isRendered)) {
    return null;
  }

  const handleTransitionEnd = () => {
    if (!isOpen) {
      setIsRendered(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Samudhra - Choose Location"
      onTransitionEnd={handleTransitionEnd}
      className={`location-gate-dialog fixed inset-0 z-60 grid grid-rows-[auto_1fr_auto] overflow-hidden bg-serenade text-heath transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ${isOpen
        ? 'opacity-100 scale-100 pointer-events-auto'
        : 'opacity-0 scale-105 pointer-events-none'
        }`}
    >
      {/* ================= BOTTOM-HALF DIAMOND PATTERN WATERMARK ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] overflow-hidden select-none"
      >
        <div
          className="size-full opacity-30"
          style={{
            backgroundImage: "url('/images/diamond-pattern.png')",
            backgroundRepeat: 'repeat',
            backgroundPosition: 'bottom center',
            backgroundSize: '1920px auto',
            WebkitMaskImage:
              'linear-gradient(to top, #000 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0.25) 82%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, #000 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0.25) 82%, transparent 100%)',
          }}
        />
      </div>

      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="relative z-10 w-full px-5 py-5 sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-[1180px] items-center justify-center">
          {/* Centered Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#top');
            }}
            aria-label="Samudhra, Home"
            className="flex items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl}
              alt="Samudhra"
              fetchPriority="high"
              className="h-[32px] w-auto sm:h-[40px] object-contain"
              onError={(e) => {
                // Graceful fallback to styled brand wordmark if logo image is missing
                const target = e.currentTarget;
                target.style.display = 'none';
                if (target.nextElementSibling) {
                  (target.nextElementSibling as HTMLElement).style.display = 'block';
                }
              }}
            />
            <span
              style={{ display: 'none' }}
              className="font-serif text-[26px] font-bold tracking-tight text-heath sm:text-[32px]"
            >
              samudhra
            </span>
          </a>
        </div>
      </header>

      {/* ================= CENTER LOCATION CARDS (NEW JERSEY & NEW YORK) ================= */}
      <main className="relative z-10 flex w-full min-h-0 overflow-y-auto px-5 py-0 sm:px-8">
        <div className="mx-auto grid h-full w-full max-w-[1180px] auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:gap-6">
          {/* ----- CARD 1 ----- */}
          <article className="group relative flex flex-col items-center justify-center overflow-hidden rounded-none bg-creole text-center shadow-md transition-shadow duration-500 hover:shadow-xl">
            {/* Background Image */}
            <CardBackground image={cardOne.backgroundImage} />

            {/* Dark Twilight Gradient Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/30"
              aria-hidden="true"
            />

            {/* Content Overlay */}
            <div className="relative z-10 flex w-full max-w-[380px] flex-col items-center px-6 py-8">
              {cardOne.name ? (
                <h2 className="text-[30px] sm:text-[34px] lg:text-[40px] leading-tight font-bold tracking-[0.05em] text-white uppercase drop-shadow-sm">
                  {cardOne.name}
                </h2>
              ) : null}

              {cardOne.description ? (
                <p className="mt-3 max-w-[320px] text-[13px] sm:text-[14px] leading-[1.6] font-normal text-white/90 drop-shadow-sm">
                  {cardOne.description}
                </p>
              ) : null}

              {/* Stacked Action Buttons */}
              {cardOne.reserveLabel || cardOne.orderLabel ? (
                <div className="mt-7 flex flex-col items-center gap-3">
                  {cardOne.reserveLabel ? (
                    <button
                      type="button"
                      onClick={() => setPopup({ card: cardOne, kind: 'reserve' })}
                      className="inline-flex min-h-[40px] sm:min-h-[42px] w-[185px] sm:w-[200px] items-center justify-center rounded-full border border-white/75 bg-black/15 px-5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-[1px] transition-all duration-300 hover:border-white hover:bg-white hover:text-heath cursor-pointer"
                    >
                      {cardOne.reserveLabel}
                    </button>
                  ) : null}

                  {cardOne.orderLabel ? (
                    <button
                      type="button"
                      onClick={() => setPopup({ card: cardOne, kind: 'order' })}
                      className="inline-flex min-h-[40px] sm:min-h-[42px] w-[185px] sm:w-[200px] items-center justify-center rounded-full border border-white/75 bg-black/15 px-5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-[1px] transition-all duration-300 hover:border-white hover:bg-white hover:text-heath cursor-pointer"
                    >
                      {cardOne.orderLabel}
                    </button>
                  ) : null}
                </div>
              ) : null}

              {cardOne.exploreLabel || cardOne.name ? (
                <a
                  href={sanitizeHref(cardOne.exploreHref) || '#'}
                  onClick={(e) => {
                    if (cardOne.exploreHref) {
                      e.preventDefault();
                      onNavigate(sanitizeHref(cardOne.exploreHref));
                    } else {
                      e.preventDefault();
                      onSelectLocation(cardOne.name, 0);
                    }
                  }}
                  className="group/explore mt-6 inline-flex items-center gap-2 border-b border-white/45 pb-1 text-[11px] font-medium tracking-[0.1em] text-white transition-colors duration-300 hover:border-white cursor-pointer"
                >
                  {cardOne.exploreLabel || `Explore Samudhra ${cardOne.name}`}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover/explore:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              ) : null}
            </div>
          </article>

          {/* ----- CARD 2 ----- */}
          <article className="group relative flex flex-col items-center justify-center overflow-hidden rounded-none bg-creole text-center shadow-md transition-shadow duration-500 hover:shadow-xl">
            {/* Background Image */}
            <CardBackground image={cardTwo.backgroundImage} />

            {/* Dark Twilight Gradient Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/30"
              aria-hidden="true"
            />

            {/* Content Overlay */}
            <div className="relative z-10 flex w-full max-w-[380px] flex-col items-center px-6 py-8">
              {cardTwo.name ? (
                <h2 className="text-[30px] sm:text-[34px] lg:text-[40px] leading-tight font-bold tracking-[0.05em] text-white uppercase drop-shadow-sm">
                  {cardTwo.name}
                </h2>
              ) : null}

              {cardTwo.description ? (
                <p className="mt-3 max-w-[320px] text-[13px] sm:text-[14px] leading-[1.6] font-normal text-white/90 drop-shadow-sm">
                  {cardTwo.description}
                </p>
              ) : null}

              {/* Stacked Action Buttons */}
              {cardTwo.reserveLabel || cardTwo.orderLabel ? (
                <div className="mt-7 flex flex-col items-center gap-3">
                  {cardTwo.reserveLabel ? (
                    <button
                      type="button"
                      onClick={() => setPopup({ card: cardTwo, kind: 'reserve' })}
                      className="inline-flex min-h-[40px] sm:min-h-[42px] w-[185px] sm:w-[200px] items-center justify-center rounded-full border border-white/75 bg-black/15 px-5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-[1px] transition-all duration-300 hover:border-white hover:bg-white hover:text-heath cursor-pointer"
                    >
                      {cardTwo.reserveLabel}
                    </button>
                  ) : null}

                  {cardTwo.orderLabel ? (
                    <button
                      type="button"
                      onClick={() => setPopup({ card: cardTwo, kind: 'order' })}
                      className="inline-flex min-h-[40px] sm:min-h-[42px] w-[185px] sm:w-[200px] items-center justify-center rounded-full border border-white/75 bg-black/15 px-5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] text-white uppercase backdrop-blur-[1px] transition-all duration-300 hover:border-white hover:bg-white hover:text-heath cursor-pointer"
                    >
                      {cardTwo.orderLabel}
                    </button>
                  ) : null}
                </div>
              ) : null}

              {cardTwo.exploreLabel || cardTwo.name ? (
                <a
                  href={sanitizeHref(cardTwo.exploreHref) || '#'}
                  onClick={(e) => {
                    if (cardTwo.exploreHref) {
                      e.preventDefault();
                      onNavigate(sanitizeHref(cardTwo.exploreHref));
                    } else {
                      e.preventDefault();
                      onSelectLocation(cardTwo.name, 1);
                    }
                  }}
                  className="group/explore mt-6 inline-flex items-center gap-2 border-b border-white/45 pb-1 text-[11px] font-medium tracking-[0.1em] text-white transition-colors duration-300 hover:border-white cursor-pointer"
                >
                  {cardTwo.exploreLabel || `Explore Samudhra ${cardTwo.name}`}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover/explore:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </main>

      {/* ================= BOTTOM BAR ================= */}
      <footer className="relative z-10 w-full px-5 py-5 sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4">
          {/* Social Icons on Left (only shown when a URL is configured) */}
          <div className="flex items-center gap-5 text-heath">
            {safeInstagramUrl ? (
              <a
                href={safeInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-korma"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            ) : null}

            {safeTiktokUrl ? (
              <a
                href={safeTiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-colors hover:text-korma"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-[17px]">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.92c-.01 2.37-1.02 4.67-2.77 6.27-1.74 1.6-4.14 2.37-6.51 2.12-2.36-.25-4.54-1.57-5.89-3.53-1.35-1.97-1.72-4.52-1-6.83.72-2.31 2.5-4.15 4.77-4.94 1.42-.49 2.96-.54 4.45-.16v4.18c-.87-.31-1.84-.33-2.71-.05-.88.28-1.61.94-2 1.79-.39.85-.39 1.85-.01 2.7.38.85 1.1 1.51 1.98 1.8 1.07.35 2.27.23 3.25-.32.97-.55 1.59-1.58 1.62-2.71V.02z" />
                </svg>
              </a>
            ) : null}
          </div>
        </div>
      </footer>

      {/* ================= ACTION POPUP MODAL ================= */}
      {popup ? (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setPopup(null)}
        >
          <div
            className="relative w-[min(520px,100%)] rounded-[20px] border-t-[3px] border-zest/60 bg-serenade px-10 pt-11 pb-9 text-heath shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopup(null)}
              className="absolute top-4 right-4 text-heath/60 transition-colors hover:text-heath cursor-pointer"
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <p className="text-[11px] font-semibold tracking-[0.18em] text-zest uppercase">
              {popup.card.name}
            </p>
            <h3 className="mt-2 text-[28px] leading-tight font-normal text-heath">
              {popup.kind === 'reserve' ? popup.card.reserveLabel : popup.card.orderLabel}
            </h3>
            {(popup.kind === 'reserve' ? popup.card.reservePopupText : popup.card.orderPopupText) ? (
              <p className="mt-4 text-[14px] leading-[1.6] text-heath/75">
                {popup.kind === 'reserve' ? popup.card.reservePopupText : popup.card.orderPopupText}
              </p>
            ) : null}

            {(popup.kind === 'reserve' ? popup.card.reservePopupCaption : popup.card.orderPopupCaption) ? (
              <div className="mt-4 rounded-lg bg-zest/10 px-5 py-3.5">
                <p className="text-[13px] leading-[1.6] text-heath/80">
                  <span className="mr-2 text-[10px] font-bold tracking-[0.15em] text-zest uppercase">Prototype</span>
                  {popup.kind === 'reserve' ? popup.card.reservePopupCaption : popup.card.orderPopupCaption}
                </p>
              </div>
            ) : null}

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const card = popup.card;
                  const idx = card === cardOne ? 0 : 1;
                  setPopup(null);
                  onSelectLocation(card.name, idx);
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-heath px-6 text-[11px] font-semibold tracking-[0.14em] text-serenade uppercase transition-colors hover:bg-creole cursor-pointer"
              >
                {(popup.kind === 'reserve' ? popup.card.reservePopupCtaLabel : popup.card.orderPopupCtaLabel) || 'Explore the website'}
              </button>
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-heath/40 px-6 text-[11px] font-semibold tracking-[0.14em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
