'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ActionModal } from '@/components/action-modal';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import { HERO_GLINT_SIZE, HERO_GLINT_URL } from '@/lib/constants';
import {
  DEFAULT_ABOUT_FAQ,
  DEFAULT_ABOUT_HERO,
  DEFAULT_ABOUT_READY,
  DEFAULT_ABOUT_STORY,
  DEFAULT_ABOUT_TEAM,
  type AboutFaqContent,
  type AboutHeroContent,
  type AboutReadyContent,
  type AboutStoryContent,
  type AboutTeamContent,
} from '@/lib/pages';
import { sanitizeHref, sanitizeImageUrl } from '@/lib/safe-url';

export interface AboutPageClientProps {
  hero?: AboutHeroContent;
  story?: AboutStoryContent;
  team?: AboutTeamContent;
  ready?: AboutReadyContent;
  faq?: AboutFaqContent;
}

export function AboutPageClient({
  hero = DEFAULT_ABOUT_HERO,
  story = DEFAULT_ABOUT_STORY,
  team = DEFAULT_ABOUT_TEAM,
  ready = DEFAULT_ABOUT_READY,
  faq = DEFAULT_ABOUT_FAQ,
}: AboutPageClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [tracking, setTracking] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>('0-0');
  const [reserveOpen, setReserveOpen] = useState(false);

  const heroBg = sanitizeImageUrl(hero.backgroundImage);
  const storyImg = sanitizeImageUrl(story.image);
  const readyBg = sanitizeImageUrl(ready.backgroundImage);
  const storyParagraphs = story.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const telHref = story.phone ? `tel:${story.phone.replace(/[^+\d]/g, '')}` : '';
  const faqTelHref = faq.phone ? `tel:${faq.phone.replace(/[^+\d]/g, '')}` : '';
  const faqContactHref = sanitizeHref(faq.ctaHref, '/contact');

  function onHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    heroRef.current!.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    heroRef.current!.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    if (!tracking) setTracking(true);
  }

  return (
    <main id="top" className="overflow-x-hidden bg-heath text-serenade">
      {/* ================= 01. HERO BANNER ================= */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMouseMove}
        className="relative flex h-[calc(100dvh-72px)] min-h-[420px] max-h-[680px] items-center justify-center overflow-hidden bg-creole text-center text-serenade sm:h-[calc(100dvh-92px)]"
      >
        {heroBg ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${heroBg}')` }}
          />
        ) : null}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: '#1404059E' }}
        />

        {/* Left-to-right sweep on load */}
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
                    animationIterationCount: '1',
                    animationFillMode: 'both',
                  }
                : {
                    animationName: 'wander, spot-in',
                    animationDuration: '26s, 1.6s',
                    animationDelay: '0s, 1.5s',
                    animationIterationCount: 'infinite, 1',
                    animationDirection: 'alternate, normal',
                    animationFillMode: 'none, both',
                  }),
            } as CSSProperties
          }
        />

        <div className="relative z-10 mx-auto max-w-[1000px] px-6">
          <h1 className="text-[clamp(48px,7.8vw,112px)] leading-[0.98] font-normal tracking-[-0.02em] text-serenade">
            {hero.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-4 flex items-center justify-center gap-2 text-[clamp(13px,1vw,14px)] text-serenade/75"
          >
            <Link href="/" className="underline underline-offset-4 hover:text-zest">
              {hero.homeLabel}
            </Link>
            <span>/</span>
            <span>{hero.currentLabel}</span>
          </nav>
        </div>
      </section>

      {/* ================= 02. BRINGING THE FLAVOURS & AT A GLANCE ================= */}
      <section className="relative overflow-hidden bg-heath py-[clamp(72px,8vw,120px)] text-serenade">
        {/* Top-right corner mandala watermark (bottom-left quadrant peeking in) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[170px] -right-[170px] select-none sm:-top-[230px] sm:-right-[230px] lg:-top-[270px] lg:-right-[260px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-mandala.svg"
            alt=""
            className="size-[360px] animate-[spin_65s_linear_infinite] opacity-[0.18] motion-reduce:animate-none sm:size-[480px] lg:size-[560px]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Bringing the flavours */}
            <Reveal className="lg:col-span-6">
              <div className="flex flex-col items-start">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  {story.eyebrow}
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  {story.heading}
                </h2>

                <div className="mt-5 space-y-4 text-[clamp(14px,1.15vw,16px)] leading-[1.7] text-serenade/80">
                  {storyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {storyImg ? (
                  <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-creole shadow-2xl">
                    <ImageWithFallback
                      src={storyImg}
                      alt={story.heading}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                    />
                  </div>
                ) : null}

                {story.reservationLabel || story.phone ? (
                  <p className="mt-4 text-[clamp(13px,1vw,14px)] text-serenade/75">
                    {story.reservationLabel}{' '}
                    {story.phone ? (
                      <a
                        href={telHref}
                        className="font-medium text-zest underline-offset-4 hover:underline"
                      >
                        {story.phone}
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </Reveal>

            {/* Right Column: At a glance / Counters */}
            <Reveal delay={120} className="lg:col-span-6">
              <div className="flex flex-col">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  {story.statsEyebrow}
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  {story.statsHeading}
                </h2>

                <div className="mt-8 grid grid-cols-2 border-t border-serenade/15">
                  {story.stats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${idx}`}
                      className={`border-b border-serenade/15 py-7 ${
                        idx % 2 === 0 ? 'border-r pr-6' : 'pl-6 sm:pl-8'
                      }`}
                    >
                      <p className="whitespace-pre-line text-[clamp(44px,5.4vw,80px)] leading-[0.98] font-normal tracking-[-0.02em] text-serenade">
                        {stat.value}
                        {stat.accent ? <span className="text-zest">{stat.accent}</span> : null}
                      </p>
                      <p className="mt-3 text-[clamp(13px,1vw,14px)] leading-snug text-serenade/75">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= 03. MEET OUR TEAM ================= */}
      <section className="border-t border-serenade/10 bg-heath py-[clamp(64px,7vw,105px)] text-center text-serenade">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <Reveal>
            <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.24em] text-zest uppercase">
              {team.eyebrow}
            </span>
            <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
              {team.heading}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.members.map((member, idx) => {
              const memberPhoto = sanitizeImageUrl(member.image);
              return (
                <Reveal key={`${member.name}-${idx}`} delay={idx * 90}>
                  <div className="group flex flex-col items-center">
                    <div className="relative flex aspect-[3/3.8] w-full items-center justify-center overflow-hidden rounded-[14px] border border-serenade/12 bg-[#3d0a0b] p-4 shadow-lg">
                      {memberPhoto ? (
                        <ImageWithFallback
                          src={memberPhoto}
                          alt={member.name}
                          loading="lazy"
                          className="absolute inset-0 size-full object-cover"
                        />
                      ) : (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/story-mandala.svg"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none size-[180px] animate-[spin_60s_linear_infinite] opacity-18 transition-opacity duration-500 group-hover:opacity-30 motion-reduce:animate-none"
                          />
                          <span className="relative z-10 text-[12px] tracking-[0.06em] text-serenade/45">
                            Photo to come
                          </span>
                        </>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 rounded-[10px] border border-serenade/12"
                      />
                    </div>

                    <h3 className="mt-4 text-[clamp(16px,1.25vw,18px)] font-medium text-serenade">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[clamp(13px,1vw,14px)] text-serenade/65">
                      {member.role}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 04. EVERYTHING IS READY FOR YOU ================= */}
      <section className="relative pb-12">
        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-creole px-6 py-24 text-center sm:min-h-[460px]">
          {readyBg ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${readyBg}')` }}
            />
          ) : null}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundColor: '#1404059E' }}
          />

          <Reveal className="relative z-10 mx-auto max-w-[760px]">
            <span className="text-[clamp(11px,0.85vw,12px)] font-medium tracking-[0.2em] text-zest">
              {ready.eyebrow}
            </span>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
              {ready.heading}
            </h2>
            <p className="mt-3 text-[clamp(14px,1.15vw,16px)] text-serenade/85">
              {ready.description}
            </p>
          </Reveal>
        </div>

        {/* Overlapping Circular Saffron Book a Table Button */}
        {ready.ctaLabel ? (
          <div className="relative z-20 -mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setReserveOpen(true)}
              className="grid size-[96px] place-items-center rounded-full bg-zest px-3 text-center text-[11px] leading-tight font-semibold text-heath shadow-[0_16px_35px_-8px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 hover:bg-serenade cursor-pointer"
            >
              {ready.ctaLabel}
            </button>
          </div>
        ) : null}
      </section>

      {/* ================= 05. FREQUENTLY ASKED QUESTIONS ================= */}
      <section className="relative overflow-hidden bg-heath py-[clamp(64px,7vw,110px)] text-serenade">
        {/* Bottom-left decorative rotating mandala */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[170px] -left-[170px] select-none sm:-bottom-[230px] sm:-left-[230px] lg:-bottom-[270px] lg:-left-[260px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-mandala.svg"
            alt=""
            className="size-[360px] animate-[spin_65s_linear_infinite] opacity-[0.18] motion-reduce:animate-none sm:size-[480px] lg:size-[560px]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Help centre intro & direct contact */}
            <Reveal className="lg:col-span-5">
              <div className="flex flex-col items-start">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  {faq.eyebrow}
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  {faq.heading}
                </h2>
                <p className="mt-4 max-w-[340px] text-[clamp(14px,1.15vw,16px)] leading-[1.65] text-serenade/80">
                  {faq.description}
                </p>

                {faq.email || faq.phone ? (
                  <div className="mt-7 grid grid-cols-2 gap-6 text-[12px]">
                    {faq.email ? (
                      <div>
                        <p className="text-[10px] tracking-[0.18em] text-serenade/55 uppercase">
                          {faq.emailLabel}
                        </p>
                        <a
                          href={`mailto:${faq.email}`}
                          className="mt-1 inline-block text-zest hover:underline"
                        >
                          {faq.email}
                        </a>
                      </div>
                    ) : null}
                    {faq.phone ? (
                      <div>
                        <p className="text-[10px] tracking-[0.18em] text-serenade/55 uppercase">
                          {faq.phoneLabel}
                        </p>
                        <a
                          href={faqTelHref}
                          className="mt-1 inline-block text-zest hover:underline"
                        >
                          {faq.phone}
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {faq.ctaLabel ? (
                  <Link
                    href={faqContactHref}
                    className="group mt-6 inline-flex items-center gap-2 border-b border-serenade/35 pb-1.5 text-[12px] font-medium text-serenade transition-colors hover:border-zest hover:text-zest"
                  >
                    <span>{faq.ctaLabel}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </Link>
                ) : null}
              </div>
            </Reveal>

            {/* Right Column: Single-Open Animated FAQ Accordions */}
            <Reveal delay={120} className="lg:col-span-7">
              <div className="space-y-8">
                {faq.groups.map((group, groupIdx) => (
                  <div key={`${group.title}-${groupIdx}`}>
                    <h3 className="mb-3.5 text-[13px] font-medium text-serenade/75">
                      {group.title}
                    </h3>

                    <div className="space-y-2.5">
                      {group.items.map((item, itemIdx) => {
                        const itemId = `${groupIdx}-${itemIdx}`;
                        const isOpen = openFaqId === itemId;
                        return (
                          <div
                            key={itemId}
                            className="overflow-hidden rounded-[8px] border border-serenade/12 bg-[#3d0a0b] transition-colors duration-300"
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? null : itemId)}
                              className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-300 cursor-pointer ${
                                isOpen
                                  ? 'bg-zest text-heath'
                                  : 'bg-transparent text-serenade hover:bg-serenade/5'
                              }`}
                            >
                              <span className="text-[clamp(15px,1.15vw,16px)] font-medium">
                                {item.question}
                              </span>
                              <span
                                aria-hidden="true"
                                className="shrink-0 text-[18px] leading-none font-normal"
                              >
                                {isOpen ? '−' : '+'}
                              </span>
                            </button>

                            <div
                              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden">
                                <p className="px-5 py-4 text-[clamp(13px,1vw,14px)] leading-[1.65] text-serenade/80">
                                  {item.answer}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ActionModal
        isOpen={reserveOpen}
        intent="reserve"
        onClose={() => setReserveOpen(false)}
      />
    </main>
  );
}
