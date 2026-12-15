import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { ConnectionProvider } from './connection';
import './styles.css';
import './jobs.css';
import './video.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ConnectionProvider>
        <App />
      </ConnectionProvider>
    </HashRouter>
  </StrictMode>
);
