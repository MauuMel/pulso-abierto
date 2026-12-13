export interface CryptoPrice { usd: number; }
export interface CryptoPrices { bitcoin?: CryptoPrice; ethereum?: CryptoPrice; solana?: CryptoPrice; }
export type CryptoId = keyof CryptoPrices;
export interface CryptoInfo { id: CryptoId; name: string; ticker: string; symbol: string; description: string; }
export type AppState = 'initial' | 'loading' | 'success' | 'empty' | 'error';
export type FavoriteFilter = 'all' | 'favorites';
