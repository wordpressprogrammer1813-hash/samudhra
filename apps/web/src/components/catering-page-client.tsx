'use client';

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import { HERO_GLINT_SIZE, HERO_GLINT_URL } from '@/lib/constants';
import type {
  CateringHeroContent,
  CateringInquiryContent,
  CateringMarqueeContent,
} from '@/lib/pages';
import { sanitizeHref, sanitizeImageUrl } from '@/lib/safe-url';

function getArcDiff(idx: number, activeIdx: number, total: number) {
  let diff = (idx - activeIdx + total) % total;
  if (diff > Math.floor(total / 2)) diff -= total;
  return diff;
}

export interface CateringPageClientProps {
  hero?: CateringHeroContent;
  marquee?: CateringMarqueeContent;
  inquiry?: CateringInquiryContent;
}

export function CateringPageClient({
  hero = {
    eyebrow: '',
    titleNormal: '',
    titleAccent: '',
    subtitle: '',
    footerNote: '',
    primaryCtaLabel: '',
    secondaryCtaLabel: '',
    secondaryCtaHref: '/menu',
    slides: [],
  },
  marquee = {
    headingPrefix: '',
    headingAccent: '',
    headingSuffix: '',
    description: '',
    images: [],
  },
  inquiry = {
    eyebrow: '',
    headingLine1: '',
    headingAccent: '',
    description: '',
    formEyebrow: '',
    formHeading: '',
    locations: [],
    occasions: [],
    submitLabel: '',
  },
}: CateringPageClientProps) {
  const slides = hero.slides;
  const marqueeImages = marquee.images;
  const occasionOptions = inquiry.occasions;

  const [slideIndex, setSlideIndex] = useState(0);
  const [prevSlideIndex, setPrevSlideIndex] = useState(0);
  const [tracking, setTracking] = useState(false);
  const [heroTracking, setHeroTracking] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const eventSectionRef = useRef<HTMLElement>(null);
  const dragStartXRef = useRef<number | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    occasion: occasionOptions[0] ?? '',
    guests: '',
    date: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const activeSlide = slides[slideIndex] ?? slides[0];

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(() => {
      setSlideIndex((current) => {
        setPrevSlideIndex(current);
        return (current + 1) % slides.length;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [slides.length, slideIndex]);

  function goToSlide(nextIdx: number) {
    if (slides.length === 0) return;
    const normalized = (nextIdx + slides.length) % slides.length;
    setPrevSlideIndex(slideIndex);
    setSlideIndex(normalized);
  }

  function goPrev() {
    goToSlide(slideIndex - 1);
  }

  function goNext() {
    goToSlide(slideIndex + 1);
  }

  function scrollToForm() {
    window.dispatchEvent(
      new CustomEvent('samudhra:scroll-to', { detail: { target: '#plan-event', offset: -60 } }),
    );
  }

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
    trackSpotlight(heroRef.current, e, heroTracking, setHeroTracking);
  }

  function onEventMouseMove(e: React.MouseEvent<HTMLElement>) {
    trackSpotlight(eventSectionRef.current, e, tracking, setTracking);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main id="top" className="overflow-x-hidden bg-serenade text-heath">
      {/* ================= 01. TOP ARCH BANNER + CIRCLE ARC SLIDER (on Burgundy Base) ================= */}
      <div className="bg-heath">
        <section
          ref={heroRef}
          onMouseMove={onHeroMouseMove}
          className="relative flex min-h-[calc(100vh-72px)] min-h-[calc(100dvh-72px)] flex-col justify-center overflow-hidden rounded-b-[90px] bg-serenade pt-10 pb-16 sm:min-h-[calc(100vh-92px)] sm:min-h-[calc(100dvh-92px)] sm:rounded-b-[160px] sm:pt-12 sm:pb-20 md:rounded-b-[230px] lg:rounded-b-[300px] xl:rounded-b-[350px]"
        >
          {/* Subtle Diamond Pattern Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage: "url('/images/diamond-pattern.png')",
              backgroundRepeat: 'repeat',
              backgroundSize: '340px auto',
            }}
          />

          {/* Home Page Banner Pattern: Sweep Reveal + Interactive Cursor Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-[0.28] animate-sweep motion-reduce:animate-none"
            style={
              {
                backgroundImage: `url(${HERO_GLINT_URL})`,
                backgroundSize: HERO_GLINT_SIZE,
                backgroundPosition: '0 0',
                backgroundRepeat: 'repeat',
                WebkitMaskImage:
                  'linear-gradient(105deg, transparent 40%, #000 50%, transparent 60%)',
                maskImage: 'linear-gradient(105deg, transparent 40%, #000 50%, transparent 60%)',
                WebkitMaskSize: '300% 100%',
                maskSize: '300% 100%',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
              } as CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-[0.35]"
            style={
              {
                backgroundImage: `url(${HERO_GLINT_URL})`,
                backgroundSize: HERO_GLINT_SIZE,
                backgroundPosition: '0 0',
                backgroundRepeat: 'repeat',
                WebkitMaskImage:
                  'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 45%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                maskImage:
                  'radial-gradient(circle 240px at var(--mx, 50%) var(--my, 45%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                animation: heroTracking ? 'none' : 'wander 26s ease-in-out infinite alternate',
              } as CSSProperties
            }
          />

          <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 text-center">
            <p className="flex items-center justify-center gap-3 text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.26em] text-korma uppercase">
              <span className="h-px w-7 bg-zest" />
              {hero.eyebrow}
              <span className="h-px w-7 bg-zest" />
            </p>

            <h1 className="mt-4 text-[clamp(44px,8.6vw,124px)] leading-[0.98] font-normal tracking-[-0.02em] text-heath">
              {hero.titleNormal}{' '}
              {hero.titleAccent ? <span className="text-korma">{hero.titleAccent}</span> : null}
            </h1>

            <p className="mt-3 text-[clamp(15px,1.55vw,22px)] font-normal text-heath/75">
              {hero.subtitle}
            </p>

            {/* Curved Arc Circle Slider */}
            <div className="relative mx-auto mt-6 max-w-[1160px] pt-2">
              {/* Subtle Dashed Curved Arc SVG */}
              <svg
                viewBox="0 0 1160 380"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-1/2 hidden w-full -translate-x-1/2 sm:block"
              >
                <path
                  d="M 10 370 Q 580 -100 1150 370"
                  stroke="#9a5a0f"
                  strokeOpacity="0.24"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
              </svg>

              <div
                className="relative select-none"
                onPointerDown={(e) => {
                  dragStartXRef.current = e.clientX;
                }}
                onPointerUp={(e) => {
                  if (dragStartXRef.current === null) return;
                  const delta = e.clientX - dragStartXRef.current;
                  dragStartXRef.current = null;
                  if (delta > 40) goPrev();
                  else if (delta < -40) goNext();
                }}
              >
                {/* Left Arrow Button */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous catering dish"
                  className="absolute top-[90px] left-1 z-30 grid size-10 place-items-center rounded-full border border-heath/25 bg-serenade text-heath transition-colors hover:bg-heath hover:text-serenade sm:top-[135px] sm:left-4 cursor-pointer"
                >
                  ←
                </button>

                {/* 5-Slot Curved Arc Stage (zero clipping, active slide always centered) */}
                <div className="relative mx-auto h-[215px] max-w-[1060px] sm:h-[265px]">
                  {slides.map((slide, idx) => {
                    const diff = getArcDiff(idx, slideIndex, slides.length);
                    const prevDiff = getArcDiff(idx, prevSlideIndex, slides.length);
                    const isWrapping = Math.abs(diff - prevDiff) > 2;
                    const slideImg = sanitizeImageUrl(slide.image);

                    const translateXPercent =
                      diff === 0
                        ? '0%'
                        : diff === -1
                          ? '-30%'
                          : diff === 1
                            ? '30%'
                            : diff < -1
                              ? '-46%'
                              : '46%';

                    const translateY =
                      diff === 0 ? 0 : Math.abs(diff) === 1 ? 118 : 210;
                    const scale =
                      diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.56 : 0.35;
                    const duration = isWrapping ? '0ms' : '600ms';

                    return (
                      <div
                        key={slide.title}
                        style={{
                          transform: `translate3d(${translateXPercent}, ${translateY}px, 0)`,
                          zIndex: diff === 0 ? 20 : Math.abs(diff) === 1 ? 10 : 1,
                          transitionDuration: duration,
                        }}
                        className={`pointer-events-none absolute inset-x-0 top-0 flex justify-center transition-[transform,opacity] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${diff !== 0 ? 'max-sm:opacity-0' : 'max-sm:opacity-100'
                          }`}
                      >
                        <div
                          style={{
                            transform: `scale(${scale})`,
                            opacity: diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.96 : 0,
                            transitionDuration: duration,
                          }}
                          className="relative aspect-square size-[180px] overflow-hidden rounded-full shadow-[0_0_0_5px_#FFF8ED,0_0_0_7px_#4D0F10,0_18px_35px_-14px_rgba(77,15,16,0.28)] transition-[transform,opacity] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform sm:size-[205px] lg:size-[215px]"
                        >
                          {slideImg ? (
                            <ImageWithFallback
                              src={slideImg}
                              alt={slide.title}
                              className="size-full animate-[spin_28s_linear_infinite] object-cover motion-reduce:animate-none"
                            />
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Arrow Button */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next catering dish"
                  className="absolute top-[90px] right-1 z-30 grid size-10 place-items-center rounded-full border border-heath/25 bg-serenade text-heath transition-colors hover:bg-heath hover:text-serenade sm:top-[135px] sm:right-4 cursor-pointer"
                >
                  →
                </button>
              </div>

              {/* Active Slide Label + Dots + CTAs centered directly below center circle */}
              <div className="relative z-20 mt-4 flex flex-col items-center sm:-mt-6">
                {activeSlide ? (
                  <>
                    <h2 className="text-[clamp(24px,2.8vw,40px)] font-normal text-heath">
                      {activeSlide.title}
                    </h2>
                    <p className="mt-1 text-[clamp(13px,1vw,14px)] text-heath/70">
                      {activeSlide.subtitle}
                    </p>
                  </>
                ) : null}

                {/* Dots */}
                <div className="mt-3.5 flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={`${s.title}-${idx}`}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Slide ${idx + 1}: ${s.title}`}
                      className={`size-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === slideIndex
                        ? 'bg-zest'
                        : 'border border-heath/40 bg-transparent hover:border-heath'
                        }`}
                    />
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {hero.primaryCtaLabel ? (
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="btn-inset inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath bg-heath px-6 text-[10px] font-semibold tracking-[0.2em] text-serenade uppercase transition-colors hover:bg-zest hover:text-heath cursor-pointer"
                    >
                      {hero.primaryCtaLabel}
                    </button>
                  ) : null}
                  {hero.secondaryCtaLabel ? (
                    <Link
                      href={sanitizeHref(hero.secondaryCtaHref, '/menu')}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath/45 px-6 text-[10px] font-semibold tracking-[0.2em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
                    >
                      {hero.secondaryCtaLabel}
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 02. BOTTOM BURGUNDY INTRO TEXT SECTION ================= */}
        <section className="w-full bg-heath py-[clamp(48px,6vw,84px)] text-center text-serenade">
          {hero.footerNote ? (
            <div className="mx-auto max-w-[720px] px-6">
              <p className="text-[clamp(15px,1.2vw,17px)] leading-[1.8] font-normal text-serenade/85">
                {hero.footerNote}
              </p>
            </div>
          ) : (
            <div aria-hidden="true" className="min-h-[160px] sm:min-h-[220px]" />
          )}
        </section>
      </div>

      {/* ================= 03. WE BRING THE TABLE TO YOU + MARQUEE SLIDER ================= */}
      <section className="overflow-hidden bg-serenade pt-[clamp(80px,11vw,160px)] pb-[clamp(72px,9vw,130px)] text-center text-heath">
        <Reveal>
          <h2 className="text-[clamp(34px,4.8vw,70px)] leading-[1.08] font-medium text-heath">
            {marquee.headingPrefix}{' '}
            {marquee.headingAccent ? (
              <span className="text-korma">{marquee.headingAccent}</span>
            ) : null}{' '}
            {marquee.headingSuffix}
          </h2>
          <p className="mx-auto mt-4 max-w-[540px] text-[clamp(14px,1.1vw,15px)] leading-[1.68] text-heath/75">
            {marquee.description}
          </p>
        </Reveal>

        {/* Continuous Horizontal Marquee Slider */}
        {marqueeImages.length > 0 ? (
          <div className="mt-12 w-full overflow-hidden">
            <div className="marquee-track flex w-max gap-5 pr-5">
              {[...marqueeImages, ...marqueeImages].map((img, idx) => {
                const imgUrl = sanitizeImageUrl(img.src);
                if (!imgUrl) return null;
                return (
                  <div
                    key={`${img.src}-${idx}`}
                    className="relative aspect-[4/3] w-[320px] shrink-0 overflow-hidden rounded-[14px] bg-creole shadow-md sm:w-[420px] lg:w-[500px]"
                  >
                    <ImageWithFallback
                      src={imgUrl}
                      alt={img.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      {/* ================= 04. PLAN YOUR EVENT (With Hero Hover Glint Effect) ================= */}
      <section
        id="plan-event"
        ref={eventSectionRef}
        onMouseMove={onEventMouseMove}
        className="relative scroll-mt-20 overflow-hidden bg-creole py-[clamp(72px,8vw,120px)] text-serenade"
      >
        {sanitizeImageUrl(inquiry.backgroundImage) ? (
          <Image
            src={sanitizeImageUrl(inquiry.backgroundImage)}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage: "url('/images/diamond-pattern.png')",
              backgroundRepeat: 'repeat',
              backgroundSize: '320px auto',
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(29, 5, 6, 0.7), rgba(77, 15, 16, 0.75))' }}
        />

        {/* Hero-style Cursor Hover Spotlight Glint */}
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
                'radial-gradient(circle 260px at var(--mx, 35%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              maskImage:
                'radial-gradient(circle 260px at var(--mx, 35%) var(--my, 50%), #000 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
              animation: tracking ? 'none' : 'wander 26s ease-in-out infinite alternate',
            } as CSSProperties
          }
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Plan your event */}
            <Reveal className="lg:col-span-5">
              <div className="flex flex-col items-start">
                <span className="flex items-center gap-3 text-[clamp(10px,0.85vw,11px)] font-semibold tracking-[0.24em] text-zest uppercase">
                  <span className="h-px w-6 bg-zest" />
                  {inquiry.eyebrow}
                </span>

                <h2 className="mt-4 text-[clamp(36px,5.2vw,76px)] leading-[1.02] font-normal tracking-[-0.02em] text-serenade">
                  {inquiry.headingLine1}
                  <br />
                  <span className="text-zest">{inquiry.headingAccent}</span>
                </h2>

                <p className="mt-5 max-w-[360px] text-[clamp(14px,1.1vw,15px)] leading-[1.68] text-serenade/80">
                  {inquiry.description}
                </p>
              </div>
            </Reveal>

            {/* Right Column: Tell us about your occasion Card */}
            <Reveal delay={120} className="lg:col-span-7">
              <div className="rounded-none border-t-[3px] border-zest bg-serenade p-7 text-heath shadow-2xl sm:p-10">
                <span className="block text-[clamp(10px,0.85vw,11px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  {inquiry.formEyebrow}
                </span>
                <h3 className="mt-2 text-[clamp(26px,3.2vw,46px)] leading-[1.1] font-normal text-heath">
                  {(() => {
                    const heading = inquiry.formHeading || '';
                    const match = /(.*?)(\boccasion\b)(.*)/i.exec(heading);
                    if (!match) return heading;
                    return (
                      <>
                        {match[1]}
                        <span className="text-korma">{match[2]}</span>
                        {match[3]}
                      </>
                    );
                  })()}
                </h3>

                {submitted ? (
                  <div className="mt-6 rounded-[8px] border border-zest/40 bg-zest/10 p-5">
                    <p className="text-[14px] text-heath">
                      Thank you{form.name ? `, ${form.name}` : ''}. We’ve noted your{' '}
                      <strong>{form.occasion}</strong> inquiry.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-inset mt-4 inline-flex min-h-[36px] items-center rounded-full border border-heath bg-heath px-5 text-[10px] font-semibold tracking-[0.18em] text-serenade uppercase hover:bg-zest hover:text-heath cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* Name & Email */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                          Name
                        </span>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          className="mt-1.5 w-full border-b border-heath/25 bg-transparent pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                          Email
                        </span>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          className="mt-1.5 w-full border-b border-heath/25 bg-transparent pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest"
                        />
                      </label>
                    </div>

                    {/* Occasion & Guests */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                          Occasion
                        </span>
                        <select
                          value={form.occasion}
                          onChange={(e) => setForm((p) => ({ ...p, occasion: e.target.value }))}
                          className="mt-1.5 w-full border-b border-heath/25 bg-serenade pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest cursor-pointer"
                        >
                          {occasionOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                          Guests
                        </span>
                        <input
                          type="text"
                          value={form.guests}
                          onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
                          className="mt-1.5 w-full border-b border-heath/25 bg-transparent pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest"
                        />
                      </label>
                    </div>

                    {/* Preferred date */}
                    <label className="block">
                      <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                        Preferred date
                      </span>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                        className="mt-1.5 w-full border-b border-heath/25 bg-transparent pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest"
                      />
                    </label>

                    {/* Tell us more */}
                    <label className="block">
                      <span className="block text-[10px] font-semibold tracking-[0.24em] text-heath/65 uppercase">
                        Tell us more
                      </span>
                      <textarea
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                        className="mt-1.5 w-full resize-none border-b border-heath/25 bg-transparent pb-2 text-[clamp(13px,1vw,14px)] text-heath outline-none focus:border-zest"
                      />
                    </label>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="submit"
                        className="btn-inset inline-flex min-h-[42px] items-center justify-center rounded-full border border-heath bg-heath px-7 text-[10px] font-semibold tracking-[0.2em] text-serenade uppercase transition-colors hover:bg-zest hover:text-heath cursor-pointer"
                      >
                        {inquiry.submitLabel || 'Send Inquiry'}
                      </button>
                      <span className="text-[11px] text-heath/50">
                        Prototype form — not sent.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
