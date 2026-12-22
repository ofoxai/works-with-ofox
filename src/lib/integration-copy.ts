import translations from './integration-copy.json';
import { describe, type App } from './apps';

interface Copy {
  label: string;
  summary: string;
  descriptions: Partial<Record<string, string>>;
  examples: Partial<Record<string, string>>;
}

export const copy: Record<string, Copy> = translations;

// Keep the full app introduction on the page, even when search needs a shorter version.
export function summary(app: App, locale: string) {
  return copy[locale]?.descriptions[app.slug] ?? describe(app, locale);
}
