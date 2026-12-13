import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { CryptoDetailPage } from '../pages/CryptoDetailPage';
import { useFavoritesStore } from '../stores/favoritesStore';

vi.mock('../services/cryptoService', () => ({ getCryptoPrices: vi.fn() }));
const mockedGetCryptoPrices = vi.mocked(await import('../services/cryptoService').then((module) => module.getCryptoPrices));
const prices = { bitcoin: { usd: 65000 }, ethereum: { usd: 3500 }, solana: { usd: 150 } };

function renderHome() {
  return render(<MemoryRouter initialEntries={['/']}><Routes><Route path="/" element={<HomePage />} /><Route path="/criptomonedas/:id" element={<CryptoDetailPage />} /></Routes></MemoryRouter>);
}

afterEach(() => {
  localStorage.clear();
  useFavoritesStore.setState({ favoriteIds: [] });
});

describe('comportamientos de la aplicación', () => {
  it('marca una criptomoneda como favorita y representa el cambio', async () => {
    const user = userEvent.setup();
    mockedGetCryptoPrices.mockResolvedValue(prices);
    renderHome();
    await user.click(screen.getByRole('button', { name: 'Aplicar búsqueda' }));
    await screen.findByText(/Consulta completada/);
    const favoriteButton = screen.getAllByRole('button', { name: '☆ Marcar como favorita' })[0];
    await user.click(favoriteButton);
    expect(screen.getByRole('button', { name: '★ Marcada como favorita' })).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favorites') ?? '{}').state.favoriteIds).toEqual(['bitcoin']);
    await user.click(screen.getByRole('button', { name: '★ Marcada como favorita' }));
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favorites') ?? '{}').state.favoriteIds).toEqual([]);
  });

  it('muestra carga y luego las cotizaciones recibidas', async () => {
    mockedGetCryptoPrices.mockResolvedValue(prices);
    renderHome();
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar búsqueda' }));
    expect(screen.getByText('Consultando los precios. Por favor, esperá...')).toBeInTheDocument();
    expect(await screen.findByText(/Consulta completada/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bitcoin' })).toBeInTheDocument();
  });

  it('muestra error comprensible y permite reintentar', async () => {
    const user = userEvent.setup();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    mockedGetCryptoPrices.mockRejectedValueOnce(new Error('fallo simulado')).mockResolvedValueOnce(prices);
    renderHome();
    await user.click(screen.getByRole('button', { name: 'Aplicar búsqueda' }));
    expect(await screen.findByText(/No pudimos obtener las cotizaciones/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reintentar consulta' }));
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Bitcoin' })).toBeInTheDocument());
    expect(mockedGetCryptoPrices).toHaveBeenCalledTimes(2);
  });

  it('comparte el favorito entre el detalle y el listado', async () => {
    const user = userEvent.setup();
    mockedGetCryptoPrices.mockResolvedValue(prices);
    render(<MemoryRouter initialEntries={['/criptomonedas/bitcoin']}><Routes><Route path="/" element={<HomePage />} /><Route path="/criptomonedas/:id" element={<CryptoDetailPage />} /></Routes></MemoryRouter>);
    await screen.findByText('US$ 65.000,00');
    await user.click(screen.getByRole('button', { name: '☆ Marcar como favorita' }));
    expect(screen.getByRole('button', { name: '★ Marcada como favorita' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('link', { name: /Volver a las cotizaciones/ }));
    await user.click(await screen.findByRole('button', { name: 'Aplicar búsqueda' }));
    const listedFavorite = await screen.findByRole('button', { name: '★ Marcada como favorita' });
    expect(listedFavorite).toHaveAttribute('aria-pressed', 'true');
  });
});
