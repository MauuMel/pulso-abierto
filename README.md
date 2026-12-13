# Pulso Abierto – React + Vite + TypeScript

Evolución del proyecto de la Actividad 2 para la Actividad 3 de Programación Web.

## Requisitos e instalación

- Node.js 20.19+ o 22.12+
- npm

```bash
npm install
npm run dev
```

Verificación de tipos, pruebas automatizadas y compilación:

```bash
npm run typecheck
npm run test
npm run build
```

## Organización

- `src/main.tsx`: punto de entrada y `BrowserRouter`.
- `src/App.tsx`: encabezado, pie y rutas.
- `src/pages/HomePage.tsx`: consulta, filtros y estados de la vista.
- `src/pages/CryptoDetailPage.tsx`: detalle, cotización, favorito y reintento.
- `src/stores/favoritesStore.ts`: store tipado de Zustand con cambio inmutable y persistencia selectiva de favoritos.
- `src/components/QueryControls.tsx`: formulario controlado y validación Zod.
- `src/components/OperationStatus.tsx`: mensajes de estado y reintento.
- `src/components/CryptoList.tsx`: resultados derivados del precio, búsqueda y filtro.
- `src/components/CryptoCard.tsx`: tarjeta y control de favorito.
- `src/services/cryptoService.ts`: acceso `fetch`, control de `response.ok`, parseo y validación de datos.
- `src/test/`: pruebas de UI y del servicio con Vitest y Testing Library.

## Estado y datos

Los favoritos se comparten entre listado y detalle con Zustand y se guardan en `localStorage`. La búsqueda y filtros pertenecen a la interfaz de consulta; carga, error y cotizaciones permanecen locales. La cantidad de resultados se calcula a partir de los datos visibles. Los componentes no conocen la URL de CoinGecko.

## API y rutas

CoinGecko: `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`.

- `/`: consulta y resultados.
- `/criptomonedas/:id`: detalle de Bitcoin, Ethereum o Solana.
- `*`: página no encontrada.

## Modos de demostración

- `/?demo=empty`: simula una respuesta válida sin cotizaciones.
- `/?demo=error`: reproduce un error en el primer intento y muestra el reintento. El intento posterior consulta la API.

CoinGecko puede limitar temporalmente el acceso a su API pública.
