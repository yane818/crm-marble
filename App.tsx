import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import BonDeCommande from './pages/BonDeCommande';
import Clients from './pages/Clients';
import Produits from './pages/Produits';
import Stock from './pages/Stock';
import PlaceholderPage from './pages/PlaceholderPage';
import Dashboard from './pages/Dashboard';
import Caisse from './pages/Caisse';

const App: React.FC = () => {
  return (
    <HashRouter>
      <MainLayout />
    </HashRouter>
  );
};

const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const getPageTitle = (pathname: string): string => {
    if (pathname === '/') return 'Tableau de Bord';
    const title = pathname.replace('/', '').replace(/([A-Z])/g, ' $1').trim();
    if (title.toLowerCase() === 'bon de commande') return 'Bon De Commande';
    return title.charAt(0).toUpperCase() + title.slice(1);
  };
  
  return (
    <div className="flex h-screen bg-gray-200 dark:bg-gray-800 font-sans">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header pageTitle={getPageTitle(location.pathname)} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 dark:bg-gray-800">
          <div className="container mx-auto px-6 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/Bon De Commande" element={<BonDeCommande />} />
              <Route path="/Caisse" element={<Caisse />} />
              <Route path="/Livraison" element={<PlaceholderPage title="Livraison" />} />
              <Route path="/Achats" element={<PlaceholderPage title="Achats" />} />
              <Route path="/Mouvement Produit" element={<PlaceholderPage title="Mouvement Produit" />} />
              <Route path="/Stock Actuelle" element={<Stock />} />
              <Route path="/Situation Client" element={<PlaceholderPage title="Situation Client" />} />
              <Route path="/Avoirs" element={<PlaceholderPage title="Avoirs" />} />
              <Route path="/Situation Fournisseur" element={<PlaceholderPage title="Situation Fournisseur" />} />
              <Route path="/Facturation" element={<PlaceholderPage title="Facturation" />} />
              <Route path="/Benefice" element={<PlaceholderPage title="Bénéfice" />} />
              <Route path="/Clients" element={<Clients />} />
              <Route path="/Produit" element={<Produits />} />
              <Route path="/Administration" element={<PlaceholderPage title="Administration" />} />
              <Route path="/Stock Initiale" element={<PlaceholderPage title="Stock Initiale" />} />
              <Route path="/Fournisseur" element={<PlaceholderPage title="Fournisseur" />} />
              <Route path="/Sauvegarder Data Base" element={<PlaceholderPage title="Sauvegarder Data Base" />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;