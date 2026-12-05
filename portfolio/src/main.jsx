import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const root = document.getElementById('root');
const app = <BrowserRouter><App/></BrowserRouter>;
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && (root.dataset.page === currentPath || root.dataset.page === '/404')) hydrateRoot(root, app);
else createRoot(root).render(app);
