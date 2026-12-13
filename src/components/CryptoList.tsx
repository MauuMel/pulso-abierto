import type { CryptoInfo, CryptoPrices, FavoriteFilter } from '../types';
import { cryptocurrencies } from '../data/cryptocurrencies';
import { CryptoCard } from './CryptoCard';

interface CryptoListProps { prices: CryptoPrices; searchTerm: string; filter: FavoriteFilter; favoriteIds: CryptoInfo['id'][]; onToggleFavorite: (id: CryptoInfo['id']) => void; }
export function CryptoList({ prices, searchTerm, filter, favoriteIds, onToggleFavorite }: CryptoListProps) {
  const availableCoins = cryptocurrencies.filter((coin) => typeof prices[coin.id]?.usd === 'number');
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase('es');
  const visibleCoins = availableCoins.filter((coin) => {
    const matchesText = `${coin.name} ${coin.ticker}`.toLocaleLowerCase('es').includes(normalizedSearch);
    const matchesFilter = filter === 'all' || favoriteIds.includes(coin.id);
    return matchesText && matchesFilter;
  });
  return <>
    <p className="results-count" aria-live="polite">{visibleCoins.length} de {availableCoins.length} resultados</p>
    <div className="crypto-grid">
      {visibleCoins.length ? visibleCoins.map((coin) => {
        const price = prices[coin.id]?.usd;
        if (typeof price !== 'number') return null;
        return <CryptoCard key={coin.id} coin={coin} price={price} isFavorite={favoriteIds.includes(coin.id)} onToggleFavorite={onToggleFavorite} />;
      }) : <p className="empty-message">{filter === 'favorites' && favoriteIds.length === 0 ? 'Todavía no marcaste criptomonedas como favoritas.' : 'No se encontraron criptomonedas que coincidan con los criterios.'}</p>}
    </div>
  </>;
}
