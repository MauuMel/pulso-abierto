import { Link } from 'react-router-dom';
import type { CryptoInfo } from '../types';
import { currencyFormatter } from '../data/cryptocurrencies';
import { FavoriteButton } from './FavoriteButton';

interface CryptoCardProps { coin: CryptoInfo; price: number; isFavorite: boolean; onToggleFavorite: (id: CryptoInfo['id']) => void; }
export function CryptoCard({ coin, price, isFavorite, onToggleFavorite }: CryptoCardProps) {
  return (
    <article className="crypto-card">
      <div className="crypto-card-header"><span className="crypto-symbol" aria-hidden="true">{coin.symbol}</span><div><h3 className="crypto-name">{coin.name}</h3><p className="crypto-ticker">{coin.ticker}</p></div></div>
      <p className="crypto-price-label">Precio en dólares estadounidenses</p>
      <p className="crypto-price">US$ {currencyFormatter.format(price)}</p>
      <div className="card-actions">
        <FavoriteButton coinId={coin.id} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
        <Link className="detail-link" to={`/criptomonedas/${coin.id}`}>Ver detalle</Link>
      </div>
    </article>
  );
}
