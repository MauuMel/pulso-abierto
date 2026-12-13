import { Link } from 'react-router-dom';
export function NotFoundPage() {
  return <section className="detail-panel"><p className="eyebrow">ERROR 404</p><h1>Página no encontrada</h1><p>La dirección que intentaste abrir no existe en Pulso Abierto.</p><Link to="/">Volver al inicio</Link></section>;
}
