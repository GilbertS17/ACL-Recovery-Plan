export const COLOR = {
  paper: "#F1F4F3",
  surface: "#FFFFFF",
  ink: "#16302E",
  inkMuted: "#5B6E6A",
  moss: "#3E6B52", // completed / healing state
  mossSoft: "#E4EDE7",
  ochre: "#C97A2E", // pain / swelling flags only — used sparingly
  ochreSoft: "#F5E6D6",
  line: "#D8DED9",
  shadow: "0 1px 2px rgba(22, 48, 46, 0.04), 0 4px 16px rgba(22, 48, 46, 0.06)",
} as const;

export const FONT = {
  display: "var(--font-display, 'Space Grotesk'), 'Space Grotesk', sans-serif",
  body: "var(--font-body, 'Inter'), 'Inter', sans-serif",
  mono: "var(--font-mono, 'IBM Plex Mono'), 'IBM Plex Mono', monospace",
} as const;
