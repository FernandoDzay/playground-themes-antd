import type { PanelLayoutDefinition } from '../../types';
import { FloatingLayout } from './FloatingLayout';

export const floating: PanelLayoutDefinition<'floating'> = {
    id: 'floating',
    name: 'Flotante',
    component: FloatingLayout,
};
