import type { PanelLayoutDefinition } from '../../types';
import { ClassicLayout } from './ClassicLayout';

export const classic: PanelLayoutDefinition<'classic'> = {
    id: 'classic',
    name: 'Clásico',
    component: ClassicLayout,
};
