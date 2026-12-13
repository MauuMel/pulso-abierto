import { Link, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CryptoDetailPage } from './pages/CryptoDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  return <>
    <header className="site-header"><div className="container header-content"><Link to="/" className="brand" aria-label="Pulso Abierto, inicio"><span className="brand-icon" aria-hidden="true">PA</span><span>Pulso Abierto</span></Link><p className="header-label">Información pública y abierta</p></div></header>
    <main className="container main-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/criptomonedas/:id" element={<CryptoDetailPage />} /><Route path="*" element={<NotFoundPage />} /></Routes></main>
    <footer className="site-footer"><div className="container footer-content"><p>&copy; {new Date().getFullYear()} Pulso Abierto</p><p>Fuente de datos: <a href="https://www.coingecko.com/" target="_blank" rel="noreferrer">CoinGecko</a></p><p>Proyecto académico desarrollado con React, Vite y TypeScript.</p></div></footer>
  </>;
}
export default App;
