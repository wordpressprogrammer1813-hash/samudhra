'use client';

import { useMemo, useState, useTransition } from 'react';
import { updatePageSeo } from '@/app/admin/(protected)/pages/[id]/actions';

export function PageSeoForm({
  pageId,
  initialSeoTitle,
  initialSeoDescription,
}: {
  pageId: string;
  initialSeoTitle: string;
  initialSeoDescription: string;
}) {
  const [saved, setSaved] = useState({ seoTitle: initialSeoTitle, seoDescription: initialSeoDescription });
  const [draft, setDraft] = useState({ seoTitle: initialSeoTitle, seoDescription: initialSeoDescription });
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);

  function handleSave() {
    startTransition(async () => {
      await updatePageSeo(pageId, draft.seoTitle, draft.seoDescription);
      setSaved(draft);
    });
  }

  const titleLen = draft.seoTitle.length;
  const descLen = draft.seoDescription.length;

  return (
    <div className="mb-8 rounded-[3px] border border-heath/20 bg-heath/5 p-5">
      <h2 className="mb-4 text-xs font-semibold tracking-[0.2em] text-heath/60 uppercase">
        SEO — Search Engine Listing
      </h2>

      <div className="flex flex-col gap-4">
        <label className="block">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
              SEO Title
            </span>
            <span className={`text-xs ${titleLen > 60 ? 'text-red-600' : 'text-heath/40'}`}>
              {titleLen}/60
            </span>
          </div>
          <input
            value={draft.seoTitle}
            maxLength={80}
            placeholder="Leave empty to use the page default"
            onChange={(e) => setDraft((prev) => ({ ...prev, seoTitle: e.target.value }))}
            className="w-full rounded-[3px] border border-heath/30 bg-transparent px-3 py-2 text-sm text-heath outline-none focus-visible:border-heath placeholder:text-heath/30"
          />
          <p className="mt-1 text-xs text-heath/40">Shown as the browser tab title and in Google results. Aim for under 60 characters.</p>
        </label>

        <label className="block">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
              Meta Description
            </span>
            <span className={`text-xs ${descLen > 160 ? 'text-red-600' : 'text-heath/40'}`}>
              {descLen}/160
            </span>
          </div>
          <textarea
            value={draft.seoDescription}
            rows={3}
            maxLength={200}
            placeholder="Leave empty to use the page default"
            onChange={(e) => setDraft((prev) => ({ ...prev, seoDescription: e.target.value }))}
            className="w-full rounded-[3px] border border-heath/30 bg-transparent px-3 py-2 text-sm text-heath outline-none focus-visible:border-heath placeholder:text-heath/30"
          />
          <p className="mt-1 text-xs text-heath/40">Shown under the title in Google results. Aim for under 160 characters.</p>
        </label>
      </div>

      {dirty && (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-heath/20 bg-serenade px-6 py-4 shadow-lg">
          <span className="text-sm text-heath/60">Unsaved SEO changes</span>
          <button
            onClick={handleSave}
            disabled={pending}
            className="rounded-[999px] bg-heath px-5 py-2 text-xs font-medium tracking-[0.15em] text-serenade uppercase disabled:opacity-50"
          >
            {pending ? 'Saving…' : 'Save SEO'}
          </button>
        </div>
      )}
    </div>
  );
}
