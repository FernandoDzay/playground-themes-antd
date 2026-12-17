# panel

Dashboard + personalización completa de antd. Se elige por separado el **tema** (apariencia) y el **layout** (forma del dashboard). Carpeta autocontenida: no depende del router ni de nada fuera de ella.

## Copiar a otro proyecto

1. Copia `src/panel/` tal cual.
2. Instala las dependencias:

   ```bash
   npm i antd @ant-design/icons dayjs
   # Tipografías de los temas incluidos (borra las de los temas que elimines)
   npm i @fontsource-variable/geist @fontsource-variable/geist-mono @fontsource/roboto \
         @fontsource-variable/plus-jakarta-sans @fontsource-variable/inter
   ```

   | Tema        | Tipografía                    | Paquete                                                          |
   | ----------- | ----------------------------- | ---------------------------------------------------------------- |
   | `shadcn`    | Geist / Geist Mono            | `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`  |
   | `material`  | Roboto                        | `@fontsource/roboto`                                             |
   | `fusion`    | Roboto                        | `@fontsource/roboto`                                             |
   | `grafito`   | Roboto                        | `@fontsource/roboto`                                             |
   | `royal`     | Roboto                        | `@fontsource/roboto`                                             |
   | `ciruela`   | Roboto                        | `@fontsource/roboto`                                             |
   | `cristal`   | Geist / Geist Mono            | `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`  |
   | `algodon`   | Plus Jakarta Sans             | `@fontsource-variable/plus-jakarta-sans`                         |
   | `cielo`     | Plus Jakarta Sans             | `@fontsource-variable/plus-jakarta-sans`                         |
   | `soft`      | Plus Jakarta Sans             | `@fontsource-variable/plus-jakarta-sans`                         |
   | `technical` | Inter / Geist Mono            | `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`  |

3. Requiere Vite (CSS Modules y `import.meta.env`) y React 19. El panel ya importa `antd/dist/reset.css`.

## Uso

```tsx
import { PanelLayout, PanelProvider } from './panel';

<PanelProvider>
    <PanelLayout
        logo={{ mark: <Icono />, text: 'Mi app', href: '/' }}
        menuItems={[{ key: 'inicio', label: 'Inicio', icon: <HomeOutlined />, href: '/' }]}
        activeKey="inicio"
        onNavigate={(href) => navigate(href)}   // el router es tuyo
        breadcrumbs={[{ title: 'Inicio', href: '/' }, { title: 'Resumen' }]}
        headerActions={<Button type="text" icon={<BellOutlined />} />}
        userMenu={{ name: 'Ana', avatar: <>AG</>, items: [{ key: 'salir', label: 'Salir' }] }}
    >
        {page}
    </PanelLayout>
</PanelProvider>
```

`avatar` acepta una URL (string) o un nodo. Los enlaces del menú y los breadcrumbs son `<a href>` reales: el clic normal llama a `onNavigate` y Ctrl/Cmd+clic abre otra pestaña.

Para `message`, `notification` y `modal` usa `App.useApp()` de antd (el panel ya monta `<App>`), no los métodos estáticos.

## Tema y layout por defecto

En `panel.config.ts`:

```ts
export const panelConfig: PanelConfig = {
    theme: 'soft',
    layout: 'topnav', // opcional; si lo omites se usa el del tema
    locale: esES,
};
```

Prioridad del layout: explícito (prop `layout` o `setLayout`) → `panel.config.ts` → layout por defecto del tema.

También por props: `<PanelProvider theme="material" layout="floating">`. Si las props cambian, el panel las refleja.

## Cambiar en runtime

```tsx
const { theme, layout, themes, layouts, setTheme, setLayout, resetLayout } = usePanelTheme();

<Select value={theme} onChange={setTheme} options={themes.map((t) => ({ value: t.id, label: t.name }))} />
<Select value={layout} onChange={setLayout} options={layouts.map((l) => ({ value: l.id, label: l.name }))} />
```

Los ids están tipados (`ThemeId`, `LayoutId`): un id inexistente es un error de TypeScript. El cambio no recarga ni desmonta la página (el contenido se monta con un portal en un nodo estable).

## Agregar un tema

1. Crea `themes/aurora/index.ts`:

   ```ts
   import { theme } from 'antd';
   import type { PanelTheme } from '../../types';
   import styles from './aurora.module.css'; // opcional

   export const aurora: PanelTheme<'aurora'> = {
       id: 'aurora',
       name: 'Aurora',
       mode: 'dark',
       defaultLayout: 'floating',
       antd: {
           algorithm: theme.darkAlgorithm,
           token: { colorPrimary: '#22d3ee', borderRadius: 12 },
           components: { Button: { fontWeight: 600 } },
       },
       config: { card: { variant: 'borderless' } }, // props de ConfigProvider
       ripple: { opacity: 0.2 },                     // o false
       shell: { background: 'radial-gradient(circle at top, #0e2a3a, #05070c)' },
       className: styles.root,
   };
   ```

2. Regístralo con una línea en `themes/registry.ts`:

   ```ts
   export { aurora } from './aurora';
   ```

Cada tema es independiente: solo puede importar `themes/shared.ts` (utilidades como `controlStates`). Borrar un tema = borrar su carpeta y su línea del registro.

- `shell` define variables `--panel-*` para lo que antd no cubre (fondo general con degradados o imágenes, bordes del sidebar y header, superficies del layout flotante, desenfoque tipo vidrio con `surfaceBackdrop`). Ver `types.ts`.
- Los CSS Modules del tema deben usar variables (`var(--ant-color-primary)`, `var(--panel-bg)`…), no colores fijos. La clase se aplica a la raíz del panel; para estilizar overlays (modales, popovers) usa `config.<componente>.classNames`.

## Agregar un layout

1. Crea `layouts/sidebar-derecha/index.ts` y su componente. Recibe `PanelLayoutProps` y coloca `<ContentSlot />` donde va la página:

   ```tsx
   import type { PanelLayoutDefinition, PanelLayoutProps } from '../../types';
   import { ContentSlot, NavMenu } from '../parts';

   function SidebarDerecha(props: PanelLayoutProps) {
       return (
           <div style={{ display: 'flex' }}>
               <main style={{ flex: 1 }}><ContentSlot /></main>
               <NavMenu mode="inline" items={props.menuItems} activeKey={props.activeKey} onNavigate={props.onNavigate} />
           </div>
       );
   }

   export const sidebarDerecha: PanelLayoutDefinition<'sidebarDerecha'> = {
       id: 'sidebarDerecha',
       name: 'Sidebar a la derecha',
       component: SidebarDerecha,
   };
   ```

2. Regístralo en `layouts/registry.ts`:

   ```ts
   export { sidebarDerecha } from './sidebar-derecha';
   ```

`layouts/parts` tiene las piezas comunes: `Brand`, `NavMenu`, `HeaderBreadcrumb`, `UserMenu`, `MobileNav` y `useIsMobile`.

## Ripple

`effects/ripple.ts` implementa el efecto mediante `ConfigProvider` → `wave.showEffect`. Nace en el punto del clic (o en el centro si se activa con teclado), queda recortado al botón, no bloquea clics, limpia el DOM y respeta `prefers-reduced-motion`. antd no lo dispara en botones `text` y `link`.
