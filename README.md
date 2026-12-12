# Libreta de gimnasio

App web instalable (PWA) para llevar el plan de gimnasio desde el celu. Funciona sin internet y guarda todo en el dispositivo.

- `index.html`, `styles.css`, `app.js`: la app. El plan de entrenamiento está al principio de `app.js` (`PLAN`).
- `sw.js`: modo sin conexión. Si cambiás fotos o íconos, subí `VERSION` (v1 → v2) para que el celu los vuelva a bajar.
- `manifest.webmanifest` e `icons/`: lo que hace falta para instalarla.
- `fotos/`: fotos de los ejercicios, de free-exercise-db (dominio público).

## Aviso del descanso

Al terminar cada descanso la app suena y vibra. Si quedó de fondo o el celu está bloqueado, el service worker (`sw.js`) muestra una notificación: la app le pasa la hora de fin y él la espera (hasta 5 minutos por aviso). Se configura en la pestaña Plan.

## Datos

Los datos nunca salen del celu salvo que los exportes (pestaña Progreso):

- **Exportar para Claude**: los últimos 3 meses en un archivo liviano (unos 45 KB), con cada serie (peso, reps, reservas y hora), energía, sueño, notas y peso corporal. No sirve para restaurar.
- **Copia completa** (compartir o descargar): todo el historial. Es la que sirve para recuperar los datos si cambiás de celu. La app avisa si pasan 30 días sin hacer una.
- **Importar una copia**: suma los entrenamientos de una copia completa (no borra nada).
- **Planilla para Excel**: una fila por serie, con `;` y coma decimal.

## Publicar en GitHub Pages

Subir esta carpeta a un repositorio público y activar Settings → Pages → rama `main`, carpeta `/ (root)`.
La app queda en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.
