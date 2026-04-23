import type { User, Category, Product, Order, CustomOrder, Payment, DashboardStats } from '../api/types'

export const mockUsers: User[] = [
  { id: 'u1', email: 'maria@email.com', full_name: 'Maria Reyes', role: 'customer', phone: '+63 912 345 6789', address: '123 Sampaguita St, Quezon City', created_at: '2024-01-10T08:00:00Z' },
  { id: 'u2', email: 'juan@email.com', full_name: 'Juan dela Cruz', role: 'customer', phone: '+63 917 234 5678', address: '45 Mayon Ave, Marikina', created_at: '2024-02-15T09:30:00Z' },
  { id: 'u3', email: 'ana@email.com', full_name: 'Ana Santos', role: 'customer', phone: '+63 920 111 2233', address: '78 Rizal Blvd, Pasig', created_at: '2024-03-01T10:00:00Z' },
  { id: 'admin1', email: 'admin@littlekitchen.ph', full_name: 'Admin User', role: 'admin', phone: '+63 999 888 7777', address: null, created_at: '2024-01-01T00:00:00Z' },
]

export const mockCategories: Category[] = [
  { id: 'cat1', name: 'Cakes', slug: 'cakes', description: 'Celebration and everyday cakes' },
  { id: 'cat2', name: 'Pastries', slug: 'pastries', description: 'Flaky and buttery pastries' },
  { id: 'cat3', name: 'Bread', slug: 'bread', description: 'Freshly baked breads and rolls' },
  { id: 'cat4', name: 'Cookies', slug: 'cookies', description: 'Homemade cookies and biscuits' },
  { id: 'cat5', name: 'Desserts', slug: 'desserts', description: 'Classic Filipino desserts' },
]

export const mockProducts: Product[] = [
  { id: 'p1', category_id: 'cat1', name: 'Ube Chiffon Cake', description: 'Light and fluffy ube chiffon with whipped cream frosting. A Filipino classic.', price: 850, image_url: null, is_available: true, stock_qty: 10, created_at: '2024-01-15T08:00:00Z' },
  { id: 'p2', category_id: 'cat1', name: 'Chocolate Fudge Cake', description: 'Rich triple-layer chocolate fudge cake with ganache drip.', price: 1200, image_url: null, is_available: true, stock_qty: 8, created_at: '2024-01-15T08:00:00Z' },
  { id: 'p3', category_id: 'cat1', name: 'Strawberry Shortcake', description: 'Vanilla sponge layered with fresh strawberries and cream.', price: 980, image_url: null, is_available: true, stock_qty: 5, created_at: '2024-01-16T08:00:00Z' },
  { id: 'p4', category_id: 'cat1', name: 'Leche Flan Cake', description: 'Combination of moist chiffon and classic leche flan.', price: 1100, image_url: null, is_available: true, stock_qty: 6, created_at: '2024-01-17T08:00:00Z' },
  { id: 'p5', category_id: 'cat1', name: 'Mango Cream Cake', description: 'Fresh Philippine mangoes with vanilla cream on soft sponge.', price: 920, image_url: null, is_available: false, stock_qty: 0, created_at: '2024-01-17T08:00:00Z' },
  { id: 'p6', category_id: 'cat2', name: 'Chocolate Ensaymada', description: 'Soft brioche topped with buttercream and chocolate shavings.', price: 75, image_url: null, is_available: true, stock_qty: 30, created_at: '2024-01-18T08:00:00Z' },
  { id: 'p7', category_id: 'cat2', name: 'Cheese Ensaymada', description: 'Classic ensaymada loaded with edam cheese and butter.', price: 65, image_url: null, is_available: true, stock_qty: 40, created_at: '2024-01-18T08:00:00Z' },
  { id: 'p8', category_id: 'cat2', name: 'Egg Tart', description: 'Hong Kong-style egg custard tart with flaky pastry shell.', price: 55, image_url: null, is_available: true, stock_qty: 25, created_at: '2024-01-19T08:00:00Z' },
  { id: 'p9', category_id: 'cat2', name: 'Cinnamon Roll', description: 'Soft dough swirled with cinnamon and topped with cream cheese glaze.', price: 120, image_url: null, is_available: true, stock_qty: 20, created_at: '2024-01-20T08:00:00Z' },
  { id: 'p10', category_id: 'cat3', name: 'Butter Pandesal', description: 'Classic Filipino bread rolls, soft and buttery. Sold per piece.', price: 15, image_url: null, is_available: true, stock_qty: 100, created_at: '2024-01-20T08:00:00Z' },
  { id: 'p11', category_id: 'cat3', name: 'Garlic Bread Loaf', description: 'Soft loaf infused with roasted garlic and herb butter.', price: 180, image_url: null, is_available: true, stock_qty: 15, created_at: '2024-01-21T08:00:00Z' },
  { id: 'p12', category_id: 'cat3', name: 'Ube Pandesal', description: 'Vibrant purple ube-flavored pandesal, chewy and fragrant.', price: 20, image_url: null, is_available: true, stock_qty: 80, created_at: '2024-01-22T08:00:00Z' },
  { id: 'p13', category_id: 'cat4', name: 'Choco Chip Cookies', description: 'Thick and chewy cookies loaded with dark chocolate chips. Per dozen.', price: 220, image_url: null, is_available: true, stock_qty: 20, created_at: '2024-01-23T08:00:00Z' },
  { id: 'p14', category_id: 'cat4', name: 'Red Velvet Crinkles', description: 'Fudgy red velvet crinkle cookies dusted with powdered sugar. Per dozen.', price: 260, image_url: null, is_available: true, stock_qty: 18, created_at: '2024-01-24T08:00:00Z' },
  { id: 'p15', category_id: 'cat5', name: 'Caramel Flan', description: 'Silky smooth classic leche flan, steamed to perfection.', price: 180, image_url: null, is_available: true, stock_qty: 12, created_at: '2024-01-25T08:00:00Z' },
  { id: 'p16', category_id: 'cat5', name: 'Biko', description: 'Traditional sticky rice cake with coconut caramel topping.', price: 150, image_url: null, is_available: true, stock_qty: 10, created_at: '2024-01-26T08:00:00Z' },
]

export const mockOrders: Order[] = [
  {
    id: 'ord1', user_id: 'u1', status: 'in_production', payment_method: 'gcash',
    payment_status: 'paid', total: 1870, delivery_address: '123 Sampaguita St, QC',
    notes: 'Please add a birthday message', completed_image_url: null,
    order_items: [
      { id: 'oi1', order_id: 'ord1', product_id: 'p1', product: mockProducts[0], quantity: 1, unit_price: 850 },
      { id: 'oi2', order_id: 'ord1', product_id: 'p6', product: mockProducts[5], quantity: 3, unit_price: 75 },
      { id: 'oi3', order_id: 'ord1', product_id: 'p10', product: mockProducts[9], quantity: 12, unit_price: 15 },
    ],
    created_at: '2024-04-01T09:00:00Z', updated_at: '2024-04-01T10:00:00Z',
  },
  {
    id: 'ord2', user_id: 'u2', status: 'ready', payment_method: 'cod',
    payment_status: 'unpaid', total: 180, delivery_address: '45 Mayon Ave, Marikina',
    notes: null, completed_image_url: null,
    order_items: [
      { id: 'oi4', order_id: 'ord2', product_id: 'p10', product: mockProducts[9], quantity: 12, unit_price: 15 },
    ],
    created_at: '2024-04-02T10:00:00Z', updated_at: '2024-04-02T11:00:00Z',
  },
  {
    id: 'ord3', user_id: 'u1', status: 'delivered', payment_method: 'gcash',
    payment_status: 'paid', total: 1480, delivery_address: '123 Sampaguita St, QC',
    notes: null, completed_image_url: 'https://placehold.co/400x300/f5e6d8/8b4513?text=Completed',
    order_items: [
      { id: 'oi5', order_id: 'ord3', product_id: 'p2', product: mockProducts[1], quantity: 1, unit_price: 1200 },
      { id: 'oi6', order_id: 'ord3', product_id: 'p13', product: mockProducts[12], quantity: 1, unit_price: 220 },
    ],
    created_at: '2024-03-25T08:00:00Z', updated_at: '2024-03-27T14:00:00Z',
  },
  {
    id: 'ord4', user_id: 'u3', status: 'pending', payment_method: 'cod',
    payment_status: 'unpaid', total: 470, delivery_address: '78 Rizal Blvd, Pasig',
    notes: 'Leave at the gate', completed_image_url: null,
    order_items: [
      { id: 'oi7', order_id: 'ord4', product_id: 'p9', product: mockProducts[8], quantity: 2, unit_price: 120 },
      { id: 'oi8', order_id: 'ord4', product_id: 'p8', product: mockProducts[7], quantity: 4, unit_price: 55 },
    ],
    created_at: '2024-04-03T07:30:00Z', updated_at: '2024-04-03T07:30:00Z',
  },
  {
    id: 'ord5', user_id: 'u2', status: 'confirmed', payment_method: 'gcash',
    payment_status: 'paid', total: 920, delivery_address: '45 Mayon Ave, Marikina',
    notes: null, completed_image_url: null,
    order_items: [
      { id: 'oi9', order_id: 'ord5', product_id: 'p3', product: mockProducts[2], quantity: 1, unit_price: 980 },
    ],
    created_at: '2024-04-03T11:00:00Z', updated_at: '2024-04-03T11:30:00Z',
  },
]

export const mockCustomOrders: CustomOrder[] = [
  {
    id: 'co1', user_id: 'u1', description: '3-tier wedding cake with white fondant and gold accents. Serves approximately 80 pax. Desired design: rustic with fresh flowers on top.',
    reference_image_url: null, desired_date: '2024-05-10', notes: 'No nuts please, guest allergy',
    status: 'awaiting_payment', quoted_price: 4500, admin_override: false,
    completed_image_url: null, converted_order_id: null,
    created_at: '2024-04-01T08:00:00Z', updated_at: '2024-04-02T10:00:00Z',
  },
  {
    id: 'co2', user_id: 'u2', description: 'Unicorn-themed birthday cake for a 7-year-old. 2 layers, rainbow inside, fondant unicorn topper.',
    reference_image_url: null, desired_date: '2024-04-20', notes: null,
    status: 'in_production', quoted_price: 2200, admin_override: false,
    completed_image_url: null, converted_order_id: 'ord5',
    created_at: '2024-03-28T09:00:00Z', updated_at: '2024-04-01T14:00:00Z',
  },
  {
    id: 'co3', user_id: 'u3', description: 'Corporate cake for company anniversary — logo on top, 50 pax, chocolate flavor preferred.',
    reference_image_url: null, desired_date: '2024-04-25', notes: 'Include company name: TechCorp PH',
    status: 'pending_review', quoted_price: null, admin_override: false,
    completed_image_url: null, converted_order_id: null,
    created_at: '2024-04-03T07:00:00Z', updated_at: '2024-04-03T07:00:00Z',
  },
  {
    id: 'co4', user_id: 'u1', description: '12pcs cupcakes — ube flavor with cream cheese frosting, box packaging.',
    reference_image_url: null, desired_date: '2024-04-15', notes: null,
    status: 'completed', quoted_price: 600, admin_override: false,
    completed_image_url: 'https://placehold.co/400x300/f5e6d8/8b4513?text=Custom+Completed',
    converted_order_id: 'ord1', created_at: '2024-03-20T10:00:00Z', updated_at: '2024-04-02T16:00:00Z',
  },
]

export const mockPayments: Payment[] = [
  { id: 'pay1', order_id: 'ord1', custom_order_id: null, provider: 'paymongo', reference_no: 'PAY-ABC123', status: 'paid', amount: 1870, paid_at: '2024-04-01T09:30:00Z', created_at: '2024-04-01T09:00:00Z' },
  { id: 'pay2', order_id: 'ord3', custom_order_id: null, provider: 'paymongo', reference_no: 'PAY-DEF456', status: 'paid', amount: 1480, paid_at: '2024-03-25T08:30:00Z', created_at: '2024-03-25T08:00:00Z' },
  { id: 'pay3', order_id: null, custom_order_id: 'co1', provider: 'paymongo', reference_no: null, status: 'unpaid', amount: 4500, paid_at: null, created_at: '2024-04-02T10:00:00Z' },
  { id: 'pay4', order_id: null, custom_order_id: 'co2', provider: 'paymongo', reference_no: 'PAY-GHI789', status: 'paid', amount: 2200, paid_at: '2024-03-29T10:00:00Z', created_at: '2024-03-28T09:00:00Z' },
  { id: 'pay5', order_id: 'ord5', custom_order_id: null, provider: 'paymongo', reference_no: 'PAY-JKL012', status: 'paid', amount: 920, paid_at: '2024-04-03T11:15:00Z', created_at: '2024-04-03T11:00:00Z' },
]

export const mockDashboardStats: DashboardStats = {
  totalOrders: 5,
  pendingOrders: 2,
  inProductionOrders: 2,
  pendingCustomOrders: 1,
  todayRevenue: 2790,
  monthRevenue: 18640,
  totalProducts: 16,
}

// Emoji map for category display
export const categoryEmoji: Record<string, string> = {
  'cat1': '🎂',
  'cat2': '🥐',
  'cat3': '🍞',
  'cat4': '🍪',
  'cat5': '🍮',
}

// Product color palette for placeholder images
export const productColors: Record<string, string> = {
  'cat1': '#F5E6D8',
  'cat2': '#FDF3E7',
  'cat3': '#FFF8F0',
  'cat4': '#F9EDE0',
  'cat5': '#FEF6EC',
}
