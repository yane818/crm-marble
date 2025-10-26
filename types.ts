
export interface Client {
  id: number;
  name: string;
  address: string;
  ice: string;
}

export interface Product {
  id: number;
  designation: string;
  sellPrice: number;
  stock?: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  long?: number;
  larg?: number;
  total: number;
}

export interface Order {
  id: number;
  client: Client;
  items: OrderItem[];
  total: number;
  date: string;
}
