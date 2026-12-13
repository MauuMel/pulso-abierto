# Registro de análisis y refactorización asistida por IA — Consigna 8

## 1. Alcance y código analizado

Se revisaron los dos proyectos entregados: la Actividad 1 (`pulso-abierto/src/main.ts`) y la versión React de la Actividad 2 (`src/`). La Actividad 1 concentra en un único archivo la selección de elementos del DOM, los eventos, la consulta HTTP, la validación de la respuesta, la actualización de estados y la construcción de tarjetas. En la versión React esas responsabilidades ya están separadas entre páginas, componentes, tipos y `src/services/cryptoService.ts`.

## 2. Problema analizado

Se comparó el ciclo de consulta de ambas versiones y se detectó una mejora concreta en la vista de detalle React: ante un error de red mostraba un mensaje, pero no ofrecía una acción para reintentar. Además, el efecto no limpiaba explícitamente el error y el precio anterior al comenzar un nuevo intento. Esto podía dejar información de una solicitud previa visible durante la siguiente carga. En la Actividad 1 también se observó que el estado `aria-busy` se asignaba con `String('isLoading')`, lo que produce siempre el texto `"isLoading"` en lugar del valor booleano calculado.

## 3. Consulta realizada a la herramienta de IA

“Compará el flujo de consulta de la Actividad 1 (`main.ts`) con el de la versión React. Identificá problemas verificables de responsabilidades, estados, accesibilidad y reintento. Proponé una intervención acotada en React que no cambie el diseño ni el contrato de la API: al reintentar una cotización en la página de detalle, debe limpiar el error y el precio anterior, volver a consultar, evitar que una respuesta de una vista desmontada actualice el estado y comunicar el error de forma accesible. Indicá qué pruebas deberían ejecutarse”.

## 4. Síntesis de la propuesta recibida

La propuesta fue mantener la solicitud HTTP en el servicio existente, conservar el estado de interfaz en la página responsable y agregar un mecanismo de reintento que dispare nuevamente el efecto. El efecto debía reiniciar los estados transitorios, proteger las actualizaciones mediante una bandera de vigencia y ofrecer un botón semántico para reintentar.

## 5. Revisión crítica y decisión

Se comprobó que `cryptoService.ts` ya centraliza `fetch`, la URL de CoinGecko, `response.ok`, el procesamiento JSON y la validación básica del formato. Por eso no se duplicó ni se trasladó esa lógica. También se verificó que `HomePage` ya tiene protección contra respuestas fuera de orden mediante un contador de solicitud, que `QueryControls` usa estado controlado y `safeParse`, y que el listado calcula sus resultados a partir de los precios y filtros. Se aceptó la mejora del ciclo de vida de la consulta de detalle. Se mantuvo el catálogo local para validar los identificadores de ruta y no se modificó la API ni el diseño visual.

## 6. Cambio incorporado

En `src/pages/CryptoDetailPage.tsx` se agregó un contador `retryCount`. El botón “Reintentar consulta” lo incrementa mediante actualización funcional. El `useEffect`, dependiente del identificador y del contador, limpia el error y los precios anteriores antes de consultar. La bandera `active` evita que una promesa finalizada después del desmontaje o cambio de ruta actualice el estado. El error se comunica con `role="alert"` y la acción de reintento utiliza un `<button>`.

La comparación con Actividad 1 también permitió registrar un defecto de referencia: `setState` calcula `isLoading`, pero asigna `aria-busy` usando `String('isLoading')`. No se modificó el ZIP de Actividad 1 porque es el ejemplo de referencia y el cambio solicitado se incorporó en el proyecto React de Actividad 2.

## 7. Comprobaciones

Se verificó el código de la modificación, sus dependencias del efecto, el reinicio de estados, el control de vigencia de la promesa, la semántica del botón y el anuncio accesible del error. También se ejecutaron las comprobaciones de TypeScript y compilación de producción cuando el entorno permitió instalar las dependencias. La consulta real a CoinGecko y la navegación deben probarse además en un navegador con conexión, porque dependen del servicio externo y de sus límites de uso. Para facilitar las pruebas de estados, el servicio conserva los modos `/?demo=empty` y `/?demo=error` documentados en el README.
