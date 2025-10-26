
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { DollarSign, Users, ShoppingCart, Package, Plus } from '../components/icons';
import { useMockData } from '../hooks/useMockData';
import { Product } from '../types';

// Mock data for recent orders
const recentOrders = [
  { id: 'CMD-0123', client: 'JAMAL', date: '2024-07-28', total: 1250.50, status: 'Livrée' },
  { id: 'CMD-0122', client: 'SOTRACHE', date: '2024-07-27', total: 850.00, status: 'En attente' },
  { id: 'CMD-0121', client: 'BIDAOUI GROS', date: '2024-07-27', total: 3200.00, status: 'Livrée' },
  { id: 'CMD-0120', client: 'HASSAN PASSAGER', date: '2024-07-26', total: 540.75, status: 'Annulée' },
  { id: 'CMD-0119', client: 'ABD ESALM MARBRE', date: '2024-07-25', total: 1800.00, status: 'Livrée' },
];

const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string; color: string }> = ({ icon: Icon, title, value, color }) => (
  <Card className={`flex items-center p-4 ${color}`}>
    <div className="p-3 rounded-full bg-white bg-opacity-30">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div className="ml-4">
      <p className="text-sm font-medium text-white opacity-90">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </Card>
);

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Livrée':
      return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full dark:bg-green-700 dark:text-green-100">Livrée</span>;
    case 'En attente':
      return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full dark:bg-yellow-700 dark:text-yellow-100">En attente</span>;
    case 'Annulée':
      return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-200 rounded-full dark:bg-red-700 dark:text-red-100">Annulée</span>;
    default:
      return <span className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-200 rounded-full dark:bg-gray-700 dark:text-gray-100">{status}</span>;
  }
};


const Dashboard: React.FC = () => {
    const { products } = useMockData();
    const lowStockProducts = products.filter(p => p.stock && p.stock < 50);

    return (
        <div className="space-y-6">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={DollarSign} title="Total des Ventes" value="125,670 MAD" color="bg-blue-500" />
                <StatCard icon={Users} title="Clients Actifs" value="84" color="bg-green-500" />
                <StatCard icon={ShoppingCart} title="Commandes en Attente" value="15" color="bg-yellow-500" />
                <StatCard icon={Package} title="Produits en Stock" value="650" color="bg-red-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <Card title="Dernières Commandes" className="lg:col-span-2">
                    <div className="overflow-x-auto">
                      <DataTable
                          columns={['ID Commande', 'Client', 'Date', 'Total', 'Statut']}
                          data={recentOrders}
                          renderRow={(order) => (
                              <>
                                  <td className="px-4 py-3 font-mono text-sm">{order.id}</td>
                                  <td className="px-4 py-3">{order.client}</td>
                                  <td className="px-4 py-3">{order.date}</td>
                                  <td className="px-4 py-3 font-semibold">{order.total.toFixed(2)} MAD</td>
                                  <td className="px-4 py-3">{getStatusBadge(order.status)}</td>
                              </>
                          )}
                      />
                    </div>
                </Card>

                <div className="space-y-6">
                     <Card title="Accès Rapide">
                        <div className="flex flex-col space-y-3">
                             <Link to="/Bon De Commande" className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                                <Plus className="w-5 h-5 mr-3" />
                                Nouvelle Commande
                            </Link>
                             <Link to="/Clients" className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors">
                                <Users className="w-5 h-5 mr-3" />
                                Ajouter Client
                            </Link>
                             <Link to="/Stock Actuelle" className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Package className="w-5 h-5 mr-3" />
                                Voir le Stock
                            </Link>
                        </div>
                    </Card>
                    
                    <Card title="Produits à faible stock">
                        {lowStockProducts.length > 0 ? (
                            <ul className="space-y-2 max-h-48 overflow-y-auto">
                                {lowStockProducts.map((p: Product) => (
                                    <li key={p.id} className="flex justify-between items-center text-sm p-2 rounded-md bg-red-100 dark:bg-red-900/50">
                                        <span className="text-gray-800 dark:text-gray-200">{p.designation}</span>
                                        <span className="font-bold text-red-600 dark:text-red-400">Qté: {p.stock}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                             <p className="text-sm text-center text-gray-500 dark:text-gray-400 py-4">Aucun produit en faible stock.</p>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
