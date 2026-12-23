'use client';

import { CustomizeTextField } from '@/components/customize-text-field';
import { MediaPicker } from '@/components/media-picker';
import { SectionSaveBar, useSectionFormState } from '@/components/section-save-bar';
import type { MediaItem } from '@/lib/media';
import type {
  MenuCategoriesContent,
  MenuCategoryContent,
  MenuDishContent,
  MenuHeroContent,
  MenuIntroContent,
  MenuReservationContent,
} from '@/lib/pages';

export function MenuHeroForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: MenuHeroContent;
  media: MediaItem[];
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <MediaPicker
        value={draft.image.startsWith('http') ? draft.image : null}
        media={media}
        onChange={(v) => setField('image', v)}
      />
      <SectionSaveBar
        dirty={dirty}
        pending={pending}
        onDiscard={handleDiscard}
        onSave={handleSave}
      />
    </div>
  );
}

export function MenuIntroForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: MenuIntroContent;
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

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
        <CustomizeTextField
          label="Bottom Note (below category pills)"
          value={draft.note ?? ''}
          onChange={(v) => setField('note', v)}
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

export function MenuCategoriesForm({
  pageId,
  sectionId,
  content,
  media,
}: {
  pageId: string;
  sectionId: string;
  content: MenuCategoriesContent;
  media: MediaItem[];
}) {
  const { draft, setDraft, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  function setCategory(index: number, patch: Partial<MenuCategoryContent>) {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    }));
  }

  function addCategory() {
    setDraft((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        {
          id: `category-${prev.categories.length + 1}`,
          title: '',
          theme: 'serenade',
          imageSide: prev.categories.length % 2 === 0 ? 'right' : 'left',
          image: '',
          dishes: [{ name: '', price: '', ingredients: '', story: '', dietary: '', isVeg: true }],
        },
      ],
    }));
  }

  function removeCategory(index: number) {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.filter((_, i) => i !== index),
    }));
  }

  function setDish(catIdx: number, dishIdx: number, patch: Partial<MenuDishContent>) {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.map((cat, ci) =>
        ci === catIdx
          ? {
              ...cat,
              dishes: cat.dishes.map((d, di) => (di === dishIdx ? { ...d, ...patch } : d)),
            }
          : cat,
      ),
    }));
  }

  function addDish(catIdx: number) {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.map((cat, ci) =>
        ci === catIdx
          ? {
              ...cat,
              dishes: [
                ...cat.dishes,
                { name: '', price: '', ingredients: '', story: '', dietary: '', isVeg: true },
              ],
            }
          : cat,
      ),
    }));
  }

  function removeDish(catIdx: number, dishIdx: number) {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.map((cat, ci) =>
        ci === catIdx ? { ...cat, dishes: cat.dishes.filter((_, di) => di !== dishIdx) } : cat,
      ),
    }));
  }

  return (
    <div className="pb-24">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
          Categories ({draft.categories.length})
        </span>
        <button
          type="button"
          onClick={addCategory}
          className="rounded-full border border-heath/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.16em] text-heath uppercase transition-colors hover:bg-heath hover:text-serenade"
        >
          + Add category
        </button>
      </div>

      <div className="flex flex-col gap-6">
        {draft.categories.map((cat, catIdx) => (
          <div key={catIdx} className="rounded-[3px] border border-heath/20 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium tracking-[0.2em] text-heath/55 uppercase">
                Category {catIdx + 1}
              </span>
              {draft.categories.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeCategory(catIdx)}
                  className="text-xs font-medium tracking-[0.12em] text-korma uppercase hover:text-heath"
                >
                  Remove category
                </button>
              ) : null}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <MediaPicker
                value={cat.image.startsWith('http') ? cat.image : null}
                media={media}
                onChange={(v) => setCategory(catIdx, { image: v })}
              />
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                <CustomizeTextField
                  label="Title"
                  value={cat.title}
                  onChange={(v) => setCategory(catIdx, { title: v })}
                />
                <CustomizeTextField
                  label="Anchor ID"
                  value={cat.id}
                  onChange={(v) => setCategory(catIdx, { id: v })}
                />
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium tracking-[0.18em] text-heath/60 uppercase">
                    Theme
                  </span>
                  <select
                    value={cat.theme}
                    onChange={(e) =>
                      setCategory(catIdx, {
                        theme: e.target.value as MenuCategoryContent['theme'],
                      })
                    }
                    className="rounded-[3px] border border-heath/20 bg-serenade px-3 py-2 text-sm text-heath outline-none focus:border-zest"
                  >
                    <option value="serenade">Cream (Serenade)</option>
                    <option value="zest">Saffron (Zest)</option>
                    <option value="heath">Burgundy (Heath)</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium tracking-[0.18em] text-heath/60 uppercase">
                    Image Side
                  </span>
                  <select
                    value={cat.imageSide}
                    onChange={(e) =>
                      setCategory(catIdx, {
                        imageSide: e.target.value as MenuCategoryContent['imageSide'],
                      })
                    }
                    className="rounded-[3px] border border-heath/20 bg-serenade px-3 py-2 text-sm text-heath outline-none focus:border-zest"
                  >
                    <option value="right">Right</option>
                    <option value="left">Left</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-5 border-t border-heath/15 pt-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-[0.16em] text-heath/55 uppercase">
                  Dishes ({cat.dishes.length})
                </span>
                <button
                  type="button"
                  onClick={() => addDish(catIdx)}
                  className="rounded-full border border-heath/25 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-heath uppercase hover:bg-heath hover:text-serenade"
                >
                  + Add dish
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {cat.dishes.map((dish, dishIdx) => (
                  <div
                    key={dishIdx}
                    className="rounded-[3px] border border-heath/15 bg-heath/[0.02] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-heath/50 uppercase">
                        Dish {dishIdx + 1}
                      </span>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-1.5 text-[11px] font-medium text-heath/75 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={dish.isVeg}
                            onChange={(e) => setDish(catIdx, dishIdx, { isVeg: e.target.checked })}
                            className="accent-emerald-700"
                          />
                          <span>Veg</span>
                        </label>
                        {cat.dishes.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeDish(catIdx, dishIdx)}
                            className="text-[11px] font-medium text-korma uppercase hover:text-heath"
                          >
                            Remove
                          </button>
                        ) : null}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_120px]">
                      <CustomizeTextField
                        label="Dish Name"
                        value={dish.name}
                        onChange={(v) => setDish(catIdx, dishIdx, { name: v })}
                      />
                      <CustomizeTextField
                        label="Price"
                        value={dish.price}
                        onChange={(v) => setDish(catIdx, dishIdx, { price: v })}
                      />
                    </div>
                    <div className="mt-2.5 flex flex-col gap-2.5">
                      <CustomizeTextField
                        label="Ingredients"
                        value={dish.ingredients}
                        onChange={(v) => setDish(catIdx, dishIdx, { ingredients: v })}
                      />
                      <CustomizeTextField
                        label="Story"
                        value={dish.story}
                        multiline
                        onChange={(v) => setDish(catIdx, dishIdx, { story: v })}
                      />
                      <CustomizeTextField
                        label="Dietary / Calories (legacy label)"
                        value={dish.dietary}
                        onChange={(v) => setDish(catIdx, dishIdx, { dietary: v })}
                      />
                      <div className="block">
                        <span className="mb-1.5 block text-xs font-medium tracking-[0.2em] text-heath/60 uppercase">
                          Dish Image
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                          <MediaPicker
                            value={dish.image || null}
                            media={media}
                            onChange={(v) => setDish(catIdx, dishIdx, { image: v })}
                          />
                          {dish.image ? (
                            <button
                              type="button"
                              onClick={() => setDish(catIdx, dishIdx, { image: '' })}
                              className="text-[11px] font-medium tracking-[0.14em] text-korma uppercase hover:text-heath"
                            >
                              Remove image
                            </button>
                          ) : null}
                        </div>
                        <span className="mt-1.5 block text-[11px] text-heath/50">
                          Leave empty to show the dark &ldquo;PHOTO&rdquo; placeholder on the hover
                          card.
                        </span>
                      </div>
                      <CustomizeTextField
                        label="Spice Level (e.g. Mild / Medium / Hot)"
                        value={dish.spiceLevel ?? ''}
                        onChange={(v) => setDish(catIdx, dishIdx, { spiceLevel: v })}
                      />
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        <CustomizeTextField
                          label="Calories"
                          value={dish.calories ?? ''}
                          onChange={(v) => setDish(catIdx, dishIdx, { calories: v })}
                        />
                        <CustomizeTextField
                          label="Protein"
                          value={dish.protein ?? ''}
                          onChange={(v) => setDish(catIdx, dishIdx, { protein: v })}
                        />
                        <CustomizeTextField
                          label="Carbs"
                          value={dish.carbs ?? ''}
                          onChange={(v) => setDish(catIdx, dishIdx, { carbs: v })}
                        />
                        <CustomizeTextField
                          label="Fat"
                          value={dish.fat ?? ''}
                          onChange={(v) => setDish(catIdx, dishIdx, { fat: v })}
                        />
                      </div>
                      <CustomizeTextField
                        label="Allergens (shown as “Contains: …”)"
                        value={dish.allergens ?? ''}
                        onChange={(v) => setDish(catIdx, dishIdx, { allergens: v })}
                      />
                    </div>
                  </div>
                ))}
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

export function MenuReservationForm({
  pageId,
  sectionId,
  content,
}: {
  pageId: string;
  sectionId: string;
  content: MenuReservationContent;
}) {
  const { draft, setField, dirty, pending, handleSave, handleDiscard } = useSectionFormState(
    pageId,
    sectionId,
    content,
  );

  return (
    <div className="pb-24">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <CustomizeTextField
          label="Heading"
          value={draft.heading}
          onChange={(v) => setField('heading', v)}
        />
        <CustomizeTextField
          label="Button Label"
          value={draft.ctaLabel}
          onChange={(v) => setField('ctaLabel', v)}
        />
        <CustomizeTextField
          label="Button Link"
          value={draft.ctaHref}
          onChange={(v) => setField('ctaHref', v)}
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
