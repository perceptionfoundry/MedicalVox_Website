export const LANGS = ["en", "de"] as const;
export type Lang = (typeof LANGS)[number];
export type Text = Record<Lang, string>;
