import { createContext, useContext } from "react";
// The shared layout of the app's detail pages (Taylor, 2026-11-28: the lease
// page's redo, for every page): a side menu that stays in view, with an orange
// dot on each section with questions left, and the sections, each a heading
// and its headed cards with their own Edit.

export const editButton = "shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50";
export const primaryButton = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
export const secondaryButton = "rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50";

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// One headed card: title, an "N left" tag, and an action (usually Edit).
// A page whose record can't change right now (a lease out for signing or
// signed, 2026-11-29) wraps its sections in ReadOnly: every card then shows
// its contents without its Edit, buttons or "N left", except a card marked
// `alwaysEditable` (records kept about the lease, not in it).
const ReadOnlyContext = createContext(false);
export function ReadOnly({ when, children }) {
  return <ReadOnlyContext.Provider value={Boolean(when)}>{children}</ReadOnlyContext.Provider>;
}
export const useReadOnly = () => useContext(ReadOnlyContext);

export function CardFrame({ id, title, left = 0, action, note, alwaysEditable = false, children }) {
  const readOnly = useContext(ReadOnlyContext) && !alwaysEditable;
  return (
    <div id={id} className="scroll-mt-4 space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-stone-900">
          {title}
          {!readOnly && left > 0 && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">{left} left</span>}
        </h3>
        {!readOnly && action}
      </div>
      {note && <p className="text-stone-600">{note}</p>}
      {readOnly ? (
        <fieldset disabled className="min-w-0 space-y-3 [&_button]:hidden [&_form]:hidden">
          {children}
        </fieldset>
      ) : (
        children
      )}
    </div>
  );
}

// The top card's status chip: amber with what's left, green when nothing is.
export function StatusChip({ left, leftText, doneText }) {
  return left > 0 ? (
    <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-sm text-amber-800">{leftText}</span>
  ) : (
    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800">{doneText}</span>
  );
}

function MenuLink({ id, children, sub = false }) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(id);
      }}
      className={sub ? "block rounded-md py-0.5 pl-5 pr-2 text-xs text-stone-600 hover:bg-stone-50" : "flex items-center justify-between rounded-md px-2 py-1.5 font-medium text-stone-700 hover:bg-stone-50"}
    >
      {children}
    </a>
  );
}

// `sections`: [{ key, title, links?: [[anchor, label]], left?, hideTitle?, body }].
// A section whose body is empty (null or an empty list) is left out.
export function SectionedLayout({ sections }) {
  const shown = sections.filter((s) => [s.body].flat().some(Boolean));
  return (
    <div className="lg:flex lg:items-start lg:gap-6">
      <nav aria-label="Page sections" className="hidden w-52 shrink-0 space-y-1 rounded-xl border border-stone-200 bg-white p-3 text-sm shadow-sm lg:sticky lg:top-4 lg:block">
        {shown.map((s) => (
          <div key={s.key}>
            <MenuLink id={s.key}>
              {s.title}
              {s.left > 0 && <span title={`${s.left} left`} aria-label={`${s.left} left`} className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />}
            </MenuLink>
            {(s.links || []).map(([anchor, label]) => (
              <MenuLink key={anchor} id={anchor} sub>
                {label}
              </MenuLink>
            ))}
          </div>
        ))}
        {shown.some((s) => s.left > 0) && <p className="px-2 pt-2 text-xs text-stone-500">An orange dot marks a section with questions left.</p>}
      </nav>
      <div className="min-w-0 flex-1 space-y-10">
        {shown.map((s) => (
          <section key={s.key} id={s.key} className="scroll-mt-4 space-y-4">
            {!s.hideTitle && <h2 className="text-xl font-semibold text-stone-900">{s.title}</h2>}
            {s.body}
          </section>
        ))}
      </div>
    </div>
  );
}

// A list page's top card: title, a line under it, and its actions on the right.
export function PageHeader({ title, subtitle, actions, children }) {
  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl text-stone-900">{title}</h1>
          {subtitle && <p className="text-sm text-stone-600">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center justify-end gap-3">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
