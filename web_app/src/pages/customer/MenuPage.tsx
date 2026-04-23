import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockProducts, mockCategories, categoryEmoji } from '@shared/api/mockData'
import { useCartStore } from '@shared/hooks/useCartStore'
import { useNotifStore } from '@shared/hooks/useStores'
import { formatCurrency } from '@shared/utils/helpers'
import type { Product } from '@shared/api/types'
import { Badge, EmptyState } from '../../components/ui'

export default function MenuPage() {
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')
  const { addItem, items: cartItems, totalPrice, totalItems, updateQty, removeItem } = useCartStore()
  const { push } = useNotifStore()
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    return mockProducts.filter(p => {
      const matchCat = activeCat === 'all' || p.category_id === activeCat
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch && p.is_available
    })
  }, [activeCat, search])

  function handleAdd(product: Product) {
    addItem(product)
    push(`${product.name} added to cart`, 'success')
  }

  function getCartQty(productId: string) {
    return cartItems.find(i => i.product.id === productId)?.quantity ?? 0
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left: Catalog */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '24px 24px 24px 28px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <p style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Menu items</p>
            <h2 style={{ fontSize: '22px', fontWeight: 600, marginTop: '2px' }}>
              {activeCat === 'all' ? 'All items' : mockCategories.find(c => c.id === activeCat)?.name}
            </h2>
          </div>
          {/* Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '8px 14px', width: '240px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search items…"
              style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text)', width: '100%' }}
            />
          </div>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '4px', flexShrink: 0 }}>
          {[{ id: 'all', name: 'All items' }, ...mockCategories].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              style={{
                padding: '6px 16px', borderRadius: '99px', fontSize: '13px', fontWeight: 500,
                whiteSpace: 'nowrap', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all .15s',
                background: activeCat === cat.id ? 'var(--sidebar)' : 'var(--surface)',
                color: activeCat === cat.id ? '#fff' : 'var(--text2)',
                outline: activeCat !== cat.id ? '1px solid var(--border)' : 'none',
              }}
            >
              {cat.id !== 'all' && categoryEmoji[cat.id]} {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px' }}>
          {filtered.length === 0
            ? <EmptyState emoji="🔍" title="No items found" desc="Try a different category or search term" />
            : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '14px' }}>
                {filtered.map(p => <ProductCard key={p.id} product={p} qty={getCartQty(p.id)} onAdd={() => handleAdd(p)} onInc={() => addItem(p)} onDec={() => { const q = getCartQty(p.id); q <= 1 ? removeItem(p.id) : updateQty(p.id, q - 1) }} />)}
              </div>
            )
          }
        </div>
      </div>

      {/* Right: Order panel */}
      <div style={{ width: '280px', background: 'var(--surface)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 18px 14px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>Current order</h3>
          <p style={{ fontSize: '12px', color: 'var(--text3)' }}>{totalItems()} item{totalItems() !== 1 ? 's' : ''}</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 18px' }}>
          {cartItems.length === 0
            ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text3)' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>🛒</div>
                <p style={{ fontSize: '13px' }}>Your cart is empty</p>
                <p style={{ fontSize: '12px', marginTop: '4px' }}>Add items from the menu</p>
              </div>
            )
            : cartItems.map(item => (
              <div key={item.product.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                  {categoryEmoji[item.product.category_id] ?? '🍞'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '12px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.product.name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text2)' }}>{formatCurrency(item.product.price)}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                  <button onClick={() => { item.quantity <= 1 ? removeItem(item.product.id) : updateQty(item.product.id, item.quantity - 1) }} style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--sidebar)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>−</button>
                  <span style={{ fontSize: '12px', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => addItem(item.product)} style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--sidebar)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>+</button>
                </div>
              </div>
            ))
          }
        </div>

        <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text2)', marginBottom: '6px' }}>
            <span>Subtotal</span><span>{formatCurrency(totalPrice())}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text2)', marginBottom: '10px' }}>
            <span>Delivery fee</span><span>{cartItems.length > 0 ? formatCurrency(50) : '—'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 600, borderTop: '1px solid var(--border)', paddingTop: '10px', marginBottom: '14px' }}>
            <span>Total</span><span>{formatCurrency(totalPrice() + (cartItems.length > 0 ? 50 : 0))}</span>
          </div>
          <button
            onClick={() => cartItems.length > 0 ? navigate('/cart') : null}
            disabled={cartItems.length === 0}
            style={{
              width: '100%', padding: '12px', background: cartItems.length > 0 ? 'var(--sidebar)' : 'var(--bg)', border: 'none',
              borderRadius: 'var(--radius-md)', fontSize: '14px', fontWeight: 600, color: cartItems.length > 0 ? '#fff' : 'var(--text3)',
              cursor: cartItems.length > 0 ? 'pointer' : 'not-allowed', fontFamily: 'inherit', transition: 'background .15s',
            }}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Product Card ──────────────────────────────────────────────────────────────
function ProductCard({ product, qty, onAdd, onInc, onDec }: {
  product: Product
  qty: number
  onAdd: () => void
  onInc: () => void
  onDec: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
        border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
        overflow: 'hidden', transition: 'border-color .15s, box-shadow .15s',
        boxShadow: hovered ? 'var(--shadow-sm)' : 'none',
      }}
    >
      {/* Image */}
      <div style={{ aspectRatio: '4/3', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', position: 'relative' }}>
        {categoryEmoji[product.category_id] ?? '🍞'}
        {!product.is_available && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Badge bg="#FEE2E2" color="#991B1B">Unavailable</Badge>
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '12px' }}>
        <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</p>
        <p style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.description ?? ''}</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(product.price)}</span>
          {qty === 0
            ? (
              <button onClick={onAdd} style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--sidebar)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px', lineHeight: 1 }}>+</button>
            )
            : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button onClick={onDec} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--sidebar)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                <span style={{ fontSize: '13px', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>{qty}</span>
                <button onClick={onInc} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--sidebar)', border: 'none', cursor: 'pointer', color: '#fff', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}
