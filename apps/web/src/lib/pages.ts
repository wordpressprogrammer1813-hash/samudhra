import { supabaseAdmin } from '@/lib/supabase-admin';
import { supabasePublic } from '@/lib/supabase-public';

export interface PageSummary {
  id: string;
  slug: string;
  title: string;
  isPublished: boolean;
  sectionCount: number;
}

export interface PageSection {
  id: string;
  pageId: string;
  key: string;
  kind: string;
  label: string;
  position: number;
  isVisible: boolean;
  content: Record<string, unknown>;
}

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  backgroundImage: string;
  backgroundVideo: string;
  actions: HeroAction[];
}

export function toHeroContent(content: Record<string, unknown>): HeroContent {
  const actionsRaw = Array.isArray(content.actions) ? content.actions : [];
  const actions: HeroAction[] = actionsRaw.slice(0, 3).map((a) => {
    const action = a as Record<string, unknown>;
    return { label: String(action.label ?? ''), href: String(action.href ?? '') };
  });
  while (actions.length < 3) actions.push({ label: '', href: '' });

  return {
    eyebrow: String(content.eyebrow ?? ''),
    titleLine1: String(content.titleLine1 ?? ''),
    titleLine2: String(content.titleLine2 ?? ''),
    subtitle: String(content.subtitle ?? ''),
    backgroundImage: String(content.backgroundImage ?? ''),
    backgroundVideo: String(content.backgroundVideo ?? ''),
    actions,
  };
}

export interface DishCard {
  numeral: string;
  title: string;
  description: string;
  image: string;
  href: string;
  linkLabel: string;
}

export interface MenuShowcaseContent {
  eyebrow: string;
  heading: string;
  body: string;
  starImage: string;
  ctaLabel: string;
  ctaHref: string;
  cards: DishCard[];
}

export function toMenuShowcaseContent(content: Record<string, unknown>): MenuShowcaseContent {
  const cardsRaw = Array.isArray(content.cards) ? content.cards : [];
  const cards: DishCard[] = cardsRaw.map((c) => {
    const card = c as Record<string, unknown>;
    return {
      numeral: String(card.numeral ?? ''),
      title: String(card.title ?? ''),
      description: String(card.description ?? ''),
      image: String(card.image ?? ''),
      href: String(card.href ?? ''),
      linkLabel: String(card.linkLabel ?? 'View menu'),
    };
  });

  return {
    eyebrow: String(content.eyebrow ?? ''),
    heading: String(content.heading ?? ''),
    body: String(content.body ?? ''),
    starImage: String(content.starImage ?? ''),
    ctaLabel: String(content.ctaLabel ?? ''),
    ctaHref: String(content.ctaHref ?? ''),
    cards,
  };
}

export interface WeekendThaliContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  reserveLabel: string;
  reserveHref: string;
  menuLabel: string;
  menuHref: string;
  plateImage: string;
  figureImages: { fig1: string; fig2: string; fig3: string; fig4: string };
}

export function toWeekendThaliContent(content: Record<string, unknown>): WeekendThaliContent {
  const actions = Array.isArray(content.actions) ? (content.actions as Record<string, unknown>[]) : [];
  const frames = Array.isArray(content.frames) ? (content.frames as Record<string, unknown>[]) : [];
  const fig = (content.figureImages ?? {}) as Record<string, unknown>;

  return {
    eyebrow: String(content.eyebrow ?? ''),
    titleLine1: String(content.titleLine1 ?? ''),
    titleLine2: String(content.titleLine2 ?? ''),
    description: String(content.description ?? content.body ?? ''),
    reserveLabel: String(content.reserveLabel ?? actions[0]?.label ?? ''),
    reserveHref: String(content.reserveHref ?? actions[0]?.href ?? ''),
    menuLabel: String(content.menuLabel ?? actions[1]?.label ?? ''),
    menuHref: String(content.menuHref ?? actions[1]?.href ?? ''),
    plateImage: String(content.plateImage ?? ''),
    figureImages: {
      fig1: String(fig.fig1 ?? frames[0]?.image ?? ''),
      fig2: String(fig.fig2 ?? frames[1]?.image ?? ''),
      fig3: String(fig.fig3 ?? frames[2]?.image ?? ''),
      fig4: String(fig.fig4 ?? frames[3]?.image ?? ''),
    },
  };
}

export interface DiningRowContent {
  image: string;
  description: string;
  title: string;
  href: string;
}

export interface DiningLoungeContent {
  eyebrow: string;
  heading: string;
  intro: string;
  rows: DiningRowContent[];
}

export function toDiningLoungeContent(content: Record<string, unknown>): DiningLoungeContent {
  const rowsRaw = Array.isArray(content.rows) ? (content.rows as Record<string, unknown>[]) : [];
  const rows: DiningRowContent[] = rowsRaw.map((r) => ({
    image: String(r.image ?? ''),
    description: String(r.description ?? ''),
    title: String(r.title ?? ''),
    href: String(r.href ?? ''),
  }));
  if (rows.length === 0) {
    rows.push({ image: '', description: '', title: '', href: '' });
  }

  return {
    eyebrow: String(content.eyebrow ?? ''),
    heading: String(content.heading ?? ''),
    intro: String(content.intro ?? content.body ?? ''),
    rows,
  };
}

export interface OurStoryContent {
  kicker: string;
  heading: string;
  quote: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export function toOurStoryContent(content: Record<string, unknown>): OurStoryContent {
  return {
    kicker: String(content.kicker ?? content.eyebrow ?? ''),
    heading: String(content.heading ?? ''),
    quote: String(content.quote ?? ''),
    body: String(content.body ?? ''),
    ctaLabel: String(content.ctaLabel ?? ''),
    ctaHref: String(content.ctaHref ?? ''),
    image: String(content.image ?? content.markImage ?? ''),
  };
}

export interface CateringCardContent {
  image: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
}

export interface CateringEventsContent {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  headingLine3: string;
  description: string;
  cards: CateringCardContent[];
}

function toCateringCard(
  card: Record<string, unknown> | undefined,
  fallback?: Record<string, unknown> | undefined,
): CateringCardContent {
  const c = card ?? {};
  const f = fallback ?? {};
  return {
    image: String(c.image ?? f.image ?? ''),
    titleLine1: String(c.titleLine1 ?? f.titleLine1 ?? ''),
    titleLine2: String(c.titleLine2 ?? f.titleLine2 ?? ''),
    subtitle: String(c.subtitle ?? f.note ?? ''),
    ctaLabel: String(c.ctaLabel ?? f.linkLabel ?? ''),
    href: String(c.href ?? f.href ?? ''),
  };
}

export function toCateringEventsContent(content: Record<string, unknown>): CateringEventsContent {
  const cardsRaw = Array.isArray(content.cards) ? (content.cards as Record<string, unknown>[]) : [];
  let cards: CateringCardContent[];

  if (cardsRaw.length > 0) {
    cards = cardsRaw.map((c) => toCateringCard(c));
  } else if (content.card1 || content.card2) {
    cards = [
      toCateringCard(content.card1 as Record<string, unknown>),
      toCateringCard(content.card2 as Record<string, unknown>),
    ];
  } else {
    cards = [toCateringCard(undefined), toCateringCard(undefined)];
  }

  return {
    eyebrow: String(content.eyebrow ?? ''),
    headingLine1: String(content.headingLine1 ?? 'Bring the'),
    headingLine2: String(content.headingLine2 ?? 'Table to'),
    headingLine3: String(content.headingLine3 ?? 'You'),
    description: String(content.description ?? content.body ?? ''),
    cards,
  };
}

export interface ContactLocationContent {
  numberLabel: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  reserveHref: string;
}

export interface ContactContent {
  eyebrow: string;
  heading: string;
  intro: string;
  reserveCtaLabel: string;
  reserveCtaHref: string;
  orderCtaLabel: string;
  orderCtaHref: string;
  locations: ContactLocationContent[];
}

export function toContactContent(content: Record<string, unknown>): ContactContent {
  const actions = Array.isArray(content.actions) ? (content.actions as Record<string, unknown>[]) : [];
  const locationsRaw = Array.isArray(content.locations)
    ? (content.locations as Record<string, unknown>[])
    : [];
  const locations: ContactLocationContent[] = locationsRaw.map((l) => ({
    numberLabel: String(l.numberLabel ?? l.label ?? ''),
    name: String(l.name ?? ''),
    address: String(l.address ?? ''),
    hours: String(l.hours ?? ''),
    phone: String(l.phone ?? ''),
    email: String(l.email ?? ''),
    reserveHref: String(l.reserveHref ?? '#contact'),
  }));
  while (locations.length < 2) {
    locations.push({
      numberLabel: '',
      name: '',
      address: '',
      hours: '',
      phone: '',
      email: '',
      reserveHref: '#contact',
    });
  }

  return {
    eyebrow: String(content.eyebrow ?? ''),
    heading: String(content.heading ?? ''),
    intro: String(content.intro ?? content.body ?? ''),
    reserveCtaLabel: String(content.reserveCtaLabel ?? actions[0]?.label ?? ''),
    reserveCtaHref: String(content.reserveCtaHref ?? actions[0]?.href ?? ''),
    orderCtaLabel: String(content.orderCtaLabel ?? actions[1]?.label ?? ''),
    orderCtaHref: String(content.orderCtaHref ?? actions[1]?.href ?? ''),
    locations,
  };
}

export interface AboutHeroContent {
  title: string;
  backgroundImage: string;
  homeLabel: string;
  currentLabel: string;
}

export interface AboutStatContent {
  value: string;
  accent: string;
  label: string;
}

export interface AboutStoryContent {
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  reservationLabel: string;
  phone: string;
  statsEyebrow: string;
  statsHeading: string;
  stats: AboutStatContent[];
}

export interface AboutTeamMemberContent {
  name: string;
  role: string;
  image: string;
}

export interface AboutTeamContent {
  eyebrow: string;
  heading: string;
  members: AboutTeamMemberContent[];
}

export interface AboutReadyContent {
  eyebrow: string;
  heading: string;
  description: string;
  backgroundImage: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface AboutFaqItemContent {
  question: string;
  answer: string;
}

export interface AboutFaqGroupContent {
  title: string;
  items: AboutFaqItemContent[];
}

export interface AboutFaqContent {
  eyebrow: string;
  heading: string;
  description: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  ctaLabel: string;
  ctaHref: string;
  groups: AboutFaqGroupContent[];
}

const INITIAL_ABOUT_HERO: AboutHeroContent = {
  title: 'About Samudhra',
  backgroundImage: '/images/cocktails-bar.jpg',
  homeLabel: 'Home',
  currentLabel: 'About',
};

const INITIAL_ABOUT_STORY: AboutStoryContent = {
  eyebrow: 'About us',
  heading: 'Bringing the flavours of home to your table',
  body: 'Samudhra began with a simple idea: cook the dishes we grew up with, with the care they deserve, and share them generously. Recipes from across India meet seasonal produce, the tandoor and a little modern technique — familiar, but never ordinary.\n\nToday we welcome guests at two locations, for long dinners, quick lunches, weekend thalis and celebrations of every size.',
  image: '/images/beetroot-dish.jpg',
  reservationLabel: 'Call for reservations',
  phone: '+1 (732) 548-1111',
  statsEyebrow: 'At a glance',
  statsHeading: 'A few things about us',
  stats: [
    { value: '02', accent: '', label: 'Locations' },
    { value: '15', accent: '+', label: 'Years of cooking' },
    { value: '05', accent: '', label: 'Menu sections, from plates to the bar' },
    { value: 'Sat–\nSun', accent: '', label: 'Weekend Thali' },
  ],
};

const INITIAL_ABOUT_TEAM: AboutTeamContent = {
  eyebrow: 'The people behind it',
  heading: 'Meet our team',
  members: [
    { name: 'Chef Arjun Mehta', role: 'Head Chef', image: '' },
    { name: 'Chef Vikram Singh', role: 'Tandoor Chef', image: '' },
    { name: 'Chef Priya Nair', role: 'Pastry Chef', image: '' },
    { name: 'Rohan Kapoor', role: 'Bar Manager', image: '' },
  ],
};

const INITIAL_ABOUT_READY: AboutReadyContent = {
  eyebrow: 'Tradition, reinterpreted',
  heading: 'Everything is ready for you',
  description: 'A table, a thali and a warm welcome — come and stay a while.',
  backgroundImage: '/images/thali-plate.jpg',
  ctaLabel: 'Book a table',
  ctaHref: 'https://www.sevenrooms.com/reservations/Samudhra',
};

const INITIAL_ABOUT_FAQ: AboutFaqContent = {
  eyebrow: 'Help centre',
  heading: 'Frequently asked questions',
  description: "Can't find what you're looking for? Get in touch and we'll be happy to help.",
  emailLabel: 'Email',
  email: 'hello@samudhra.com',
  phoneLabel: 'Phone',
  phone: '+1 (732) 548-1111',
  ctaLabel: 'Contact us',
  ctaHref: '/contact',
  groups: [
    {
      title: 'Dining & reservations',
      items: [
        {
          question: 'Do you take reservations?',
          answer:
            'Yes — book online with the Reservations button at the top of any page, or call either location. Walk-ins are welcome when tables are free.',
        },
        {
          question: 'Do you have vegetarian and vegan options?',
          answer:
            'Yes — a wide selection of our curries, tandoor plates, biryanis, and Weekend Thali dishes are vegetarian, with several naturally vegan and gluten-free choices.',
        },
        {
          question: 'When is the Weekend Thali served?',
          answer:
            'Our Weekend Thali is served every Saturday and Sunday from 12:00 PM to 3:30 PM at both New Jersey and New York locations.',
        },
        {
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
          question: 'Can I book a private dining room?',
          answer:
            'Yes — our Private Dining room accommodates up to 40 guests with custom multi-course menus and dedicated service.',
        },
        {
          question: 'Do you offer takeaway?',
          answer:
            'Yes — order online for pickup or local delivery during kitchen hours. All dishes are packed fresh to travel cleanly.',
        },
        {
          question: 'Is there parking nearby?',
          answer:
            'Our New Jersey location offers complimentary valet and an adjacent parking deck; our New York location is a 2-minute walk from the 28th St (6 line) subway with nearby garage parking.',
        },
        {
          question: 'Do you accommodate allergies?',
          answer:
            'Please inform your server or note any allergies when reserving. Our kitchen takes nut, dairy, shellfish, and gluten sensitivities seriously.',
        },
      ],
    },
  ],
};

export const DEFAULT_ABOUT_HERO: AboutHeroContent = {
  title: '',
  backgroundImage: '',
  homeLabel: '',
  currentLabel: '',
};

export const DEFAULT_ABOUT_STORY: AboutStoryContent = {
  eyebrow: '',
  heading: '',
  body: '',
  image: '',
  reservationLabel: '',
  phone: '',
  statsEyebrow: '',
  statsHeading: '',
  stats: [],
};

export const DEFAULT_ABOUT_TEAM: AboutTeamContent = {
  eyebrow: '',
  heading: '',
  members: [],
};

export const DEFAULT_ABOUT_READY: AboutReadyContent = {
  eyebrow: '',
  heading: '',
  description: '',
  backgroundImage: '',
  ctaLabel: '',
  ctaHref: 'https://www.sevenrooms.com/reservations/Samudhra',
};

export const DEFAULT_ABOUT_FAQ: AboutFaqContent = {
  eyebrow: '',
  heading: '',
  description: '',
  emailLabel: '',
  email: '',
  phoneLabel: '',
  phone: '',
  ctaLabel: '',
  ctaHref: '/contact',
  groups: [],
};

export function toAboutHeroContent(content: Record<string, unknown>): AboutHeroContent {
  return {
    title: String(content.title ?? DEFAULT_ABOUT_HERO.title),
    backgroundImage: String(content.backgroundImage ?? DEFAULT_ABOUT_HERO.backgroundImage),
    homeLabel: String(content.homeLabel ?? DEFAULT_ABOUT_HERO.homeLabel),
    currentLabel: String(content.currentLabel ?? DEFAULT_ABOUT_HERO.currentLabel),
  };
}

export function toAboutStoryContent(content: Record<string, unknown>): AboutStoryContent {
  const statsRaw = Array.isArray(content.stats) ? content.stats : DEFAULT_ABOUT_STORY.stats;
  const stats: AboutStatContent[] = statsRaw.map((s) => {
    const row = s as Record<string, unknown>;
    return {
      value: String(row.value ?? ''),
      accent: String(row.accent ?? ''),
      label: String(row.label ?? ''),
    };
  });

  return {
    eyebrow: String(content.eyebrow ?? DEFAULT_ABOUT_STORY.eyebrow),
    heading: String(content.heading ?? DEFAULT_ABOUT_STORY.heading),
    body: String(content.body ?? DEFAULT_ABOUT_STORY.body),
    image: String(content.image ?? DEFAULT_ABOUT_STORY.image),
    reservationLabel: String(content.reservationLabel ?? DEFAULT_ABOUT_STORY.reservationLabel),
    phone: String(content.phone ?? DEFAULT_ABOUT_STORY.phone),
    statsEyebrow: String(content.statsEyebrow ?? DEFAULT_ABOUT_STORY.statsEyebrow),
    statsHeading: String(content.statsHeading ?? DEFAULT_ABOUT_STORY.statsHeading),
    stats,
  };
}

export function toAboutTeamContent(content: Record<string, unknown>): AboutTeamContent {
  const membersRaw = Array.isArray(content.members) ? content.members : DEFAULT_ABOUT_TEAM.members;
  const members: AboutTeamMemberContent[] = membersRaw.map((m) => {
    const member = m as Record<string, unknown>;
    return {
      name: String(member.name ?? ''),
      role: String(member.role ?? ''),
      image: String(member.image ?? ''),
    };
  });

  return {
    eyebrow: String(content.eyebrow ?? DEFAULT_ABOUT_TEAM.eyebrow),
    heading: String(content.heading ?? DEFAULT_ABOUT_TEAM.heading),
    members,
  };
}

export function toAboutReadyContent(content: Record<string, unknown>): AboutReadyContent {
  return {
    eyebrow: String(content.eyebrow ?? DEFAULT_ABOUT_READY.eyebrow),
    heading: String(content.heading ?? DEFAULT_ABOUT_READY.heading),
    description: String(content.description ?? DEFAULT_ABOUT_READY.description),
    backgroundImage: String(content.backgroundImage ?? DEFAULT_ABOUT_READY.backgroundImage),
    ctaLabel: String(content.ctaLabel ?? DEFAULT_ABOUT_READY.ctaLabel),
    ctaHref: String(content.ctaHref ?? DEFAULT_ABOUT_READY.ctaHref),
  };
}

export function toAboutFaqContent(content: Record<string, unknown>): AboutFaqContent {
  const groupsRaw = Array.isArray(content.groups) ? content.groups : DEFAULT_ABOUT_FAQ.groups;
  const groups: AboutFaqGroupContent[] = groupsRaw.map((g) => {
    const group = g as Record<string, unknown>;
    const itemsRaw = Array.isArray(group.items) ? group.items : [];
    return {
      title: String(group.title ?? ''),
      items: itemsRaw.map((item) => {
        const row = item as Record<string, unknown>;
        return {
          question: String(row.question ?? ''),
          answer: String(row.answer ?? ''),
        };
      }),
    };
  });

  return {
    eyebrow: String(content.eyebrow ?? DEFAULT_ABOUT_FAQ.eyebrow),
    heading: String(content.heading ?? DEFAULT_ABOUT_FAQ.heading),
    description: String(content.description ?? DEFAULT_ABOUT_FAQ.description),
    emailLabel: String(content.emailLabel ?? DEFAULT_ABOUT_FAQ.emailLabel),
    email: String(content.email ?? DEFAULT_ABOUT_FAQ.email),
    phoneLabel: String(content.phoneLabel ?? DEFAULT_ABOUT_FAQ.phoneLabel),
    phone: String(content.phone ?? DEFAULT_ABOUT_FAQ.phone),
    ctaLabel: String(content.ctaLabel ?? DEFAULT_ABOUT_FAQ.ctaLabel),
    ctaHref: String(content.ctaHref ?? DEFAULT_ABOUT_FAQ.ctaHref),
    groups,
  };
}

/* ============================================================================
 * MENU PAGE TYPES & CONVERTERS
 * ============================================================================ */

export interface MenuHeroContent {
  image: string;
}

export interface MenuIntroContent {
  eyebrow: string;
  heading: string;
  description: string;
  note?: string;
}

export interface MenuDishContent {
  name: string;
  price: string;
  ingredients: string;
  story: string;
  dietary: string;
  isVeg: boolean;
  /** Per-dish photo for the hover card / modal; falls back to the category image. */
  image?: string;
  /** Spice level label, e.g. "Mild", "Medium", "Hot". */
  spiceLevel?: string;
  calories?: string;
  protein?: string;
  carbs?: string;
  fat?: string;
  /** Allergen note, shown as "Contains: …". */
  allergens?: string;
}

export interface MenuCategoryContent {
  id: string;
  title: string;
  theme: 'serenade' | 'zest' | 'heath';
  imageSide: 'left' | 'right';
  image: string;
  dishes: MenuDishContent[];
}

export interface MenuCategoriesContent {
  categories: MenuCategoryContent[];
}

export interface MenuReservationContent {
  heading: string;
  ctaLabel: string;
  ctaHref: string;
}

const INITIAL_MENU_HERO: MenuHeroContent = {
  image: '/images/thali-plate.jpg',
};

const INITIAL_MENU_INTRO: MenuIntroContent = {
  eyebrow: 'Samudhra · Contemporary Indian',
  heading: 'The Menu',
  description:
    'Regional recipes, seasonal produce and a few family secrets — plated for today. Hover over any dish, or tap it on your phone, to read the full story: ingredients, nutrition and price.',
  note: 'Sample dishes, prices and nutrition for design — final menu to be supplied.',
};

const INITIAL_MENU_CATEGORIES: MenuCategoriesContent = {
  categories: [
    {
      id: 'signature-plates',
      title: 'Signature Plates',
      theme: 'serenade',
      imageSide: 'right',
      image: '/images/beetroot-dish.jpg',
      dishes: [
        {
          name: 'Beetroot Murgh Tikka',
          price: '$24',
          ingredients: 'Chicken tikka, roasted beetroot, watermelon radish',
          story:
            'Char-grilled free-range chicken marinated in spiced yogurt, served over roasted beetroot purée and crisp radish.',
          dietary: 'Gluten-Free · 420 kcal',
          isVeg: false,
        },
        {
          name: 'Tandoori Broccoli',
          price: '$16',
          ingredients: 'Cheese & cashew marinade, chaat masala',
          story: 'Tender florets glazed in aged cheddar, roasted cashew cream, and smoky tandoor char.',
          dietary: 'Vegetarian · 310 kcal',
          isVeg: true,
        },
        {
          name: 'Lamb Seekh Kebab',
          price: '$22',
          ingredients: 'Minced lamb, mint chutney, pickled onion',
          story: 'Hand-minced spiced lamb skewers roasted over live coals with bright garden mint.',
          dietary: 'Gluten-Free · 480 kcal',
          isVeg: false,
        },
        {
          name: 'Paneer Tikka Shashlik',
          price: '$18',
          ingredients: 'Paneer, peppers, onion, ajwain',
          story: 'House-pressed cottage cheese skewered with charred bell peppers and carom seed.',
          dietary: 'Vegetarian · 390 kcal',
          isVeg: true,
        },
      ],
    },
    {
      id: 'curries',
      title: 'Curries',
      theme: 'serenade',
      imageSide: 'left',
      image: '/images/curry-bowl.webp',
      dishes: [
        {
          name: 'Butter Chicken',
          price: '$23',
          ingredients: 'Tandoori chicken, tomato & butter makhani',
          story: 'Slow-simmered vine tomatoes, cultured butter, and dried fenugreek leaves.',
          dietary: 'Gluten-Free · 620 kcal',
          isVeg: false,
        },
        {
          name: 'Dal Makhani',
          price: '$17',
          ingredients: 'Black lentils, cooked overnight',
          story: 'Whole urad lentils simmered for 18 hours over dying embers with ginger and cream.',
          dietary: 'Vegetarian · Gluten-Free · 440 kcal',
          isVeg: true,
        },
        {
          name: 'Lamb Rogan Josh',
          price: '$26',
          ingredients: 'Kashmiri chilli, fennel, dry ginger',
          story: 'Braised lamb shoulder in an aromatic Kashmiri gravy tinted with ratan jot.',
          dietary: 'Gluten-Free · 590 kcal',
          isVeg: false,
        },
      ],
    },
    {
      id: 'biryani-rice',
      title: 'Biryani & Rice',
      theme: 'serenade',
      imageSide: 'right',
      image: '/images/biryani-dish.jpg',
      dishes: [
        {
          name: 'Hyderabadi Chicken Dum Biryani',
          price: '$25',
          ingredients: 'Aged basmati, saffron, egg, raita',
          story: 'Sealed in pastry and slow-steamed with caramelized onions, mint, and saffron milk.',
          dietary: '680 kcal',
          isVeg: false,
        },
        {
          name: 'Subz Dum Biryani',
          price: '$20',
          ingredients: 'Seasonal vegetables, saffron, mint',
          story: 'Layered market vegetables and fragrant basmati steamed with rose water and whole spices.',
          dietary: 'Vegetarian · 520 kcal',
          isVeg: true,
        },
      ],
    },
    {
      id: 'weekend-thali',
      title: 'Weekend Thali',
      theme: 'zest',
      imageSide: 'left',
      image: '/images/thali-plate.jpg',
      dishes: [
        {
          name: 'Samudhra Grand Vegetarian Thali',
          price: '$32',
          ingredients: 'Three curries, dal, jeera rice, naan, raita, papad, dessert',
          story: 'Our signature weekend platter bringing together regional vegetarian dishes on one brass thali.',
          dietary: 'Vegetarian · Sat & Sun · 1120 kcal',
          isVeg: true,
        },
        {
          name: 'Samudhra Royal Non-Veg Thali',
          price: '$38',
          ingredients: 'Butter chicken, lamb rogan josh, dal, rice, naan, raita, dessert',
          story: 'A feast of slow-cooked meats, tandoor breads, and comforting lentils.',
          dietary: 'Sat & Sun · 1340 kcal',
          isVeg: false,
        },
      ],
    },
    {
      id: 'from-the-bar',
      title: 'From the Bar',
      theme: 'heath',
      imageSide: 'right',
      image: '/images/cocktails-bar.jpg',
      dishes: [
        {
          name: 'Tamarind Mezcal Sour',
          price: '$17',
          ingredients: 'Mezcal, roasted tamarind, lime, smoked salt',
          story: 'Earthy agave meets tangy house tamarind reduction with a toasted cumin rim.',
          dietary: 'Signature Cocktail',
          isVeg: true,
        },
        {
          name: 'Cardamom Old Fashioned',
          price: '$18',
          ingredients: 'Bourbon, green cardamom, jaggery, bitters',
          story: 'Small-batch bourbon stirred over hand-cut ice with crushed cardamom and unrefined cane jaggery.',
          dietary: 'Signature Cocktail',
          isVeg: true,
        },
      ],
    },
  ],
};

const INITIAL_MENU_RESERVATION: MenuReservationContent = {
  heading: 'Reservation',
  ctaLabel: 'Book a table',
  ctaHref: 'https://www.sevenrooms.com/reservations/Samudhra',
};

export function toMenuHeroContent(content: Record<string, unknown>): MenuHeroContent {
  return { image: String(content.image ?? '') };
}

export function toMenuIntroContent(content: Record<string, unknown>): MenuIntroContent {
  return {
    eyebrow: String(content.eyebrow ?? ''),
    heading: String(content.heading ?? ''),
    description: String(content.description ?? ''),
    note: content.note !== undefined ? String(content.note) : INITIAL_MENU_INTRO.note,
  };
}

export function toMenuCategoriesContent(content: Record<string, unknown>): MenuCategoriesContent {
  const raw = Array.isArray(content.categories) ? content.categories : [];
  return {
    categories: raw.map((c) => {
      const cat = c as Record<string, unknown>;
      const theme = cat.theme === 'zest' || cat.theme === 'heath' ? cat.theme : 'serenade';
      const imageSide = cat.imageSide === 'left' ? 'left' : 'right';
      const dishesRaw = Array.isArray(cat.dishes) ? cat.dishes : [];
      return {
        id: String(cat.id ?? ''),
        title: String(cat.title ?? ''),
        theme,
        imageSide,
        image: String(cat.image ?? ''),
        dishes: dishesRaw.map((d) => {
          const dish = d as Record<string, unknown>;
          return {
            name: String(dish.name ?? ''),
            price: String(dish.price ?? ''),
            ingredients: String(dish.ingredients ?? ''),
            story: String(dish.story ?? ''),
            dietary: String(dish.dietary ?? ''),
            isVeg: Boolean(dish.isVeg),
            image: String(dish.image ?? ''),
            spiceLevel: String(dish.spiceLevel ?? ''),
            calories: String(dish.calories ?? ''),
            protein: String(dish.protein ?? ''),
            carbs: String(dish.carbs ?? ''),
            fat: String(dish.fat ?? ''),
            allergens: String(dish.allergens ?? ''),
          };
        }),
      };
    }),
  };
}

export function toMenuReservationContent(content: Record<string, unknown>): MenuReservationContent {
  return {
    heading: String(content.heading ?? ''),
    ctaLabel: String(content.ctaLabel ?? ''),
    ctaHref: String(content.ctaHref ?? 'https://www.sevenrooms.com/reservations/Samudhra'),
  };
}

/* ============================================================================
 * DINING PAGE TYPES & CONVERTERS
 * ============================================================================ */

export interface DiningHeroRoomPill {
  id: string;
  label: string;
}

export interface DiningHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  rooms: DiningHeroRoomPill[];
}

export interface DiningIntroContent {
  body: string;
  menuCtaLabel: string;
  menuCtaHref: string;
  tourCtaLabel: string;
}

export interface DiningPageRoomRow {
  id: string;
  title: string;
  meta: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageSide: 'left' | 'right';
}

export interface DiningRoomsContent {
  rooms: DiningPageRoomRow[];
}

export interface DiningRegularsContent {
  eyebrow: string;
  headingNormal: string;
  headingAccent: string;
  description: string;
  ctaLabel: string;
}

export interface DiningGalleryImage {
  src: string;
  alt: string;
}

export interface DiningGalleryContent {
  images: DiningGalleryImage[];
}

export interface DiningOpeningHour {
  day: string;
  hours: string;
}

export interface DiningContactContent {
  heading: string;
  locationsLabel: string;
  instagramUrl: string;
  facebookUrl: string;
  brandName: string;
  address: string;
  phone: string;
  inquiriesLabel: string;
  inquiriesHref: string;
  privateDiningLabel: string;
  hoursHeading: string;
  hours: DiningOpeningHour[];
  reserveCtaLabel: string;
  reserveCtaHref: string;
}

const INITIAL_DINING_HERO: DiningHeroContent = {
  eyebrow: 'Samudhra · Dining & Lounge',
  title: 'The Rooms',
  subtitle: 'Three rooms under one roof, each with a table waiting.',
  backgroundImage: '/images/bartender-mixing.jpg',
  rooms: [
    { id: 'dining-room', label: 'The Dining Room' },
    { id: 'the-lounge', label: 'The Lounge' },
    { id: 'private-dining', label: 'Private Dining' },
  ],
};

const INITIAL_DINING_INTRO: DiningIntroContent = {
  body: 'Samudhra is a contemporary Indian restaurant where each dish begins with the traditions, spices and regional flavours that shape Indian cooking, interpreted through a modern dining experience. Across New Jersey & New York, guests can take a seat in the dining room, settle into the lounge, or gather privately — familiar flavours brought into a refined setting, rooted in tradition and distinctly Samudhra.',
  menuCtaLabel: 'View Menus',
  menuCtaHref: '/menu',
  tourCtaLabel: 'Virtual Tour',
};

const INITIAL_DINING_ROOMS: DiningRoomsContent = {
  rooms: [
    {
      id: 'dining-room',
      title: 'The Dining Room',
      meta: 'MAIN ROOM · UP TO 60 GUESTS',
      description:
        'The main room, where the menu is served course by course and the evening unfolds at its own pace — familiar flavours in a refined setting.',
      ctaLabel: 'Request Dining Room',
      image: '/images/beetroot-dish.jpg',
      imageSide: 'left',
    },
    {
      id: 'the-lounge',
      title: 'The Lounge',
      meta: 'SEMI-PRIVATE · UP TO 30 GUESTS',
      description:
        'Cocktails and conversation, poured with the same care for spice and balance as the kitchen — an intimate room to linger before or after dinner.',
      ctaLabel: 'Request The Lounge',
      image: '/images/bartender-mixing.jpg',
      imageSide: 'right',
    },
    {
      id: 'private-dining',
      title: 'Private Dining',
      meta: 'PRIVATE · UP TO 40 GUESTS',
      description:
        'A room of your own for celebrations, family occasions and gatherings, with a menu shaped around your table and service paced to your evening.',
      ctaLabel: 'Request Private Dining',
      image: '/images/thali-plate.jpg',
      imageSide: 'left',
    },
  ],
};

const INITIAL_DINING_REGULARS: DiningRegularsContent = {
  eyebrow: 'Calling All',
  headingNormal: 'Samudhra',
  headingAccent: 'regulars',
  description:
    'Step into a world of good food and good company — sign up for kitchen updates, new menus, seasonal tables and events.',
  ctaLabel: 'Sign Up',
};

const INITIAL_DINING_GALLERY: DiningGalleryContent = {
  images: [
    { src: '/images/beetroot-dish.jpg', alt: 'Signature plated dish at Samudhra' },
    { src: '/images/cocktails-bar.jpg', alt: 'Craft cocktails at The Lounge' },
    { src: '/images/biryani-dish.jpg', alt: 'Hyderabadi dum biryani' },
    { src: '/images/bartender-mixing.jpg', alt: 'Bartender pouring signature cocktail' },
    { src: '/images/thali-plate.jpg', alt: 'Samudhra Weekend Thali' },
  ],
};

const INITIAL_DINING_CONTACT: DiningContactContent = {
  heading: 'Get in Touch',
  locationsLabel: 'New Jersey & New York',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
  brandName: 'Samudhra',
  address: '379 Thornall Street, Edison, NJ 08837',
  phone: '+1 (732) 548-1111',
  inquiriesLabel: 'For all inquiries',
  inquiriesHref: '/contact',
  privateDiningLabel: 'For private & group dining',
  hoursHeading: 'Opening Hours',
  hours: [
    { day: 'Monday', hours: '11:30 AM – 10:30 PM' },
    { day: 'Tuesday', hours: '11:30 AM – 10:30 PM' },
    { day: 'Wednesday', hours: '11:30 AM – 10:30 PM' },
    { day: 'Thursday', hours: '11:30 AM – 10:30 PM' },
    { day: 'Friday', hours: '11:30 AM – 11:00 PM' },
    { day: 'Saturday', hours: '12:00 PM – 11:00 PM' },
    { day: 'Sunday', hours: '12:00 PM – 10:30 PM' },
  ],
  reserveCtaLabel: 'Reservations',
  reserveCtaHref: 'https://www.sevenrooms.com/reservations/Samudhra',
};

export function toDiningHeroContent(content: Record<string, unknown>): DiningHeroContent {
  const roomsRaw = Array.isArray(content.rooms) ? content.rooms : [];
  return {
    eyebrow: String(content.eyebrow ?? ''),
    title: String(content.title ?? ''),
    subtitle: String(content.subtitle ?? ''),
    backgroundImage: String(content.backgroundImage ?? ''),
    rooms: roomsRaw.map((r) => {
      const row = r as Record<string, unknown>;
      return { id: String(row.id ?? ''), label: String(row.label ?? '') };
    }),
  };
}

export function toDiningIntroContent(content: Record<string, unknown>): DiningIntroContent {
  return {
    body: String(content.body ?? ''),
    menuCtaLabel: String(content.menuCtaLabel ?? ''),
    menuCtaHref: String(content.menuCtaHref ?? '/menu'),
    tourCtaLabel: String(content.tourCtaLabel ?? ''),
  };
}

export function toDiningRoomsContent(content: Record<string, unknown>): DiningRoomsContent {
  const raw = Array.isArray(content.rooms) ? content.rooms : [];
  return {
    rooms: raw.map((r) => {
      const row = r as Record<string, unknown>;
      return {
        id: String(row.id ?? ''),
        title: String(row.title ?? ''),
        meta: String(row.meta ?? ''),
        description: String(row.description ?? ''),
        ctaLabel: String(row.ctaLabel ?? ''),
        image: String(row.image ?? ''),
        imageSide: row.imageSide === 'right' ? 'right' : 'left',
      };
    }),
  };
}

export function toDiningRegularsContent(content: Record<string, unknown>): DiningRegularsContent {
  return {
    eyebrow: String(content.eyebrow ?? ''),
    headingNormal: String(content.headingNormal ?? ''),
    headingAccent: String(content.headingAccent ?? ''),
    description: String(content.description ?? ''),
    ctaLabel: String(content.ctaLabel ?? ''),
  };
}

export function toDiningGalleryContent(content: Record<string, unknown>): DiningGalleryContent {
  const raw = Array.isArray(content.images) ? content.images : [];
  return {
    images: raw.map((img) => {
      const row = img as Record<string, unknown>;
      return { src: String(row.src ?? ''), alt: String(row.alt ?? '') };
    }),
  };
}

export function toDiningContactContent(content: Record<string, unknown>): DiningContactContent {
  const rawHours = Array.isArray(content.hours) ? content.hours : [];
  return {
    heading: String(content.heading ?? ''),
    locationsLabel: String(content.locationsLabel ?? ''),
    instagramUrl: String(content.instagramUrl ?? ''),
    facebookUrl: String(content.facebookUrl ?? ''),
    brandName: String(content.brandName ?? ''),
    address: String(content.address ?? ''),
    phone: String(content.phone ?? ''),
    inquiriesLabel: String(content.inquiriesLabel ?? ''),
    inquiriesHref: String(content.inquiriesHref ?? '/contact'),
    privateDiningLabel: String(content.privateDiningLabel ?? ''),
    hoursHeading: String(content.hoursHeading ?? ''),
    hours: rawHours.map((h) => {
      const row = h as Record<string, unknown>;
      return { day: String(row.day ?? ''), hours: String(row.hours ?? '') };
    }),
    reserveCtaLabel: String(content.reserveCtaLabel ?? ''),
    reserveCtaHref: String(
      content.reserveCtaHref ?? 'https://www.sevenrooms.com/reservations/Samudhra',
    ),
  };
}

/* ============================================================================
 * CATERING PAGE TYPES & CONVERTERS
 * ============================================================================ */

export interface CateringSlideContent {
  title: string;
  subtitle: string;
  image: string;
}

export interface CateringHeroContent {
  eyebrow: string;
  titleNormal: string;
  titleAccent: string;
  subtitle: string;
  footerNote?: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  slides: CateringSlideContent[];
}

export interface CateringMarqueeImage {
  src: string;
  alt: string;
}

export interface CateringMarqueeContent {
  headingPrefix: string;
  headingAccent: string;
  headingSuffix: string;
  description: string;
  images: CateringMarqueeImage[];
}

export interface CateringInquiryContent {
  eyebrow: string;
  headingLine1: string;
  headingAccent: string;
  description: string;
  backgroundImage?: string;
  formEyebrow: string;
  formHeading: string;
  locations: string[];
  occasions: string[];
  submitLabel: string;
}

const INITIAL_CATERING_HERO: CateringHeroContent = {
  eyebrow: 'Samudhra · Catering & Events',
  titleNormal: 'Catering',
  titleAccent: '& Events',
  subtitle: 'Rooted in tradition. Served your way.',
  footerNote:
    'Every catering menu begins with the same kitchen — spices, slow cooking and generous plates — then shaped around your guests, your venue and your occasion.',
  primaryCtaLabel: 'Plan an Event',
  secondaryCtaLabel: 'View Catering Menu',
  secondaryCtaHref: '/menu',
  slides: [
    {
      title: 'Signature Plates',
      subtitle: 'Familiar flavours, refined for the table',
      image: '/images/beetroot-dish.jpg',
    },
    {
      title: 'Hyderabadi Biryani',
      subtitle: 'Aged basmati, saffron and slow-cooked aromatics',
      image: '/images/biryani-dish.jpg',
    },
    {
      title: 'Weekend Thali',
      subtitle: 'Many small bowls around one generous platter',
      image: '/images/thali-plate.jpg',
    },
    {
      title: 'Curries & Tandoor',
      subtitle: 'Rich gravies and live-fire classics for every guest',
      image: '/images/curry-bowl.webp',
    },
    {
      title: 'Craft Cocktails',
      subtitle: 'Spiced pours and zero-proof pairings from our bar',
      image: '/images/cocktails-bar.jpg',
    },
  ],
};

const INITIAL_CATERING_MARQUEE: CateringMarqueeContent = {
  headingPrefix: 'We bring',
  headingAccent: 'the table',
  headingSuffix: 'to you.',
  description:
    'From an intimate dinner at home to a full celebration, Samudhra brings the traditions, spices and regional flavours of Indian cooking to your occasion — at our rooms or yours.',
  images: [
    { src: '/images/cocktails-bar.jpg', alt: 'Signature cocktails for your event' },
    { src: '/images/bartender-mixing.jpg', alt: 'Private bar service' },
    { src: '/images/biryani-dish.jpg', alt: 'Catering biryani platter' },
    { src: '/images/beetroot-dish.jpg', alt: 'Plated starter dish' },
    { src: '/images/thali-plate.jpg', alt: 'Traditional thali feast' },
    { src: '/images/curry-bowl.webp', alt: 'Slow-cooked Indian curry' },
  ],
};

const INITIAL_CATERING_INQUIRY: CateringInquiryContent = {
  eyebrow: 'Event Inquiry',
  headingLine1: 'Plan your',
  headingAccent: 'event',
  description:
    'Whether it’s a quiet dinner for twelve or a gathering for many — share a few details and we’ll take care of the rest.',
  formEyebrow: 'Event Inquiry',
  formHeading: 'Tell us about your occasion',
  locations: ['New Jersey', 'New York'],
  occasions: [
    'Catering at your venue',
    'Private Dining Room',
    'Wedding & Sangeet',
    'Corporate Gathering',
    'Family Celebration',
  ],
  submitLabel: 'Send Inquiry',
};

export function toCateringHeroContent(content: Record<string, unknown>): CateringHeroContent {
  const slidesRaw = Array.isArray(content.slides) ? content.slides : [];
  return {
    eyebrow: String(content.eyebrow ?? ''),
    titleNormal: String(content.titleNormal ?? ''),
    titleAccent: String(content.titleAccent ?? ''),
    subtitle: String(content.subtitle ?? ''),
    footerNote:
      content.footerNote !== undefined
        ? String(content.footerNote)
        : INITIAL_CATERING_HERO.footerNote,
    primaryCtaLabel: String(content.primaryCtaLabel ?? ''),
    secondaryCtaLabel: String(content.secondaryCtaLabel ?? ''),
    secondaryCtaHref: String(content.secondaryCtaHref ?? '/menu'),
    slides: slidesRaw.map((s) => {
      const row = s as Record<string, unknown>;
      return {
        title: String(row.title ?? ''),
        subtitle: String(row.subtitle ?? ''),
        image: String(row.image ?? ''),
      };
    }),
  };
}

export function toCateringMarqueeContent(content: Record<string, unknown>): CateringMarqueeContent {
  const imagesRaw = Array.isArray(content.images) ? content.images : [];
  return {
    headingPrefix: String(content.headingPrefix ?? ''),
    headingAccent: String(content.headingAccent ?? ''),
    headingSuffix: String(content.headingSuffix ?? ''),
    description: String(content.description ?? ''),
    images: imagesRaw.map((img) => {
      const row = img as Record<string, unknown>;
      return { src: String(row.src ?? ''), alt: String(row.alt ?? '') };
    }),
  };
}

export function toCateringInquiryContent(content: Record<string, unknown>): CateringInquiryContent {
  const locsRaw = Array.isArray(content.locations) ? content.locations : [];
  const occasionsRaw = Array.isArray(content.occasions) ? content.occasions : [];
  return {
    eyebrow: String(content.eyebrow ?? ''),
    headingLine1: String(content.headingLine1 ?? ''),
    headingAccent: String(content.headingAccent ?? ''),
    description: String(content.description ?? ''),
    backgroundImage: String(content.backgroundImage ?? ''),
    formEyebrow: String(content.formEyebrow ?? ''),
    formHeading: String(content.formHeading ?? ''),
    locations: locsRaw.map((l) => String(l ?? '')),
    occasions: occasionsRaw.map((o) => String(o ?? '')),
    submitLabel: String(content.submitLabel ?? ''),
  };
}

/* ============================================================================
 * CONTACT PAGE TYPES & CONVERTERS
 * ============================================================================ */

export interface ContactHeroContent {
  headingLine1: string;
  headingLine2: string;
  description: string;
  submitLabel: string;
  image?: string;
}

export interface ContactPageLocation {
  num: string;
  name: string;
  address: string;
  phone: string;
  transit: string;
  directionsHref: string;
}

export interface ContactDirectionsContent {
  heading: string;
  mapCaption: string;
  locations: ContactPageLocation[];
  hoursHeading: string;
  hoursLines: string[];
}

export interface ContactTakeawayContent {
  headingLine1: string;
  headingLine2: string;
  description: string;
  hoursNote: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
}

const INITIAL_CONTACT_HERO: ContactHeroContent = {
  headingLine1: 'Contact us /',
  headingLine2: 'Make a reservation',
  description:
    'Planning a dinner, a celebration or just a question about the menu? Send us a note or request a table and we’ll get back to you within a day.',
  submitLabel: 'Send message',
};

const INITIAL_CONTACT_DIRECTIONS: ContactDirectionsContent = {
  heading: 'How to get here',
  mapCaption: 'Illustrative map — live map once addresses are supplied',
  locations: [
    {
      num: '01',
      name: 'New Jersey',
      address: '379 Thornall Street, Edison, NJ 08837',
      phone: '+1 (732) 548-1111',
      transit: 'Complimentary valet & adjacent parking deck',
      directionsHref: 'https://maps.google.com/?q=379+Thornall+Street+Edison+NJ+08837',
    },
    {
      num: '02',
      name: 'New York',
      address: '120 Lexington Avenue, New York, NY 10016',
      phone: '+1 (212) 686-2222',
      transit: '28th St Subway (6 line) · 2 min walk',
      directionsHref: 'https://maps.google.com/?q=120+Lexington+Avenue+New+York+NY+10016',
    },
  ],
  hoursHeading: 'Opening hours',
  hoursLines: [
    'Lunch: Mon–Fri, 11:30 AM – 2:30 PM',
    'Dinner: Mon–Sun, 5:00 PM – 10:30 PM',
    'Weekend Thali — Sat & Sun, 12:00 PM – 3:30 PM',
  ],
};

const INITIAL_CONTACT_TAKEAWAY: ContactTakeawayContent = {
  headingLine1: 'Takeaway &',
  headingLine2: 'order online',
  description:
    'Biryani, curries and fresh bread from the tandoor — packed to travel and ready to collect from either location.',
  hoursNote: 'Pickup & local delivery daily during kitchen hours',
  primaryCtaLabel: 'Order online',
  primaryCtaHref: '/menu',
  secondaryCtaLabel: 'Catering & events',
  secondaryCtaHref: '/catering',
  image: '/images/biryani-dish.jpg',
};

export function toContactHeroContent(content: Record<string, unknown>): ContactHeroContent {
  return {
    headingLine1: String(content.headingLine1 ?? ''),
    headingLine2: String(content.headingLine2 ?? ''),
    description: String(content.description ?? ''),
    submitLabel: String(content.submitLabel ?? ''),
    image: String(content.image ?? ''),
  };
}

export function toContactDirectionsContent(
  content: Record<string, unknown>,
): ContactDirectionsContent {
  const locsRaw = Array.isArray(content.locations) ? content.locations : [];
  const hoursRaw = Array.isArray(content.hoursLines) ? content.hoursLines : [];
  return {
    heading: String(content.heading ?? ''),
    mapCaption: String(content.mapCaption ?? ''),
    locations: locsRaw.map((l) => {
      const row = l as Record<string, unknown>;
      return {
        num: String(row.num ?? ''),
        name: String(row.name ?? ''),
        address: String(row.address ?? ''),
        phone: String(row.phone ?? ''),
        transit: String(row.transit ?? ''),
        directionsHref: String(row.directionsHref ?? ''),
      };
    }),
    hoursHeading: String(content.hoursHeading ?? ''),
    hoursLines: hoursRaw.map((h) => String(h ?? '')),
  };
}

export function toContactTakeawayContent(content: Record<string, unknown>): ContactTakeawayContent {
  return {
    headingLine1: String(content.headingLine1 ?? ''),
    headingLine2: String(content.headingLine2 ?? ''),
    description: String(content.description ?? ''),
    hoursNote: String(content.hoursNote ?? ''),
    primaryCtaLabel: String(content.primaryCtaLabel ?? ''),
    primaryCtaHref: String(content.primaryCtaHref ?? ''),
    secondaryCtaLabel: String(content.secondaryCtaLabel ?? ''),
    secondaryCtaHref: String(content.secondaryCtaHref ?? '/catering'),
    image: String(content.image ?? ''),
  };
}

/* ============================================================================
 * GENERIC PAGE SEEDING
 * ============================================================================ */

interface SeedSectionDef {
  readonly key: string;
  readonly kind: string;
  readonly label: string;
  readonly position: number;
  readonly content: unknown;
}

const PAGE_SEEDS: Record<
  string,
  { title: string; position: number; sections: readonly SeedSectionDef[] }
> = {
  about: {
    title: 'About',
    position: 2,
    sections: [
      { key: 'about-hero', kind: 'aboutHero', label: 'Hero Banner', position: 1, content: INITIAL_ABOUT_HERO },
      { key: 'about-story', kind: 'aboutStory', label: 'Bringing the Flavours & At a Glance', position: 2, content: INITIAL_ABOUT_STORY },
      { key: 'about-team', kind: 'aboutTeam', label: 'Meet Our Team', position: 3, content: INITIAL_ABOUT_TEAM },
      { key: 'about-ready', kind: 'aboutReady', label: 'Everything Is Ready CTA', position: 4, content: INITIAL_ABOUT_READY },
      { key: 'about-faq', kind: 'aboutFaq', label: 'Frequently Asked Questions', position: 5, content: INITIAL_ABOUT_FAQ },
    ],
  },
  menu: {
    title: 'Menu',
    position: 3,
    sections: [
      { key: 'menu-hero', kind: 'menuHero', label: 'Hero Banner Image', position: 1, content: INITIAL_MENU_HERO },
      { key: 'menu-intro', kind: 'menuIntro', label: 'The Menu Intro', position: 2, content: INITIAL_MENU_INTRO },
      { key: 'menu-categories', kind: 'menuCategories', label: 'Menu Categories & Dishes', position: 3, content: INITIAL_MENU_CATEGORIES },
      { key: 'menu-reservation', kind: 'menuReservation', label: 'Bottom Reservation Bar', position: 4, content: INITIAL_MENU_RESERVATION },
    ],
  },
  dining: {
    title: 'Dining & Lounge',
    position: 4,
    sections: [
      { key: 'dining-hero', kind: 'diningHero', label: 'Hero Banner', position: 1, content: INITIAL_DINING_HERO },
      { key: 'dining-intro', kind: 'diningIntro', label: 'Intro Saffron Banner', position: 2, content: INITIAL_DINING_INTRO },
      { key: 'dining-rooms', kind: 'diningRooms', label: 'Room Showcases', position: 3, content: INITIAL_DINING_ROOMS },
      { key: 'dining-regulars', kind: 'diningRegulars', label: 'Calling All Samudhra Regulars', position: 4, content: INITIAL_DINING_REGULARS },
      { key: 'dining-gallery', kind: 'diningGallery', label: 'Photo Gallery Carousel', position: 5, content: INITIAL_DINING_GALLERY },
      { key: 'dining-contact', kind: 'diningContact', label: 'Get in Touch & Opening Hours', position: 6, content: INITIAL_DINING_CONTACT },
    ],
  },
  catering: {
    title: 'Catering & Events',
    position: 5,
    sections: [
      { key: 'catering-hero', kind: 'cateringHero', label: 'Hero & Circle Arc Slider', position: 1, content: INITIAL_CATERING_HERO },
      { key: 'catering-marquee', kind: 'cateringMarquee', label: 'We Bring the Table + Marquee', position: 2, content: INITIAL_CATERING_MARQUEE },
      { key: 'catering-inquiry', kind: 'cateringInquiry', label: 'Plan Your Event Form', position: 3, content: INITIAL_CATERING_INQUIRY },
    ],
  },
  contact: {
    title: 'Contact',
    position: 6,
    sections: [
      { key: 'contact-hero', kind: 'contactHero', label: 'Contact Us / Reservation Form', position: 1, content: INITIAL_CONTACT_HERO },
      { key: 'contact-directions', kind: 'contactDirections', label: 'How to Get Here & Locations', position: 2, content: INITIAL_CONTACT_DIRECTIONS },
      { key: 'contact-takeaway', kind: 'contactTakeaway', label: 'Takeaway & Order Online', position: 3, content: INITIAL_CONTACT_TAKEAWAY },
    ],
  },
};

export async function ensurePageBySlug(slug: string): Promise<void> {
  const seed = PAGE_SEEDS[slug];
  if (!seed) return;

  const db = supabaseAdmin();
  const { data: existingPage } = await db
    .from('pages')
    .select('id, is_published')
    .eq('slug', slug)
    .maybeSingle();

  let pageId = existingPage?.id;
  if (!pageId) {
    const { data: created, error } = await db
      .from('pages')
      .insert({ slug, title: seed.title, is_published: true, position: seed.position })
      .select('id')
      .single();
    if (error || !created) return;
    pageId = created.id;
  } else if (existingPage && !existingPage.is_published) {
    await db.from('pages').update({ is_published: true }).eq('id', pageId);
  }

  const { data: existingSections } = await db
    .from('page_sections')
    .select('key')
    .eq('page_id', pageId);
  const existingKeys = new Set((existingSections ?? []).map((s) => s.key));

  const missing = seed.sections
    .filter((s) => !existingKeys.has(s.key))
    .map((s) => ({
      page_id: pageId,
      key: s.key,
      kind: s.kind,
      label: s.label,
      position: s.position,
      is_visible: true,
      content: s.content,
    }));

  if (missing.length > 0) {
    await db.from('page_sections').insert(missing);
  }
}

export async function ensureAboutPage(): Promise<void> {
  await ensurePageBySlug('about');
}

export async function ensureAllPages(): Promise<void> {
  await Promise.all(Object.keys(PAGE_SEEDS).map((slug) => ensurePageBySlug(slug)));
}

export async function listPages(): Promise<PageSummary[]> {
  await ensureAllPages();
  const db = supabaseAdmin();

  const [{ data: pages, error: pagesError }, { data: sections, error: sectionsError }] =
    await Promise.all([
      db.from('pages').select('id, slug, title, is_published').order('position'),
      db.from('page_sections').select('page_id, kind, key'),
    ]);

  if (pagesError) throw pagesError;
  if (sectionsError) throw sectionsError;

  const counts = new Map<string, number>();
  for (const row of sections ?? []) {
    if (row.kind === 'header' || row.kind === 'footer' || row.key === 'header' || row.key === 'footer') {
      continue;
    }
    counts.set(row.page_id, (counts.get(row.page_id) ?? 0) + 1);
  }

  return (pages ?? []).map((page) => ({
    id: page.id,
    slug: page.slug,
    title: page.title,
    isPublished: page.is_published,
    sectionCount: counts.get(page.id) ?? 0,
  }));
}

export async function getPublicPageSeo(
  slug: string,
): Promise<{ seoTitle: string; seoDescription: string }> {
  const { data, error } = await supabasePublic()
    .from('pages')
    .select('seo_title, seo_description')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error(`[pages] getPublicPageSeo failed for "${slug}":`, error);
  }

  return {
    seoTitle: (data?.seo_title as string | null) ?? '',
    seoDescription: (data?.seo_description as string | null) ?? '',
  };
}

export async function getPageWithSections(
  id: string,
): Promise<{ id: string; slug: string; title: string; seoTitle: string; seoDescription: string; sections: PageSection[] } | null> {
  const db = supabaseAdmin();

  const { data: page, error: pageError } = await db
    .from('pages')
    .select('id, slug, title, seo_title, seo_description')
    .eq('id', id)
    .maybeSingle();
  if (pageError) throw pageError;
  if (!page) return null;

  const { data: rows, error: sectionsError } = await db
    .from('page_sections')
    .select('id, page_id, key, kind, label, position, is_visible, content')
    .eq('page_id', id)
    .order('position');
  if (sectionsError) throw sectionsError;

  return {
    ...page,
    seoTitle: (page.seo_title as string | null) ?? '',
    seoDescription: (page.seo_description as string | null) ?? '',
    sections: (rows ?? [])
      .filter(
        (row) =>
          row.kind !== 'header' &&
          row.kind !== 'footer' &&
          row.key !== 'header' &&
          row.key !== 'footer',
      )
      .map((row) => ({
        id: row.id,
        pageId: row.page_id,
        key: row.key,
        kind: row.kind,
        label: row.label,
        position: row.position,
        isVisible: row.is_visible,
        content: row.content as Record<string, unknown>,
      })),
  };
}

/** Public (anon client) read of one section's content by page slug + section key. */
export async function getPublicSectionContent(
  pageSlug: string,
  sectionKey: string,
): Promise<Record<string, unknown> | null> {
  const db = supabasePublic();

  const { data: page, error: pageError } = await db
    .from('pages')
    .select('id')
    .eq('slug', pageSlug)
    .eq('is_published', true)
    .maybeSingle();
  if (pageError || !page) {
    if (pageError) console.error(`[pages] failed to read page "${pageSlug}":`, pageError);
    return null;
  }

  const { data: section, error: sectionError } = await db
    .from('page_sections')
    .select('content')
    .eq('page_id', page.id)
    .eq('key', sectionKey)
    .eq('is_visible', true)
    .maybeSingle();
  if (sectionError) {
    console.error(`[pages] failed to read section "${sectionKey}":`, sectionError);
    return null;
  }

  return (section?.content as Record<string, unknown>) ?? null;
}

/** Public (anon client) read of all visible sections for a published page in 2 queries total. */
export async function getPublicPageSections(
  pageSlug: string,
): Promise<Record<string, Record<string, unknown>>> {
  const db = supabasePublic();

  const { data: page, error: pageError } = await db
    .from('pages')
    .select('id')
    .eq('slug', pageSlug)
    .eq('is_published', true)
    .maybeSingle();
  if (pageError || !page) {
    if (pageError) console.error(`[pages] failed to read page "${pageSlug}":`, pageError);
    return {};
  }

  const { data: rows, error: sectionsError } = await db
    .from('page_sections')
    .select('key, content')
    .eq('page_id', page.id)
    .eq('is_visible', true);
  if (sectionsError) {
    console.error(`[pages] failed to read sections for "${pageSlug}":`, sectionsError);
    return {};
  }

  const map: Record<string, Record<string, unknown>> = {};
  for (const row of rows ?? []) {
    map[row.key] = (row.content as Record<string, unknown>) ?? {};
  }
  return map;
}
