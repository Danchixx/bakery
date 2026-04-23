import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from '../api/types'

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, qty?: number) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem(product, qty = 1) {
        set(s => {
          const exists = s.items.find(i => i.product.id === product.id)
          if (exists) {
            return { items: s.items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i) }
          }
          return { items: [...s.items, { product, quantity: qty }] }
        })
      },
      removeItem(productId) {
        set(s => ({ items: s.items.filter(i => i.product.id !== productId) }))
      },
      updateQty(productId, qty) {
        if (qty <= 0) { get().removeItem(productId); return }
        set(s => ({ items: s.items.map(i => i.product.id === productId ? { ...i, quantity: qty } : i) }))
      },
      clearCart() { set({ items: [] }) },
      totalItems() { return get().items.reduce((s, i) => s + i.quantity, 0) },
      totalPrice() { return get().items.reduce((s, i) => s + i.product.price * i.quantity, 0) },
    }),
    { name: 'lk-cart' }
  )
)
