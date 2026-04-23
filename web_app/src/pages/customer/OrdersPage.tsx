import { useState } from 'react'
import { mockOrders, mockCustomOrders, categoryEmoji } from '@shared/api/mockData'
import { useAuthStore } from '@shared/hooks/useStores'
import { formatCurrency, formatDate, ORDER_STATUS_LABEL, ORDER_STATUS_COLOR, CUSTOM_STATUS_LABEL, CUSTOM_STATUS_COLOR, PAYMENT_METHOD_LABEL } from '@shared/utils/helpers'
import { Badge, Card, EmptyState, Modal } from '../../components/ui'
import type { Order, CustomOrder } from '@shared/api/types'

type Tab = 'orders' | 'custom'

export default function OrdersPage() {
  const { user } = useAuthStore()
  const [tab, setTab] = useState<Tab>('orders')
  const [selected, setSelected] = useState<Order | null>(null)
  const [selectedCustom, setSelectedCustom] = useState<CustomOrder | null>(null)

  const myOrders = mockOrders.filter(o => o.user_id === user?.id)
  const myCustom = mockCustomOrders.filter(o => o.user_id === user?.id)

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '28px 32px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '4px' }}>My orders</h1>
        <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '24px' }}>Track your standard and custom orders</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--border)', marginBottom: '24px' }}>
          {(['orders', 'custom'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '10px 20px', background: 'none', border: 'none', borderBottom: `2px solid ${tab === t ? 'var(--primary)' : 'transparent'}`,
              color: tab === t ? 'var(--primary)' : 'var(--text3)', fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', fontFamily: 'inherit', marginBottom: '-1px', transition: 'color .15s',
            }}>
              {t === 'orders' ? `Standard orders (${myOrders.length})` : `Custom orders (${myCustom.length})`}
            </button>
          ))}
        </div>

        {tab === 'orders' ? (
          myOrders.length === 0
            ? <EmptyState emoji="📦" title="No orders yet" desc="Your orders will appear here after checkout" />
            : <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {myOrders.map(order => <OrderCard key={order.id} order={order} onClick={() => setSelected(order)} />)}
              </div>
        ) : (
          myCustom.length === 0
            ? <EmptyState emoji="✨" title="No custom orders yet" desc="Submit a custom order request and we'll get back to you" />
            : <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {myCustom.map(order => <CustomOrderCard key={order.id} order={order} onClick={() => setSelectedCustom(order)} />)}
              </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Order #${selected?.id.slice(-6).toUpperCase()}`}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Badge bg={ORDER_STATUS_COLOR[selected.status].bg} color={ORDER_STATUS_COLOR[selected.status].text}>{ORDER_STATUS_LABEL[selected.status]}</Badge>
              <Badge bg={selected.payment_status === 'paid' ? '#D1FAE5' : '#FEE2E2'} color={selected.payment_status === 'paid' ? '#065F46' : '#991B1B'}>
                {selected.payment_status === 'paid' ? 'Paid' : 'Unpaid'} · {PAYMENT_METHOD_LABEL[selected.payment_method]}
              </Badge>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text3)' }}>Placed {formatDate(selected.created_at)}</div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
              <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Items</p>
              {selected.order_items?.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{item.product?.name} × {item.quantity}</span>
                  <span style={{ fontWeight: 500 }}>{formatCurrency(item.unit_price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: 600 }}>
              <span>Total</span><span style={{ color: 'var(--primary)' }}>{formatCurrency(selected.total)}</span>
            </div>
            {selected.completed_image_url && (
              <div>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '8px' }}>Completed product</p>
                <img src={selected.completed_image_url} alt="Completed" style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
              </div>
            )}
            {selected.notes && (
              <div style={{ background: 'var(--bg)', padding: '10px 12px', borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text2)' }}>
                <strong>Note:</strong> {selected.notes}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Custom Order Modal */}
      <Modal isOpen={!!selectedCustom} onClose={() => setSelectedCustom(null)} title={`Custom Order #${selectedCustom?.id.slice(-6).toUpperCase()}`}>
        {selectedCustom && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Badge bg={CUSTOM_STATUS_COLOR[selectedCustom.status].bg} color={CUSTOM_STATUS_COLOR[selectedCustom.status].text} style={{ alignSelf: 'flex-start' }}>
              {CUSTOM_STATUS_LABEL[selectedCustom.status]}
            </Badge>
            <div>
              <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '4px' }}>Description</p>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.6 }}>{selectedCustom.description}</p>
            </div>
            {selectedCustom.desired_date && (
              <div style={{ fontSize: '13px' }}><span style={{ color: 'var(--text3)' }}>Desired date: </span>{formatDate(selectedCustom.desired_date)}</div>
            )}
            {selectedCustom.quoted_price && (
              <div style={{ background: 'var(--accent-soft)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Quoted price</p>
                <p style={{ fontSize: '20px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(selectedCustom.quoted_price)}</p>
              </div>
            )}
            {selectedCustom.status === 'awaiting_payment' && (
              <button style={{ width: '100%', padding: '12px', background: 'var(--sidebar)', border: 'none', borderRadius: 'var(--radius-md)', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                Pay via GCash
              </button>
            )}
            {selectedCustom.completed_image_url && (
              <div>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '8px' }}>Completed product</p>
                <img src={selectedCustom.completed_image_url} alt="Completed" style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

function OrderCard({ order, onClick }: { order: Order; onClick: () => void }) {
  const s = ORDER_STATUS_COLOR[order.status]
  return (
    <Card hover onClick={onClick} style={{ padding: '16px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <p style={{ fontWeight: 600, fontSize: '14px' }}>#{order.id.slice(-6).toUpperCase()}</p>
            <Badge bg={s.bg} color={s.text}>{ORDER_STATUS_LABEL[order.status]}</Badge>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '8px' }}>{formatDate(order.created_at)} · {PAYMENT_METHOD_LABEL[order.payment_method]}</p>
          <p style={{ fontSize: '12px', color: 'var(--text2)' }}>
            {order.order_items?.slice(0, 2).map(i => `${i.product?.name} ×${i.quantity}`).join(', ')}
            {(order.order_items?.length ?? 0) > 2 && ` +${(order.order_items?.length ?? 0) - 2} more`}
          </p>
        </div>
        <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--primary)', flexShrink: 0 }}>{formatCurrency(order.total)}</p>
      </div>
    </Card>
  )
}

function CustomOrderCard({ order, onClick }: { order: CustomOrder; onClick: () => void }) {
  const s = CUSTOM_STATUS_COLOR[order.status]
  return (
    <Card hover onClick={onClick} style={{ padding: '16px 18px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <p style={{ fontWeight: 600, fontSize: '14px' }}>#{order.id.slice(-6).toUpperCase()}</p>
            <Badge bg={s.bg} color={s.text}>{CUSTOM_STATUS_LABEL[order.status]}</Badge>
            <Badge bg="var(--accent-soft)" color="var(--primary)">Custom</Badge>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '6px' }}>{formatDate(order.created_at)}{order.desired_date ? ` · Desired: ${formatDate(order.desired_date)}` : ''}</p>
          <p style={{ fontSize: '12px', color: 'var(--text2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.description}</p>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          {order.quoted_price
            ? <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(order.quoted_price)}</p>
            : <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Pending quote</p>
          }
        </div>
      </div>
      {order.status === 'awaiting_payment' && (
        <div style={{ marginTop: '10px', padding: '8px 12px', background: '#FFEDD5', borderRadius: 'var(--radius-sm)', fontSize: '12px', color: '#9A3412' }}>
          Payment required — tap to pay via GCash
        </div>
      )}
    </Card>
  )
}
