import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCryptoPrices } from '../services/cryptoService';

describe('servicio de cotizaciones', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('procesa una respuesta exitosa con datos tipados', async () => {
    const data = { bitcoin: { usd: 65000 }, ethereum: { usd: 3500 }, solana: { usd: 150 } };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => data }));
    await expect(getCryptoPrices()).resolves.toEqual(data);
  });

  it('rechaza una respuesta HTTP cuyo indicador ok es falso', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(getCryptoPrices()).rejects.toThrow('estado HTTP 503');
  });
});
