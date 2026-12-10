'use client';

import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';

export interface OurStoryProps {
  kicker?: string;
  heading?: string;
  quote?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: string;
  onCtaClick?: () => void;
}

export function OurStory({
  kicker = '',
  heading = '',
  quote = '',
  body = '',
  ctaLabel = '',
  ctaHref = '#contact',
  image = '',
  onCtaClick,
}: OurStoryProps) {
  const hasImage = Boolean(image);
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative overflow-hidden bg-zest py-[clamp(80px,8vw,130px)] text-heath select-none"
    >
      {/* Background Soft Ambience Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_35%_50%,rgba(255,248,237,0.16),transparent_100%)]" />

      <div className="relative z-10 mx-auto max-w-[1210px] px-5">
        {/* Rotating Sacred Mandala SVG — anchored to top-left of the image container with radial fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-0 size-[300px] -translate-x-[40%] -translate-y-[36%] select-none sm:size-[520px] lg:size-[560px] [mask-image:radial-gradient(closest-side,#000_60%,transparent_100%)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/story-mandala.svg"
            alt=""
            className="size-full animate-[spin_120s_linear_infinite_reverse] opacity-25 motion-reduce:animate-none"
          />
        </div>
        <div
          className={`grid grid-cols-1 items-center gap-12 lg:gap-14 xl:gap-20 ${
            hasImage ? 'lg:grid-cols-12' : ''
          }`}
        >
          {/* ================= LEFT COLUMN: Image Card ================= */}
          {hasImage ? (
            <div className="relative flex justify-center lg:col-span-6 lg:justify-start">
              <div className="relative w-full max-w-[480px] sm:max-w-[540px] xl:max-w-[580px]">
                {/* Main Photo Card (Rounded Corners with Rich Elevation) */}
                <Reveal variant="clip">
                  <div className="group relative z-10 aspect-[3.3/4] w-full overflow-hidden rounded-[24px] sm:rounded-[28px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1">
                    <ImageWithFallback
                      src={image}
                      alt="Samudhra Heritage & Culinary Craft"
                      loading="lazy"
                      className="size-full object-cover object-[45%_35%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          ) : null}

          {/* ================= RIGHT COLUMN: Typography & Action Button ================= */}
          <Reveal variant="up" delay={140} className={hasImage ? 'lg:col-span-6 lg:pl-4 xl:pl-6' : ''}>
            <div className="flex flex-col items-start gap-5">
              {kicker ? (
                <p className="flex items-center gap-3.5 text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.3em] text-heath/90 uppercase">
                  <span className="h-px w-10 bg-heath" aria-hidden="true" />
                  {kicker}
                </p>
              ) : null}

              {heading ? (
                <h2
                  id="story-title"
                  className="text-[clamp(44px,5.4vw,84px)] leading-[0.98] font-normal tracking-[-0.015em] text-heath"
                >
                  {heading}
                </h2>
              ) : null}

              {quote ? (
                <p className="text-[clamp(19px,2vw,26px)] leading-[1.35] font-normal tracking-[-0.01em] text-heath">
                  {quote}
                </p>
              ) : null}

              {quote && body ? <div className="h-px w-16 bg-heath/35" aria-hidden="true" /> : null}

              {body ? (
                <p className="max-w-[490px] text-[clamp(14px,1.1vw,15px)] leading-[1.85] font-normal text-heath">
                  {body}
                </p>
              ) : null}

              {ctaLabel ? (
                <div className="pt-2">
                  {onCtaClick ? (
                    <button
                      type="button"
                      onClick={onCtaClick}
                      className="btn-inset inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-heath px-[22px] text-[11px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-serenade hover:text-heath shadow-md"
                    >
                      {ctaLabel}
                    </button>
                  ) : (
                    <a
                      href={ctaHref}
                      className="btn-inset inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-heath px-[22px] text-[11px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-serenade hover:text-heath shadow-md"
                    >
                      {ctaLabel}
                    </a>
                  )}
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
