'use client';

import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import { sanitizeHref } from '@/lib/safe-url';

export interface WeekendThaliProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  reserveLabel?: string;
  reserveHref?: string;
  menuLabel?: string;
  menuHref?: string;
  plateImage?: string;
  figureImages?: {
    fig1: string;
    fig2: string;
    fig3: string;
    fig4: string;
  };
  onReserveClick?: () => void;
}

export function WeekendThali({
  eyebrow = '',
  titleLine1 = '',
  titleLine2 = '',
  description = '',
  reserveLabel = '',
  reserveHref = '#contact',
  menuLabel = '',
  menuHref = '#menu',
  plateImage = '',
  figureImages = { fig1: '', fig2: '', fig3: '', fig4: '' },
  onReserveClick,
}: WeekendThaliProps) {
  const hasTitle = Boolean(eyebrow || titleLine1 || titleLine2);
  const hasActions = Boolean(description || reserveLabel || menuLabel);
  const safeReserveHref = sanitizeHref(reserveHref, '#contact');
  const isExternalReserve = /^https?:\/\//i.test(safeReserveHref);
  const safeMenuHref = sanitizeHref(menuHref, '#menu');
  const mobileFigures = [
    figureImages.fig1,
    figureImages.fig2,
    figureImages.fig3,
    figureImages.fig4,
  ].filter(Boolean);
  return (
    <section
      id="thali"
      aria-labelledby="thali-title"
      className="relative overflow-hidden bg-zest py-[clamp(70px,7vw,110px)] text-heath select-none"
    >
      {/* Background Ambience & Decorative Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(255,248,237,0.18),transparent_100%)]" />

      {/* Main Container - 1170px content + 20px left/right padding */}
      <div className="relative mx-auto max-w-[1210px] px-5">
        {/* ================= DESKTOP POSTER CANVAS (lg and above: 1024px+) ================= */}
        <div className="relative hidden h-[900px] xl:h-[1000px] lg:block">
          {/* Top-Left: Eyebrow + Display Heading */}
          {hasTitle ? (
            <div className="absolute top-0 left-0 z-20 flex w-[64%] flex-col gap-[18px]">
              {eyebrow ? (
                <p className="text-[clamp(11px,1vw,13px)] font-semibold tracking-[0.06em] text-heath/90">
                  {eyebrow}
                </p>
              ) : null}
              {titleLine1 || titleLine2 ? (
                <h2
                  id="thali-title"
                  className="text-[clamp(48px,8.6vw,136px)] leading-[0.88] font-semibold tracking-[-0.02em] text-heath"
                >
                  {titleLine1}
                  {titleLine1 && titleLine2 ? <br /> : null}
                  {titleLine2}
                </h2>
              ) : null}
            </div>
          ) : null}

          {/* ================= CENTERPIECE: Rotating Sacred Mandala + Thali Plate ================= */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[30%] left-[calc(49%-340px)] mt-[calc(25%-340px)] z-10 size-[680px] xl:left-[calc(49%-390px)] xl:mt-[calc(25%-390px)] xl:size-[780px] [mask-image:radial-gradient(closest-side,transparent_70%,#000_76%,#000_92%,transparent_100%)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/thali-mandala.svg"
              alt=""
              className="size-full animate-[spin_50s_linear_infinite] opacity-45 motion-reduce:animate-none"
            />
          </div>

          {/* Centered Circular Thali Plate (Sitting in front of the rotating mandala) */}
          {plateImage ? (
            <div className="absolute top-[30%] left-[24%] z-20 aspect-square w-[50%] max-w-[580px] max-h-[580px]">
              <Reveal variant="scale" className="size-full">
                <div className="group relative size-full overflow-hidden rounded-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-[-6deg]">
                  <ImageWithFallback
                    src={plateImage}
                    alt="Samudhra Weekend Thali Spread"
                    loading="lazy"
                    className="size-full scale-[1.15] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                  />
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* ================= 4 SURROUNDING CARDS (Calibrated to prototype .fr-1..fr-4) ================= */}
          {/* Card 1: Top-Right (Tall rectangular card) */}
          {figureImages.fig1 ? (
            <div className="group absolute top-0 right-[3%] z-10 h-[36%] w-[28%]">
              <Reveal delay={100} className="size-full">
                <div className="relative size-full overflow-hidden rounded-[16px]">
                  <ImageWithFallback
                    src={figureImages.fig1}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover object-[45%_60%] contrast-[1.08] grayscale brightness-95 transition-all duration-[800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105 group-hover:filter-none"
                  />
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* Card 2: Mid-Right (above text description) */}
          {figureImages.fig3 ? (
            <div className="group absolute top-[41%] right-0 z-10 h-[30%] w-[24%]">
              <Reveal delay={200} className="size-full">
                <div className="relative size-full overflow-hidden rounded-[16px]">
                  <ImageWithFallback
                    src={figureImages.fig3}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover contrast-[1.08] grayscale brightness-95 transition-all duration-[800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105 group-hover:filter-none"
                  />
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* Card 3: Mid-Left (Below title) */}
          {figureImages.fig2 ? (
            <div className="group absolute top-[48%] left-0 z-10 h-[28%] w-[20%]">
              <Reveal delay={160} className="size-full">
                <div className="relative size-full overflow-hidden rounded-[16px]">
                  <ImageWithFallback
                    src={figureImages.fig2}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover object-[45%_40%] contrast-[1.08] grayscale brightness-95 transition-all duration-[800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105 group-hover:filter-none"
                  />
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* Card 4: Bottom-Left (Landscape card) */}
          {figureImages.fig4 ? (
            <div className="group absolute bottom-0 left-[9%] z-10 h-[21%] w-[24%]">
              <Reveal delay={240} className="size-full">
                <div className="relative size-full overflow-hidden rounded-[16px]">
                  <ImageWithFallback
                    src={figureImages.fig4}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover contrast-[1.08] grayscale brightness-95 transition-all duration-[800ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105 group-hover:filter-none"
                  />
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* ================= BOTTOM-RIGHT: Description & Stacked Pill Buttons ================= */}
          {hasActions ? (
            <div className="absolute right-0 bottom-0 z-20 flex w-[32%] flex-col items-end gap-5 text-right">
              {description ? (
                <p className="text-[clamp(15px,1.25vw,18px)] leading-[1.55] font-normal text-heath">
                  {description}
                </p>
              ) : null}
              {reserveLabel || menuLabel ? (
                <div className="flex flex-col items-end gap-2.5">
                  {reserveLabel ? (
                    onReserveClick ? (
                      <button
                        type="button"
                        onClick={onReserveClick}
                        className="btn-inset inline-flex min-h-[42px] items-center justify-center rounded-full border border-heath bg-heath px-6 text-[12px] font-medium tracking-[0.04em] text-serenade transition-colors duration-300 hover:bg-serenade hover:text-heath cursor-pointer"
                      >
                        {reserveLabel}
                      </button>
                    ) : (
                      <a
                        href={safeReserveHref}
                        target={isExternalReserve ? '_blank' : undefined}
                        rel={isExternalReserve ? 'noopener noreferrer' : undefined}
                        className="btn-inset inline-flex min-h-[42px] items-center justify-center rounded-full border border-heath bg-heath px-6 text-[12px] font-medium tracking-[0.04em] text-serenade transition-colors duration-300 hover:bg-serenade hover:text-heath"
                      >
                        {reserveLabel}
                      </a>
                    )
                  ) : null}
                  {menuLabel ? (
                    <a
                      href={safeMenuHref}
                      className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-heath bg-transparent px-5 text-[11px] font-medium tracking-[0.04em] text-heath transition-colors duration-300 hover:bg-heath hover:text-serenade"
                    >
                      {menuLabel}
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* ================= MOBILE & TABLET LAYOUT (< lg screens) ================= */}
        <div className="flex flex-col gap-8 lg:hidden">
          {/* Header */}
          {hasTitle ? (
            <div>
              {eyebrow ? (
                <p className="mb-2 text-[clamp(11px,1vw,13px)] font-semibold tracking-[0.06em] text-heath/90">
                  {eyebrow}
                </p>
              ) : null}
              {titleLine1 || titleLine2 ? (
                <h2 className="text-[clamp(42px,8vw,68px)] leading-[0.88] font-semibold tracking-[-0.02em]">
                  {titleLine1} {titleLine2}
                </h2>
              ) : null}
            </div>
          ) : null}

          {/* Centerpiece Thali Plate with Rotating Mandala */}
          {plateImage ? (
            <div className="relative mx-auto my-4 flex aspect-square w-full max-w-[360px] items-center justify-center">
              {/* Rotating Sacred Mandala SVG */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/thali-mandala.svg"
                  alt=""
                  className="size-[150%] animate-[spin_50s_linear_infinite] opacity-45 motion-reduce:animate-none"
                />
              </div>

              {/* Circular Plate */}
              <div className="relative z-10 size-[74%] max-w-[580px] max-h-[580px] overflow-hidden rounded-full">
                <ImageWithFallback
                  src={plateImage}
                  alt="Samudhra Weekend Thali Spread"
                  loading="lazy"
                  className="size-full scale-[1.14] object-cover"
                />
              </div>
            </div>
          ) : null}

          {/* Cards Responsive Grid */}
          {mobileFigures.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {mobileFigures.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] overflow-hidden rounded-[18px]"
                >
                  <ImageWithFallback
                    src={img}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover contrast-[1.05]"
                  />
                </div>
              ))}
            </div>
          ) : null}

          {/* Description & Action Buttons */}
          {hasActions ? (
            <div className="flex flex-col gap-4 pt-1">
              {description ? <p className="text-[18px] leading-[1.6] text-heath">{description}</p> : null}
              {reserveLabel || menuLabel ? (
                <div className="flex flex-wrap gap-3">
                  {reserveLabel ? (
                    onReserveClick ? (
                      <button
                        type="button"
                        onClick={onReserveClick}
                        className="btn-inset inline-flex min-h-[52px] items-center justify-center rounded-full border border-heath bg-heath px-[30px] text-[13px] font-medium tracking-[0.06em] text-serenade shadow-sm"
                      >
                        {reserveLabel}
                      </button>
                    ) : (
                      <a
                        href={safeReserveHref}
                        target={isExternalReserve ? '_blank' : undefined}
                        rel={isExternalReserve ? 'noopener noreferrer' : undefined}
                        className="btn-inset inline-flex min-h-[52px] items-center justify-center rounded-full border border-heath bg-heath px-[30px] text-[13px] font-medium tracking-[0.06em] text-serenade shadow-sm"
                      >
                        {reserveLabel}
                      </a>
                    )
                  ) : null}
                  {menuLabel ? (
                    <a
                      href={safeMenuHref}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-heath bg-transparent px-6 text-[13px] font-semibold tracking-[0.06em] text-heath"
                    >
                      {menuLabel}
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
