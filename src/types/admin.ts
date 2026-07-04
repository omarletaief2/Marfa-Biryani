export interface MenuItem {
  id: number;
  name: string;
  nameAr: string;
  category: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
  featured: boolean;
  lastUpdated: string;
}

export interface Order {
  id: string;
  customer: string;
  items: string[];
  total: number;
  status: "pending" | "preparing" | "ready" | "delivered" | "cancelled";
  payment: "paid" | "unpaid" | "refunded";
  date: string;
  phone: string;
  note?: string;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  orders: number;
  spent: number;
  lastOrder: string;
  favorite: string;
  avatar?: string;
}

export interface Review {
  id: number;
  customer: string;
  rating: number;
  date: string;
  review: string;
  replied: boolean;
}

export interface Reservation {
  id: number;
  customer: string;
  phone: string;
  email?: string;
  guests: number;
  date: string;
  time: string;
  occasion?: string;
  status: "pending" | "approved" | "completed" | "cancelled";
  note?: string;
  created_at?: string;
}

export interface Staff {
  id: number;
  name: string;
  role: "admin" | "manager" | "cashier" | "kitchen";
  email: string;
  phone: string;
  active: boolean;
}

export interface Notification {
  id: number;
  type: "order" | "reservation" | "review" | "system" | "inventory";
  message: string;
  date: string;
  read: boolean;
}

export interface KPI {
  label: string;
  value: string;
  change: number;
  icon: string;
}
