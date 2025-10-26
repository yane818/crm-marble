
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import DataTable from '../components/ui/DataTable';
import { useMockData } from '../hooks/useMockData';
import { Client } from '../types';
// FIX: Removed unused and non-exported icons 'User', 'Building', 'MapPin', 'Phone', 'Hash'.
import { Plus } from '../components/icons';

const Clients: React.FC = () => {
  const { clients: initialClients } = useMockData();
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const handleAddNew = () => {
    setEditingClient(null);
    setIsFormVisible(true);
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setIsFormVisible(true);
  };

  const handleDelete = (clientId: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce client?')) {
      setClients(clients.filter(c => c.id !== clientId));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newClient: Client = {
      id: editingClient?.id || Math.max(0, ...clients.map(c => c.id)) + 1,
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      ice: formData.get('ice') as string,
    };

    if (editingClient) {
      setClients(clients.map(c => c.id === editingClient.id ? newClient : c));
    } else {
      setClients([...clients, newClient]);
    }
    setIsFormVisible(false);
    setEditingClient(null);
  };

  const ClientForm = () => (
    <Card title={editingClient ? 'Modifier Client' : 'Ajouter Nouveau Client'} className="mb-6">
      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="name" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Nom & Prénom</label>
            <input type="text" id="name" name="name" defaultValue={editingClient?.name} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="ice" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">ICE</label>
            <input type="text" id="ice" name="ice" defaultValue={editingClient?.ice} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="address" className="mb-1 font-semibold text-gray-700 dark:text-gray-300">Adresse</label>
            <input type="text" id="address" name="address" defaultValue={editingClient?.address} required className="p-2 bg-gray-100 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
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
            Ajouter Nouveau Client
          </button>
        </div>
      )}

      {isFormVisible && <ClientForm />}

      <Card title="Liste des Clients">
        <DataTable
          columns={['N° Client', 'Nom', 'Adresse', 'ICE', 'Actions']}
          data={clients}
          renderRow={(client: Client) => (
            <>
              <td className="px-4 py-3">{client.id}</td>
              <td className="px-4 py-3 font-medium">{client.name}</td>
              <td className="px-4 py-3">{client.address}</td>
              <td className="px-4 py-3">{client.ice}</td>
              <td className="px-4 py-3">
                <div className="flex items-center space-x-4">
                  <button onClick={() => handleEdit(client)} className="text-yellow-500 hover:text-yellow-700">Modifier</button>
                  <button onClick={() => handleDelete(client.id)} className="text-red-500 hover:text-red-700">Supprimer</button>
                </div>
              </td>
            </>
          )}
        />
      </Card>
    </div>
  );
};

export default Clients;