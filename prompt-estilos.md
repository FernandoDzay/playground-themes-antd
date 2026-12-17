# Objetivo

Crea un módulo reutilizable llamado `panel`: un dashboard más la personalización de todos los componentes de antd. Voy a copiar y pegar esa carpeta en cada proyecto nuevo, así que debe ser autocontenida.

El módulo debe permitir elegir por separado el **tema** (apariencia) y el **layout** (forma del dashboard). Crea varias propuestas de ambos para que las compare, porque todavía no sé cuál me va a gustar. También necesito una demo con pantallas de un CRM para ver las propuestas en uso real.

# Contexto

- El proyecto está en blanco: solo tiene antd instalado y el demo de dashboard de su documentación. Puedes modificar o borrar lo que quieras.
- No me gustan los estilos por defecto de antd, sobre todo la combinación de colores. Algunos componentes, no todos, podrían ser más compactos.
- Me gusta el estilo visual de shadcn y Material UI, y el efecto ripple en los botones.
- Más adelante agregaré temas mucho más expresivos (con brillos, fondos decorados, otras tipografías). La arquitectura debe soportarlos sin cambios, pero no los crees ahora.

# Antes de empezar

Revisa la versión instalada de antd y comprueba en sus tipos o en su documentación oficial los tokens y props que uses. No los asumas de memoria.

# Restricciones

- No uses ni instales Tailwind. Lo integraré después.
- No instales otras librerías de componentes ni de gráficas.
- No agregues ningún botón ni control para cambiar de tema o layout en la interfaz. Eso lo haré yo; solo deja listo el código.
- No uses `!important` ni dependas de clases internas de antd (`.ant-...`) si existe un token o una prop que logre lo mismo.

# Arquitectura

Estructura sugerida; ajústala si tienes una buena razón y explícamela:

```
src/
├── panel/                  ← lo único que copiaré a otros proyectos
│   ├── index.ts            ← única entrada pública
│   ├── panel.config.ts     ← tema y layout por defecto
│   ├── PanelProvider.tsx
│   ├── usePanelTheme.ts
│   ├── types.ts
│   ├── effects/ripple.ts
│   ├── themes/             ← un archivo o carpeta por tema, y un registro
│   ├── layouts/            ← un componente por layout, y un registro
│   └── README.md
└── demo/                   ← CRM de ejemplo, se puede borrar sin romper `panel`
```

`panel` nunca debe importar nada de `demo`.

## Uso esperado

```tsx
// Usa los valores por defecto de panel.config.ts
<PanelProvider>...</PanelProvider>

// O los define explícitamente
<PanelProvider theme="shadcn" layout="floating">...</PanelProvider>

// Cambio en runtime
const { theme, layout, themes, layouts, setTheme, setLayout } = usePanelTheme()
```

- Cada tema indica un layout por defecto. La prioridad es: layout elegido explícitamente (por prop o `setLayout`), luego el de `panel.config.ts`, que es opcional, y al final el del tema.
- Si cambian las props `theme` o `layout`, el panel debe reflejarlo.
- `themes` y `layouts` deben incluir id y nombre legible, para que yo pueda armar un selector.
- Los ids deben estar tipados a partir de los registros: un id inexistente debe dar error de TypeScript.
- Los cambios en runtime se aplican sin recargar y sin perder el estado de la página.
- `message`, `notification` y `modal` también deben respetar el tema activo. Usa el componente `App` de antd y su hook en lugar de los métodos estáticos.

## Definición de un tema

Cada tema es un solo objeto tipado que contiene:

- id, nombre y modo (`light` o `dark`). Cada tema define su propio modo; no hagas versión clara y oscura de cada uno.
- Tokens globales, algoritmo y tokens por componente de antd.
- Configuración de componentes mediante `ConfigProvider` (variantes, `classNames`, `styles`), cuando los tokens no alcancen.
- Color y opacidad del ripple, o si está desactivado.
- Estilos propios opcionales con CSS Modules, para lo que antd no cubra. Deben leer las variables CSS de los tokens, no colores fijos.
- Layout por defecto.

Agregar un tema nuevo debe consistir en crear su archivo y registrarlo en una línea. Evita repetir código entre temas, pero no los hagas depender uno de otro: debo poder borrar uno sin afectar a los demás.

# Temas

Crea estos cuatro. Deben sentirse como productos distintos, no como el mismo diseño con otro color primario. Cambia también radios, sombras, bordes, tipografía, densidad, estados hover/focus/activo, tablas, inputs y menú.

1. **`shadcn`** (claro): neutro, casi monocromático, bordes finos, sombras mínimas, botón primario casi negro.
2. **`material`** (claro): superficies con elevación, color primario marcado, ripple muy presente, estados con capas de color.
3. **`soft`** (claro): SaaS moderno, esquinas amplias, sombras difusas, fondos con un tinte sutil.
4. **`technical`** (oscuro): denso y preciso, al estilo de Linear o Vercel, con separaciones por bordes y un acento usado con moderación.

En todos:

- No uses el azul por defecto de antd ni su sidebar azul marino.
- Define una paleta completa y coherente: fondos, superficies, bordes, textos, primario, éxito, advertencia, error e información.
- El texto debe tener contraste WCAG AA, y el foco con teclado debe ser visible.
- Si un tema necesita una tipografía que no sea del sistema, instálala con `@fontsource` y anótala en el README.

## Densidad

No apliques el algoritmo compacto a todo. Revisa componente por componente y reduce solo donde sobre espacio. Empieza por menú, celdas de tabla, tarjetas, separación entre campos de formulario, header, modales y drawers. Los textos y las áreas de clic deben seguir siendo cómodos.

## Ripple

Implementa un ripple tipo Material que nazca en el punto del clic, mediante la prop `wave` de `ConfigProvider` (`showEffect`), sin crear un botón propio. Debe:

- Quedar recortado al borde del botón y no bloquear clics.
- Limpiar del DOM los elementos que cree.
- Funcionar al activar el botón con teclado, naciendo desde el centro.
- Respetar `prefers-reduced-motion`.

antd no dispara este efecto en los botones `text` y `link`; está bien dejarlos sin ripple.

# Layouts

Crea estos tres, y que todos funcionen con los cuatro temas:

1. **`classic`**: sidebar fijo a la izquierda, colapsable, con header arriba.
2. **`floating`**: sidebar y contenido como superficies separadas, con espacio alrededor.
3. **`topnav`**: sin sidebar, con la navegación en el header.

Todos reciben las mismas props, de modo que cambiar de layout no obligue a tocar las páginas: logo, elementos del menú, elemento activo, función para navegar, breadcrumbs, acciones del header, menú de usuario y contenido.

- En móvil, la navegación pasa a un drawer.
- El sidebar colapsado muestra solo íconos con tooltip.
- No incluyas el footer "Ant Design ©2026 Created by Ant UED".

# Demo: CRM

Instala `react-router` y usa los links en la navegación, para tener URLs reales, elemento activo y breadcrumbs. Úsalo **solo en la demo**: `panel` no debe depender de él y recibe el elemento activo y la función para navegar por props.

Usa datos ficticios en español, realistas y suficientes para probar la paginación. Páginas:

1. **Resumen**: métricas con su variación, actividad reciente, próximas tareas y avance de metas.
2. **Contactos**: tabla con búsqueda, filtros, orden, selección múltiple con acciones en lote, etiquetas de estado, avatar, menú de acciones por fila y paginación. Incluye un drawer de vista rápida y confirmación al eliminar.
3. **Detalle de contacto**: encabezado con datos y acciones, pestañas, descripción de datos y línea de tiempo de actividad.
4. **Nuevo contacto**: formulario largo en secciones, con validaciones y variedad de campos: texto, correo, teléfono, select, select múltiple, autocompletado, fecha, número, moneda, radio, checkbox, switch, área de texto y carga de archivos.
5. **Oportunidades**: pipeline de ventas en columnas por etapa, sin arrastrar y soltar, y un formulario en modal para crear una oportunidad.
6. **Componentes**: galería con los componentes de antd en todos sus tamaños, variantes y estados (normal, deshabilitado, cargando, error). Incluye los que no aparezcan en las otras páginas: alertas, notificaciones, popovers, tooltips, pasos, acordeones, árbol, skeletons, estado vacío, etc.

La demo no debe tener estilos que corrijan la apariencia de los componentes. Si algo se ve mal, arréglalo en el tema.

# README de `panel`

Breve y en español: cómo copiar el módulo a otro proyecto, qué dependencias instalar, cómo cambiar el tema y el layout por defecto, cómo cambiarlos en runtime, y cómo agregar un tema o un layout, con un ejemplo mínimo.

# Verificación

Antes de terminar:

- Ejecuta la comprobación de TypeScript, el lint (si existe) y el build, y corrige los errores.
- Si puedes usar un navegador, revisa las páginas con los cuatro temas y los tres layouts, en escritorio y móvil, y corrige lo que se vea roto. La consola no debe tener errores ni avisos de antd.
- Comprueba que cambiar tema y layout funciona tanto desde `panel.config.ts` como con `setTheme` y `setLayout`.

Al final, dime en pocas líneas qué línea cambio para ver cada propuesta, qué decisiones tomaste que yo deba conocer y qué no pudiste verificar.
