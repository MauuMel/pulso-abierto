import type { CryptoInfo } from '../types';

export const cryptocurrencies: CryptoInfo[] = [
  { id: 'bitcoin', name: 'Bitcoin', ticker: 'BTC', symbol: '₿', description: 'Bitcoin es una criptomoneda descentralizada que permite transferencias de valor entre personas sin depender de una autoridad central.' },
  { id: 'ethereum', name: 'Ethereum', ticker: 'ETH', symbol: 'Ξ', description: 'Ethereum es una plataforma blockchain programable que permite ejecutar contratos inteligentes y aplicaciones descentralizadas.' },
  { id: 'solana', name: 'Solana', ticker: 'SOL', symbol: '$', description: 'Solana es una red blockchain diseñada para procesar operaciones y aplicaciones descentralizadas con alta capacidad.' },
];

export const currencyFormatter = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 8 });
