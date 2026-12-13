import type { CryptoInfo } from '../types';

interface FavoriteButtonProps {
  coinId: CryptoInfo['id'];
  isFavorite: boolean;
  onToggleFavorite: (id: CryptoInfo['id']) => void;
}

export function FavoriteButton({ coinId, isFavorite, onToggleFavorite }: FavoriteButtonProps) {
  return (
    <button
      className="favorite-button"
      type="button"
      aria-pressed={isFavorite}
      onClick={() => onToggleFavorite(coinId)}
    >
      {isFavorite ? '★ Marcada como favorita' : '☆ Marcar como favorita'}
    </button>
  );
}
