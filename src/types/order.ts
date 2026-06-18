export interface Order {
  id: number;
  customer_name: string;
  product_name: string;
  quantity: number;
  total_price: number;
  status: string;
}