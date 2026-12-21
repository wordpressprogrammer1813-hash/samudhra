'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ImageWithFallback } from '@/components/image-with-fallback';
import { Reveal } from '@/components/scroll-reveal';
import type {
  MenuCategoryContent,
  MenuDishContent,
  MenuHeroContent,
  MenuIntroContent,
  MenuReservationContent,
} from '@/lib/pages';
import { sanitizeImageUrl } from '@/lib/safe-url';
import { lockBodyScroll, unlockBodyScroll } from '@/lib/scroll-lock';

function VegSymbol({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-grid size-3.5 shrink-0 place-items-center rounded-[2px] border ${isVeg ? 'border-emerald-700' : 'border-red-700'
        }`}
    >
      <span
        className={`size-1.5 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-red-700'}`}
      />
    </span>
  );
}

function NutritionGrid({ dish, variant }: { dish: MenuDishContent; variant: 'card' | 'modal' }) {
  const cells = [
    { label: 'Calories', value: dish.calories },
    { label: 'Protein', value: dish.protein },
    { label: 'Carbs', value: dish.carbs },
    { label: 'Fat', value: dish.fat },
  ].filter((c) => c.value);
  if (cells.length === 0) return null;

  if (variant === 'modal') {
    return (
      <div className="mt-5 grid grid-cols-2 gap-x-8 border-t border-heath/15">
        {cells.map((c) => (
          <div key={c.label} className="border-b border-heath/10 py-3">
            <p className="text-[9.5px] font-semibold tracking-[0.16em] text-heath/55 uppercase">
              {c.label}
            </p>
            <p className="mt-1 text-[15px] font-medium text-heath">{c.value}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="mt-5 grid border-t border-heath/15"
      style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0,1fr))` }}
    >
      {cells.map((c, i) => (
        <div key={c.label} className={`py-3 ${i > 0 ? 'border-l border-heath/10 pl-3' : ''}`}>
          <p className="text-[9px] font-semibold tracking-[0.15em] text-heath/55 uppercase">
            {c.label}
          </p>
          <p className="mt-0.5 text-[14px] font-medium text-heath">{c.value}</p>
        </div>
      ))}
    </div>
  );
}

/** Dark rosette panel shown when a dish has no photo of its own. */
function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-heath">
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        className="pointer-events-none absolute w-[150%] text-serenade opacity-[0.22]"
      >
        {[0, 30, 60].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <rect x="42" y="42" width="116" height="116" />
            <polygon points="100,24 146,54 146,146 100,176 54,146 54,54" />
          </g>
        ))}
        <circle cx="100" cy="100" r="58" />
        <circle cx="100" cy="100" r="38" />
      </svg>
      <span className="relative text-[10px] font-semibold tracking-[0.3em] text-serenade uppercase">
        Photo
      </span>
    </div>
  );
}

/** Shared dish detail: desktop hover "card" (image beside panel) + mobile "modal" (image on top). */
function DishDetail({
  category,
  dish,
  variant,
}: {
  category: string;
  dish: MenuDishContent;
  variant: 'card' | 'modal';
}) {
  const vegLabel = `${dish.isVeg ? 'Vegetarian' : 'Non-vegetarian'}${dish.spiceLevel ? ` · ${dish.spiceLevel}` : ''
    }`;

  const info = (
    <div className="flex min-w-0 flex-1 flex-col">
      <span className="text-[11px] font-semibold tracking-[0.2em] text-zest uppercase">
        {category}
      </span>
      <h3 className="mt-2 text-[clamp(22px,2vw,28px)] leading-[1.1] font-normal tracking-[-0.01em] text-heath">
        {dish.name}
      </h3>
      <span className="mt-2.5 flex items-center gap-2 text-[12px] font-medium text-heath/80">
        <VegSymbol isVeg={dish.isVeg} />
        {vegLabel}
      </span>
      {dish.story ? (
        <p className="mt-3.5 text-[13px] leading-[1.6] text-heath/70">{dish.story}</p>
      ) : null}

      <NutritionGrid dish={dish} variant={variant} />

      <div className="mt-5 flex items-end justify-between gap-4 pt-1">
        <span className="text-[12px] text-heath/60">
          {dish.allergens ? `Contains: ${dish.allergens}` : ''}
        </span>
        <span className="text-[clamp(24px,2.4vw,30px)] font-normal tabular-nums text-heath">
          {dish.price}
        </span>
      </div>
    </div>
  );

  // Only the dish's own photo is used — a dish without one shows the rosette
  // placeholder rather than falling back to the category cover.
  const img = sanitizeImageUrl(dish.image);
  const media = img ? (
    <ImageWithFallback
      src={img}
      alt={dish.name}
      className="absolute inset-0 size-full object-cover"
    />
  ) : (
    <PhotoPlaceholder />
  );

  if (variant === 'modal') {
    return (
      <div className="flex flex-col">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4e4ca]">{media}</div>
        <div className="flex flex-col px-6 pt-6 pb-7">{info}</div>
      </div>
    );
  }

  return (
    <div className="grid min-h-[340px] grid-cols-[44%_minmax(0,1fr)] overflow-hidden rounded-[20px] bg-serenade text-left shadow-[0_46px_90px_-34px_rgba(29,5,6,0.6),0_0_0_1px_rgba(77,15,16,0.1)]">
      <div className="relative bg-[#f4e4ca]">{media}</div>
      <div className="flex flex-col px-[30px] pt-[30px] pb-[26px]">{info}</div>
    </div>
  );
}

const GUEST_OPTIONS = ['1 guest', '2 guests', '3 guests', '4 guests', '5 guests', '6+ guests'];
const TIME_OPTIONS = ['5:30 pm', '6:00 pm', '6:30 pm', '7:00 pm', '7:30 pm', '8:00 pm', '8:30 pm'];

export interface MenuPageClientProps {
  hero?: MenuHeroContent;
  intro?: MenuIntroContent;
  categories?: MenuCategoryContent[];
  reservationCopy?: MenuReservationContent;
}

export function MenuPageClient({
  hero = { image: '' },
  intro = { eyebrow: '', heading: '', description: '' },
  categories = [],
  reservationCopy = { heading: '', ctaLabel: '' },
}: MenuPageClientProps) {
  const [modalDish, setModalDish] = useState<{ catId: string; name: string } | null>(null);
  const [reservation, setReservation] = useState({
    guests: '2 guests',
    date: '',
    time: '7:00 pm',
  });
  const [booked, setBooked] = useState(false);
  const heroImage = sanitizeImageUrl(hero.image);

  useEffect(() => {
    if (!modalDish) return;
    lockBodyScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalDish(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      unlockBodyScroll();
      document.removeEventListener('keydown', onKey);
    };
  }, [modalDish]);

  // On touch/small screens, tapping a dish opens the modal; on desktop the
  // hover card handles it, so taps there are ignored.
  function handleDishTap(catId: string, name: string) {
    if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) return;
    setModalDish({ catId, name });
  }

  const modalCategory = modalDish ? categories.find((c) => c.id === modalDish.catId) : null;
  const modalDishObj = modalCategory
    ? modalCategory.dishes.find((d) => d.name === modalDish?.name)
    : null;

  function scrollToCategory(id: string) {
    window.dispatchEvent(
      new CustomEvent('samudhra:scroll-to', { detail: { target: `#${id}`, offset: -80 } }),
    );
  }

  function handleReserveSubmit(e: FormEvent) {
    e.preventDefault();
    window.open(
      'https://www.sevenrooms.com/reservations/Samudhra',
      '_blank',
      'noopener,noreferrer',
    );
  }

  return (
    <main id="top" className="overflow-x-hidden bg-serenade text-heath">
      {/* ================= 01. TOP HERO BANNER IMAGE ================= */}
      {heroImage ? (
        <section aria-label="The Menu showcase image" className="w-full overflow-hidden bg-creole">
          {/* Mobile: let the photo keep its own height so nothing is cropped.
              sm and up: full-bleed banner filling the viewport. */}
          <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:h-[calc(100dvh-92px)] sm:min-h-[480px]">
            <ImageWithFallback
              src={heroImage}
              alt={intro.heading || 'The Menu'}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </section>
      ) : null}

      {/* ================= 02. THE MENU INTRO & CATEGORY JUMP PILLS ================= */}
      <section className="bg-serenade pt-[clamp(56px,6vw,90px)] pb-[clamp(48px,5vw,76px)]">
        <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
          <Reveal>
            <p className="text-[clamp(10px,0.8vw,11px)] font-semibold tracking-[0.26em] text-zest uppercase">
              {intro.eyebrow}
            </p>
            <h1 className="mt-3 text-[clamp(54px,11.8vw,170px)] leading-[0.94] font-light tracking-[-0.035em] text-heath">
              {intro.heading}
            </h1>
            <p className="mt-5 max-w-[540px] text-[clamp(14px,1.15vw,16px)] leading-[1.68] text-heath/75">
              {intro.description}
            </p>

            {/* Category Jump Buttons — Smooth Scroll to Sections Below */}
            <nav aria-label="Menu categories" className="mt-7 flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToCategory(cat.id)}
                  className="inline-flex min-h-[36px] items-center justify-center rounded-full border border-heath/25 bg-transparent px-4.5 text-[11px] font-medium tracking-[0.04em] text-heath transition-colors duration-300 hover:border-heath hover:bg-heath hover:text-serenade cursor-pointer"
                >
                  {cat.title}
                </button>
              ))}
            </nav>

            {intro.note ? (
              <p className="mt-6 text-[12px] text-heath/80">
                <span className="bg-zest/20 px-1.5 py-0.5">{intro.note}</span>
              </p>
            ) : null}
          </Reveal>
        </div>
      </section>

      {/* ================= 03–07. MENU CATEGORY SECTIONS ================= */}
      {categories.map((cat) => {
        const isHeath = cat.theme === 'heath';
        const isZest = cat.theme === 'zest';
        const bgClass = isHeath
          ? 'bg-heath text-serenade'
          : isZest
            ? 'bg-zest text-heath'
            : 'bg-serenade text-heath border-b border-heath/12';
        const mutedClass = isHeath ? 'text-serenade/70' : 'text-heath/75';
        const dividerClass = isHeath ? 'divide-serenade/15' : 'divide-heath/15';
        // Row hover tint + dish-name accent, per section theme.
        const rowHoverClass = isHeath
          ? 'hover:bg-serenade/[0.07]'
          : isZest
            ? 'hover:bg-serenade/20'
            : 'hover:bg-zest/10';
        const nameHoverClass = isZest ? 'group-hover:text-serenade' : 'group-hover:text-zest';

        // The detail card hangs off the row itself, so it sits beside the dish
        // being hovered and tracks down the list with the pointer.
        const popSideClass =
          cat.imageSide === 'left' ? 'right-[calc(100%+40px)]' : 'left-[calc(100%+40px)]';
        // Grow the card out of the row it belongs to.
        const popOriginClass = cat.imageSide === 'left' ? 'origin-right' : 'origin-left';

        const dishList = (
          <Reveal>
            <div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] leading-[1.1] font-normal tracking-[-0.01em]">
                {cat.title}
              </h2>

              <div className={`mt-6 divide-y ${dividerClass}`}>
                {cat.dishes.map((dish) => (
                  <div
                    key={dish.name}
                    onClick={() => handleDishTap(cat.id, dish.name)}
                    className={`group relative -mx-3 cursor-pointer px-3 py-3.5 transition-colors duration-300 ${rowHoverClass}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`flex items-center gap-2.5 text-[clamp(13px,1vw,14px)] font-medium tracking-[0.01em] transition-colors duration-300 ${nameHoverClass}`}
                      >
                        <VegSymbol isVeg={dish.isVeg} />
                        <span>{dish.name}</span>
                      </span>
                      <span className="text-[clamp(14px,1.15vw,16px)] font-medium tabular-nums">
                        {dish.price}
                      </span>
                    </div>
                    <p className={`mt-1 pl-6 text-[clamp(12px,0.95vw,14px)] leading-[1.5] ${mutedClass}`}>
                      {dish.ingredients}
                    </p>

                    {/* Hover card: centred on this row, floating over the cover image. */}
                    <div
                      className={`pointer-events-none absolute top-1/2 z-40 hidden w-[min(600px,46vw)] -translate-y-1/2 lg:block ${popSideClass}`}
                    >
                      <div
                        className={`transform-gpu translate-y-4 scale-[0.97] opacity-0 blur-[2px] transition-[opacity,transform,filter] duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:blur-none group-hover:delay-75 group-hover:duration-500 group-hover:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:blur-none motion-reduce:transition-none ${popOriginClass}`}
                      >
                        <DishDetail category={cat.title} dish={dish} variant="card" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        );

        const catImage = sanitizeImageUrl(cat.image);

        // The category cover stays put; the hover cards float over it.
        const cover = catImage ? (
          <Reveal variant="clip" delay={120}>
            <div className="relative mx-auto aspect-[4/4.5] w-full max-w-[460px] overflow-hidden rounded-[18px] bg-creole/20">
              <ImageWithFallback
                src={catImage}
                alt={cat.title}
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          </Reveal>
        ) : null;

        return (
          <section
            key={cat.id}
            id={cat.id}
            aria-label={cat.title}
            className={`relative scroll-mt-20 py-[clamp(64px,7vw,105px)] ${bgClass}`}
          >
            <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {cat.imageSide === 'left' ? (
                  <>
                    <div className="relative z-10 order-2 lg:order-1 lg:col-span-6">{cover}</div>
                    <div className="relative z-20 order-1 lg:order-2 lg:col-span-6">{dishList}</div>
                  </>
                ) : (
                  <>
                    <div className="relative z-20 lg:col-span-6">{dishList}</div>
                    <div className="relative z-10 lg:col-span-6">{cover}</div>
                  </>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* ================= 08. BOTTOM RESERVATION BAR ================= */}
      <section
        aria-labelledby="menu-reservation-title"
        className="bg-heath py-[clamp(56px,6vw,84px)] text-serenade"
      >
        <div className="mx-auto max-w-[880px] px-6 sm:px-10">
          <Reveal>
            <h2
              id="menu-reservation-title"
              className="text-center text-[clamp(28px,2.8vw,40px)] font-normal tracking-[-0.01em] text-serenade"
            >
              {reservationCopy.heading}
            </h2>

            {booked ? (
              <div className="mt-8 rounded-[14px] border border-zest/40 bg-creole/40 p-5 text-center">
                <p className="text-[clamp(14px,1.15vw,16px)] text-serenade/90">
                  Table request noted for <strong className="font-medium">{reservation.guests}</strong>{' '}
                  at <strong className="font-medium">{reservation.time}</strong>. Our team will
                  confirm shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-zest uppercase hover:text-serenade cursor-pointer"
                >
                  Modify request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleReserveSubmit}
                className="mt-8 grid grid-cols-1 items-end gap-6 sm:grid-cols-4"
              >
                <label className="block">
                  <span className="block text-[10px] font-medium tracking-[0.2em] text-serenade/65 uppercase">
                    Guests
                  </span>
                  <select
                    value={reservation.guests}
                    onChange={(e) =>
                      setReservation((prev) => ({ ...prev, guests: e.target.value }))
                    }
                    className="mt-1.5 w-full border-b border-serenade/25 bg-heath pb-2 text-[clamp(14px,1.15vw,16px)] text-serenade outline-none focus:border-zest cursor-pointer"
                  >
                    {GUEST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-heath text-serenade">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="block text-[10px] font-medium tracking-[0.2em] text-serenade/65 uppercase">
                    Date
                  </span>
                  <input
                    type="date"
                    value={reservation.date}
                    onChange={(e) => setReservation((prev) => ({ ...prev, date: e.target.value }))}
                    className="mt-1.5 w-full border-b border-serenade/25 bg-transparent pb-2 text-[clamp(14px,1.15vw,16px)] text-serenade scheme-dark outline-none focus:border-zest"
                  />
                </label>

                <label className="block">
                  <span className="block text-[10px] font-medium tracking-[0.2em] text-serenade/65 uppercase">
                    Time
                  </span>
                  <select
                    value={reservation.time}
                    onChange={(e) => setReservation((prev) => ({ ...prev, time: e.target.value }))}
                    className="mt-1.5 w-full border-b border-serenade/25 bg-heath pb-2 text-[clamp(14px,1.15vw,16px)] text-serenade outline-none focus:border-zest cursor-pointer"
                  >
                    {TIME_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-heath text-serenade">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-heath bg-zest px-6 text-[11px] font-semibold tracking-[0.16em] text-heath uppercase transition-colors duration-300 hover:bg-serenade cursor-pointer"
                >
                  <span>{reservationCopy.ctaLabel || 'Book a table'}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* ================= MOBILE DISH MODAL ================= */}
      {modalDishObj && modalCategory ? (
        <div
          className="fixed inset-0 z-80 flex items-start justify-center overflow-y-auto p-4 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={modalDishObj.name}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setModalDish(null)}
            className="fixed inset-0 cursor-pointer border-0 bg-creole/60 p-0"
          />
          <div className="relative z-10 my-8 w-full max-w-[460px] overflow-hidden rounded-[20px] bg-serenade shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setModalDish(null)}
              className="absolute top-3.5 right-3.5 z-10 grid size-9 place-items-center rounded-full bg-serenade/90 text-heath shadow-md backdrop-blur-sm"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
                className="size-4"
              >
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            <DishDetail category={modalCategory.title} dish={modalDishObj} variant="modal" />
          </div>
        </div>
      ) : null}
    </main>
  );
}
