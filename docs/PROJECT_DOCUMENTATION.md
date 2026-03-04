# Documentación del proyecto: El Chasqui

## Resumen
Proyecto frontend Angular (TypeScript) con componentes reutilizables para una aplicación informativa/encuestas electorales.

## Estructura principal (resumen)
- angular.json
- package.json
- src/
  - index.html
  - main.ts
  - app/
    - app.component.ts (componente raíz)
    - app.config.ts (configuración de la app)
    - app.routes.ts (rutas)
    - components/
      - candidate-detail/
        - candidate-detail.component.ts
        - candidate-detail.component.html
      - cta-banner/
        - cta-banner.component.ts
        - cta-banner.component.html
      - hero/
        - hero.component.ts
        - hero.component.html
      - home/
        - home.component.ts
        - home.component.html
      - navbar/
        - navbar.component.ts
        - navbar.component.html
      - poll-aggregator/
        - poll-aggregator.component.ts
        - poll-aggregator.component.html
      - proposal-categories/
        - proposal-categories.component.ts
        - proposal-categories.component.html
    - models/
      - election.model.ts
    - pipes/
      - max.pipe.ts
    - services/
      - candidate.service.ts
  - styles/
    - styles.css

## Propósito de carpetas y archivos clave
- `src/app/app.component.ts`: Punto de entrada del árbol de componentes. Monta la estructura global (por ejemplo `navbar`, `router-outlet`).
- `src/app/app.routes.ts`: Define las rutas que enlazan vistas (por ejemplo ruta a `home` o `candidate-detail`).
- `src/app/components/*`: Contiene componentes UI - cada carpeta combina su lógica (`.ts`) y su template (`.html`).
- `src/app/services/candidate.service.ts`: Servicio que centraliza la obtención y manipulación de datos relacionados con candidatos.
- `src/app/models/election.model.ts`: Modelos/Tipos (interfaces/clases) usados por componentes y servicios para tipado y consistencia.
- `src/app/pipes/max.pipe.ts`: Pipe personalizado para transformaciones en las plantillas (ej.: calcular máximo de un conjunto).

## Relaciones entre componentes (alto nivel)
- `app.component` (raíz)
  - `navbar` (persistente en la mayoría de pantallas)
  - `router-outlet` → muestra rutas como `home` o `candidate-detail`
- `home` suele componer y mostrar otros componentes presentacionales:
  - `hero` (cabecera / presentación principal)
  - `cta-banner` (llamado a la acción)
  - `proposal-categories` (lista de categorías de propuestas)
  - `poll-aggregator` (muestra resultados agregados/polls)
- `candidate-detail` es una vista dedicada que recibe un identificador (vía ruta) y utiliza `candidate.service` para obtener datos del candidato y mostrarlos.

Interacciones típicas:
- Rutas → `candidate-detail` recibe parámetro `id` → llama a `CandidateService.getCandidate(id)` → renderiza datos en `candidate-detail.component.html`.
- `poll-aggregator` puede consumir datos agregados desde el mismo servicio o desde una capa de datos compartida.

## Árbol de componentes (ejemplo simplificado)
- app.component
  - navbar
  - home (ruta `/`)
    - hero
    - cta-banner
    - proposal-categories
    - poll-aggregator
  - candidate-detail (ruta `/candidates/:id`)

## Flujo de datos
- Datos estáticos o remotos se abstraen en `services/*`.
- Los componentes suscriben observables/promesas desde servicios o inyectan el servicio y llaman métodos asíncronos.
- Los modelos en `models/` proporcionan tipos y estructura de datos compartida.
- Las plantillas usan pipes (por ejemplo `max.pipe`) para formateo/transformación.

## Estilos
- Estilos globales en `src/styles/styles.css`.
- Componentes usan estilos inline o globales según necesidad (revisar cada `.component.ts` si tienen `styles` o `styleUrls`).
- El proyecto incluye configuración para Tailwind (`tailwind.config.js`) y PostCSS (`postcss.config.js`), por lo que es probable que se use Tailwind en las clases CSS.

## Cómo ejecutar (desarrollo)
1. Instalar dependencias:

```bash
npm install
```

2. Levantar servidor de desarrollo (Angular CLI esperado):

```bash
npm start
# o
npx ng serve --open
```

3. Opciones útiles adicionales:

```bash
npm run build   # compilación para producción
npm run watch   # reconstruye automáticamente durante el desarrollo
```

> **Nota:** Los comandos están definidos en `package.json` bajo la sección `scripts`.

## Diagrama del árbol de componentes
Para visualizar rápidamente las relaciones, aquí hay un diagrama Mermaid simplificado (puedes renderizarlo en GitHub o en un editor compatible):

```mermaid
flowchart TB
    A[app.component]
    A --> B[navbar]
    A --> C[router-outlet]
    C --> D[home]
    D --> E[hero]
    D --> F[cta-banner]
    D --> G[proposal-categories]
    D --> H[poll-aggregator]
    C --> I[candidate-detail]
```

## Próximos pasos y contribuciones
- Añadir pruebas unitarias y/o end-to-end usando `@angular/core/testing` o `cypress`.
- Documentar detalladamente las rutas y parámetros en `app.routes.ts`.
- Crear una guía `CONTRIBUTING.md` para indicar cómo desarrollar nuevos componentes, ejecutar lint, etc.
- Establecer un pipeline de CI (GitHub Actions, GitLab CI, etc.) para ejecutar build y pruebas automáticamente.


## Qué revisar para entender mejor/seguir documentando
- Abrir [src/app/app.routes.ts](src/app/app.routes.ts) para ver rutas y parámetros exactos.
- Revisar [src/app/services/candidate.service.ts](src/app/services/candidate.service.ts) para ver orígenes de datos y endpoints.
- Inspeccionar cada componente en `src/app/components/*` para entender entradas (`@Input`), salidas (`@Output`) y dónde se usan.

## Recomendaciones / Próximos pasos
- Añadir un diagrama mermaid o visual del árbol de componentes en `docs/`.
- Documentar contratos de API y shape de datos en `models/` con ejemplos JSON.
- Registrar comandos útiles en `package.json` (build, lint, test) si no existen.
- Agregar un `CONTRIBUTING.md` con guía rápida para desarrollar componentes y pruebas.

---
Documento generado automáticamente: revisar y ajustar nombres/ rutas específicas según cambios en el código.
