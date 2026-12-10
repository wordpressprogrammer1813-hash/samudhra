import { Reveal } from '@/components/scroll-reveal';
import type { DishCard } from '@/lib/pages';

function DishImage({
  card,
  starImage,
  index,
}: {
  card: DishCard;
  starImage: string;
  index: number;
}) {
  const hasStar = Boolean(starImage) && (starImage.startsWith('http') || starImage.startsWith('/'));
  const hasPhoto =
    Boolean(card.image) && (card.image.startsWith('http') || card.image.startsWith('/'));
  // Odd dishes (1st, 3rd, …) spin clockwise; even dishes (2nd, 4th, …) spin
  // counter-clockwise, so neighbouring frames turn opposite ways.
  const reverse = index % 2 === 1;

  return (
    <div className="relative aspect-square w-[min(100%,400px)]">
      {hasStar ? (
        <div
          aria-hidden
          className={`absolute inset-0 motion-reduce:animate-none ${
            reverse ? 'animate-frame-ccw' : 'animate-frame-cw'
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- arbitrary storage URL, not a next/image case yet */}
          <img src={starImage} alt="" loading="lazy" className="h-full w-full object-contain" />
        </div>
      ) : null}

      <div className="absolute inset-[16.5%] overflow-hidden rounded-full bg-heath/5 transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
        {hasPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element -- arbitrary storage URL, not a next/image case yet
          <img src={card.image} alt={card.title} loading="lazy" className="h-full w-full object-cover" />
        ) : null}
      </div>
    </div>
  );
}

export function SignatureDishes({
  eyebrow,
  heading,
  body,
  starImage,
  ctaLabel,
  ctaHref,
  cards,
}: {
  eyebrow: string;
  heading: string;
  body: string;
  starImage: string;
  ctaLabel: string;
  ctaHref: string;
  cards: DishCard[];
}) {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-serenade py-[clamp(96px,10vw,150px)] text-heath"
    >
      <Reveal>
        <div className="mb-[clamp(56px,6vw,88px)] flex flex-col items-center gap-[18px] px-5 text-center">
          {eyebrow ? (
            <p className="flex items-center gap-4 text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.32em] text-zest uppercase">
              <span className="h-px w-10 bg-zest" />
              {eyebrow}
              <span className="h-px w-10 bg-zest" />
            </p>
          ) : null}
          {heading ? (
            <h2 className="text-[clamp(38px,5vw,76px)] leading-none font-normal tracking-[-0.01em]">
              {heading}
            </h2>
          ) : null}
          {body ? (
            <p className="max-w-[520px] text-[clamp(14px,1.2vw,16px)] leading-[1.75] text-heath/78">{body}</p>
          ) : null}
        </div>
      </Reveal>

      <div className="relative mx-auto grid max-w-[1210px] gap-[clamp(32px,3vw,48px)] px-5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[300px] w-screen -translate-x-1/2 -translate-y-1/2 opacity-[0.13] sm:h-[440px]"
          style={{
            backgroundImage: "url('/images/diamond-pattern.png')",
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'center',
            backgroundSize: 'auto 100%',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)',
            maskImage:
              'linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent)',
          }}
        />
        {cards.map((card, index) => (
          <Reveal key={index} delay={index * 120}>
            <a
              href={card.href || '#menu'}
              className="group flex flex-col items-center gap-5 text-center text-heath no-underline"
            >
              <DishImage card={card} starImage={starImage} index={index} />
              {card.numeral ? (
                <span className="text-[15px] text-zest italic">{card.numeral}</span>
              ) : null}
              {card.title ? (
                <h3 className="text-[clamp(24px,2.4vw,36px)] leading-[1.1] font-normal">
                  {card.title}
                </h3>
              ) : null}
              {card.description ? (
                <p className="max-w-[280px] text-[clamp(13px,1vw,14px)] leading-[1.6] text-heath/78">
                  {card.description}
                </p>
              ) : null}
              <span className="inline-flex items-center gap-3 border-b border-zest pb-1.5 text-[clamp(10px,0.9vw,11px)] font-semibold tracking-[0.24em] uppercase">
                {card.linkLabel || 'View menu'}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  className="size-[18px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      {ctaLabel ? (
        <Reveal delay={200}>
          <div className="mt-[clamp(56px,6vw,80px)] flex justify-center">
            <a
              href={ctaHref || '#contact'}
              className="btn-inset inline-flex min-h-[52px] items-center justify-center rounded-full border border-heath bg-heath px-[30px] text-[12px] font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-serenade hover:text-heath"
            >
              {ctaLabel}
            </a>
          </div>
        </Reveal>
      ) : null}
    </section>
  );
}
