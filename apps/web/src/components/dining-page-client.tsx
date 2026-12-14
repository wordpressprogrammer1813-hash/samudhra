'use client';

import { memo, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Swiper as SwiperType } from 'swiper';
import { A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { ActionModal } from '@/components/action-modal';
import { EventInquiryModal } from '@/components/event-inquiry-modal';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import { HERO_GLINT_SIZE, HERO_GLINT_URL } from '@/lib/constants';
import type {
  DiningContactContent,
  DiningGalleryImage,
  DiningHeroContent,
  DiningIntroContent,
  DiningPageRoomRow,
  DiningRegularsContent,
} from '@/lib/pages';
import { sanitizeHref, sanitizeImageUrl } from '@/lib/safe-url';

const DINING_SWIPER_BREAKPOINTS = {
  768: { slidesPerView: 1.55, spaceBetween: 48 },
  1200: { slidesPerView: 1.72, spaceBetween: 72 },
};

const DiningGallerySwiper = memo(function DiningGallerySwiper({
  swiperRef,
  images,
}: {
  swiperRef: RefObject<SwiperType | null>;
  images: DiningGalleryImage[];
}) {
  const applyProgress = (swiper: SwiperType) => {
    for (let i = 0; i < swiper.slides.length; i += 1) {
      const slide = swiper.slides[i] as HTMLElement & { progress?: number };
      const progress = slide.progress ?? 0;
      const abs = Math.min(Math.abs(progress), 2);
      const scale = Math.max(0.82, 1 - abs * 0.18);
      const opacity = Math.max(0.85, 1 - abs * 0.1);
      const card = slide.querySelector<HTMLElement>('.gallery-card');
      if (card) {
        card.style.transform = `scale(${scale})`;
        card.style.opacity = String(opacity);
      }
    }
  };

  const syncProgress = (swiper: SwiperType) => {
    swiper.updateSlidesProgress();
    applyProgress(swiper);
  };

  const applyTransition = (swiper: SwiperType, duration: number) => {
    for (let i = 0; i < swiper.slides.length; i += 1) {
      const card = swiper.slides[i]?.querySelector<HTMLElement>('.gallery-card');
      if (card) {
        card.style.transitionDuration = `${duration}ms`;
      }
    }
  };

  const loopImages = images.length > 0 && images.length < 6 ? [...images, ...images] : images;
  return (
    <Swiper
      modules={[A11y]}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        syncProgress(swiper);
      }}
      onAfterInit={syncProgress}
      onBreakpoint={syncProgress}
      onResize={syncProgress}
      onSetTranslate={applyProgress}
      onProgress={applyProgress}
      onSetTransition={applyTransition}
      centeredSlides
      loop={loopImages.length >= 3}
      loopAdditionalSlides={2}
      watchSlidesProgress
      speed={550}
      grabCursor
      slidesPerView={1.2}
      spaceBetween={20}
      breakpoints={DINING_SWIPER_BREAKPOINTS}
    >
      {loopImages.map((img, idx) => (
        <SwiperSlide key={`${img.src}-${idx}`}>
          <div className="gallery-card relative aspect-[16/10] w-full overflow-hidden bg-creole shadow-xl transition-[transform,opacity] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform">
            <ImageWithFallback
              src={img.src}
              alt={img.alt}
              className="size-full object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
});

export interface DiningPageClientProps {
  hero?: DiningHeroContent;
  intro?: DiningIntroContent;
  rooms?: DiningPageRoomRow[];
  regulars?: DiningRegularsContent;
  gallery?: DiningGalleryImage[];
  contact?: DiningContactContent;
}

export function DiningPageClient({
  hero = { eyebrow: '', title: '', subtitle: '', backgroundImage: '', rooms: [] },
  intro = { body: '', menuCtaLabel: '', menuCtaHref: '/menu', tourCtaLabel: '' },
  rooms = [],
  regulars = { eyebrow: '', headingNormal: '', headingAccent: '', description: '', ctaLabel: '' },
  gallery = [],
  contact = {
    heading: '',
    locationsLabel: '',
    instagramUrl: '',
    facebookUrl: '',
    brandName: '',
    address: '',
    phone: '',
    inquiriesLabel: '',
    inquiriesHref: '/contact',
    privateDiningLabel: '',
    hoursHeading: '',
    hours: [],
    reserveCtaLabel: '',
  },
}: DiningPageClientProps) {
  const heroBg = sanitizeImageUrl(hero.backgroundImage);
  const heroTitleParts = hero.title.split(/\s+/);
  const heroTitleFirst = heroTitleParts[0] ?? '';
  const heroTitleRest = heroTitleParts.slice(1).join(' ');
  const heroRef = useRef<HTMLElement>(null);
  const regularsRef = useRef<HTMLElement>(null);
  const gallerySwiperRef = useRef<SwiperType | null>(null);
  const [tracking, setTracking] = useState(false);
  const [regularsTracking, setRegularsTracking] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupEmail, setSignupEmail] = useState('');
  const [signupDone, setSignupDone] = useState(false);

  function trackSpotlight(
    el: HTMLElement | null,
    e: React.MouseEvent<HTMLElement>,
    isTracking: boolean,
    setIsTracking: (v: boolean) => void,
  ) {
    const rect = el?.getBoundingClientRect();
    if (!rect || !el) return;
    el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    if (!isTracking) setIsTracking(true);
  }

  function onHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    trackSpotlight(heroRef.current, e, tracking, setTracking);
  }

  function onRegularsMouseMove(e: React.MouseEvent<HTMLElement>) {
    trackSpotlight(regularsRef.current, e, regularsTracking, setRegularsTracking);
  }

  function scrollToId(id: string) {
    window.dispatchEvent(
      new CustomEvent('samudhra:scroll-to', { detail: { target: `#${id}`, offset: -80 } }),
    );
  }

  function handleSignup(e: FormEvent) {
    e.preventDefault();
    if (!signupEmail.trim()) return;
    setSignupDone(true);
  }

  return (
    <main id="top" className="overflow-x-hidden bg-serenade text-heath">
      {/* ================= 01. HERO BANNER ================= */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMouseMove}
        className="relative flex h-[calc(100dvh-72px)] min-h-[480px] items-center justify-center overflow-hidden bg-creole text-center text-serenade sm:h-[calc(100dvh-92px)]"
      >
        {heroBg ? (
          <Image
            src={heroBg}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}

        {/* #1404059E Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: '#1404059E' }}
        />

        {/* Left-to-right diagonal sweep reveal on page load */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen animate-sweep motion-reduce:animate-none"
          style={
            {
              backgroundImage: `url(${HERO_GLINT_URL})`,
              backgroundSize: HERO_GLINT_SIZE,
              backgroundPosition: '0 0',
              backgroundRepeat: 'repeat',
              WebkitMaskImage: 'linear-gradient(105deg, transparent 40%, #000 50%, transparent 60%)',
              maskImage: 'linear-gradient(105deg, transparent 40%, #000 50%, transparent 60%)',
              WebkitMaskSize: '300% 100%',
              maskSize: '300% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            } as CSSProperties
          }
        />

        {/* Cursor-tracking hover glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={
            {
              backgroundImage: `url(${HERO_GLINT_URL})`,
              backgroundSize: HERO_GLINT_SIZE,
              backgroundPosition: '0 0',
              backgroundRepeat: 'repeat',
              WebkitMaskImage:
                'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              maskImage:
                'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              ...(tracking
                ? {
                    animationName: 'spot-in',
                    animationDuration: '1.6s',
                    animationDelay: '0s',
                    animationIterationCount: '1',
                    animationTimingFunction: 'ease',
                    animationDirection: 'normal',
                    animationFillMode: 'both',
                  }
                : {
                    animationName: 'wander, spot-in',
                    animationDuration: '26s, 1.6s',
                    animationDelay: '0s, 1.5s',
                    animationIterationCount: 'infinite, 1',
                    animationTimingFunction: 'ease-in-out, ease',
                    animationDirection: 'alternate, normal',
                    animationFillMode: 'none, both',
                  }),
            } as CSSProperties
          }
        />

        {/* Inner Banner Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14px] rounded-2xl border border-serenade/22 sm:inset-[22px]"
        >
          <span className="absolute top-0 left-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-zest" />
          <span className="absolute bottom-0 left-1/2 size-[7px] -translate-x-1/2 translate-y-1/2 rotate-45 bg-zest" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1000px] px-6">
          <p className="flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.28em] text-serenade/85 uppercase sm:text-[11px]">
            <span className="h-px w-6 bg-zest" />
            {hero.eyebrow}
            <span className="h-px w-6 bg-zest" />
          </p>

          <h1 className="mt-5 text-[clamp(52px,9.4vw,136px)] leading-[0.92] font-normal tracking-[0.04em] uppercase">
            {heroTitleFirst}
            {heroTitleRest ? (
              <span className="mt-1 block text-[clamp(34px,6.4vw,92px)] leading-[0.98] font-light tracking-normal text-zest normal-case">
                {heroTitleRest}
              </span>
            ) : null}
          </h1>

          <p className="mt-5 flex items-center justify-center gap-3 text-[clamp(14px,1.25vw,18px)] tracking-[0.08em] text-serenade/85">
            <span className="text-[8px] text-zest">◆</span>
            {hero.subtitle}
            <span className="text-[8px] text-zest">◆</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {hero.rooms.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => scrollToId(r.id)}
                className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-serenade/55 bg-creole/30 px-5 text-[10px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors hover:border-serenade hover:bg-serenade hover:text-heath cursor-pointer"
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 02. INTRO SAFFRON BANNER ================= */}
      <section className="relative overflow-hidden border-t border-b border-heath/15 bg-zest py-[clamp(64px,7vw,100px)] text-center text-heath">
        {/* Animated Left-Top & Right-Bottom Corner Mandalas */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-mandala.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-[145px] -left-[145px] size-[340px] animate-[spin_65s_linear_infinite] opacity-[0.26] select-none motion-reduce:animate-none sm:-top-[170px] sm:-left-[170px] sm:size-[400px] lg:-top-[190px] lg:-left-[190px] lg:size-[440px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-mandala.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-[145px] -bottom-[145px] size-[340px] animate-[spin_65s_linear_infinite_reverse] opacity-[0.26] select-none motion-reduce:animate-none sm:-right-[170px] sm:-bottom-[170px] sm:size-[400px] lg:-right-[190px] lg:-bottom-[190px] lg:size-[440px]"
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-6">
          <Reveal>
            <p className="text-[clamp(16px,1.6vw,23px)] leading-[1.65] text-heath/90">
              {intro.body}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {intro.menuCtaLabel ? (
                <Link
                  href={sanitizeHref(intro.menuCtaHref, '/menu')}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath/50 px-5 text-[10px] font-semibold tracking-[0.2em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
                >
                  {intro.menuCtaLabel}
                </Link>
              ) : null}
              {intro.tourCtaLabel ? (
                <button
                  type="button"
                  onClick={() => scrollToId('gallery')}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath/50 px-5 text-[10px] font-semibold tracking-[0.2em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
                >
                  {intro.tourCtaLabel}
                </button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 03–05. ALTERNATING ROOM SHOWCASE ROWS ================= */}
      {rooms.map((room) => {
        const roomImg = sanitizeImageUrl(room.image);
        const photoEl = roomImg ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-creole">
            <ImageWithFallback
              src={roomImg}
              alt={room.title}
              loading="lazy"
              className="size-full object-cover"
            />
            {/* Inner inset border inside image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-serenade/30 sm:inset-4"
            />
          </div>
        ) : null;

        const textEl = (
          <div className="relative flex w-full items-center justify-center overflow-hidden bg-serenade px-[clamp(24px,6vw,100px)] py-[clamp(48px,5.5vw,80px)] text-center">
            {/* Animated bottom-corner mandala (right-bottom when text is right, left-bottom when text is left) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-mandala-gold.svg"
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute size-[320px] opacity-[0.28] select-none motion-reduce:animate-none sm:size-[380px] lg:size-[420px] ${
                room.imageSide === 'left'
                  ? '-right-[135px] -bottom-[135px] animate-[spin_65s_linear_infinite] sm:-right-[160px] sm:-bottom-[160px] lg:-right-[180px] lg:-bottom-[180px]'
                  : '-bottom-[135px] -left-[135px] animate-[spin_65s_linear_infinite_reverse] sm:-bottom-[160px] sm:-left-[160px] lg:-bottom-[180px] lg:-left-[180px]'
              }`}
            />
            <Reveal className="relative z-10 flex w-full flex-col items-center text-center">
              <h2 className="text-[clamp(28px,3vw,42px)] font-normal tracking-normal text-heath capitalize">
                {room.title}
              </h2>
              <p className="mt-6 text-[clamp(10px,0.8vw,11px)] font-semibold tracking-[0.22em] text-heath uppercase sm:mt-8">
                {room.meta?.split('·').map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="inline-block size-1.5 rotate-45 bg-zest align-middle" />
                    )}
                  </span>
                ))}
              </p>
              <p className="mt-7 max-w-[540px] text-[clamp(15px,1.5vw,21px)] leading-[1.6] text-heath/80 sm:mt-10">
                {room.description}
              </p>
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="mt-9 inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath/45 px-6 text-[10px] font-semibold tracking-[0.18em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade sm:mt-11 cursor-pointer"
              >
                {room.ctaLabel}
              </button>
            </Reveal>
          </div>
        );

        return (
          <section
            key={room.id}
            id={room.id}
            aria-label={room.title}
            className={`scroll-mt-20 grid grid-cols-1 border-b border-heath/15 lg:grid-cols-2`}
          >
            {room.imageSide === 'left' ? (
              <>
                <div className="border-b border-heath/15 lg:border-r lg:border-b-0">
                  {photoEl}
                </div>
                {textEl}
              </>
            ) : (
              <>
                <div className="order-2 flex lg:order-1">{textEl}</div>
                <div className="order-1 border-b border-heath/15 lg:order-2 lg:border-b-0 lg:border-l">
                  {photoEl}
                </div>
              </>
            )}
          </section>
        );
      })}

      {/* ================= 06. CALLING ALL SAMUDHRA REGULARS ================= */}
      <section
        ref={regularsRef}
        onMouseMove={onRegularsMouseMove}
        className="relative overflow-hidden bg-heath py-[clamp(64px,7vw,96px)] px-6"
      >
        {/* Interactive Cursor Spotlight Background Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen select-none"
          style={
            {
              backgroundImage: `url(${HERO_GLINT_URL})`,
              backgroundSize: HERO_GLINT_SIZE,
              backgroundPosition: '0 0',
              backgroundRepeat: 'repeat',
              opacity: 0.5,
              WebkitMaskImage:
                'radial-gradient(circle 280px at var(--mx, 30%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              maskImage:
                'radial-gradient(circle 280px at var(--mx, 30%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              animation: regularsTracking ? 'none' : 'wander 24s ease-in-out infinite alternate',
            } as CSSProperties
          }
        />

        <Reveal className="relative z-10">
          <div className="mx-auto max-w-[750px] bg-serenade p-4 shadow-2xl">
            <div className="flex flex-col items-center border border-zest px-6 py-12 text-center sm:px-10 sm:py-14">
              <Image src="/images/footer-mark.png" alt="" width={100} height={44} className="h-11 w-auto object-contain" />
              <p className="mt-6 flex items-center gap-5 text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.26em] text-korma uppercase">
                <span className="h-px w-12 bg-zest sm:w-20" />
                {regulars.eyebrow}
                <span className="h-px w-12 bg-zest sm:w-20" />
              </p>
              <h2 className="mt-5 text-[clamp(28px,3.4vw,48px)] leading-[1.1] font-normal text-heath">
                {regulars.headingNormal}{' '}
                {regulars.headingAccent ? (
                  <span className="text-zest">{regulars.headingAccent}</span>
                ) : null}
              </h2>
              <p className="mt-5 max-w-[500px] text-[clamp(14px,1.2vw,16px)] leading-[1.65] text-heath/75">
                {regulars.description}
              </p>

              {signupDone ? (
                <p className="mt-8 text-[12px] font-medium text-korma">
                  Thank you for joining Samudhra Regulars.
                </p>
              ) : signupOpen ? (
                <form
                  onSubmit={handleSignup}
                  className="mt-8 flex w-full max-w-[320px] items-center gap-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="flex-1 border-b border-heath/35 bg-transparent py-1.5 text-[12px] text-heath outline-none focus:border-zest"
                  />
                  <button
                    type="submit"
                    className="btn-inset inline-flex min-h-[34px] items-center rounded-full border border-heath bg-heath px-4 text-[10px] font-semibold tracking-[0.16em] text-serenade uppercase hover:bg-zest hover:text-heath cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setSignupOpen(true)}
                  className="mt-9 inline-flex min-h-[40px] items-center justify-center rounded-full border border-heath/60 px-7 text-[10px] font-semibold tracking-[0.2em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
                >
                  {regulars.ctaLabel || 'Sign Up'}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= 07. PHOTO GALLERY SWIPER CAROUSEL ================= */}
      <section
        id="gallery"
        aria-label="Photo Gallery"
        className="relative scroll-mt-20 overflow-hidden bg-zest py-12"
      >
        <div className="relative z-10 w-full">
          <DiningGallerySwiper swiperRef={gallerySwiperRef} images={gallery} />

          {/* Left / Right Arrows positioned wide below the slider */}
          <div className="mx-auto mt-6 flex w-full max-w-[1210px] items-center justify-between px-5">
            <button
              type="button"
              onClick={() => gallerySwiperRef.current?.slidePrev()}
              aria-label="Previous photo"
              className="grid size-10 place-items-center rounded-full border border-heath/35 bg-transparent text-heath transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => gallerySwiperRef.current?.slideNext()}
              aria-label="Next photo"
              className="grid size-10 place-items-center rounded-full border border-heath/35 bg-transparent text-heath transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* ================= 08. GET IN TOUCH & OPENING HOURS ================= */}
      <section className="relative overflow-hidden bg-serenade py-[clamp(64px,7vw,100px)] text-center text-heath">
        {/* Top-left & Bottom-right corner mandalas matching Figma */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-mandala-gold.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-[160px] -left-[160px] size-[320px] animate-[spin_65s_linear_infinite] opacity-[0.32] select-none motion-reduce:animate-none sm:-top-[210px] sm:-left-[210px] sm:size-[420px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-mandala-gold.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-[160px] -bottom-[160px] size-[320px] animate-[spin_65s_linear_infinite_reverse] opacity-[0.32] select-none motion-reduce:animate-none sm:-right-[210px] sm:-bottom-[210px] sm:size-[420px]"
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-5">
          <Reveal>
            <h2 className="text-[clamp(28px,3.1vw,44px)] font-normal tracking-normal capitalize">
              {contact.heading}
            </h2>

            <div className="mt-10 grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-16">
              {/* Left Column: Location Details & Inquiries */}
              <div className="flex flex-col items-center text-center">
                <p className="text-[clamp(20px,1.8vw,26px)] font-normal text-heath">
                  {contact.locationsLabel}
                </p>

                <div className="mt-3 flex items-center justify-center gap-4 text-[clamp(14px,1.25vw,18px)] font-medium text-korma underline underline-offset-4">
                  {contact.instagramUrl ? (
                    <a href={sanitizeHref(contact.instagramUrl)} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  ) : null}
                  {contact.facebookUrl ? (
                    <a href={sanitizeHref(contact.facebookUrl)} target="_blank" rel="noopener noreferrer">
                      Facebook
                    </a>
                  ) : null}
                </div>

                <div className="mt-5 space-y-1 text-[clamp(14px,1.25vw,18px)] text-heath/80">
                  <p className="font-medium text-heath">{contact.brandName}</p>
                  <p>{contact.address}</p>
                  <p>{contact.phone}</p>
                </div>

                {contact.inquiriesLabel ? (
                  <div className="mt-6">
                    <p className="text-[clamp(14px,1.25vw,18px)] text-heath/75">
                      {contact.inquiriesLabel}
                    </p>
                    <Link
                      href={sanitizeHref(contact.inquiriesHref, '/contact')}
                      className="mt-2 inline-flex min-h-[34px] items-center justify-center rounded-full border border-heath/35 px-6 text-[9.5px] font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-heath hover:text-serenade"
                    >
                      Click Here
                    </Link>
                  </div>
                ) : null}

                {contact.privateDiningLabel ? (
                  <div className="mt-5">
                    <p className="text-[clamp(14px,1.25vw,18px)] text-heath/75">
                      {contact.privateDiningLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => setInquiryOpen(true)}
                      className="mt-2 inline-flex min-h-[34px] items-center justify-center rounded-full border border-heath/35 px-6 text-[9.5px] font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
                    >
                      Click Here
                    </button>
                  </div>
                ) : null}

                {contact.reserveCtaLabel ? (
                  <button
                    type="button"
                    onClick={() => setReserveOpen(true)}
                    className="mt-6 flex w-full min-h-[38px] items-center justify-center rounded-full border border-heath/45 px-7 text-[10px] font-semibold tracking-[0.2em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade cursor-pointer"
                  >
                    {contact.reserveCtaLabel}
                  </button>
                ) : null}
              </div>

              {/* Right Column: Opening Hours Table */}
              <div className="w-full">
                <h3 className="text-[clamp(18px,1.5vw,22px)] font-normal text-heath">
                  {contact.hoursHeading}
                </h3>
                <div className="mt-4 divide-y divide-heath/15 border-t border-b border-heath/15 text-[clamp(14px,1.25vw,18px)]">
                  {contact.hours.map((item, idx) => (
                    <div key={`${item.day}-${idx}`} className="flex items-center justify-between py-2.5">
                      <span className="text-heath/85">{item.day}</span>
                      <span className="text-korma">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ActionModal
        isOpen={reserveOpen}
        intent="reserve"
        onClose={() => setReserveOpen(false)}
      />
      <EventInquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </main>
  );
}
