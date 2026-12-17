import { createBrowserRouter, RouterProvider } from 'react-router';
import { layouts, PanelProvider, themes } from '../panel';
import type { LayoutId, ThemeId } from '../panel';
import { DemoShell } from './DemoShell';
import { ComponentsPage } from './pages/ComponentsPage';
import { ContactDetailPage } from './pages/ContactDetailPage';
import { ContactsPage } from './pages/ContactsPage';
import { DealsPage } from './pages/DealsPage';
import { NewContactPage } from './pages/NewContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OverviewPage } from './pages/OverviewPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <DemoShell />,
        children: [
            { index: true, element: <OverviewPage /> },
            { path: 'contactos', element: <ContactsPage /> },
            { path: 'contactos/nuevo', element: <NewContactPage /> },
            { path: 'contactos/:id', element: <ContactDetailPage /> },
            { path: 'oportunidades', element: <DealsPage /> },
            { path: 'componentes', element: <ComponentsPage /> },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
]);

/**
 * Demo CRM. `panel` no sabe nada del router: la demo le pasa el elemento activo,
 * los breadcrumbs y `navigate` por props.
 *
 * Para probar otra propuesta: <PanelProvider theme="material" layout="floating">
 */
export function DemoApp() {
    // Solo para revisar propuestas sin tocar código: /?theme=material&layout=floating
    const params = new URLSearchParams(window.location.search);
    const theme = params.get('theme');
    const layout = params.get('layout');
    return (
        <PanelProvider
            theme={theme && theme in themes ? (theme as ThemeId) : 'ciruela'}
            layout={layout && layout in layouts ? (layout as LayoutId) : 'floating'}
        >
            <RouterProvider router={router} />
        </PanelProvider>
    );
}
