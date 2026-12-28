import '../css/app.css';

import { Analytics } from '@vercel/analytics/react';
import { createRoot } from 'react-dom/client';
import Portfolio from './pages/portfolio';

const root = document.getElementById('root');

if (!root) {
    throw new Error('Root element not found.');
}

// Replace the crawlable fallback in #root so React content never duplicates it.
root.replaceChildren();

createRoot(root).render(
    <>
        <Portfolio />
        <Analytics />
    </>,
);
