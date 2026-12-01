'use client';

import { useMemo, useState, useTransition } from 'react';
import { updateSectionContent } from '@/app/admin/(protected)/pages/[id]/actions';
import { CustomizeTextField } from '@/components/customize-text-field';
import { MediaPicker } from '@/components/media-picker';
import { SectionSaveBar } from '@/components/section-save-bar';
import type { MediaItem } from '@/lib/media';
import type {
  AboutFaqContent,
  AboutFaqGroupContent,
  AboutFaqItemContent,
  AboutHeroContent,
  AboutReadyContent,
  AboutStatContent,
  AboutStoryContent,
  AboutTeamContent,
  AboutTeamMemberContent,
} from '@/lib/pages';

function useSectionFormState<T>(pageId: string, sectionId: string, initial: T) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);

  function setField<K extends keyof T>(key: K, value: T[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    startTransition(async () => {
      await updateSectionContent(sectionId, pageId, { ...(draft as Record<string, unknown>) });
      setSaved(draft);
    });
  }

  function handleDiscard() {
    setDraft(saved);
  }

  return { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard };
}

export function AboutHeroForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: AboutHeroContent;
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
          value={draft.backgroundImage.startsWith('http') ? draft.backgroundImage : null}
          media={media}
          onChange={(v) => setField('backgroundImage', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
          <CustomizeTextField
            label="Title"
            value={draft.title}
            onChange={(v) => setField('title', v)}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomizeTextField
              label="Breadcrumb Home Label"
              value={draft.homeLabel}
              onChange={(v) => setField('homeLabel', v)}
            />
            <CustomizeTextField
              label="Breadcrumb Current Label"
              value={draft.currentLabel}
              onChange={(v) => setField('currentLabel', v)}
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

export function AboutStoryForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: AboutStoryContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setStat(index: number, patch: Partial<AboutStatContent>) {
    setDraft((prev) => ({
      ...prev,
      stats: prev.stats.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  }

  function addStat() {
    setDraft((prev) => ({
      ...prev,
      stats: [...prev.stats, { value: '', accent: '', label: '' }],
    }));
  }

  function removeStat(index: number) {
    setDraft((prev) => ({
      ...prev,
      stats: prev.stats.filter((_, i) => i !== index),
    }));
  }

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-5 sm:flex-row">
        <MediaPicker
          value={draft.image.startsWith('http') ? draft.image : null}
          media={media}
          onChange={(v) => setField('image', v)}
        />
        <div className="flex flex-1 flex-col gap-4">
          <CustomizeTextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField('eyebrow', v)}
          />
          <CustomizeTextField
            label="Heading"
            value={draft.heading}
            onChange={(v) => setField('heading', v)}
          />
          <CustomizeTextField
            label="Story Body (separate paragraphs with a blank line)"
            value={draft.body}
            multiline
            onChange={(v) => setField('body', v)}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomizeTextField
              label="Reservation Label"
              value={draft.reservationLabel}
              onChange={(v) => setField('reservationLabel', v)}
            />
            <CustomizeTextField
              label="Phone"
              value={draft.phone}
              onChange={(v) => setField('phone', v)}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-heath/15 pt-6">
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomizeTextField
            label="Stats Eyebrow"
            value={draft.statsEyebrow}
            onChange={(v) => setField('statsEyebrow', v)}
          />
          <CustomizeTextField
            label="Stats Heading"
            value={draft.statsHeading}
            onChange={(v) => setField('statsHeading', v)}
          />
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Counters ({draft.stats.length})
          </span>
          <button
            type="button"
            onClick={addStat}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
          >
            + Add counter
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {draft.stats.map((stat, index) => (
            <div key={index} className="rounded-[3px] border border-heath/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                  Counter {index + 1}
                </span>
                {draft.stats.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeStat(index)}
                    className="text-xs font-medium tracking-[0.12em] text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-[1fr_90px] gap-3">
                  <CustomizeTextField
                    label="Value"
                    value={stat.value}
                    multiline
                    onChange={(v) => setStat(index, { value: v })}
                  />
                  <CustomizeTextField
                    label="Accent (+)"
                    value={stat.accent}
                    onChange={(v) => setStat(index, { accent: v })}
                  />
                </div>
                <CustomizeTextField
                  label="Label"
                  value={stat.label}
                  onChange={(v) => setStat(index, { label: v })}
                />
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

export function AboutTeamForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: AboutTeamContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setMember(index: number, patch: Partial<AboutTeamMemberContent>) {
    setDraft((prev) => ({
      ...prev,
      members: prev.members.map((m, i) => (i === index ? { ...m, ...patch } : m)),
    }));
  }

  function addMember() {
    setDraft((prev) => ({
      ...prev,
      members: [...prev.members, { name: '', role: '', image: '' }],
    }));
  }

  function removeMember(index: number) {
    setDraft((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }));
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
          label="Heading"
          value={draft.heading}
          onChange={(v) => setField('heading', v)}
        />
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            Team Members ({draft.members.length})
          </span>
          <button
            type="button"
            onClick={addMember}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
          >
            + Add member
          </button>
        </div>

        <div className="flex flex-col gap-5">
          {draft.members.map((member, index) => (
            <div key={index} className="rounded-[3px] border border-heath/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/50 uppercase">
                  Member {index + 1}
                </span>
                {draft.members.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeMember(index)}
                    className="text-xs font-medium tracking-[0.12em] text-korma uppercase hover:text-heath"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <MediaPicker
                  value={member.image.startsWith('http') ? member.image : null}
                  media={media}
                  onChange={(v) => setMember(index, { image: v })}
                />
                <div className="flex flex-1 flex-col gap-3">
                  <CustomizeTextField
                    label="Name"
                    value={member.name}
                    onChange={(v) => setMember(index, { name: v })}
                  />
                  <CustomizeTextField
                    label="Role"
                    value={member.role}
                    onChange={(v) => setMember(index, { role: v })}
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

export function AboutReadyForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: AboutReadyContent;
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
            label="Heading"
            value={draft.heading}
            onChange={(v) => setField('heading', v)}
          />
          <CustomizeTextField
            label="Description"
            value={draft.description}
            multiline
            onChange={(v) => setField('description', v)}
          />
          <CustomizeTextField
            label="Circle CTA Label"
            value={draft.ctaLabel}
            onChange={(v) => setField('ctaLabel', v)}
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

export function AboutFaqForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: AboutFaqContent;
}) {
  const { draft, setDraft, setField, dirty, pending, handleSave, handleDiscard } =
    useSectionFormState(pageId, sectionId, content);

  function setGroup(groupIdx: number, patch: Partial<AboutFaqGroupContent>) {
    setDraft((prev) => ({
      ...prev,
      groups: prev.groups.map((g, i) => (i === groupIdx ? { ...g, ...patch } : g)),
    }));
  }

  function addGroup() {
    setDraft((prev) => ({
      ...prev,
      groups: [...prev.groups, { title: '', items: [{ question: '', answer: '' }] }],
    }));
  }

  function removeGroup(groupIdx: number) {
    setDraft((prev) => ({
      ...prev,
      groups: prev.groups.filter((_, i) => i !== groupIdx),
    }));
  }

  function setFaqItem(groupIdx: number, itemIdx: number, patch: Partial<AboutFaqItemContent>) {
    setDraft((prev) => ({
      ...prev,
      groups: prev.groups.map((g, gi) =>
        gi === groupIdx
          ? { ...g, items: g.items.map((it, ii) => (ii === itemIdx ? { ...it, ...patch } : it)) }
          : g,
      ),
    }));
  }

  function addFaqItem(groupIdx: number) {
    setDraft((prev) => ({
      ...prev,
      groups: prev.groups.map((g, gi) =>
        gi === groupIdx ? { ...g, items: [...g.items, { question: '', answer: '' }] } : g,
      ),
    }));
  }

  function removeFaqItem(groupIdx: number, itemIdx: number) {
    setDraft((prev) => ({
      ...prev,
      groups: prev.groups.map((g, gi) =>
        gi === groupIdx ? { ...g, items: g.items.filter((_, ii) => ii !== itemIdx) } : g,
      ),
    }));
  }

  return (
    <div className="pb-24">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomizeTextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField('eyebrow', v)}
          />
          <CustomizeTextField
            label="Heading"
            value={draft.heading}
            onChange={(v) => setField('heading', v)}
          />
        </div>
        <CustomizeTextField
          label="Description"
          value={draft.description}
          multiline
          onChange={(v) => setField('description', v)}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomizeTextField
            label="Email Label"
            value={draft.emailLabel}
            onChange={(v) => setField('emailLabel', v)}
          />
          <CustomizeTextField
            label="Email"
            value={draft.email}
            onChange={(v) => setField('email', v)}
          />
          <CustomizeTextField
            label="Phone Label"
            value={draft.phoneLabel}
            onChange={(v) => setField('phoneLabel', v)}
          />
          <CustomizeTextField
            label="Phone"
            value={draft.phone}
            onChange={(v) => setField('phone', v)}
          />
          <CustomizeTextField
            label="CTA Label"
            value={draft.ctaLabel}
            onChange={(v) => setField('ctaLabel', v)}
          />
          <CustomizeTextField
            label="CTA Link"
            value={draft.ctaHref}
            onChange={(v) => setField('ctaHref', v)}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-heath/15 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
            FAQ Groups ({draft.groups.length})
          </span>
          <button
            type="button"
            onClick={addGroup}
            className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
          >
            + Add group
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {draft.groups.map((group, groupIdx) => (
            <div key={groupIdx} className="rounded-[3px] border border-heath/20 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-heath/55 uppercase">
                  Group {groupIdx + 1}
                </span>
                {draft.groups.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeGroup(groupIdx)}
                    className="text-xs font-medium tracking-[0.12em] text-korma uppercase hover:text-heath"
                  >
                    Remove group
                  </button>
                ) : null}
              </div>

              <CustomizeTextField
                label="Group Title"
                value={group.title}
                onChange={(v) => setGroup(groupIdx, { title: v })}
              />

              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.16em] text-heath/55 uppercase">
                    Questions ({group.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addFaqItem(groupIdx)}
                    className="rounded-full border border-heath/25 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-heath uppercase hover:bg-heath hover:text-serenade"
                  >
                    + Add question
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {group.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="rounded-[3px] border border-heath/15 bg-heath/[0.02] p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-heath/50 uppercase">
                          Q{itemIdx + 1}
                        </span>
                        {group.items.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeFaqItem(groupIdx, itemIdx)}
                            className="text-[11px] font-medium text-korma uppercase hover:text-heath"
                          >
                            Remove
                          </button>
                        ) : null}
                      </div>
                      <div className="flex flex-col gap-2.5">
                        <CustomizeTextField
                          label="Question"
                          value={item.question}
                          onChange={(v) => setFaqItem(groupIdx, itemIdx, { question: v })}
                        />
                        <CustomizeTextField
                          label="Answer"
                          value={item.answer}
                          multiline
                          onChange={(v) => setFaqItem(groupIdx, itemIdx, { answer: v })}
                        />
                      </div>
                    </div>
                  ))}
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
