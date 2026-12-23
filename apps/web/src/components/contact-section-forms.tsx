'use client';

import { CustomizeTextField } from '@/components/customize-text-field';
import { MediaPicker } from '@/components/media-picker';
import { SectionSaveBar, useSectionFormState } from '@/components/section-save-bar';
import type { MediaItem } from '@/lib/media';
import type {
  ContactDirectionsContent,
  ContactHeroContent,
  ContactPageLocation,
  ContactTakeawayContent,
} from '@/lib/pages';

export function ContactHeroForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: ContactHeroContent;
  media: MediaItem[];
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-5 sm:flex-row">
        <MediaPicker
          value={(draft.image ?? '').startsWith('http') ? draft.image! : null}
          media={media}
          onChange={(v) => setField('image', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomizeTextField
            label="Heading Line 1"
            value={draft.headingLine1}
            onChange={(v) => setField('headingLine1', v)}
          />
          <CustomizeTextField
            label="Heading Line 2"
            value={draft.headingLine2}
            onChange={(v) => setField('headingLine2', v)}
          />
        </div>
        <CustomizeTextField
          label="Description"
          value={draft.description}
          multiline
          onChange={(v) => setField('description', v)}
        />
        <CustomizeTextField
          label="Submit Button Label"
          value={draft.submitLabel}
          onChange={(v) => setField('submitLabel', v)}
        />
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

export function ContactDirectionsForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: ContactDirectionsContent;
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setLoc(idx: number, patch: Partial<ContactPageLocation>) {
    setDraft((prev) => ({
      ...prev,
      locations: prev.locations.map((l, i) => (i === idx ? { ...l, ...patch } : l)),
    }));
  }

  function addLoc() {
    setDraft((prev) => ({
      ...prev,
      locations: [
        ...prev.locations,
        {
          num: String(prev.locations.length + 1).padStart(2, '0'),
          name: '',
          address: '',
          phone: '',
          transit: '',
          directionsHref: '',
        },
      ],
    }));
  }

  function removeLoc(idx: number) {
    setDraft((prev) => ({ ...prev, locations: prev.locations.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="pb-24">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CustomizeTextField
          label="Heading"
          value={draft.heading}
          onChange={(v) => setField('heading', v)}
        />
        <CustomizeTextField
          label="Map Caption"
          value={draft.mapCaption}
          onChange={(v) => setField('mapCaption', v)}
        />
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Locations ({draft.locations.length})
          </span>
          <button
            type="button"
            onClick={addLoc}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
          >
            + Add location
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {draft.locations.map((loc, idx) => (
            <div key={idx} className="rounded-[3px] border border-heath/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                  Location {idx + 1}
                </span>
                {draft.locations.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeLoc(idx)}
                    className="text-xs font-medium text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <CustomizeTextField
                  label="Number"
                  value={loc.num}
                  onChange={(v) => setLoc(idx, { num: v })}
                />
                <CustomizeTextField
                  label="Name"
                  value={loc.name}
                  onChange={(v) => setLoc(idx, { name: v })}
                />
                <CustomizeTextField
                  label="Address"
                  value={loc.address}
                  onChange={(v) => setLoc(idx, { address: v })}
                />
                <CustomizeTextField
                  label="Phone"
                  value={loc.phone}
                  onChange={(v) => setLoc(idx, { phone: v })}
                />
                <CustomizeTextField
                  label="Transit / Parking"
                  value={loc.transit}
                  onChange={(v) => setLoc(idx, { transit: v })}
                />
                <CustomizeTextField
                  label="Directions URL"
                  value={loc.directionsHref}
                  onChange={(v) => setLoc(idx, { directionsHref: v })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <CustomizeTextField
          label="Opening Hours Heading"
          value={draft.hoursHeading}
          onChange={(v) => setField('hoursHeading', v)}
        />
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
              Opening Hours Lines ({draft.hoursLines.length})
            </span>
            <button
              type="button"
              onClick={() => setDraft((p) => ({ ...p, hoursLines: [...p.hoursLines, ''] }))}
              className="rounded-full border border-heath/30 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-heath uppercase hover:bg-heath hover:text-serenade"
            >
              + Add line
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {draft.hoursLines.map((line, idx) => (
              <div key={idx} className="flex items-end gap-2">
                <div className="flex-1">
                  <CustomizeTextField
                    label={`Line ${idx + 1}`}
                    value={line}
                    onChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        hoursLines: p.hoursLines.map((l, i) => (i === idx ? v : l)),
                      }))
                    }
                  />
                </div>
                {draft.hoursLines.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        hoursLines: p.hoursLines.filter((_, i) => i !== idx),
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

export function ContactTakeawayForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: ContactTakeawayContent;
  media: MediaItem[];
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-5 sm:flex-row">
        <MediaPicker
          value={draft.image.startsWith('http') ? draft.image : null}
          media={media}
          onChange={(v) => setField('image', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomizeTextField
              label="Heading Line 1"
              value={draft.headingLine1}
              onChange={(v) => setField('headingLine1', v)}
            />
            <CustomizeTextField
              label="Heading Line 2"
              value={draft.headingLine2}
              onChange={(v) => setField('headingLine2', v)}
            />
          </div>
          <CustomizeTextField
            label="Description"
            value={draft.description}
            multiline
            onChange={(v) => setField('description', v)}
          />
          <CustomizeTextField
            label="Hours Note"
            value={draft.hoursNote}
            onChange={(v) => setField('hoursNote', v)}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomizeTextField
              label="Primary CTA Label"
              value={draft.primaryCtaLabel}
              onChange={(v) => setField('primaryCtaLabel', v)}
            />
            <CustomizeTextField
              label="Primary CTA Link"
              value={draft.primaryCtaHref}
              onChange={(v) => setField('primaryCtaHref', v)}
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
