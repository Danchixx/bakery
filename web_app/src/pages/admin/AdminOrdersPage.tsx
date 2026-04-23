import { useState } from 'react'
import { mockOrders } from '@shared/api/mockData'
import { formatCurrency, formatDateTime, ORDER_STATUS_LABEL, ORDER_STATUS_COLOR, PAYMENT_METHOD_LABEL } from '@shared/utils/helpers'
import type { Order, OrderStatus } from '@shared/api/types'
import { Badge, Button, Card, Modal, PageHeader, Select, EmptyState } from '../../components/ui'
import { useNotifStore } from '@shared/hooks/useStores'

const STATUS_OPTIONS: { value: OrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'in_production', label: 'In Production' },
  { value: 'ready', label: 'Ready for Pickup' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
]

export default function AdminOrdersPage() {
  const { push } = useNotifStore()
  const [orders, setOrders] = useState(mockOrders)
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const [selected, setSelected] = useState<Order | null>(null)
  const [uploadOrder, setUploadOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState<string | null>(null)

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  function updateStatus(orderId: string, status: OrderStatus) {
    setOrders(os => os.map(o => o.id === orderId ? { ...o, status } : o))
    setSelected(s => s?.id === orderId ? { ...s, status } : s)
    push(`Order status updated to "${ORDER_STATUS_LABEL[status]}"`, 'success')
  }

  async function markCodPaid(orderId: string) {
    setLoading(orderId)
    await new Promise(r => setTimeout(r, 600))
    setOrders(os => os.map(o => o.id === orderId ? { ...o, payment_status: 'paid' } : o))
    setSelected(s => s?.id === orderId ? { ...s, payment_status: 'paid' } : s)
    push('COD payment marked as received', 'success')
    setLoading(null)
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!uploadOrder) return
    setLoading(uploadOrder.id)
    await new Promise(r => setTimeout(r, 800))
    const fakeUrl = `https://placehold.co/400x300/f5e6d8/8b4513?text=Order+${uploadOrder.id.slice(-4)}`
    setOrders(os => os.map(o => o.id === uploadOrder.id ? { ...o, completed_image_url: fakeUrl, status: 'ready' } : o))
    push('Completed image uploaded!', 'success')
    setUploadOrder(null)
    setLoading(null)
  }

  return (
    <div style={{ padding: '28px 32px' }}>
      <PageHeader title="Orders" subtitle={`${filtered.length} order${filtered.length !== 1 ? 's' : ''}`} />

      {/* Filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {STATUS_OPTIONS.map(opt => (
          <button key={opt.value} onClick={() => setFilter(opt.value)} style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 500,
            border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .15s',
            background: filter === opt.value ? 'var(--sidebar)' : 'var(--surface)',
            color: filter === opt.value ? '#fff' : 'var(--text2)',
            outline: filter !== opt.value ? '1px solid var(--border)' : 'none',
          }}>
            {opt.label}
            {opt.value !== 'all' && <span style={{ marginLeft: '6px', opacity: 0.7 }}>({orders.filter(o => o.status === opt.value).length})</span>}
          </button>
        ))}
      </div>

      {filtered.length === 0
        ? <EmptyState emoji="📦" title="No orders here" desc="Orders with this status will appear here" />
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filtered.map(order => {
              const sc = ORDER_STATUS_COLOR[order.status]
              const isLoading = loading === order.id
              return (
                <Card key={order.id} style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px', cursor: 'pointer' }} onClick={() => setSelected(order)}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px' }}>#{order.id.slice(-6).toUpperCase()}</span>
                        <Badge bg={sc.bg} color={sc.text}>{ORDER_STATUS_LABEL[order.status]}</Badge>
                        {order.payment_status === 'paid'
                          ? <Badge bg="#D1FAE5" color="#065F46">Paid</Badge>
                          : <Badge bg="#FEE2E2" color="#991B1B">Unpaid</Badge>
                        }
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text3)' }}>
                        {formatDateTime(order.created_at)} · {PAYMENT_METHOD_LABEL[order.payment_method]}
                      </p>
                      <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '2px' }}>
                        {order.order_items?.slice(0, 2).map(i => `${i.product?.name} ×${i.quantity}`).join(', ')}
                        {(order.order_items?.length ?? 0) > 2 && ` +${(order.order_items?.length ?? 0) - 2}`}
                      </p>
                    </div>

                    <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(order.total)}</p>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {order.status === 'pending' && (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(order.id, 'confirmed')}>Confirm</Button>
                      )}
                      {order.status === 'confirmed' && (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(order.id, 'in_production')}>Start production</Button>
                      )}
                      {order.status === 'in_production' && (
                        <>
                          <Button size="sm" variant="secondary" onClick={() => setUploadOrder(order)}>Upload photo</Button>
                          <Button size="sm" onClick={() => updateStatus(order.id, 'ready')}>Mark ready</Button>
                        </>
                      )}
                      {order.status === 'ready' && (
                        <Button size="sm" onClick={() => updateStatus(order.id, 'delivered')}>Mark delivered</Button>
                      )}
                      {order.payment_method === 'cod' && order.payment_status === 'unpaid' && (
                        <Button size="sm" variant="outline" loading={isLoading} onClick={() => markCodPaid(order.id)}>Mark COD paid</Button>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )
      }

      {/* Order detail modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Order #${selected?.id.slice(-6).toUpperCase()}`}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Badge bg={ORDER_STATUS_COLOR[selected.status].bg} color={ORDER_STATUS_COLOR[selected.status].text}>{ORDER_STATUS_LABEL[selected.status]}</Badge>
              <Badge bg={selected.payment_status === 'paid' ? '#D1FAE5' : '#FEE2E2'} color={selected.payment_status === 'paid' ? '#065F46' : '#991B1B'}>
                {selected.payment_status === 'paid' ? 'Paid' : 'Unpaid'} · {PAYMENT_METHOD_LABEL[selected.payment_method]}
              </Badge>
            </div>

            <div style={{ fontSize: '13px', color: 'var(--text3)' }}>{formatDateTime(selected.created_at)}</div>
            {selected.delivery_address && <div style={{ fontSize: '13px' }}><span style={{ color: 'var(--text3)' }}>Address: </span>{selected.delivery_address}</div>}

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

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px' }}>
              {selected.status === 'pending' && <Button size="sm" onClick={() => updateStatus(selected.id, 'confirmed')}>Confirm order</Button>}
              {selected.status === 'confirmed' && <Button size="sm" onClick={() => updateStatus(selected.id, 'in_production')}>Start production</Button>}
              {selected.status === 'in_production' && (
                <>
                  <Button size="sm" variant="secondary" onClick={() => { setSelected(null); setUploadOrder(selected) }}>Upload photo</Button>
                  <Button size="sm" onClick={() => updateStatus(selected.id, 'ready')}>Mark ready</Button>
                </>
              )}
              {selected.status === 'ready' && <Button size="sm" onClick={() => updateStatus(selected.id, 'delivered')}>Mark delivered</Button>}
              {selected.payment_method === 'cod' && selected.payment_status === 'unpaid' && (
                <Button size="sm" variant="outline" onClick={() => markCodPaid(selected.id)}>Mark COD paid</Button>
              )}
            </div>

            {selected.completed_image_url && (
              <div>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '8px' }}>Completed product photo</p>
                <img src={selected.completed_image_url} alt="Completed" style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Upload modal */}
      <Modal isOpen={!!uploadOrder} onClose={() => setUploadOrder(null)} title="Upload completed product image">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text3)' }}>Upload a photo of the completed order #{uploadOrder?.id.slice(-6).toUpperCase()}</p>
          <div style={{ border: '2px dashed var(--border2)', borderRadius: 'var(--radius-lg)', padding: '32px', textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📸</div>
            <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>Click to upload image</p>
            <p style={{ fontSize: '12px', color: 'var(--text3)' }}>PNG, JPG up to 10MB</p>
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} />
          </div>
          <Button loading={loading === uploadOrder?.id} onClick={() => handleImageUpload({} as any)}>Upload &amp; mark ready</Button>
        </div>
      </Modal>
    </div>
  )
}
