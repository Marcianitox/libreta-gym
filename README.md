# Libreta de gimnasio

App web instalable (PWA) para llevar el plan de gimnasio desde el celu. Funciona sin internet y guarda todo en el dispositivo.

- `index.html`, `styles.css`, `app.js`: la app. El plan de entrenamiento está al principio de `app.js` (`PLAN`).
- `sw.js`: modo sin conexión. Si cambiás fotos o íconos, subí `VERSION` (v1 → v2) para que el celu los vuelva a bajar.
- `manifest.webmanifest` e `icons/`: lo que hace falta para instalarla.
- `fotos/`: fotos de los ejercicios, de free-exercise-db (dominio público).

## Datos

Los datos nunca salen del celu salvo que los exportes (Progreso → Tus datos):

- **Exportar y compartir / Descargar .json**: un archivo con todo (series con hora, inicio y fin de cada entrenamiento, energía, sueño, notas y peso corporal). Sirve para pasárselo a Claude y como copia de seguridad.
- **Importar una copia**: suma los entrenamientos de un archivo exportado (no borra nada).
- **Planilla para Excel**: una fila por serie, con `;` y coma decimal.

## Publicar en GitHub Pages

Subir esta carpeta a un repositorio público y activar Settings → Pages → rama `main`, carpeta `/ (root)`.
La app queda en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.
