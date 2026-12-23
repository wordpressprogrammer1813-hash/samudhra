'use client';

import { CustomizeTextField } from '@/components/customize-text-field';
import { MediaPicker } from '@/components/media-picker';
import { SectionSaveBar, useSectionFormState } from '@/components/section-save-bar';
import type { MediaItem } from '@/lib/media';
import type {
  DiningContactContent,
  DiningGalleryContent,
  DiningGalleryImage,
  DiningHeroContent,
  DiningHeroRoomPill,
  DiningIntroContent,
  DiningOpeningHour,
  DiningPageRoomRow,
  DiningRegularsContent,
  DiningRoomsContent,
} from '@/lib/pages';

export function DiningHeroForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: DiningHeroContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setRoom(idx: number, patch: Partial<DiningHeroRoomPill>) {
    setDraft((prev) => ({
      ...prev,
      rooms: prev.rooms.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
    }));
  }

  function addRoom() {
    setDraft((prev) => ({ ...prev, rooms: [...prev.rooms, { id: '', label: '' }] }));
  }

  function removeRoom(idx: number) {
    setDraft((prev) => ({ ...prev, rooms: prev.rooms.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-5 sm:flex-row">
        <MediaPicker
          value={draft.backgroundImage.startsWith('http') ? draft.backgroundImage : null}
          media={media}
          onChange={(v) => setField('backgroundImage', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
          <CustomizeTextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField('eyebrow', v)}
          />
          <CustomizeTextField
            label="Title"
            value={draft.title}
            onChange={(v) => setField('title', v)}
          />
          <CustomizeTextField
            label="Subtitle"
            value={draft.subtitle}
            onChange={(v) => setField('subtitle', v)}
          />
        </div>
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Room Jump Pills ({draft.rooms.length})
          </span>
          <button
            type="button"
            onClick={addRoom}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
          >
            + Add pill
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {draft.rooms.map((r, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-3 rounded-[3px] border border-heath/15 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <CustomizeTextField
                label="Target Section ID"
                value={r.id}
                onChange={(v) => setRoom(idx, { id: v })}
              />
              <CustomizeTextField
                label="Label"
                value={r.label}
                onChange={(v) => setRoom(idx, { label: v })}
              />
              {draft.rooms.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeRoom(idx)}
                  className="pb-2 text-xs font-medium text-korma uppercase hover:text-heath"
                >
                  Remove
                </button>
              ) : null}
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

export function DiningIntroForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: DiningIntroContent;
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-4">
        <CustomizeTextField
          label="Body"
          value={draft.body}
          multiline
          onChange={(v) => setField('body', v)}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CustomizeTextField
            label="Menu CTA Label"
            value={draft.menuCtaLabel}
            onChange={(v) => setField('menuCtaLabel', v)}
          />
          <CustomizeTextField
            label="Menu CTA Link"
            value={draft.menuCtaHref}
            onChange={(v) => setField('menuCtaHref', v)}
          />
          <CustomizeTextField
            label="Virtual Tour Button Label"
            value={draft.tourCtaLabel}
            onChange={(v) => setField('tourCtaLabel', v)}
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

export function DiningRoomsForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: DiningRoomsContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  function setRoom(idx: number, patch: Partial<DiningPageRoomRow>) {
    setDraft((prev) => ({
      ...prev,
      rooms: prev.rooms.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
    }));
  }

  function addRoom() {
    setDraft((prev) => ({
      ...prev,
      rooms: [
        ...prev.rooms,
        {
          id: `room-${prev.rooms.length + 1}`,
          title: '',
          meta: '',
          description: '',
          ctaLabel: '',
          image: '',
          imageSide: prev.rooms.length % 2 === 0 ? 'left' : 'right',
        },
      ],
    }));
  }

  function removeRoom(idx: number) {
    setDraft((prev) => ({ ...prev, rooms: prev.rooms.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="pb-24">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
          Rooms ({draft.rooms.length})
        </span>
        <button
          type="button"
          onClick={addRoom}
          className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
        >
          + Add room
        </button>
      </div>

      <div className="flex flex-col gap-5">
        {draft.rooms.map((room, idx) => (
          <div key={idx} className="rounded-[3px] border border-heath/15 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                Room {idx + 1}
              </span>
              {draft.rooms.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeRoom(idx)}
                  className="text-xs font-medium tracking-[0.12em] text-korma uppercase hover:text-heath"
                >
                  Remove
                </button>
              ) : null}
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <MediaPicker
                value={room.image.startsWith('http') ? room.image : null}
                media={media}
                onChange={(v) => setRoom(idx, { image: v })}
              />
              <div className="flex flex-1 flex-col gap-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <CustomizeTextField
                    label="Title"
                    value={room.title}
                    onChange={(v) => setRoom(idx, { title: v })}
                  />
                  <CustomizeTextField
                    label="Anchor ID"
                    value={room.id}
                    onChange={(v) => setRoom(idx, { id: v })}
                  />
                  <CustomizeTextField
                    label="Meta"
                    value={room.meta}
                    onChange={(v) => setRoom(idx, { meta: v })}
                  />
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium tracking-[0.18em] text-heath/60 uppercase">
                      Image Side
                    </span>
                    <select
                      value={room.imageSide}
                      onChange={(e) =>
                        setRoom(idx, { imageSide: e.target.value as 'left' | 'right' })
                      }
                      className="rounded-[3px] border border-heath/20 bg-serenade px-3 py-2 text-sm text-heath outline-none focus:border-zest"
                    >
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                    </select>
                  </label>
                </div>
                <CustomizeTextField
                  label="Description"
                  value={room.description}
                  multiline
                  onChange={(v) => setRoom(idx, { description: v })}
                />
                <CustomizeTextField
                  label="CTA Label"
                  value={room.ctaLabel}
                  onChange={(v) => setRoom(idx, { ctaLabel: v })}
                />
              </div>
            </div>
          </div>
        ))}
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

export function DiningRegularsForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: DiningRegularsContent;
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CustomizeTextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField('eyebrow', v)}
          />
          <CustomizeTextField
            label="Heading (Dark)"
            value={draft.headingNormal}
            onChange={(v) => setField('headingNormal', v)}
          />
          <CustomizeTextField
            label="Heading (Gold Accent)"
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
        <CustomizeTextField
          label="Button Label"
          value={draft.ctaLabel}
          onChange={(v) => setField('ctaLabel', v)}
        />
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

export function DiningGalleryForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: DiningGalleryContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  function setImage(idx: number, patch: Partial<DiningGalleryImage>) {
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
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
          Gallery Photos ({draft.images.length})
        </span>
        <button
          type="button"
          onClick={addImage}
          className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
        >
          + Add photo
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {draft.images.map((img, idx) => (
          <div key={idx} className="rounded-[3px] border border-heath/15 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                Photo {idx + 1}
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

      <SectionSaveBar
        dirty={dirty}
        pending={pending}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />
    </div>
  );
}

export function DiningContactForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: DiningContactContent;
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setHour(idx: number, patch: Partial<DiningOpeningHour>) {
    setDraft((prev) => ({
      ...prev,
      hours: prev.hours.map((h, i) => (i === idx ? { ...h, ...patch } : h)),
    }));
  }

  function addHour() {
    setDraft((prev) => ({ ...prev, hours: [...prev.hours, { day: '', hours: '' }] }));
  }

  function removeHour(idx: number) {
    setDraft((prev) => ({ ...prev, hours: prev.hours.filter((_, i) => i !== idx) }));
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
          label="Locations Label"
          value={draft.locationsLabel}
          onChange={(v) => setField('locationsLabel', v)}
        />
        <CustomizeTextField
          label="Instagram URL"
          value={draft.instagramUrl}
          onChange={(v) => setField('instagramUrl', v)}
        />
        <CustomizeTextField
          label="Facebook URL"
          value={draft.facebookUrl}
          onChange={(v) => setField('facebookUrl', v)}
        />
        <CustomizeTextField
          label="Brand Name"
          value={draft.brandName}
          onChange={(v) => setField('brandName', v)}
        />
        <CustomizeTextField
          label="Address"
          value={draft.address}
          onChange={(v) => setField('address', v)}
        />
        <CustomizeTextField
          label="Phone"
          value={draft.phone}
          onChange={(v) => setField('phone', v)}
        />
        <CustomizeTextField
          label="Inquiries Label"
          value={draft.inquiriesLabel}
          onChange={(v) => setField('inquiriesLabel', v)}
        />
        <CustomizeTextField
          label="Inquiries Link"
          value={draft.inquiriesHref}
          onChange={(v) => setField('inquiriesHref', v)}
        />
        <CustomizeTextField
          label="Private Dining Label"
          value={draft.privateDiningLabel}
          onChange={(v) => setField('privateDiningLabel', v)}
        />
        <CustomizeTextField
          label="Opening Hours Heading"
          value={draft.hoursHeading}
          onChange={(v) => setField('hoursHeading', v)}
        />
        <CustomizeTextField
          label="Reservations Button Label"
          value={draft.reserveCtaLabel}
          onChange={(v) => setField('reserveCtaLabel', v)}
        />
        <CustomizeTextField
          label="Reservations Button Link"
          value={draft.reserveCtaHref}
          onChange={(v) => setField('reserveCtaHref', v)}
        />
      </div>

      <div className="mt-6 border-t border-heath/15 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Opening Hours ({draft.hours.length})
          </span>
          <button
            type="button"
            onClick={addHour}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase hover:bg-heath hover:text-serenade"
          >
            + Add day
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {draft.hours.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 rounded-[3px] border border-heath/15 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
            >
              <CustomizeTextField
                label="Day"
                value={item.day}
                onChange={(v) => setHour(idx, { day: v })}
              />
              <CustomizeTextField
                label="Hours"
                value={item.hours}
                onChange={(v) => setHour(idx, { hours: v })}
              />
              {draft.hours.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeHour(idx)}
                  className="pb-2 text-xs font-medium text-korma uppercase hover:text-heath"
                >
                  Remove
                </button>
              ) : null}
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
