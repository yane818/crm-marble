import React, { useState, useMemo } from 'react';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { useMockData } from '../hooks/useMockData';
import { Wallet, TrendingUp, TrendingDown, DollarSign, ArrowUpCircle, ArrowDownCircle, Trash2 } from '../components/icons';
import { Client } from '../types';

type TransactionType = 'recette' | 'dépense';

interface Transaction {
    id: number;
    time: string;
    type: TransactionType;
    description: string;
    amount: number;
}

const StatCard: React.FC<{ icon: React.ElementType; title: string; value: string; color: string; }> = ({ icon: Icon, title, value, color }) => (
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

const Caisse: React.FC = () => {
    const { clients } = useMockData();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [activeTab, setActiveTab] = useState<TransactionType>('recette');
    const [openingBalance] = useState(1500.00); // Mock opening balance

    const { totalRecettes, totalDépenses, soldeActuel } = useMemo(() => {
        const totalRecettes = transactions
            .filter(t => t.type === 'recette')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalDépenses = transactions
            .filter(t => t.type === 'dépense')
            .reduce((sum, t) => sum + t.amount, 0);

        const soldeActuel = openingBalance + totalRecettes - totalDépenses;

        return { totalRecettes, totalDépenses, soldeActuel };
    }, [transactions, openingBalance]);

    const handleAddTransaction = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const amount = parseFloat(formData.get('amount') as string);
        let description = formData.get('description') as string;
        const clientId = formData.get('client') as string;

        if (activeTab === 'recette' && clientId) {
            const client = clients.find(c => c.id === parseInt(clientId));
            if (client) {
                description = `Vente client: ${client.name} - ${description}`;
            }
        }

        if (!amount || isNaN(amount) || !description) return;

        const newTransaction: Transaction = {
            id: Date.now(),
            time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            type: activeTab,
            description,
            amount,
        };

        setTransactions([newTransaction, ...transactions]);
        e.currentTarget.reset();
    };

    const handleDeleteTransaction = (id: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
            setTransactions(transactions.filter(t => t.id !== id));
        }
    };
    
    const getTransactionTypeBadge = (type: TransactionType) => {
        return type === 'recette' ? (
            <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full dark:bg-green-700 dark:text-green-100">Recette</span>
        ) : (
            <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-200 rounded-full dark:bg-red-700 dark:text-red-100">Dépense</span>
        );
    };

    const TransactionForm: React.FC = () => (
        <form onSubmit={handleAddTransaction} className="space-y-4">
            <div className="flex flex-col">
                <label htmlFor="amount" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Montant (MAD)</label>
                <input type="number" step="0.01" id="amount" name="amount" required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            {activeTab === 'recette' && (
                <div className="flex flex-col">
                    <label htmlFor="client" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Client (Optionnel)</label>
                    <select id="client" name="client" className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600">
                        <option value="">Client au comptant</option>
                        {clients.map((client: Client) => (
                            <option key={client.id} value={client.id}>{client.name}</option>
                        ))}
                    </select>
                </div>
            )}
            <div className="flex flex-col">
                <label htmlFor="description" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Description</label>
                <textarea id="description" name="description" required rows={3} className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className={`w-full flex items-center justify-center px-4 py-3 text-sm font-semibold text-white rounded-lg transition-colors ${activeTab === 'recette' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}>
                {activeTab === 'recette' ? <><ArrowUpCircle className="w-5 h-5 mr-2" /> Encaisser</> : <><ArrowDownCircle className="w-5 h-5 mr-2" /> Enregistrer Dépense</>}
            </button>
        </form>
    );

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={Wallet} title="Solde Initial" value={`${openingBalance.toFixed(2)} MAD`} color="bg-gray-500" />
                <StatCard icon={TrendingUp} title="Total Recettes" value={`${totalRecettes.toFixed(2)} MAD`} color="bg-green-500" />
                <StatCard icon={TrendingDown} title="Total Dépenses" value={`${totalDépenses.toFixed(2)} MAD`} color="bg-red-500" />
                <StatCard icon={DollarSign} title="Solde Actuel" value={`${soldeActuel.toFixed(2)} MAD`} color={soldeActuel >= 0 ? 'bg-blue-500' : 'bg-orange-600'} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Mouvements de la Caisse Aujourd'hui" className="lg:col-span-2">
                    <div className="h-[500px] overflow-y-auto">
                        <DataTable
                            columns={['Heure', 'Type', 'Description', 'Montant', 'Actions']}
                            data={transactions}
                            renderRow={(transaction: Transaction) => (
                                <>
                                    <td className="px-4 py-3 text-xs">{transaction.time}</td>
                                    <td className="px-4 py-3">{getTransactionTypeBadge(transaction.type)}</td>
                                    <td className="px-4 py-3">{transaction.description}</td>
                                    <td className={`px-4 py-3 font-semibold ${transaction.type === 'recette' ? 'text-green-500' : 'text-red-500'}`}>{transaction.amount.toFixed(2)}</td>
                                    <td className="px-4 py-3">
                                        <button onClick={() => handleDeleteTransaction(transaction.id)} className="text-gray-400 hover:text-red-500">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </>
                            )}
                        />
                         {transactions.length === 0 && (
                            <div className="text-center py-10">
                                <p className="text-gray-500 dark:text-gray-400">Aucune transaction pour aujourd'hui.</p>
                            </div>
                        )}
                    </div>
                </Card>

                <Card>
                     <div className="flex border-b border-gray-200 dark:border-gray-700">
                        <button onClick={() => setActiveTab('recette')} className={`flex-1 py-2 px-4 text-sm font-medium text-center ${activeTab === 'recette' ? 'text-green-600 border-b-2 border-green-600 dark:text-green-400 dark:border-green-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}>
                            Ajouter Recette
                        </button>
                        <button onClick={() => setActiveTab('dépense')} className={`flex-1 py-2 px-4 text-sm font-medium text-center ${activeTab === 'dépense' ? 'text-red-600 border-b-2 border-red-600 dark:text-red-400 dark:border-red-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}>
                            Ajouter Dépense
                        </button>
                    </div>
                    <div className="p-4">
                        <TransactionForm />
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Caisse;