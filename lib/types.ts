export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image_url: string;
  rating: number;
  delivery_time: string;
  min_order: number;
  cuisine_type: string;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  display_order: number;
  is_active: boolean;
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  is_vegan: boolean;
  is_halal: boolean;
  is_available: boolean;
  is_featured: boolean;
  created_at: string;
  restaurant?: Restaurant;
  category?: Category;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  total_amount: number;
  delivery_address: string;
  payment_status: 'pending' | 'paid' | 'failed';
  notes: string;
  created_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  price_at_time: number;
  item_name: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  phone: string;
  default_address: string;
  avatar_url: string;
  is_admin: boolean;
  created_at: string;
}
