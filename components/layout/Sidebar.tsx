import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  ShoppingCart, DollarSign, Truck, Package, Replace, LineChart, Users,
  FileText, BarChart2, Cog, DatabaseBackup, UserIcon, Clock, Building, User, ChevronsLeft, ChevronsRight
} from '../icons';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const navItems = [
  { icon: Home, label: 'Tableau de Bord', path: '/' },
  { icon: ShoppingCart, label: 'Bon De Commande', path: '/Bon De Commande' },
  { icon: DollarSign, label: 'Caisse', path: '/Caisse' },
  { icon: Truck, label: 'Livraison', path: '/Livraison' },
  { icon: Package, label: 'Achats', path: '/Achats' },
  { icon: Replace, label: 'Mouvement Produit', path: '/Mouvement Produit' },
  { icon: LineChart, label: 'Stock Actuelle', path: '/Stock Actuelle' },
  { icon: User, label: 'Situation Client', path: '/Situation Client' },
  { icon: FileText, label: 'Avoirs', path: '/Avoirs' },
  { icon: Building, label: 'Situation Fournisseur', path: '/Situation Fournisseur' },
  { icon: FileText, label: 'Facturation', path: '/Facturation' },
  { icon: BarChart2, label: 'Bénéfice', path: '/Benefice' },
  { icon: Users, label: 'Clients', path: '/Clients' },
  { icon: Package, label: 'Produit', path: '/Produit' },
  { icon: Cog, label: 'Administration', path: '/Administration' },
  { icon: LineChart, label: 'Stock Initiale', path: '/Stock Initiale' },
  { icon: Building, label: 'Fournisseur', path: '/Fournisseur' },
  { icon: DatabaseBackup, label: 'Sauvegarder Data Base', path: '/Sauvegarder Data Base' },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const activeLinkClass = "bg-blue-600 text-white";
  const inactiveLinkClass = "text-gray-300 hover:bg-gray-700 hover:text-white";

  return (
    <div className={`relative flex flex-col h-screen bg-gray-800 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-7 -right-3 z-10 p-1.5 bg-gray-700 text-white rounded-full shadow-md cursor-pointer hover:bg-blue-600 focus:outline-none transition-colors"
        aria-label={isOpen ? "Réduire la barre latérale" : "Développer la barre latérale"}
      >
        {isOpen ? <ChevronsLeft className="h-4 w-4" /> : <ChevronsRight className="h-4 w-4" />}
      </button>

      <div className="flex items-center justify-center h-20 border-b border-gray-700 flex-shrink-0">
        <h1 className={`text-2xl font-bold ${!isOpen && 'hidden'}`}>Marble ERP</h1>
        <Package className={`h-8 w-8 ${isOpen && 'hidden'}`} />
      </div>
      <nav className="flex-1 overflow-y-auto">
        <ul>
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center p-4 text-sm transition-colors duration-200 ${isActive ? activeLinkClass : inactiveLinkClass} ${isOpen ? '' : 'justify-center'}`
                }
              >
                <item.icon className="h-5 w-5" />
                <span className={`ml-4 ${!isOpen && 'hidden'}`}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center">
          <UserIcon className="h-8 w-8 rounded-full bg-gray-600 p-1" />
          <div className={`ml-3 ${!isOpen && 'hidden'}`}>
            <p className="text-sm font-semibold">Bonjour, SOUAIBNI</p>
            <div className="flex items-center text-xs text-gray-400">
              <Clock className="h-3 w-3 mr-1" />
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;