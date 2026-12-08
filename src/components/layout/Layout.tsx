import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CookieBanner } from './CookieBanner';
import { ExecutiveClosingCta } from '../sections/ExecutiveClosingCta';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#071739] transition-colors duration-300 dark:bg-[#071739] dark:text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">{children}</main>
      {pathname !== '/contacto' &&
        pathname !== '/auditoria' &&
        pathname !== '/ingenieria-cloud' &&
        pathname !== '/laboratorio' && <ExecutiveClosingCta />}
      <Footer />
      <CookieBanner />
    </div>
  );
};
