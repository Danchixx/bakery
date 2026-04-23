import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '@shared/hooks/useCartStore'
import { useAuthStore, useNotifStore } from '@shared/hooks/useStores'
import { formatCurrency } from '@shared/utils/helpers'
import { categoryEmoji } from '@shared/api/mockData'
import { Button, Textarea, Card, EmptyState } from '../../components/ui'

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart, totalPrice, totalItems } = useCartStore()
  const { user } = useAuthStore()
  const { push } = useNotifStore()
  const navigate = useNavigate()
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [loading, setLoading] = useState(false)
  const [payMethod, setPayMethod] = useState<'cod' | 'gcash'>('gcash')
  const [address, setAddress] = useState(user?.address ?? '')
  const [notes, setNotes] = useState('')

  const delivery = items.length > 0 ? 50 : 0
  const total = totalPrice() + delivery

  async function handlePlaceOrder() {
    if (!user) { navigate('/login'); return }
    if (!address.trim()) { push('Please enter your delivery address', 'error'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    clearCart()
    setStep('success')
    setLoading(false)
  }

  if (step === 'success') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '360px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
          <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '8px' }}>Order placed!</h2>
          <p style={{ color: 'var(--text3)', fontSize: '14px', marginBottom: '6px' }}>
            {payMethod === 'gcash' ? 'You will be redirected to GCash to complete payment.' : 'Pay with cash when your order arrives.'}
          </p>
          <p style={{ color: 'var(--text3)', fontSize: '13px', marginBottom: '28px' }}>We'll notify you when production starts.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Button variant="secondary" onClick={() => navigate('/orders')}>View my orders</Button>
            <Button onClick={() => navigate('/menu')}>Order more</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '28px 32px' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <button onClick={() => step === 'checkout' ? setStep('cart') : navigate('/menu')} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '20px' }}>←</button>
          <h1 style={{ fontSize: '20px', fontWeight: 600 }}>{step === 'cart' ? 'Your cart' : 'Checkout'}</h1>
          {step === 'cart' && <span style={{ fontSize: '13px', color: 'var(--text3)' }}>{totalItems()} item{totalItems() !== 1 ? 's' : ''}</span>}
        </div>

        {items.length === 0 ? (
          <EmptyState emoji="🛒" title="Your cart is empty" desc="Add items from the menu to get started" action={<Button onClick={() => navigate('/menu')}>Browse menu</Button>} />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {step === 'cart' ? (
                <>
                  {items.map(item => (
                    <Card key={item.product.id} style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ width: '52px', height: '52px', borderRadius: '10px', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                        {categoryEmoji[item.product.category_id] ?? '🍞'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 500, fontSize: '14px' }}>{item.product.name}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '2px' }}>{formatCurrency(item.product.price)} each</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button onClick={() => item.quantity <= 1 ? removeItem(item.product.id) : updateQty(item.product.id, item.quantity - 1)} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--bg)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '14px' }}>−</button>
                        <span style={{ fontSize: '14px', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                        <button onClick={() => updateQty(item.product.id, item.quantity + 1)} style={{ width: '26px', height: '26px', borderRadius: '50%', background: 'var(--bg)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '14px' }}>+</button>
                      </div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)', minWidth: '80px', textAlign: 'right' }}>{formatCurrency(item.product.price * item.quantity)}</p>
                      <button onClick={() => removeItem(item.product.id)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '18px', padding: '4px', lineHeight: 1 }}>×</button>
                    </Card>
                  ))}
                  <Button variant="ghost" size="sm" onClick={clearCart} style={{ alignSelf: 'flex-start', color: '#DC2626' }}>Clear cart</Button>
                </>
              ) : (
                <Card style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '18px' }}>Delivery details</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <Textarea label="Delivery address *" value={address} onChange={e => setAddress(e.target.value)} placeholder="Full delivery address including barangay, city" style={{ minHeight: '70px' }} />
                    <Textarea label="Special instructions (optional)" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Leave at the gate, birthday message…" style={{ minHeight: '60px' }} />
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text2)', display: 'block', marginBottom: '8px' }}>Payment method</label>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        {(['gcash', 'cod'] as const).map(m => (
                          <button key={m} onClick={() => setPayMethod(m)} style={{ flex: 1, padding: '12px', border: `1.5px solid ${payMethod === m ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-md)', background: payMethod === m ? 'var(--accent-soft)' : 'var(--surface)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '13px', fontWeight: 500, color: payMethod === m ? 'var(--primary)' : 'var(--text2)' }}>
                            {m === 'gcash' ? '💳 GCash' : '💵 Cash on Delivery'}
                          </button>
                        ))}
                      </div>
                      {payMethod === 'gcash' && <p style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '6px' }}>You will be redirected to GCash via PayMongo after placing your order.</p>}
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <Card style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Order summary</h3>
              {items.map(item => (
                <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text2)' }}>{item.product.name} × {item.quantity}</span>
                  <span>{formatCurrency(item.product.price * item.quantity)}</span>
                </div>
              ))}
              <div style={{ height: '1px', background: 'var(--border)', margin: '12px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text2)', marginBottom: '6px' }}>
                <span>Delivery</span><span>{formatCurrency(delivery)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 600, marginBottom: '18px', marginTop: '8px' }}>
                <span>Total</span><span style={{ color: 'var(--primary)' }}>{formatCurrency(total)}</span>
              </div>
              {step === 'cart'
                ? <Button fullWidth size="lg" onClick={() => { if (!user) { push('Please sign in to checkout', 'info'); navigate('/login'); return }; setStep('checkout') }}>Continue to checkout</Button>
                : <Button fullWidth size="lg" loading={loading} onClick={handlePlaceOrder}>Place order</Button>
              }
              {!user && step === 'cart' && <p style={{ fontSize: '11px', color: 'var(--text3)', textAlign: 'center', marginTop: '8px' }}>Sign in required to checkout</p>}
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
