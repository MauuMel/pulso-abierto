import { useRef, useState } from 'react';
import type { AppState, CryptoPrices, FavoriteFilter } from '../types';
import { QueryControls } from '../components/QueryControls';
import { OperationStatus } from '../components/OperationStatus';
import { CryptoList } from '../components/CryptoList';
import { getCryptoPrices } from '../services/cryptoService';
import { useFavoritesStore } from '../stores/favoritesStore';

const initialMessage = 'Todavía no realizaste una consulta. Completá los controles y presioná el botón para comenzar.';

export function HomePage() {
  const [appState, setAppState] = useState<AppState>('initial');
  const [prices, setPrices] = useState<CryptoPrices>({});
  const [statusMessage, setStatusMessage] = useState(initialMessage);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<FavoriteFilter>('all');
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const requestNumber = useRef(0);

  async function handleSearch(text: string, selectedFilter: FavoriteFilter) {
    setSearchTerm(text);
    setFilter(selectedFilter);
    setAppState('loading');
    setStatusMessage('Consultando los precios. Por favor, esperá...');
    const currentRequest = ++requestNumber.current;
    try {
      const data = await getCryptoPrices();
      if (currentRequest !== requestNumber.current) return;
      setPrices(data);
      const count = Object.values(data).filter((coin) => typeof coin?.usd === 'number').length;
      setAppState(count === 0 ? 'empty' : 'success');
      setStatusMessage(count === 0 ? 'La consulta finalizó correctamente, pero no se encontraron cotizaciones. Podés volver a intentarlo.' : `Consulta completada. Se encontraron ${count} cotizaciones.`);
    } catch (error) {
      if (currentRequest !== requestNumber.current) return;
      console.error('Error al consultar las cotizaciones:', error);
      setAppState('error');
      setStatusMessage('No pudimos obtener las cotizaciones. Revisá tu conexión e intentá nuevamente. El servicio también puede estar temporalmente limitado.');
    }
  }

  return <>
    <section className="intro" aria-labelledby="page-title"><p className="eyebrow">Mercados Digitales</p><h1 id="page-title">Cotizaciones de criptomonedas</h1><p className="intro-text">Consultá el valor actual de Bitcoin, Ethereum y Solana expresado en dólares estadounidenses.</p></section>
    <section className="query-panel" aria-labelledby="query-title"><div><h2 id="query-title">Consultar precios</h2><p>Los valores se obtienen directamente de CoinGecko. Completá ambos controles para consultar y filtrar.</p></div>
      <QueryControls isLoading={appState === 'loading'} onSubmit={(text, selectedFilter) => void handleSearch(text, selectedFilter)} />
      <OperationStatus state={appState} message={statusMessage} onRetry={() => void handleSearch(searchTerm, filter)} />
    </section>
    <section className="results-section" aria-labelledby="results-title" aria-busy={appState === 'loading'}>
      <div className="section-heading"><div><p className="eyebrow">TUS RESULTADOS</p><h2 id="results-title">Precios actuales</h2></div><span className="currency-label">Moneda: USD</span></div>
      {appState === 'success' ? <CryptoList prices={prices} searchTerm={searchTerm} filter={filter} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} /> : <div className="crypto-grid"><p className="empty-message">{appState === 'loading' ? 'Estamos consultando las cotizaciones...' : appState === 'empty' ? 'No hay cotizaciones disponibles para mostrar en este momento.' : appState === 'error' ? 'No se pudieron cargar los precios. Podés reintentar la consulta.' : 'Cuando realices una consulta, las cotizaciones aparecerán en esta sección.'}</p></div>}
    </section>
  </>;
}
