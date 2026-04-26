export type CultureCategory =
  | "festival"
  | "art"
  | "cuisine"
  | "language"
  | "music"
  | "dance"
  | "history"
  | "craft"
  | "ritual";

export const palette = {
  sindoor: "#B03A2E",
  haldi: "#C9933C",
  saffron: "#E07A3B",
  indigo: "#2C3E6B",
  peepal: "#5D7F4C",
  terracotta: "#A85438",
  parchment: "#F7F1E3",
  ink: "#1C1917",
  dust: "#A8A29E",
} as const;

export const categoryToColor: Record<CultureCategory, string> = {
  festival: palette.sindoor,
  art: palette.haldi,
  cuisine: palette.terracotta,
  language: palette.indigo,
  music: palette.peepal,
  dance: palette.peepal,
  history: palette.indigo,
  craft: palette.haldi,
  ritual: palette.saffron,
};

export const categoryLabel: Record<CultureCategory, string> = {
  festival: "Festival",
  art: "Art form",
  cuisine: "Cuisine",
  language: "Language",
  music: "Music",
  dance: "Dance",
  history: "History",
  craft: "Craft",
  ritual: "Ritual",
};

export const categoryPlural: Record<CultureCategory, string> = {
  festival: "festivals",
  art: "art forms",
  cuisine: "cuisines",
  language: "languages",
  music: "music",
  dance: "dance",
  history: "history",
  craft: "crafts",
  ritual: "rituals",
};
