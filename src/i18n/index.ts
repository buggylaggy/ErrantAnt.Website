import en, { type Dictionary } from "./en";
import { defaultLocale } from "./locales";

/** Every language's dictionary, by its locale path (`fr.ts` → "fr"). */
const dictionaries = Object.fromEntries(
  Object.entries(import.meta.glob<{ default: Dictionary }>("./*.ts", { eager: true }))
    .filter(([file]) => !/\/(index|locales)\.ts$/.test(file))
    .map(([file, module]) => [file.slice(2, -3), module.default])
) as Record<string, Dictionary>;

/** The dictionary of the language at `path` (the current page's `Astro.currentLocale`). */
export const t = (path: string | undefined): Dictionary => dictionaries[path ?? defaultLocale] ?? en;

/** `text` with `{0}`, `{1}` … replaced by `values`. */
export const format = (text: string, ...values: (string | number)[]) =>
  text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)] ?? ""));

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** `text` as HTML, with `**bold**` parts in `<strong>`. */
export const strong = (text: string) => escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
