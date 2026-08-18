export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: number;
  status: string;
  paymentMethod: "CASH" | "CARD" | null;
  paymentStatus: string;
  total: number;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  addressId: string | null;
  items: OrderItem[];
}
