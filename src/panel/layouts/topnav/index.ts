import type { PanelLayoutDefinition } from '../../types';
import { TopnavLayout } from './TopnavLayout';

export const topnav: PanelLayoutDefinition<'topnav'> = {
    id: 'topnav',
    name: 'Navegación superior',
    component: TopnavLayout,
};
