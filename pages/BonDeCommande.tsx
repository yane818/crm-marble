
import React, { useState } from 'react';
import { useMockData } from '../hooks/useMockData';
import { Client, Product, OrderItem } from '../types';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { Printer, Plus, Trash2, Edit } from '../components/icons';

const BonDeCommande: React.FC = () => {
    const { clients, products } = useMockData();
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
    const [selectedClientIndex, setSelectedClientIndex] = useState<number | null>(null);
    const [selectedProductIndex, setSelectedProductIndex] = useState<number | null>(null);

    const handleClientSelect = (client: Client, index: number) => {
        setSelectedClient(client);
        setSelectedClientIndex(index);
    };

    const handleProductSelect = (product: Product, index: number) => {
        setSelectedProduct(product);
        setSelectedProductIndex(index);
        const newOrderItem: OrderItem = {
            product: product,
            quantity: 1,
            total: product.sellPrice,
        };
        // Avoid adding duplicates, instead, we could increment quantity in a real app
        if (!currentOrderItems.find(item => item.product.id === product.id)) {
            setCurrentOrderItems([...currentOrderItems, newOrderItem]);
        }
    };

    const calculateOrderTotal = () => {
        return currentOrderItems.reduce((sum, item) => sum + item.total, 0).toFixed(2);
    };

    const removeOrderItem = (productId: number) => {
        setCurrentOrderItems(currentOrderItems.filter(item => item.product.id !== productId));
    };

    return (
        <div className="space-y-6">
            <Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <div className="flex items-center space-x-2">
                        <label className="font-semibold">Client:</label>
                        <span>{selectedClient ? `${selectedClient.id} - ${selectedClient.name}` : 'N/A'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <label className="font-semibold">N° Cde:</label>
                        <input type="text" defaultValue="0" className="w-20 bg-gray-100 dark:bg-gray-700 p-1 rounded" />
                    </div>
                     <div className="flex items-center justify-end space-x-2">
                        <button className="bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 flex items-center"><Printer className="w-4 h-4 mr-2"/>Imprimer Bon Annulée</button>
                        <button className="bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600">Creer La Commande</button>
                        <button className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600">Annuler Bon</button>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-4">
                    <Card title="Clients" className="flex-1">
                        <div className="h-64 overflow-y-auto">
                            <DataTable
                                columns={['N°', 'Nom Client']}
                                data={clients}
                                // FIX: The type signature of onRowClick in DataTable now matches the handler.
                                onRowClick={(client: Client, index: number) => handleClientSelect(client, index)}
                                selectedRowIndex={selectedClientIndex ?? undefined}
                                renderRow={(client: Client) => (
                                    <>
                                        <td className="px-4 py-2 font-medium text-gray-900 dark:text-white whitespace-nowrap">{client.id}</td>
                                        <td className="px-4 py-2">{client.name}</td>
                                    </>
                                )}
                            />
                        </div>
                    </Card>
                    <Card title="Produits" className="flex-1">
                         <div className="h-64 overflow-y-auto">
                           <DataTable
                                columns={['N°', 'Désignation', 'Prix de vente']}
                                data={products}
                                // FIX: The type signature of onRowClick in DataTable now matches the handler.
                                onRowClick={(product: Product, index: number) => handleProductSelect(product, index)}
                                selectedRowIndex={selectedProductIndex ?? undefined}
                                renderRow={(product: Product) => (
                                    <>
                                        <td className="px-4 py-2 font-medium text-gray-900 dark:text-white whitespace-nowrap">{product.id}</td>
                                        <td className="px-4 py-2">{product.designation}</td>
                                        <td className="px-4 py-2">{product.sellPrice.toFixed(4)}</td>
                                    </>
                                )}
                            />
                        </div>
                    </Card>
                </div>

                <Card title="Détails de la Commande" className="lg:col-span-1">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold">Qté En Stock: {selectedProduct?.stock ?? 0}</h3>
                        <div className="flex space-x-2">
                            <button className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600"><Plus className="w-4 h-4"/></button>
                            <button className="bg-yellow-500 text-white p-2 rounded-md hover:bg-yellow-600"><Edit className="w-4 h-4"/></button>
                            <button className="bg-red-500 text-white p-2 rounded-md hover:bg-red-600"><Trash2 className="w-4 h-4"/></button>
                        </div>
                    </div>
                    <div className="h-[400px] overflow-y-auto bg-gray-800 p-2 rounded">
                         <DataTable
                                columns={['Produit', 'Qté', 'Long', 'Larg', 'Prix', 'Total', 'Actions']}
                                data={currentOrderItems}
                                renderRow={(item: OrderItem) => (
                                    <>
                                        <td className="px-4 py-2">{item.product.designation}</td>
                                        <td className="px-4 py-2"><input type="number" defaultValue={item.quantity} className="w-16 bg-gray-200 dark:bg-gray-700 p-1 rounded" /></td>
                                        <td className="px-4 py-2"><input type="number" defaultValue={item.long} className="w-16 bg-gray-200 dark:bg-gray-700 p-1 rounded" /></td>
                                        <td className="px-4 py-2"><input type="number" defaultValue={item.larg} className="w-16 bg-gray-200 dark:bg-gray-700 p-1 rounded" /></td>
                                        <td className="px-4 py-2">{item.product.sellPrice.toFixed(2)}</td>
                                        <td className="px-4 py-2">{item.total.toFixed(2)}</td>
                                        <td className="px-4 py-2">
                                            <button onClick={() => removeOrderItem(item.product.id)} className="text-red-500 hover:text-red-700">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </>
                                )}
                            />
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-700 flex justify-end items-center space-x-4">
                        <span className="text-lg font-bold">Total:</span>
                        <span className="text-xl font-bold text-green-500">{calculateOrderTotal()}</span>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default BonDeCommande;