import { Theme } from '../models/store-appearance.model';

/** Ready-made colours. The first one is the look of the Aasmit logo. */
export const THEMES: readonly Theme[] = [
  {
    id: 'maroon',
    name: 'Aasmit maroon',
    colors: { main: '#7a0f2e', accent: '#e2a63a', background: '#f6efea' },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    colors: { main: '#0f5a43', accent: '#e0a93f', background: '#eef3ef' },
  },
  {
    id: 'royal-blue',
    name: 'Royal blue',
    colors: { main: '#1f3a7a', accent: '#e6ab45', background: '#eff1f6' },
  },
  {
    id: 'plum',
    name: 'Plum',
    colors: { main: '#5b2a6e', accent: '#e5a95c', background: '#f4f0f5' },
  },
  {
    id: 'terracotta',
    name: 'Terracotta',
    colors: { main: '#92391b', accent: '#e9b44f', background: '#f8f0ea' },
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    colors: { main: '#33363d', accent: '#deaa4b', background: '#f2f1ef' },
  },
];
