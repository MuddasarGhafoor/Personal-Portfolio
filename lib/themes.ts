/* the 8 themes in the order of the panel, their colours are in app/globals.css */
export const themeConfigs = [
  { id: 'ocean', name: 'Ocean' },
  { id: 'lagoon', name: 'Lagoon' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'gold', name: 'Gold' },
  { id: 'sunset', name: 'Sunset' },
  { id: 'rose', name: 'Rose' },
  { id: 'violet', name: 'Violet' },
  { id: 'graphite', name: 'Graphite' },
] as const;

export type ColorTheme = typeof themeConfigs[number]['id'];
