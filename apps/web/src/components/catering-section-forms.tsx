'use client';

import { CustomizeTextField } from '@/components/customize-text-field';
import { MediaPicker } from '@/components/media-picker';
import { SectionSaveBar, useSectionFormState } from '@/components/section-save-bar';
import type { MediaItem } from '@/lib/media';
import type {
  CateringHeroContent,
  CateringInquiryContent,
  CateringMarqueeContent,
  CateringMarqueeImage,
  CateringSlideContent,
} from '@/lib/pages';

export function CateringHeroForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: CateringHeroContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setSlide(idx: number, patch: Partial<CateringSlideContent>) {
    setDraft((prev) => ({
      ...prev,
      slides: prev.slides.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  }

  function addSlide() {
    setDraft((prev) => ({
      ...prev,
      slides: [...prev.slides, { title: '', subtitle: '', image: '' }],
    }));
  }

  function removeSlide(idx: number) {
    setDraft((prev) => ({ ...prev, slides: prev.slides.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="pb-24">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CustomizeTextField
          label="Eyebrow"
          value={draft.eyebrow}
          onChange={(v) => setField('eyebrow', v)}
        />
        <CustomizeTextField
          label="Subtitle"
          value={draft.subtitle}
          onChange={(v) => setField('subtitle', v)}
        />
        <CustomizeTextField
          label="Title (Dark)"
          value={draft.titleNormal}
          onChange={(v) => setField('titleNormal', v)}
        />
        <CustomizeTextField
          label="Title (Gold Accent)"
          value={draft.titleAccent}
          onChange={(v) => setField('titleAccent', v)}
        />
        <CustomizeTextField
          label="Primary CTA Label"
          value={draft.primaryCtaLabel}
          onChange={(v) => setField('primaryCtaLabel', v)}
        />
        <CustomizeTextField
          label="Secondary CTA Label"
          value={draft.secondaryCtaLabel}
          onChange={(v) => setField('secondaryCtaLabel', v)}
        />
        <CustomizeTextField
          label="Secondary CTA Link"
          value={draft.secondaryCtaHref}
          onChange={(v) => setField('secondaryCtaHref', v)}
        />
        <div className="sm:col-span-2">
          <CustomizeTextField
            label="Bottom Burgundy Text"
            value={draft.footerNote ?? ''}
            onChange={(v) => setField('footerNote', v)}
            multiline
          />
        </div>
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Circle Arc Slides ({draft.slides.length})
          </span>
          <button
            type="button"
            onClick={addSlide}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
          >
            + Add slide
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {draft.slides.map((slide, idx) => (
            <div key={idx} className="rounded-[3px] border border-heath/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                  Slide {idx + 1}
                </span>
                {draft.slides.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    className="text-xs font-medium text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <MediaPicker
                  value={slide.image.startsWith('http') ? slide.image : null}
                  media={media}
                  onChange={(v) => setSlide(idx, { image: v })}
                />
                <div className="flex flex-1 flex-col gap-3">
                  <CustomizeTextField
                    label="Title"
                    value={slide.title}
                    onChange={(v) => setSlide(idx, { title: v })}
                  />
                  <CustomizeTextField
                    label="Subtitle"
                    value={slide.subtitle}
                    onChange={(v) => setSlide(idx, { subtitle: v })}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SectionSaveBar
        dirty={dirty}
        pending={pending}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />
    </div>
  );
}

export function CateringMarqueeForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: CateringMarqueeContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setImage(idx: number, patch: Partial<CateringMarqueeImage>) {
    setDraft((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => (i === idx ? { ...img, ...patch } : img)),
    }));
  }

  function addImage() {
    setDraft((prev) => ({ ...prev, images: [...prev.images, { src: '', alt: '' }] }));
  }

  function removeImage(idx: number) {
    setDraft((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CustomizeTextField
            label="Heading Prefix"
            value={draft.headingPrefix}
            onChange={(v) => setField('headingPrefix', v)}
          />
          <CustomizeTextField
            label="Heading Gold Accent"
            value={draft.headingAccent}
            onChange={(v) => setField('headingAccent', v)}
          />
          <CustomizeTextField
            label="Heading Suffix"
            value={draft.headingSuffix}
            onChange={(v) => setField('headingSuffix', v)}
          />
        </div>
        <CustomizeTextField
          label="Description"
          value={draft.description}
          multiline
          onChange={(v) => setField('description', v)}
        />
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Marquee Images ({draft.images.length})
          </span>
          <button
            type="button"
            onClick={addImage}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
          >
            + Add image
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {draft.images.map((img, idx) => (
            <div key={idx} className="rounded-[3px] border border-heath/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                  Image {idx + 1}
                </span>
                {draft.images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="text-xs font-medium text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <MediaPicker
                  value={img.src.startsWith('http') ? img.src : null}
                  media={media}
                  onChange={(v) => setImage(idx, { src: v })}
                />
                <div className="flex-1">
                  <CustomizeTextField
                    label="Alt Text"
                    value={img.alt}
                    onChange={(v) => setImage(idx, { alt: v })}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SectionSaveBar
        dirty={dirty}
        pending={pending}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />
    </div>
  );
}

export function CateringInquiryForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: CateringInquiryContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-5 sm:flex-row">
        <MediaPicker
          value={(draft.backgroundImage ?? '').startsWith('http') ? draft.backgroundImage! : null}
          media={media}
          onChange={(v) => setField('backgroundImage', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CustomizeTextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField('eyebrow', v)}
          />
          <CustomizeTextField
            label="Heading Line 1"
            value={draft.headingLine1}
            onChange={(v) => setField('headingLine1', v)}
          />
          <CustomizeTextField
            label="Heading Accent"
            value={draft.headingAccent}
            onChange={(v) => setField('headingAccent', v)}
          />
        </div>
        <CustomizeTextField
          label="Description"
          value={draft.description}
          multiline
          onChange={(v) => setField('description', v)}
        />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CustomizeTextField
            label="Form Eyebrow"
            value={draft.formEyebrow}
            onChange={(v) => setField('formEyebrow', v)}
          />
          <CustomizeTextField
            label="Form Heading"
            value={draft.formHeading}
            onChange={(v) => setField('formHeading', v)}
          />
          <CustomizeTextField
            label="Submit Button Label"
            value={draft.submitLabel}
            onChange={(v) => setField('submitLabel', v)}
          />
        </div>

        {/* Locations Loop */}
        <div className="mt-4 border-t border-heath/15 pt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
              Locations ({draft.locations.length})
            </span>
            <button
              type="button"
              onClick={() => setDraft((p) => ({ ...p, locations: [...p.locations, ''] }))}
              className="rounded-full border border-heath/30 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-heath uppercase hover:bg-heath hover:text-serenade"
            >
              + Add location
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {draft.locations.map((loc, idx) => (
              <div key={idx} className="flex items-end gap-2">
                <div className="flex-1">
                  <CustomizeTextField
                    label={`Location ${idx + 1}`}
                    value={loc}
                    onChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        locations: p.locations.map((l, i) => (i === idx ? v : l)),
                      }))
                    }
                  />
                </div>
                {draft.locations.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        locations: p.locations.filter((_, i) => i !== idx),
                      }))
                    }
                    className="pb-2 text-xs font-medium text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Occasions Loop */}
        <div className="mt-2 border-t border-heath/15 pt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
              Occasion Options ({draft.occasions.length})
            </span>
            <button
              type="button"
              onClick={() => setDraft((p) => ({ ...p, occasions: [...p.occasions, ''] }))}
              className="rounded-full border border-heath/30 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-heath uppercase hover:bg-heath hover:text-serenade"
            >
              + Add occasion
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {draft.occasions.map((occ, idx) => (
              <div key={idx} className="flex items-end gap-2">
                <div className="flex-1">
                  <CustomizeTextField
                    label={`Occasion ${idx + 1}`}
                    value={occ}
                    onChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        occasions: p.occasions.map((o, i) => (i === idx ? v : o)),
                      }))
                    }
                  />
                </div>
                {draft.occasions.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        occasions: p.occasions.filter((_, i) => i !== idx),
                      }))
                    }
                    className="pb-2 text-xs font-medium text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionSaveBar
        dirty={dirty}
        pending={pending}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />
    </div>
  );
}
