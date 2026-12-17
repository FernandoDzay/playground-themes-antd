import esES from 'antd/locale/es_ES';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import type { PanelConfig } from './types';

dayjs.locale('es');

/**
 * Valores por defecto del panel.
 * - `theme`: id de un tema registrado en `themes/registry.ts`.
 * - `layout` (opcional): si se omite, se usa el layout por defecto del tema.
 */
export const panelConfig: PanelConfig = {
    theme: 'shadcn',
    // layout: 'floating',
    locale: esES,
};
