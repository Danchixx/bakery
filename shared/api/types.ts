export type UserRole = 'customer' | 'admin'
export type OrderStatus = 'pending' | 'confirmed' | 'in_production' | 'ready' | 'delivered' | 'cancelled'
export type PaymentMethod = 'cod' | 'gcash'
export type PaymentStatus = 'unpaid' | 'paid' | 'overridden' | 'refunded'
export type CustomOrderStatus =
  | 'pending_review'
  | 'approved'
  | 'awaiting_payment'
  | 'paid'
  | 'in_production'
  | 'completed'
  | 'delivered'
  | 'rejected'
export type PaymentProvider = 'paymongo' | 'admin_override' | 'cod'

export interface User {
  id: string
  email: string
  full_name: string
  role: UserRole
  phone: string | null
  address: string | null
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
}

export interface Product {
  id: string
  category_id: string
  category?: Category
  name: string
  description: string | null
  price: number
  image_url: string | null
  is_available: boolean
  stock_qty: number | null
  created_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product?: Product
  quantity: number
  unit_price: number
}

export interface Order {
  id: string
  user_id: string
  user?: User
  status: OrderStatus
  payment_method: PaymentMethod
  payment_status: PaymentStatus
  total: number
  delivery_address: string | null
  notes: string | null
  completed_image_url?: string | null
  order_items?: OrderItem[]
  payments?: Payment[]
  created_at: string
  updated_at: string
}

export interface CustomOrder {
  id: string
  user_id: string
  user?: User
  description: string
  reference_image_url: string | null
  desired_date: string | null
  notes: string | null
  status: CustomOrderStatus
  quoted_price: number | null
  admin_override: boolean
  completed_image_url: string | null
  converted_order_id: string | null
  payments?: Payment[]
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  order_id: string | null
  custom_order_id: string | null
  provider: PaymentProvider
  reference_no: string | null
  status: PaymentStatus
  amount: number
  paid_at: string | null
  created_at: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface DashboardStats {
  totalOrders: number
  pendingOrders: number
  inProductionOrders: number
  pendingCustomOrders: number
  todayRevenue: number
  monthRevenue: number
  totalProducts: number
}
