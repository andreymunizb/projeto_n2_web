import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { EventosProvider } from './context/EventosContext';

import Home from './pages/Home';
import MinhasInscricoes from './pages/MinhasInscricoes';
import Ajustes from './pages/Ajustes';

import './style.scss';

export default function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  return (
    <EventosProvider>
      <BrowserRouter>
        <div className="layout-app">
          
          <header className="topbar">
            <div className="topbar-container">
              <div className="brand">
                <h2>Eventos IFMS</h2>
              </div>
              <nav className="nav-links">
                <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Agenda</NavLink>
                <NavLink to="/inscricoes" className={({isActive}) => isActive ? "active" : ""}>Minhas Inscrições</NavLink>
                <NavLink to="/ajustes" className={({isActive}) => isActive ? "active" : ""}>Ajustes / Suporte</NavLink>
              </nav>
              <div className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
                <span className="dot"></span>
                {isOnline ? 'Online' : 'Offline'}
              </div>
            </div>
          </header>

          {!isOnline && (
            <div className="offline-toast">
              Você está offline! O aplicativo continua funcionando com os dados salvos.
            </div>
          )}

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/inscricoes" element={<MinhasInscricoes />} />
              <Route path="/ajustes" element={<Ajustes />} />
            </Routes>
          </main>

          <footer className="main-footer">
            <p>Este projeto e os arquivos utilizados têm fins exclusivamente educativos e acadêmicos.</p>
          </footer>

        </div>
      </BrowserRouter>
    </EventosProvider>
  );
}