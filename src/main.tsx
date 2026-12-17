import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { DemoApp } from './demo/DemoApp';
// Después del panel: su CSS declara el orden de las capas.
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <DemoApp />
    </StrictMode>,
);
