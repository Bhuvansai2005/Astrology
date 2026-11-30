import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Upgrade preloaded Google Fonts stylesheet without an inline onload handler (strict CSP)
const googleFontsLink = document.getElementById('gfonts-css');
if (googleFontsLink) {
  googleFontsLink.rel = 'stylesheet';
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
