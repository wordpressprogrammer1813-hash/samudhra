import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AboutFaqForm,
  AboutHeroForm,
  AboutReadyForm,
  AboutStoryForm,
  AboutTeamForm,
} from '@/components/about-section-forms';
import {
  CateringHeroForm,
  CateringInquiryForm,
  CateringMarqueeForm,
} from '@/components/catering-section-forms';
import { CateringEventsForm } from '@/components/catering-events-form';
import { ContactSectionForm } from '@/components/contact-section-form';
import {
  ContactDirectionsForm,
  ContactHeroForm,
  ContactTakeawayForm,
} from '@/components/contact-section-forms';
import { DiningLoungeForm } from '@/components/dining-lounge-form';
import {
  DiningContactForm,
  DiningGalleryForm,
  DiningHeroForm,
  DiningIntroForm,
  DiningRegularsForm,
  DiningRoomsForm,
} from '@/components/dining-section-forms';
import { HeroSectionForm } from '@/components/hero-section-form';
import { MenuShowcaseForm } from '@/components/menu-showcase-form';
import {
  MenuCategoriesForm,
  MenuHeroForm,
  MenuIntroForm,
  MenuReservationForm,
} from '@/components/menu-section-forms';
import { OurStoryForm } from '@/components/our-story-form';
import { PageSectionsAccordion, type SectionItem } from '@/components/page-sections-accordion';
import { PageSeoForm } from '@/components/page-seo-form';
import { WeekendThaliForm } from '@/components/weekend-thali-form';
import { listMedia } from '@/lib/media';
import {
  getPageWithSections,
  toAboutFaqContent,
  toAboutHeroContent,
  toAboutReadyContent,
  toAboutStoryContent,
  toAboutTeamContent,
  toCateringEventsContent,
  toCateringHeroContent,
  toCateringInquiryContent,
  toCateringMarqueeContent,
  toContactContent,
  toContactDirectionsContent,
  toContactHeroContent,
  toContactTakeawayContent,
  toDiningContactContent,
  toDiningGalleryContent,
  toDiningHeroContent,
  toDiningIntroContent,
  toDiningLoungeContent,
  toDiningRegularsContent,
  toDiningRoomsContent,
  toHeroContent,
  toMenuCategoriesContent,
  toMenuHeroContent,
  toMenuIntroContent,
  toMenuReservationContent,
  toMenuShowcaseContent,
  toOurStoryContent,
  toWeekendThaliContent,
} from '@/lib/pages';

export default async function AdminPageEditor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [page, media] = await Promise.all([getPageWithSections(id), listMedia()]);
  if (!page) notFound();

  const items: SectionItem[] = page.sections.map((section) => {
    if (section.kind === 'hero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <HeroSectionForm
            pageId={page.id}
            sectionId={section.id}
            content={toHeroContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'menuShowcase') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <MenuShowcaseForm
            pageId={page.id}
            sectionId={section.id}
            content={toMenuShowcaseContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'weekendThali') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <WeekendThaliForm
            pageId={page.id}
            sectionId={section.id}
            content={toWeekendThaliContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'diningLounge') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <DiningLoungeForm
            pageId={page.id}
            sectionId={section.id}
            content={toDiningLoungeContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'ourStory') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <OurStoryForm
            pageId={page.id}
            sectionId={section.id}
            content={toOurStoryContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'cateringEvents') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <CateringEventsForm
            pageId={page.id}
            sectionId={section.id}
            content={toCateringEventsContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'contactCta') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <ContactSectionForm
            pageId={page.id}
            sectionId={section.id}
            content={toContactContent(section.content)}
          />
        ),
      };
    }
    if (section.kind === 'aboutHero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <AboutHeroForm
            pageId={page.id}
            sectionId={section.id}
            content={toAboutHeroContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'aboutStory') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <AboutStoryForm
            pageId={page.id}
            sectionId={section.id}
            content={toAboutStoryContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'aboutTeam') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <AboutTeamForm
            pageId={page.id}
            sectionId={section.id}
            content={toAboutTeamContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'aboutReady') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <AboutReadyForm
            pageId={page.id}
            sectionId={section.id}
            content={toAboutReadyContent(section.content)}
            media={media}
          />
        ),
      };
    }
    if (section.kind === 'aboutFaq') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: (
          <AboutFaqForm
            pageId={page.id}
            sectionId={section.id}
            content={toAboutFaqContent(section.content)}
          />
        ),
      };
    }
    if (section.kind === 'menuHero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <MenuHeroForm pageId={page.id} sectionId={section.id} content={toMenuHeroContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'menuIntro') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <MenuIntroForm pageId={page.id} sectionId={section.id} content={toMenuIntroContent(section.content)} />,
      };
    }
    if (section.kind === 'menuCategories') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <MenuCategoriesForm pageId={page.id} sectionId={section.id} content={toMenuCategoriesContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'menuReservation') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <MenuReservationForm pageId={page.id} sectionId={section.id} content={toMenuReservationContent(section.content)} />,
      };
    }
    if (section.kind === 'diningHero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningHeroForm pageId={page.id} sectionId={section.id} content={toDiningHeroContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'diningIntro') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningIntroForm pageId={page.id} sectionId={section.id} content={toDiningIntroContent(section.content)} />,
      };
    }
    if (section.kind === 'diningRooms') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningRoomsForm pageId={page.id} sectionId={section.id} content={toDiningRoomsContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'diningRegulars') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningRegularsForm pageId={page.id} sectionId={section.id} content={toDiningRegularsContent(section.content)} />,
      };
    }
    if (section.kind === 'diningGallery') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningGalleryForm pageId={page.id} sectionId={section.id} content={toDiningGalleryContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'diningContact') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <DiningContactForm pageId={page.id} sectionId={section.id} content={toDiningContactContent(section.content)} />,
      };
    }
    if (section.kind === 'cateringHero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <CateringHeroForm pageId={page.id} sectionId={section.id} content={toCateringHeroContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'cateringMarquee') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <CateringMarqueeForm pageId={page.id} sectionId={section.id} content={toCateringMarqueeContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'cateringInquiry') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <CateringInquiryForm pageId={page.id} sectionId={section.id} content={toCateringInquiryContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'contactHero') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <ContactHeroForm pageId={page.id} sectionId={section.id} content={toContactHeroContent(section.content)} media={media} />,
      };
    }
    if (section.kind === 'contactDirections') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <ContactDirectionsForm pageId={page.id} sectionId={section.id} content={toContactDirectionsContent(section.content)} />,
      };
    }
    if (section.kind === 'contactTakeaway') {
      return {
        id: section.id,
        label: section.label,
        editable: true,
        form: <ContactTakeawayForm pageId={page.id} sectionId={section.id} content={toContactTakeawayContent(section.content)} media={media} />,
      };
    }
    return { id: section.id, label: section.label, editable: false, form: null };
  });

  return (
    <div>
      <Link href="/admin/pages" className="text-sm text-heath/60 hover:text-heath">
        ← Pages
      </Link>

      <h1 className="mt-2 mb-6 text-2xl font-semibold text-heath">{page.title}</h1>

      <PageSeoForm
        pageId={page.id}
        initialSeoTitle={page.seoTitle}
        initialSeoDescription={page.seoDescription}
      />

      <PageSectionsAccordion items={items} />
    </div>
  );
}
