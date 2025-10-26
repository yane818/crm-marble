
import React, { useState, useMemo } from 'react';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { useMockData } from '../hooks/useMockData';
import { Product } from '../types';
import { Search } from '../components/icons';

const Stock: React.FC = () => {
    const { products } = useMockData();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = useMemo(() => {
        if (!searchTerm) {
            return products;
        }
        return products.filter(product =>
            product.designation.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [products, searchTerm]);

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex items-center space-x-4">
                    <div className="relative flex-grow">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <Search className="w-5 h-5 text-gray-400" />
                        </span>
                        <input
                            type="text"
                            placeholder="Chercher par Réf Produit ou Désignation"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring"
                        />
                    </div>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                        Afficher resultats
                    </button>
                </div>
            </Card>

            <Card title="Stock Actuelle">
                 <DataTable
                    columns={['N° Produit', 'Désignation', 'Prix de Vente', 'Quantité en Stock', 'Valeur du stock']}
                    data={filteredProducts}
                    renderRow={(product: Product) => (
                        <>
                            <td className="px-4 py-3">{product.id}</td>
                            <td className="px-4 py-3 font-medium">{product.designation}</td>
                            <td className="px-4 py-3">{product.sellPrice.toFixed(4)}</td>
                            <td className={`px-4 py-3 font-semibold ${product.stock && product.stock < 50 ? 'text-red-500' : 'text-green-500'}`}>
                                {product.stock}
                            </td>
                            <td className="px-4 py-3">
                                {((product.stock || 0) * product.sellPrice).toFixed(2)}
                            </td>
                        </>
                    )}
                />
            </Card>
        </div>
    );
};

export default Stock;
