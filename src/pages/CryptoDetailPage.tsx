import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { cryptocurrencies, currencyFormatter } from '../data/cryptocurrencies';
import { getCryptoPrices } from '../services/cryptoService';
import type { CryptoPrices } from '../types';
import { useFavoritesStore } from '../stores/favoritesStore';

export function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const coin = cryptocurrencies.find((item) => item.id === id);
  const isFavorite = useFavoritesStore((state) => id ? state.favoriteIds.includes(id as keyof CryptoPrices) : false);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const [prices, setPrices] = useState<CryptoPrices>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setPrices({});

    getCryptoPrices()
      .then((data) => {
        if (active) setPrices(data);
      })
      .catch(() => {
        if (active) setError('No fue posible obtener la cotización en este momento.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, retryCount]);

  if (!coin) return <section className="detail-panel"><h1>Criptomoneda inexistente</h1><p>La dirección no corresponde con una criptomoneda disponible.</p><Link to="/">Volver a las cotizaciones</Link></section>;
  const price = prices[coin.id]?.usd;
  return <section className="detail-panel">
    <Link to="/" className="back-link">← Volver a las cotizaciones</Link>
    <p className="eyebrow">DETALLE DE ACTIVO</p><h1>{coin.name} ({coin.ticker})</h1>
    <button className="favorite-button" type="button" aria-pressed={isFavorite} onClick={() => toggleFavorite(coin.id)}>{isFavorite ? '★ Marcada como favorita' : '☆ Marcar como favorita'}</button>
    <p className="detail-description">{coin.description}</p>
    <h2>Precio actual</h2>
    {loading ? (
      <p role="status">Cargando cotización...</p>
    ) : error ? (
      <div className="recovery-actions">
        <p role="alert">{error}</p>
        <button className="secondary-button" type="button" onClick={() => setRetryCount((previous) => previous + 1)}>Reintentar consulta</button>
      </div>
    ) : typeof price === 'number' ? (
      <p className="crypto-price">US$ {currencyFormatter.format(price)}</p>
    ) : (
      <p>No hay una cotización disponible para este activo.</p>
    )}
  </section>;
}
