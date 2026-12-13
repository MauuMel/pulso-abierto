import type { CryptoPrices } from '../types';

const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

function isCryptoPrices(value: unknown): value is CryptoPrices {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const data = value as Record<string, unknown>;
  for (const id of ['bitcoin', 'ethereum', 'solana'] as const) {
    if (!(id in data)) continue;
    const coin = data[id];
    if (typeof coin !== 'object' || coin === null || !('usd' in coin) || typeof coin.usd !== 'number' || !Number.isFinite(coin.usd) || coin.usd < 0) return false;
  }
  return true;
}

export async function getCryptoPrices(): Promise<CryptoPrices> {
  const demoMode = new URLSearchParams(window.location.search).get('demo');
  if (demoMode === 'empty') return {};
  if (demoMode === 'error' && sessionStorage.getItem('pulso-demo-error-used') !== 'true') {
    sessionStorage.setItem('pulso-demo-error-used', 'true');
    throw new Error('Error de prueba del modo de demostración.');
  }
  if (demoMode === 'error') sessionStorage.removeItem('pulso-demo-error-used');
  const response = await fetch(API_URL, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`La API respondió con el estado HTTP ${response.status}.`);
  const data: unknown = await response.json();
  if (!isCryptoPrices(data)) throw new Error('La respuesta de CoinGecko no tiene el formato esperado.');
  return data;
}
