
import { Client, Product } from '../types';

export const useMockData = () => {
    const clients: Client[] = [
        { id: 3, name: 'JAMAL', address: 'FES', ice: 'ICE001' },
        { id: 4, name: 'ABD ESALM MARBRE', address: 'RABAT', ice: 'ICE002' },
        { id: 5, name: 'BAKHCHA AIN CHEGAG', address: 'CASABLANCA', ice: 'ICE003' },
        { id: 9, name: 'BIDAOUI GROS', address: 'TANGER', ice: 'ICE004' },
        { id: 10, name: 'SOTRACHE', address: 'MEKNES', ice: 'ICE005' },
        { id: 12, name: 'AZIZE PAR', address: 'FES', ice: 'ICE006' },
        { id: 13, name: 'HASSAN PASSAGER', address: 'OUJDA', ice: 'ICE007' }
    ];

    const products: Product[] = [
        { id: 2, designation: 'MR MARRON IMPERIAL', sellPrice: 796.0000, stock: 150 },
        { id: 6, designation: 'MR ROUGE ALICANTE', sellPrice: 790.0000, stock: 210 },
        { id: 10, designation: 'GR MANDARIZ', sellPrice: 450.0000, stock: 80 },
        { id: 11, designation: 'GR TAN BRAWN', sellPrice: 1000.0000, stock: 120 },
        { id: 12, designation: 'GR ROUGE MULTICOULEUR', sellPrice: 1200.0000, stock: 45 },
        { id: 14, designation: 'GR LABRADOR BLEU', sellPrice: 1300.0000, stock: 90 },
    ];

    return { clients, products };
};
