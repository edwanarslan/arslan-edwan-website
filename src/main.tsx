import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';

// Directory-index hosting may serve /blog/ for /blog. Normalize the path before
// Wouter starts so nested-route refreshes can use prerendered index.html files.
if (window.location.pathname.length > 1 && window.location.pathname.endsWith('/')) {
  window.history.replaceState(
    window.history.state,
    '',
    window.location.pathname.replace(/\/+$/, '') + window.location.search + window.location.hash
  );
}

createRoot(document.getElementById('root')!).render(<App />);
