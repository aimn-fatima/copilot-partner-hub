import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './shell';
import { HomePage } from './home';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
