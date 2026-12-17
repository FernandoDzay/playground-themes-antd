# panel

Dashboard + personalización completa de antd. Se elige por separado el **tema** (apariencia) y el **layout** (forma del dashboard). Carpeta autocontenida: no depende del router ni de nada fuera de ella.

## Copiar a otro proyecto

1. Copia `src/panel/` tal cual.
2. Instala las dependencias:

   ```bash
   npm i antd @ant-design/icons dayjs @ant-design/cssinjs@~2.1.2   # cssinjs: misma versión que usa antd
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

3. Requiere Vite (CSS Modules y `import.meta.env`) y React 19. El panel ya carga el reset de antd y declara el orden de las capas CSS (`styles/layers.css`); si usas Tailwind, ver [Usar con Tailwind](#usar-con-tailwind).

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

## Usar con Tailwind

Opcional. Tailwind queda para maquetar (márgenes, flex, grid…) con el **mismo theme que antd**: colores, radios, sombras y tipografía leen las variables `--ant-*`, así que las clases siguen al tema activo y cambian con `setTheme` sin recompilar. Funciona también dentro de modales, drawers y popovers.

1. Instala Tailwind 4 y su plugin, y agrégalo a `vite.config.ts`:

   ```bash
   npm i -D tailwindcss @tailwindcss/vite
   ```

   ```ts
   import tailwindcss from '@tailwindcss/vite';
   export default defineConfig({ plugins: [react(), tailwindcss()] });
   ```

2. Crea un CSS global e impórtalo en `main.tsx` **después** del panel (el panel declara el orden de las capas):

   ```css
   /* src/styles/global.css — sin preflight: el reset es el de antd */
   @import 'tailwindcss/theme.css' layer(theme);
   @import 'tailwindcss/utilities.css' layer(utilities);
   @import '../panel/tailwind.css';
   ```

### Prioridad

`reset de antd` < `antd` < `utilidades de Tailwind` < `CSS sin capa (CSS Modules)`. Una clase de Tailwind le gana a antd (`<Button className="mt-4 rounded-none">` funciona); una regla de CSS Module le gana a Tailwind en la misma propiedad.

### Nombres

Regla: se quita `color` y la palabra que el prefijo de Tailwind ya dice. Lo demás, igual que el token de antd.

| Token de antd | Clase |
| --- | --- |
| `colorText`, `colorTextSecondary`, `…Tertiary`, `…Quaternary`, `…Heading`, `…Label`, `…Description`, `…Placeholder`, `…Disabled`, `…LightSolid` | `text-fg`, `text-fg-secondary`, `text-fg-heading`… |
| `colorBgContainer`, `…Elevated`, `…Layout`, `…Spotlight`, `…Mask`, `…Solid` | `bg-container`, `bg-elevated`, `bg-layout`… |
| `colorBorder`, `colorBorderSecondary`, `colorSplit` | `border-line`, `border-line-secondary`, `border-split` |
| `colorFill`, `…Secondary`, `…Tertiary`, `…Quaternary`, `…Alter` | `bg-fill`, `bg-fill-secondary`… |
| `colorPrimary`, `colorSuccess`, `colorWarning`, `colorError`, `colorInfo` y sus sufijos (`Hover`, `Active`, `Bg`, `BgHover`, `Border`, `BorderHover`, `Text`, `TextHover`, `TextActive`) | `bg-primary`, `hover:bg-primary-hover`, `bg-error-bg`, `border-success-border`, `text-warning-text`… |
| `colorLink`, `…Hover`, `…Active` | `text-link`, `hover:text-link-hover` |
| `colorIcon`, `colorIconHover` | `text-icon`, `hover:text-icon-hover` |
| Paletas (`blue-1`…`blue-10`, y `purple`, `cyan`, `green`, `magenta`, `pink`, `red`, `orange`, `yellow`, `volcano`, `geekblue`, `gold`, `lime`) | `bg-green-1`, `text-purple-7`… (siguen `presetTones`) |
| `borderRadiusXS`, `…SM`, `borderRadius`, `…LG`, `…Outer` | `rounded-xs`, `rounded-sm`, `rounded`, `rounded-lg`, `rounded-outer` (más `rounded-none` y `rounded-full`) |
| `boxShadow`, `…Secondary`, `…Tertiary` | `shadow`, `shadow-secondary`, `shadow-tertiary` |
| `fontFamily`, `fontFamilyCode` | `font-sans`, `font-mono` |
| `fontSizeSM`, `fontSize`, `…LG`, `…XL`, `fontSizeHeading1…5` | `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-h1`…`text-h5` (con su `line-height` de antd) |
| `fontWeightStrong` | `font-strong` (los pesos de Tailwind, como `font-medium`, se mantienen) |
| `motionEaseOut`, `motionEaseInOut` | `ease-out`, `ease-in-out` |

- **Espaciado:** la escala numérica de Tailwind (`p-4`, `gap-2`…). Su unidad es 4 px, igual que `sizeUnit` de antd: `p-4` = 16 px = `padding` de antd.
- **Breakpoints:** los de antd, para que `md:` coincida con `Grid`/`useBreakpoint`: `sm` 576, `md` 768, `lg` 992, `xl` 1200, `2xl` 1600.
- **No existen** la paleta de Tailwind (`bg-red-500`), sus radios, sombras ni tamaños de texto: solo los del tema. Para un valor puntual usa uno arbitrario (`w-[272px]`).
- **`dark:`** aplica con un tema oscuro (`<html data-panel-mode="dark">`, lo pone el panel). Rara vez hace falta: los colores ya cambian solos.
- Las variables `--ant-*` viven en la raíz del panel y en los overlays de antd, no en `:root`: las clases de color no funcionan en `<html>`, `<body>` ni fuera de `PanelProvider`.

## Ripple

`effects/ripple.ts` implementa el efecto mediante `ConfigProvider` → `wave.showEffect`. Nace en el punto del clic (o en el centro si se activa con teclado), queda recortado al botón, no bloquea clics, limpia el DOM y respeta `prefers-reduced-motion`. antd no lo dispara en botones `text` y `link`.
