# Pulso Abierto

Pulso Abierto es una aplicación web desarrollada con React y TypeScript que consulta y muestra las cotizaciones en dólares estadounidenses de Bitcoin, Ethereum y Solana. Permite navegar al detalle de cada activo, buscar y filtrar resultados, administrar criptomonedas favoritas y conservar esa selección entre visitas mediante almacenamiento local.

**Aplicación publicada:** https://pulso-abierto-eight.vercel.app

## Tecnologías principales

- React 19 y TypeScript.
- Vite 6 como herramienta de desarrollo y build.
- React Router para la navegación entre el listado y las páginas de detalle.
- Zustand para el estado global de favoritos y su persistencia en `localStorage`.
- Zod para la validación del formulario.
- Vitest, jsdom y Testing Library para las pruebas automatizadas.
- CoinGecko API para consultar las cotizaciones.
- Vercel para el despliegue.

## Requisitos

- Node.js compatible con las dependencias del proyecto (se utilizó Node.js 26.13.0 durante esta actividad).
- npm.

## Instalación

Clonar el repositorio y acceder a la carpeta del proyecto. Luego instalar las dependencias con:

```bash
npm ci
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

## Pruebas automatizadas

```bash
npm run test
```

Las pruebas están ubicadas en `src/test/` y cubren el servicio de cotizaciones y funcionalidades de la interfaz.

## Verificación de tipos

```bash
npm run typecheck
```

## Generar el build productivo

```bash
npm run build
```

El comando ejecuta primero `tsc --noEmit` y luego `vite build`. Los archivos de producción se generan en `dist/`.

## Probar el build localmente

Después de generar el build, ejecutar:

```bash
npm run preview
```

Vite iniciará un servidor local para comprobar la versión productiva.

> El proyecto no define actualmente un script `lint`; por eso no corresponde ejecutar `npm run lint`.

## API y variables de entorno

La aplicación consulta la API pública de CoinGecko desde el servicio ubicado en `src/services/cryptoService.ts`. La URL utilizada es:

`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`

El proyecto no utiliza variables de entorno propias (`VITE_*`) para esta configuración. La API pública puede aplicar límites temporales de solicitudes.

## Rutas principales

- `/`: listado, consulta y controles de búsqueda/filtro.
- `/criptomonedas/:id`: detalle de Bitcoin, Ethereum o Solana.
- Cualquier otra ruta: página de contenido no encontrado.

El archivo `vercel.json` contiene una regla de rewrite que entrega `index.html` para las rutas de la SPA. Esto permite que las rutas de detalle se abran directamente o se recarguen en Vercel sin producir un error 404 del servidor; React Router resuelve luego la ruta correspondiente.

## Mejora de mantenibilidad realizada

Se identificó lógica y presentación duplicadas para el botón de favoritos en `CryptoCard.tsx` y `CryptoDetailPage.tsx`. Se creó el componente compartido `src/components/FavoriteButton.tsx`, que centraliza el marcado, los atributos de accesibilidad y la acción de alternar el estado. Ambos componentes utilizan ahora esa implementación común.

La modificación se verificó ejecutando las pruebas automatizadas y generando el build productivo. También se comprobó manualmente que el botón conserve su funcionamiento en el listado y en la vista de detalle, y que la persistencia de favoritos continúe operativa.

## Verificación final

Verificaciones realizadas para la Actividad 4:

- **Recorridos funcionales iniciales:** aprobados; se comprobó la consulta de las tres criptomonedas, navegación listado/detalle/regreso, favoritos al cambiar de vista y después de recargar, formulario y validación, y vistas móvil y escritorio.
- **Pruebas automatizadas:** `npm run test`; 6 pruebas aprobadas (2 en `cryptoService.test.ts` y 4 en `activity3.test.tsx`).
- **Build productivo:** `npm run build`; compilación completada correctamente y carpeta `dist/` generada. Durante el build se mostraron advertencias de Rollup sobre la ubicación de anotaciones `@__PURE__` en archivos de Zod; fueron advertencias no bloqueantes y no impidieron la compilación.
- **Preview:** `npm run preview`; aplicación cargada y recorridos principales comprobados sin errores bloqueantes observados en la consola del navegador.
- **Despliegue:** aplicación publicada en Vercel en https://pulso-abierto-eight.vercel.app.
- **Rutas directas en producción:** se detectó inicialmente un error al recargar una ruta de detalle. Se agregó la regla SPA en `vercel.json`, se publicó la corrección y se verificó que la página de detalle permanezca disponible al recargarla.
- **Fecha de verificación:** 13 de diciembre de 2026.
