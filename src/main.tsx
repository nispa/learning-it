import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../legacy/css/app.css';
import { App } from './app/App';
import { migrate } from './engine/progress';
import { projects } from './model/content';
import { store } from './app/state';

// Come nella v1.0: prima di tutto, le stelle delle missioni che hanno cambiato progetto passano al progetto nuovo.
migrate(store, Object.values(projects));
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
