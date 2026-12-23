'use client';

import { Reveal } from '@/components/scroll-reveal';
import { sanitizeHref } from '@/lib/safe-url';

export interface LocationDetail {
  numberLabel: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  reserveHref: string;
}

export interface ContactSectionProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  reserveCtaLabel?: string;
  reserveCtaHref?: string;
  orderCtaLabel?: string;
  orderCtaHref?: string;
  selectedLocation?: 'New Jersey' | 'New York' | string | null;
  selectedIndex?: number;
  locations?: LocationDetail[];
  onReserveClick?: (locationName?: string) => void;
  onOrderClick?: (locationName?: string) => void;
}

export function ContactSection({
  eyebrow = '',
  heading = '',
  intro = '',
  reserveCtaLabel = '',
  reserveCtaHref = '#contact',
  orderCtaLabel = '',
  orderCtaHref = '#contact',
  selectedLocation = '',
  selectedIndex = 0,
  locations = [],
  onReserveClick,
  onOrderClick,
}: ContactSectionProps) {
  const normalizedSelected = (selectedLocation || '').trim().toLowerCase();

  const findByName = (list: LocationDetail[]) => {
    if (!normalizedSelected) return undefined;
    return (
      list.find((loc) => loc.name.trim().toLowerCase() === normalizedSelected) ||
      list.find((loc) => {
        const name = loc.name.trim().toLowerCase();
        return Boolean(name) && (name.includes(normalizedSelected) || normalizedSelected.includes(name));
      })
    );
  };

  const activeLoc = findByName(locations) || locations[selectedIndex] || locations[0];
  const hasIntro = Boolean(eyebrow || heading || intro || reserveCtaLabel || orderCtaLabel);
  const safeReserveHref = sanitizeHref(reserveCtaHref, '#contact');
  const isExternalReserve = /^https?:\/\//i.test(safeReserveHref);
  const safeOrderHref = sanitizeHref(orderCtaHref, '#contact');
  const isExternalOrder = /^https?:\/\//i.test(safeOrderHref);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-serenade py-[clamp(80px,8vw,130px)] text-heath select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1210px] px-5">
        <div className="grid grid-cols-1 items-center gap-[clamp(40px,6vw,110px)] lg:grid-cols-12">
          {/* ================= LEFT COLUMN: Eyebrow, Heading, Intro & Action Buttons ================= */}
          {hasIntro ? (
            <Reveal className="lg:col-span-5">
              <div className="flex flex-col items-start gap-5">
                {eyebrow ? (
                  <span className="text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.24em] text-zest uppercase">
                    {eyebrow}
                  </span>
                ) : null}

                {heading ? (
                  <h2
                    id="contact-title"
                    className="text-[clamp(36px,4.4vw,64px)] leading-none font-normal tracking-[-0.01em] text-heath"
                  >
                    {heading}
                  </h2>
                ) : null}

                {intro ? (
                  <p className="max-w-[340px] text-[clamp(13px,1vw,14px)] leading-[1.7] font-normal text-heath/78">
                    {intro}
                  </p>
                ) : null}

                {reserveCtaLabel || orderCtaLabel ? (
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {reserveCtaLabel ? (
                      onReserveClick ? (
                        <button
                          type="button"
                          onClick={() => onReserveClick(activeLoc?.name)}
                          className="btn-inset inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-heath px-[22px] text-[11px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-serenade hover:text-heath shadow-md cursor-pointer"
                        >
                          {reserveCtaLabel}
                        </button>
                      ) : (
                        <a
                          href={safeReserveHref}
                          target={isExternalReserve ? '_blank' : undefined}
                          rel={isExternalReserve ? 'noopener noreferrer' : undefined}
                          className="btn-inset inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-heath px-[22px] text-[11px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-serenade hover:text-heath shadow-md"
                        >
                          {reserveCtaLabel}
                        </a>
                      )
                    ) : null}

                    {orderCtaLabel ? (
                      onOrderClick ? (
                        <button
                          type="button"
                          onClick={() => onOrderClick(activeLoc?.name)}
                          className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-transparent px-[26px] text-[11px] font-medium tracking-[0.2em] text-heath uppercase transition-colors duration-300 hover:bg-heath hover:text-serenade cursor-pointer"
                        >
                          {orderCtaLabel}
                        </button>
                      ) : (
                        <a
                          href={safeOrderHref}
                          target={isExternalOrder ? '_blank' : undefined}
                          rel={isExternalOrder ? 'noopener noreferrer' : undefined}
                          className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-heath bg-transparent px-[26px] text-[11px] font-medium tracking-[0.2em] text-heath uppercase transition-colors duration-300 hover:bg-heath hover:text-serenade"
                        >
                          {orderCtaLabel}
                        </a>
                      )
                    ) : null}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {/* ================= RIGHT COLUMN: Location Card (bordered, 2x2 detail grid) ================= */}
          {activeLoc ? (
            <Reveal delay={140} className="lg:col-span-7">
              <div className="w-full rounded-[24px] border border-heath/20 p-6 sm:p-8 xl:p-10">
                {/* Header: Eyebrow + Location Name with underline */}
                {activeLoc.numberLabel ? (
                  <span className="text-[clamp(10px,0.9vw,11px)] font-medium tracking-[0.26em] text-heath/78 uppercase">
                    {activeLoc.numberLabel}
                  </span>
                ) : null}
                {activeLoc.name ? (
                  <h3 className="mt-2 border-b border-heath/20 pb-4 text-[clamp(24px,2.4vw,34px)] leading-[1.05] font-normal tracking-[-0.01em] text-heath">
                    {activeLoc.name}
                  </h3>
                ) : null}

                {/* 2x2 Detail Grid: Address / Hours, Phone / Email */}
                {activeLoc.address || activeLoc.hours || activeLoc.phone || activeLoc.email ? (
                  <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                    {activeLoc.address ? (
                      <div className="flex items-center justify-between gap-3 border-b border-heath/15 pb-2">
                        <span className="text-[clamp(9px,0.8vw,10px)] font-medium tracking-[0.24em] text-heath/78 uppercase">
                          ADDRESS
                        </span>
                        <span className="rounded-[3px] bg-zest/15 px-1.5 py-0.5 text-right text-[clamp(12px,0.95vw,13px)] font-normal text-heath">
                          {activeLoc.address}
                        </span>
                      </div>
                    ) : null}

                    {activeLoc.hours ? (
                      <div className="flex items-center justify-between gap-3 border-b border-heath/15 pb-2">
                        <span className="text-[clamp(9px,0.8vw,10px)] font-medium tracking-[0.24em] text-heath/78 uppercase">
                          HOURS
                        </span>
                        <span className="rounded-[3px] bg-zest/15 px-1.5 py-0.5 text-right text-[clamp(12px,0.95vw,13px)] font-normal text-heath">
                          {activeLoc.hours}
                        </span>
                      </div>
                    ) : null}

                    {activeLoc.phone ? (
                      <div className="flex items-center justify-between gap-3 border-b border-heath/15 pb-2">
                        <span className="text-[clamp(9px,0.8vw,10px)] font-medium tracking-[0.24em] text-heath/78 uppercase">
                          PHONE
                        </span>
                        <a
                          href={`tel:${activeLoc.phone.replace(/[^0-9+]/g, '')}`}
                          className="rounded-[3px] bg-zest/15 px-1.5 py-0.5 text-right text-[clamp(12px,0.95vw,13px)] font-normal text-heath transition-colors hover:text-zest"
                        >
                          {activeLoc.phone}
                        </a>
                      </div>
                    ) : null}

                    {activeLoc.email ? (
                      <div className="flex items-center justify-between gap-3 border-b border-heath/15 pb-2">
                        <span className="text-[clamp(9px,0.8vw,10px)] font-medium tracking-[0.24em] text-heath/78 uppercase">
                          EMAIL
                        </span>
                        <a
                          href={`mailto:${activeLoc.email}`}
                          className="rounded-[3px] bg-zest/15 px-1.5 py-0.5 text-right text-[clamp(12px,0.95vw,13px)] font-normal text-heath transition-colors hover:text-zest"
                        >
                          {activeLoc.email}
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* Action Link: Reserve Here */}
                <div className="mt-7">
                  {onReserveClick ? (
                    <button
                      type="button"
                      onClick={() => onReserveClick(activeLoc.name)}
                      className="group inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.24em] text-heath uppercase transition-colors hover:text-zest cursor-pointer"
                    >
                      <span>RESERVE HERE</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      >
                        <path d="M4 12h16M14 6l6 6-6 6" />
                      </svg>
                    </button>
                  ) : (
                    <a
                      href={activeLoc.reserveHref}
                      className="group inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.24em] text-heath uppercase transition-colors hover:text-zest"
                    >
                      <span>RESERVE HERE</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                      >
                        <path d="M4 12h16M14 6l6 6-6 6" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
