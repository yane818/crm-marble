
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { useMockData } from '../hooks/useMockData';
import { Product } from '../types';
import { Plus } from '../components/icons';

const Produits: React.FC = () => {
    const { products: initialProducts } = useMockData();
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const handleAddNew = () => {
        setEditingProduct(null);
        setIsFormVisible(true);
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsFormVisible(true);
    };

    const handleDelete = (productId: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
            setProducts(products.filter(p => p.id !== productId));
        }
    };

    const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newProduct: Product = {
            id: editingProduct?.id || Math.max(0, ...products.map(p => p.id)) + 1,
            designation: formData.get('designation') as string,
            sellPrice: parseFloat(formData.get('sellPrice') as string),
            stock: parseInt(formData.get('stock') as string, 10),
        };

        if (editingProduct) {
            setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
        } else {
            setProducts([...products, newProduct]);
        }
        setIsFormVisible(false);
        setEditingProduct(null);
    };

    const ProductForm = () => (
        <Card title={editingProduct ? 'Modifier Produit' : 'Ajouter Nouveau Produit'} className="mb-6">
            <form onSubmit={handleSave}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col md:col-span-2">
                        <label htmlFor="designation" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Désignation</label>
                        <input type="text" id="designation" name="designation" defaultValue={editingProduct?.designation} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600" />
                    </div>
                     <div className="flex flex-col">
                        <label htmlFor="stock" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Stock</label>
                        <input type="number" step="1" id="stock" name="stock" defaultValue={editingProduct?.stock ?? 0} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600" />
                    </div>
                    <div className="flex flex-col">
                        <label htmlFor="sellPrice" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Prix de Vente</label>
                        <input type="number" step="0.01" id="sellPrice" name="sellPrice" defaultValue={editingProduct?.sellPrice} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600" />
                    </div>
                </div>
                <div className="flex justify-end space-x-4 mt-4">
                    <button type="button" onClick={() => setIsFormVisible(false)} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Annuler</button>
                    <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Sauvegarder</button>
                </div>
            </form>
        </Card>
    );

    return (
        <div className="space-y-6">
            {!isFormVisible && (
                <div className="flex justify-end">
                    <button onClick={handleAddNew} className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                        <Plus className="w-5 h-5 mr-2" />
                        Ajouter Nouveau Produit
                    </button>
                </div>
            )}

            {isFormVisible && <ProductForm />}
            <Card title="Liste des Produits">
                <DataTable
                    columns={['N° Produit', 'Désignation', 'Prix de Vente', 'Stock', 'Actions']}
                    data={products}
                    renderRow={(product: Product) => (
                        <>
                            <td className="px-4 py-3">{product.id}</td>
                            <td className="px-4 py-3 font-medium">{product.designation}</td>
                            <td className="px-4 py-3">{product.sellPrice.toFixed(4)}</td>
                            <td className="px-4 py-3">{product.stock}</td>
                            <td className="px-4 py-3">
                                <div className="flex items-center space-x-4">
                                    <button onClick={() => handleEdit(product)} className="text-yellow-500 hover:text-yellow-700">Modifier</button>
                                    <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700">Supprimer</button>
                                </div>
                            </td>
                        </>
                    )}
                />
            </Card>
        </div>
    );
};

export default Produits;
