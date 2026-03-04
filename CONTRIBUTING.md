# Contributing to El Chasqui

Gracias por tu interés en contribuir a este proyecto. A continuación se muestran algunas pautas para facilitar tu participación.

## 🛠️ Configuración inicial
1. Clona el repositorio y ubícate en la rama principal.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Ejecuta la app en modo desarrollo para verificar que todo funciona:
   ```bash
   npm start
   ```

## 🧩 Cómo agregar un componente
- Crea una nueva carpeta bajo `src/app/components/` con el nombre descriptivo.
- Incluye el archivo `.component.ts` y `.component.html` (y opcionalmente `.css` o `.scss`).
- Declara el nuevo componente en el módulo correspondiente si es necesario.
- Si el componente necesita ser accesible vía rutas, actualiza `app.routes.ts`.

## 🧪 Pruebas y linting
- Actualmente no hay pruebas definidas; por favor agrega unitarias con `@angular/core/testing` o el framework que prefieras.
- Añade comandos para lint/base (ej. `npm run lint`) si configuras ESLint o TSLint.

## 📝 Commit messages y ramas
- Usa mensajes descriptivos y en inglés si vas a colaborar con otros.
- Trabaja en ramas de características (`feature/`), correcciones (`bugfix/`) o mejoras (`chore/`).

## 📦 Scripts útiles
- `npm run start` – corre la aplicación en desarrollo
- `npm run build` – compila para producción
- `npm run watch` – recompila automáticamente mientras editas

## 🙋‍♂️ Preguntas y soporte
Para discusiones más amplias, abre un issue en GitHub o contacta al mantenedor.

¡Gracias y feliz desarrollo! 🎉
