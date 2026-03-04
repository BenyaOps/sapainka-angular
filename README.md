# 🇵🇪 El Chasqui — Elecciones 2026

Aplicación Angular para información electoral de las Elecciones Generales del Perú 2026.

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+
- npm 9+

### Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm start
```

Abre [http://localhost:4200](http://localhost:4200) en tu navegador.

---

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── home/                   # Página principal (orquesta todo)
│   │   ├── navbar/                 # Barra de navegación + buscador
│   │   ├── hero/                   # Sección "Elecciones 2026" + countdown
│   │   ├── proposal-categories/    # Cards de categorías de propuestas
│   │   ├── poll-aggregator/        # Encuestas con progress bars
│   │   └── cta-banner/             # CTA "Comparte a tus candidatos"
│   ├── models/
│   │   └── election.model.ts       # Interfaces TypeScript
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles/
│   └── styles.css                  # Tailwind + estilos globales
└── index.html
```

## 🎨 Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Angular | 18 | Framework principal |
| Tailwind CSS | 3.4 | Estilos utilitarios |
| TypeScript | 5.4 | Tipado estático |

## 🧩 Componentes

### `NavbarComponent`
- Logo "El Chasqui" con ícono
- Links de navegación (desktop)
- Botón de búsqueda con animación de apertura/cierre
- Efecto scroll (transparente → opaco con blur)

### `HeroComponent`
- Título "ELECCIONES 2026" en tipografía display bold
- Countdown automático hasta el 5 de Abril 2026
- Estadísticas (candidatos, categorías, electores)
- Botones CTA: "Ver Propuestas" y "Ver Encuestas"

### `ProposalCategoriesComponent`
- Grid de 4 cards: Seguridad Ciudadana, Educación, Salud Pública, Economía
- Íconos SVG por categoría
- Hover effects con borde rojo y línea inferior animada
- Contador de propuestas por categoría

### `PollAggregatorComponent`
- Top 5 candidatos con progress bars animadas
- Highlight del líder en encuestas y el candidato con menor intención
- Porcentajes promedio de 12 encuestas
- Badge "🏆 Líder" para el primero

### `CtaBannerComponent`
- Botón "Compartir a tus candidatos" con Web Share API
- Fallback de copiar enlace al portapapeles
- Estadísticas sociales (compartidos, visitantes, regiones)

## 🎨 Sistema de Diseño

**Paleta de colores:**
- Rojo primario: `#D40000`
- Negro: `#0A0A0A`
- Gris oscuro: `#1A1A1A`
- Dorado acento: `#F5A623`

**Tipografías:**
- Display: Bebas Neue (títulos grandes)
- Body: Barlow (texto regular)
- Accent: Oswald (labels, botones)

## 📦 Build para Producción

```bash
npm run build
```

El output estará en `dist/el-chasqui/`.
