'use client';

import { useMemo, useState, useTransition } from 'react';
import { updateSectionContent } from '@/app/admin/(protected)/pages/[id]/actions';

/** Shared state hook for Superadmin section forms. */
export function useSectionFormState<T>(pageId: string, sectionId: string, initial: T) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);

  function setField<K extends keyof T>(key: K, value: T[K]) {
    setError(null);
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    setError(null);
    startTransition(async () => {
      try {
        await updateSectionContent(sectionId, pageId, { ...(draft as Record<string, unknown>) });
        setSaved(draft);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to save changes.');
      }
    });
  }

  function handleDiscard() {
    setError(null);
    setDraft(saved);
  }

  return { draft, setDraft, setField, dirty, pending, error, handleSave, handleDiscard };
}

/** Shared sticky bottom bar for Superadmin section editors. */
export function SectionSaveBar({
  dirty,
  pending,
  error,
  onDiscard,
  onSave,
}: {
  dirty: boolean;
  pending: boolean;
  error?: string | null;
  onDiscard: () => void;
  onSave: () => void;
}) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-heath/15 bg-serenade px-6 py-4 shadow-[0_-10px_30px_-15px_rgba(29,5,6,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:left-64 sm:px-10 ${
        dirty || error ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <p className={`text-sm ${error ? 'font-medium text-red-700' : 'text-heath/70'}`}>
        {error ?? 'You have unsaved changes.'}
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onDiscard}
          disabled={pending}
          className="rounded-full border border-heath/30 px-5 py-2 text-xs font-medium tracking-[0.2em] text-heath uppercase hover:bg-heath/5 disabled:opacity-60"
        >
          Discard
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={pending}
          className="rounded-full border border-heath bg-heath px-5 py-2 text-xs font-medium tracking-[0.2em] text-serenade uppercase transition-colors duration-300 hover:bg-zest hover:text-heath disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}
