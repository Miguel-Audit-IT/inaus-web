import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Auditoria } from './pages/Auditoria';
import { IngenieriaCloud } from './pages/IngenieriaCloud';
import { Academia } from './pages/Academia';
import { Laboratorio } from './pages/Laboratorio';
import { Perspectivas } from './pages/Perspectivas';
import { Proyectos } from './pages/Proyectos';
import { Nodos } from './pages/Nodos';
import { Contacto } from './pages/Contacto';
import { Legales } from './pages/Legales';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CookieConsentProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auditoria" element={<Auditoria />} />
              <Route path="/ingenieria-cloud" element={<IngenieriaCloud />} />
              <Route path="/academia" element={<Academia />} />
              <Route path="/laboratorio" element={<Laboratorio />} />
              <Route path="/perspectivas" element={<Perspectivas />} />
              <Route path="/proyectos" element={<Proyectos />} />
              <Route path="/nodos" element={<Nodos />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/legales" element={<Legales />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </CookieConsentProvider>
    </ThemeProvider>
  );
};

export default App;
