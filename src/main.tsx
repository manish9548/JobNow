import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// 1. Pehle Mantine ki CSS
import "@mantine/core/styles.css"; 
// 2. Phir Tailwind ki CSS (Taki ye Mantine ko overwrite kar sake)
import './index.css'; 
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);