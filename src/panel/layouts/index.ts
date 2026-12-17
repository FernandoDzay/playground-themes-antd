import type { PanelLayoutDefinition } from '../types';
import * as registry from './registry';

export type LayoutId = keyof typeof registry;

/** Todos los layouts registrados, por id. Falla en compilación si un id no coincide con su nombre. */
export const layouts: { readonly [K in LayoutId]: PanelLayoutDefinition<K> } = registry;

export const layoutList = Object.values(layouts).map(({ id, name }) => ({ id, name }));
