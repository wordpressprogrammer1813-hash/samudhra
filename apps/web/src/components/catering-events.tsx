'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal, ScrollParallax } from '@/components/scroll-reveal';
import { HERO_GLINT_SIZE, HERO_GLINT_URL } from '@/lib/constants';

export interface CateringCardItem {
  image: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
}

export interface CateringEventsProps {
  eyebrow?: string;
  headingLine1?: string;
  headingLine2?: string;
  headingLine3?: string;
  description?: string;
  cards?: CateringCardItem[];
  card1?: CateringCardItem;
  card2?: CateringCardItem;
  onInquiryClick?: () => void;
}

export function CateringEvents({
  eyebrow = '',
  headingLine1 = '',
  headingLine2 = '',
  headingLine3 = '',
  description = '',
  cards,
  card1,
  card2,
  onInquiryClick,
}: CateringEventsProps) {
  const sourceCards = cards && cards.length > 0 ? cards : [card1, card2].filter(Boolean) as CateringCardItem[];
  const activeCards = sourceCards.filter(
    (c) => c.image || c.titleLine1 || c.titleLine2 || c.subtitle || c.ctaLabel,
  );
  const headingLines = [headingLine1, headingLine2, headingLine3].filter(Boolean);
  const hasIntro = Boolean(eyebrow || headingLines.length || description);
  const sectionRef = useRef<HTMLElement>(null);
  const [tracking, setTracking] = useState(false);

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    sectionRef.current!.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    sectionRef.current!.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    if (!tracking) setTracking(true);
  }

  return (
    <section
      id="catering"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      aria-labelledby="catering-title"
      className="relative overflow-hidden bg-heath py-[clamp(75px,8vw,115px)] text-serenade select-none"
    >
      {/* Background Soft Ambience Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(255,248,237,0.06),transparent_100%)]" />

      {/* Interactive Cursor Spotlight Background Pattern (same glint tile and
          screen blend as the Hero section). */}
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
            animation: tracking ? 'none' : 'wander 24s ease-in-out infinite alternate',
          } as CSSProperties
        }
      />

      <div className="relative z-10 mx-auto max-w-[1210px] px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-1/2 -z-10 h-[360px] w-screen -translate-x-1/2 mix-blend-screen opacity-[0.14] sm:h-[440px]"
          style={{
            backgroundImage: `url(${HERO_GLINT_URL})`,
            backgroundRepeat: 'repeat',
            backgroundPosition: 'center',
            backgroundSize: HERO_GLINT_SIZE,
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 75% at 55% 60%, #000 30%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 75% 75% at 55% 60%, #000 30%, transparent 100%)',
          }}
        />
        <div className="grid grid-cols-1 items-end gap-[clamp(32px,4vw,64px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* ================= LEFT COLUMN: Display Heading & Description ================= */}
          {hasIntro ? (
            <Reveal>
              <div className="flex flex-col items-start gap-3.5">
                {eyebrow ? (
                  <span className="text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.24em] text-zest uppercase">
                    {eyebrow}
                  </span>
                ) : null}

                {headingLines.length > 0 ? (
                  <h2
                    id="catering-title"
                    className="text-[clamp(36px,4.4vw,64px)] leading-none font-normal tracking-[-0.01em] text-serenade"
                  >
                    {headingLines.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < headingLines.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </h2>
                ) : null}

                {description ? (
                  <p className="max-w-[300px] text-[clamp(14px,1.1vw,15px)] leading-[1.8] font-normal text-serenade/78">
                    {description}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {/* ================= RIGHT COLUMN: Staggered Circular Overlapping Cards ================= */}
          {activeCards.length > 0 ? (
          <div className="grid grid-cols-1 items-end justify-items-center gap-24 pt-20 sm:grid-cols-[repeat(2,minmax(0,352px))] sm:justify-end sm:gap-7 sm:pt-24 lg:gap-9">
            {activeCards.map((card, index) => {
              const isStaggered = index % 2 === 1;
              const isInquiryTrigger =
                Boolean(onInquiryClick) &&
                (card.href === '#inquiry' || card.href === '#contact' || index === 1);

              const cardInner = (
                <>
                  {/* Overlapping Top Circular Image */}
                  <div
                    className={`absolute left-1/2 aspect-square -translate-x-1/2 overflow-hidden rounded-full border-[6px] border-heath bg-serenade p-[4px] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1/2 group-hover:scale-[1.04] group-hover:rotate-[-6deg] ${
                      isStaggered
                        ? '-top-[94px] w-[188px] sm:-top-[106px] sm:w-[212px]'
                        : '-top-[102px] w-[204px] sm:-top-[116px] sm:w-[232px]'
                    }`}
                  >
                    <div className="relative size-full overflow-hidden rounded-full">
                      <ImageWithFallback
                        src={card.image}
                        alt={card.titleLine1}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  {card.titleLine1 || card.titleLine2 || card.subtitle ? (
                    <div className="flex flex-col items-start gap-3 pt-1">
                      {card.titleLine1 || card.titleLine2 ? (
                        <h3 className="text-[clamp(34px,3.6vw,56px)] leading-[0.92] font-medium tracking-[-0.02em] text-heath uppercase">
                          {card.titleLine1}
                          {card.titleLine1 && card.titleLine2 ? <br /> : null}
                          {card.titleLine2}
                        </h3>
                      ) : null}
                      {card.subtitle ? (
                        <p className="text-[clamp(13px,1.15vw,16px)] leading-normal font-normal text-heath/75">
                          {card.subtitle}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {/* Divider & Action CTA */}
                  {card.ctaLabel ? (
                    <div className="mt-4 flex w-full flex-col gap-4">
                      <div className="h-px w-full bg-heath/15" />
                      <div className="flex w-full items-center justify-between text-[clamp(11px,1vw,13px)] font-medium tracking-[0.16em] text-heath uppercase">
                        <span>{card.ctaLabel}</span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                        >
                          <path d="M4 12h16M14 6l6 6-6 6" />
                        </svg>
                      </div>
                    </div>
                  ) : null}
                </>
              );

              const cardClasses = `group relative flex w-full flex-col justify-between gap-5 rounded-[22px] bg-serenade px-7 text-left text-heath no-underline transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 sm:px-8 ${
                isStaggered
                  ? 'pt-[134px] pb-7 sm:pt-[148px] sm:pb-8'
                  : 'pt-[154px] pb-10 sm:pt-[176px] sm:pb-12 sm:min-h-[400px]'
              }`;

              return (
                <ScrollParallax
                  key={index}
                  speed={isStaggered ? 8 : -8}
                  className={`w-full max-w-[352px] ${isStaggered ? 'sm:mt-8' : ''}`}
                >
                  <Reveal delay={80 + index * 100} className="w-full">
                    {isInquiryTrigger ? (
                      <button
                        type="button"
                        onClick={onInquiryClick}
                        className={`${cardClasses} cursor-pointer`}
                      >
                        {cardInner}
                      </button>
                    ) : (
                      <a href={card.href || '#'} className={cardClasses}>
                        {cardInner}
                      </a>
                    )}
                  </Reveal>
                </ScrollParallax>
              );
            })}
          </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
