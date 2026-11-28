'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ActionModal } from '@/components/action-modal';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import { HERO_GLINT_SIZE, HERO_GLINT_URL } from '@/lib/constants';

interface TeamMember {
  name: string;
  role: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Chef Arjun Mehta', role: 'Head Chef' },
  { name: 'Chef Vikram Singh', role: 'Tandoor Chef' },
  { name: 'Chef Priya Nair', role: 'Pastry Chef' },
  { name: 'Rohan Kapoor', role: 'Bar Manager' },
];

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: 'Dining & reservations',
    items: [
      {
        id: 'dining-0',
        question: 'Do you take reservations?',
        answer:
          'Yes — book online with the Reservations button at the top of any page, or call either location. Walk-ins are welcome when tables are free.',
      },
      {
        id: 'dining-1',
        question: 'Do you have vegetarian and vegan options?',
        answer:
          'Yes — a wide selection of our curries, tandoor plates, biryanis, and Weekend Thali dishes are vegetarian, with several naturally vegan and gluten-free choices.',
      },
      {
        id: 'dining-2',
        question: 'When is the Weekend Thali served?',
        answer:
          'Our Weekend Thali is served every Saturday and Sunday from 12:00 PM to 3:30 PM at both New Jersey and New York locations.',
      },
      {
        id: 'dining-3',
        question: 'Can you cater my event?',
        answer:
          'Absolutely. We offer tailored catering menus for private celebrations, weddings, and corporate gatherings — visit our Catering & Events section or Contact page to inquire.',
      },
    ],
  },
  {
    title: 'Events & takeaway',
    items: [
      {
        id: 'events-0',
        question: 'Can I book a private dining room?',
        answer:
          'Yes — our Private Dining room accommodates up to 40 guests with custom multi-course menus and dedicated service.',
      },
      {
        id: 'events-1',
        question: 'Do you offer takeaway?',
        answer:
          'Yes — order online for pickup or local delivery during kitchen hours. All dishes are packed fresh to travel cleanly.',
      },
      {
        id: 'events-2',
        question: 'Is there parking nearby?',
        answer:
          'Our New Jersey location offers complimentary valet and an adjacent parking deck; our New York location is a 2-minute walk from the 28th St (6 line) subway with nearby garage parking.',
      },
      {
        id: 'events-3',
        question: 'Do you accommodate allergies?',
        answer:
          'Please inform your server or note any allergies when reserving. Our kitchen takes nut, dairy, shellfish, and gluten sensitivities seriously.',
      },
    ],
  },
];

export function AboutPageClient() {
  const heroRef = useRef<HTMLElement>(null);
  const [tracking, setTracking] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>('dining-0');
  const [reserveOpen, setReserveOpen] = useState(false);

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
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/cocktails-bar.jpg')" }}
        />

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
            About Samudhra
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-4 flex items-center justify-center gap-2 text-[clamp(13px,1vw,14px)] text-serenade/75"
          >
            <Link href="/" className="underline underline-offset-4 hover:text-zest">
              Home
            </Link>
            <span>/</span>
            <span>About</span>
          </nav>
        </div>
      </section>

      {/* ================= 02. BRINGING THE FLAVOURS & AT A GLANCE ================= */}
      <section className="relative overflow-hidden bg-heath py-[clamp(72px,8vw,120px)] text-serenade">
        {/* Right-edge rotating mandala */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 -right-36 select-none sm:-right-28"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/story-mandala.svg"
            alt=""
            className="size-[360px] sm:size-[440px] animate-[spin_65s_linear_infinite] opacity-20 motion-reduce:animate-none"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Bringing the flavours */}
            <Reveal className="lg:col-span-6">
              <div className="flex flex-col items-start">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  About us
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  Bringing the flavours of home to your table
                </h2>

                <div className="mt-5 space-y-4 text-[clamp(14px,1.15vw,16px)] leading-[1.7] text-serenade/80">
                  <p>
                    Samudhra began with a simple idea: cook the dishes we grew up with, with the
                    care they deserve, and share them generously. Recipes from across India meet
                    seasonal produce, the tandoor and a little modern technique — familiar, but
                    never ordinary.
                  </p>
                  <p>
                    Today we welcome guests at two locations, for long dinners, quick lunches,
                    weekend thalis and celebrations of every size.
                  </p>
                </div>

                <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-creole shadow-2xl">
                  <ImageWithFallback
                    src="/images/beetroot-dish.jpg"
                    alt="Samudhra signature culinary craft"
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                  />
                </div>

                <p className="mt-4 text-[clamp(13px,1vw,14px)] text-serenade/75">
                  Call for reservations{' '}
                  <a
                    href="tel:+17325481111"
                    className="font-medium text-zest underline-offset-4 hover:underline"
                  >
                    +1 (732) 548-1111
                  </a>
                </p>
              </div>
            </Reveal>

            {/* Right Column: At a glance / Counters */}
            <Reveal delay={120} className="lg:col-span-6">
              <div className="flex flex-col">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  At a glance
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  A few things about us
                </h2>

                <div className="mt-8 grid grid-cols-2 border-t border-serenade/15">
                  {/* Stat 1 */}
                  <div className="border-r border-b border-serenade/15 py-7 pr-6">
                    <p className="text-[clamp(48px,5.6vw,80px)] leading-none font-normal tracking-[-0.02em] text-serenade">
                      02
                    </p>
                    <p className="mt-3 text-[clamp(13px,1vw,14px)] text-serenade/75">Locations</p>
                  </div>

                  {/* Stat 2 */}
                  <div className="border-b border-serenade/15 py-7 pl-6 sm:pl-8">
                    <p className="text-[clamp(48px,5.6vw,80px)] leading-none font-normal tracking-[-0.02em] text-serenade">
                      15<span className="text-zest">+</span>
                    </p>
                    <p className="mt-3 text-[clamp(13px,1vw,14px)] text-serenade/75">
                      Years of cooking
                    </p>
                  </div>

                  {/* Stat 3 */}
                  <div className="border-r border-b border-serenade/15 py-7 pr-6">
                    <p className="text-[clamp(48px,5.6vw,80px)] leading-none font-normal tracking-[-0.02em] text-serenade">
                      05
                    </p>
                    <p className="mt-3 text-[clamp(13px,1vw,14px)] leading-snug text-serenade/75">
                      Menu sections, from plates to the bar
                    </p>
                  </div>

                  {/* Stat 4 */}
                  <div className="border-b border-serenade/15 py-7 pl-6 sm:pl-8">
                    <p className="text-[clamp(44px,5.2vw,80px)] leading-[0.95] font-normal tracking-[-0.02em] text-serenade">
                      Sat–
                      <br />
                      Sun
                    </p>
                    <p className="mt-3 text-[clamp(13px,1vw,14px)] text-serenade/75">
                      Weekend Thali
                    </p>
                  </div>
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
              The people behind it
            </span>
            <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
              Meet our team
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 90}>
                <div className="group flex flex-col items-center">
                  <div className="relative flex aspect-[3/3.8] w-full items-center justify-center overflow-hidden rounded-[14px] border border-serenade/12 bg-[#3d0a0b] p-4 shadow-lg">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[10px] border border-serenade/12"
                    />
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
                  </div>

                  <h3 className="mt-4 text-[clamp(16px,1.25vw,18px)] font-medium text-serenade">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-[clamp(13px,1vw,14px)] text-serenade/65">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 04. EVERYTHING IS READY FOR YOU ================= */}
      <section className="relative pb-12">
        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-creole px-6 py-24 text-center sm:min-h-[460px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/thali-plate.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundColor: '#1404059E' }}
          />

          <Reveal className="relative z-10 mx-auto max-w-[760px]">
            <span className="text-[clamp(11px,0.85vw,12px)] font-medium tracking-[0.2em] text-zest">
              Tradition, reinterpreted
            </span>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
              Everything is ready for you
            </h2>
            <p className="mt-3 text-[clamp(14px,1.15vw,16px)] text-serenade/85">
              A table, a thali and a warm welcome — come and stay a while.
            </p>
          </Reveal>
        </div>

        {/* Overlapping Circular Saffron Book a Table Button */}
        <div className="relative z-20 -mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setReserveOpen(true)}
            className="grid size-[96px] place-items-center rounded-full bg-zest px-3 text-center text-[11px] leading-tight font-semibold text-heath shadow-[0_16px_35px_-8px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 hover:bg-serenade cursor-pointer"
          >
            Book a table
          </button>
        </div>
      </section>

      {/* ================= 05. FREQUENTLY ASKED QUESTIONS ================= */}
      <section className="relative overflow-hidden bg-heath py-[clamp(64px,7vw,110px)] text-serenade">
        {/* Bottom-left decorative rotating mandala */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-36 select-none sm:-bottom-28 sm:-left-28"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/thali-mandala.svg"
            alt=""
            className="size-[360px] sm:size-[440px] animate-[spin_65s_linear_infinite] opacity-20 motion-reduce:animate-none"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Help centre intro & direct contact */}
            <Reveal className="lg:col-span-5">
              <div className="flex flex-col items-start">
                <span className="text-[clamp(11px,0.85vw,12px)] font-semibold tracking-[0.22em] text-zest uppercase">
                  Help centre
                </span>
                <h2 className="mt-2.5 text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-normal tracking-[-0.015em] text-serenade">
                  Frequently asked questions
                </h2>
                <p className="mt-4 max-w-[340px] text-[clamp(14px,1.15vw,16px)] leading-[1.65] text-serenade/80">
                  Can’t find what you’re looking for? Get in touch and we’ll be happy to help.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-6 text-[12px]">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-serenade/55 uppercase">
                      Email
                    </p>
                    <a
                      href="mailto:hello@samudhra.com"
                      className="mt-1 inline-block text-zest hover:underline"
                    >
                      hello@samudhra.com
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-serenade/55 uppercase">
                      Phone
                    </p>
                    <a
                      href="tel:+17325481111"
                      className="mt-1 inline-block text-zest hover:underline"
                    >
                      +1 (732) 548-1111
                    </a>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 border-b border-serenade/35 pb-1.5 text-[12px] font-medium text-serenade transition-colors hover:border-zest hover:text-zest"
                >
                  <span>Contact us</span>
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
              </div>
            </Reveal>

            {/* Right Column: Single-Open Animated FAQ Accordions */}
            <Reveal delay={120} className="lg:col-span-7">
              <div className="space-y-8">
                {FAQ_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h3 className="mb-3.5 text-[13px] font-medium text-serenade/75">
                      {group.title}
                    </h3>

                    <div className="space-y-2.5">
                      {group.items.map((item) => {
                        const isOpen = openFaqId === item.id;
                        return (
                          <div
                            key={item.id}
                            className="overflow-hidden rounded-[8px] border border-serenade/12 bg-[#3d0a0b] transition-colors duration-300"
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? null : item.id)}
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
