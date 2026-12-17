import type { PanelTheme } from '../types';
import * as registry from './registry';

export type ThemeId = keyof typeof registry;

/** Todos los temas registrados, por id. Falla en compilación si un id no coincide con su nombre. */
export const themes: { readonly [K in ThemeId]: PanelTheme<K> } = registry;

export const themeList = Object.values(themes).map(({ id, name, mode }) => ({ id, name, mode }));
