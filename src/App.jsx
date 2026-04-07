import React, { useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const pageContent = useMemo(() => {
    if (activePage === 'services') {
      return <ServicesPage />;
    }

    if (activePage === 'portfolio') {
      return <PortfolioPage />;
    }

    if (activePage === 'contact') {
      return <ContactPage />;
    }

    return <HomePage onGoServices={() => setActivePage('services')} />;
  }, [activePage]);

  return (
    <div className="app-shell">
      <div className="site-container">
        <Header activePage={activePage} setActivePage={setActivePage} />
        <main>{pageContent}</main>
        <Footer />
      </div>
    </div>
  );
}
