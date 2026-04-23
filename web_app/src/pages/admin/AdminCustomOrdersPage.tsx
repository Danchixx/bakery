import { useState } from 'react'
import { mockCustomOrders, mockUsers } from '@shared/api/mockData'
import { formatCurrency, formatDate, CUSTOM_STATUS_LABEL, CUSTOM_STATUS_COLOR, truncate } from '@shared/utils/helpers'
import type { CustomOrder, CustomOrderStatus } from '@shared/api/types'
import { Badge, Button, Card, Modal, Input, PageHeader, EmptyState } from '../../components/ui'
import { useNotifStore } from '@shared/hooks/useStores'

const FILTER_OPTIONS: { value: CustomOrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending_review', label: 'Pending review' },
  { value: 'awaiting_payment', label: 'Awaiting payment' },
  { value: 'in_production', label: 'In production' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' },
]

export default function AdminCustomOrdersPage() {
  const { push } = useNotifStore()
  const [orders, setOrders] = useState(mockCustomOrders)
  const [filter, setFilter] = useState<CustomOrderStatus | 'all'>('all')
  const [selected, setSelected] = useState<CustomOrder | null>(null)
  const [approveTarget, setApproveTarget] = useState<CustomOrder | null>(null)
  const [quotePrice, setQuotePrice] = useState('')
  const [overrideTarget, setOverrideTarget] = useState<CustomOrder | null>(null)
  const [uploadTarget, setUploadTarget] = useState<CustomOrder | null>(null)
  const [loading, setLoading] = useState<string | null>(null)

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  function updateOrder(id: string, updates: Partial<CustomOrder>) {
    setOrders(os => os.map(o => o.id === id ? { ...o, ...updates } : o))
    setSelected(s => s?.id === id ? { ...s, ...updates } : s)
  }

  async function handleApprove() {
    if (!approveTarget || !quotePrice) { push('Enter a quoted price', 'error'); return }
    const price = parseFloat(quotePrice)
    if (isNaN(price) || price <= 0) { push('Enter a valid price', 'error'); return }
    setLoading(approveTarget.id)
    await new Promise(r => setTimeout(r, 600))
    updateOrder(approveTarget.id, { status: 'awaiting_payment', quoted_price: price })
    push(`Custom order approved. Quote ₱${price.toLocaleString()} sent to customer.`, 'success')
    setApproveTarget(null)
    setQuotePrice('')
    setLoading(null)
  }

  async function handleReject(order: CustomOrder) {
    setLoading(order.id)
    await new Promise(r => setTimeout(r, 500))
    updateOrder(order.id, { status: 'rejected' })
    push('Custom order rejected. Customer has been notified.', 'info')
    setLoading(null)
  }

  async function handleOverride() {
    if (!overrideTarget) return
    setLoading(overrideTarget.id)
    await new Promise(r => setTimeout(r, 600))
    updateOrder(overrideTarget.id, { status: 'in_production', admin_override: true })
    push('Payment overridden. Order moved to production.', 'success')
    setOverrideTarget(null)
    setLoading(null)
  }

  async function handleImageUpload() {
    if (!uploadTarget) return
    setLoading(uploadTarget.id)
    await new Promise(r => setTimeout(r, 800))
    const fakeUrl = `https://placehold.co/400x300/f5e6d8/8b4513?text=Custom+${uploadTarget.id.slice(-4)}`
    updateOrder(uploadTarget.id, { completed_image_url: fakeUrl, status: 'completed' })
    push('Completed image uploaded. Order marked as completed!', 'success')
    setUploadTarget(null)
    setLoading(null)
  }

  async function markDelivered(order: CustomOrder) {
    setLoading(order.id)
    await new Promise(r => setTimeout(r, 400))
    updateOrder(order.id, { status: 'delivered' })
    push('Order marked as delivered.', 'success')
    setLoading(null)
  }

  function getUser(userId: string) {
    return mockUsers.find(u => u.id === userId)
  }

  return (
    <div style={{ padding: '28px 32px' }}>
      <PageHeader
        title="Custom orders"
        subtitle={`${orders.filter(o => o.status === 'pending_review').length} pending review`}
      />

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {FILTER_OPTIONS.map(opt => (
          <button key={opt.value} onClick={() => setFilter(opt.value)} style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 500,
            border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .15s',
            background: filter === opt.value ? 'var(--sidebar)' : 'var(--surface)',
            color: filter === opt.value ? '#fff' : 'var(--text2)',
            outline: filter !== opt.value ? '1px solid var(--border)' : 'none',
          }}>
            {opt.label}
            {opt.value !== 'all' && (
              <span style={{ marginLeft: '6px', opacity: 0.7 }}>
                ({orders.filter(o => o.status === opt.value).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0
        ? <EmptyState emoji="✨" title="No custom orders here" desc="Custom orders with this status will appear here" />
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map(order => {
              const sc = CUSTOM_STATUS_COLOR[order.status]
              const customer = getUser(order.user_id)
              const isLoading = loading === order.id
              return (
                <Card key={order.id} style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '240px', cursor: 'pointer' }} onClick={() => setSelected(order)}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px' }}>#{order.id.slice(-6).toUpperCase()}</span>
                        <Badge bg={sc.bg} color={sc.text}>{CUSTOM_STATUS_LABEL[order.status]}</Badge>
                        {order.admin_override && <Badge bg="#E0E7FF" color="#3730A3">Override</Badge>}
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '6px' }}>
                        {customer?.full_name ?? 'Unknown'} · {formatDate(order.created_at)}
                        {order.desired_date ? ` · Due: ${formatDate(order.desired_date)}` : ''}
                      </p>
                      <p style={{ fontSize: '13px', color: 'var(--text2)' }}>{truncate(order.description, 80)}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
                      {order.quoted_price
                        ? <p style={{ fontSize: '16px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(order.quoted_price)}</p>
                        : <p style={{ fontSize: '12px', color: 'var(--text3)' }}>No quote yet</p>
                      }

                      {/* Action buttons per status */}
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        {order.status === 'pending_review' && (
                          <>
                            <Button size="sm" variant="secondary" loading={isLoading} onClick={() => handleReject(order)}>Reject</Button>
                            <Button size="sm" onClick={() => setApproveTarget(order)}>Approve & quote</Button>
                          </>
                        )}
                        {order.status === 'awaiting_payment' && (
                          <Button size="sm" variant="outline" loading={isLoading} onClick={() => setOverrideTarget(order)}>Override payment</Button>
                        )}
                        {order.status === 'in_production' && (
                          <>
                            <Button size="sm" variant="secondary" onClick={() => setUploadTarget(order)}>Upload photo</Button>
                            <Button size="sm" loading={isLoading} onClick={() => { updateOrder(order.id, { status: 'completed' }); push('Order marked complete.', 'success') }}>Mark complete</Button>
                          </>
                        )}
                        {order.status === 'completed' && (
                          <Button size="sm" loading={isLoading} onClick={() => markDelivered(order)}>Mark delivered</Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )
      }

      {/* Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Custom Order #${selected?.id.slice(-6).toUpperCase()}`} width={540}>
        {selected && (() => {
          const customer = getUser(selected.user_id)
          const sc = CUSTOM_STATUS_COLOR[selected.status]
          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Badge bg={sc.bg} color={sc.text}>{CUSTOM_STATUS_LABEL[selected.status]}</Badge>
                {selected.admin_override && <Badge bg="#E0E7FF" color="#3730A3">Admin override</Badge>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '13px' }}>
                <div><span style={{ color: 'var(--text3)' }}>Customer</span><p style={{ fontWeight: 500, marginTop: '2px' }}>{customer?.full_name}</p></div>
                <div><span style={{ color: 'var(--text3)' }}>Phone</span><p style={{ fontWeight: 500, marginTop: '2px' }}>{customer?.phone ?? '—'}</p></div>
                <div><span style={{ color: 'var(--text3)' }}>Submitted</span><p style={{ fontWeight: 500, marginTop: '2px' }}>{formatDate(selected.created_at)}</p></div>
                <div><span style={{ color: 'var(--text3)' }}>Desired date</span><p style={{ fontWeight: 500, marginTop: '2px' }}>{selected.desired_date ? formatDate(selected.desired_date) : '—'}</p></div>
              </div>

              <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '6px' }}>Description</p>
                <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.7 }}>{selected.description}</p>
              </div>

              {selected.notes && (
                <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                  <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '4px' }}>Notes</p>
                  <p style={{ fontSize: '13px', color: 'var(--text2)' }}>{selected.notes}</p>
                </div>
              )}

              {selected.quoted_price && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: 'var(--accent-soft)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Quoted price</span>
                  <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(selected.quoted_price)}</span>
                </div>
              )}

              {selected.completed_image_url && (
                <div>
                  <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text3)', marginBottom: '8px' }}>Completed photo</p>
                  <img src={selected.completed_image_url} alt="Completed" style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                </div>
              )}

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px', borderTop: '1px solid var(--border)' }}>
                {selected.status === 'pending_review' && (
                  <>
                    <Button size="sm" variant="danger" onClick={() => { handleReject(selected); setSelected(null) }}>Reject</Button>
                    <Button size="sm" onClick={() => { setSelected(null); setApproveTarget(selected) }}>Approve & quote</Button>
                  </>
                )}
                {selected.status === 'awaiting_payment' && (
                  <Button size="sm" variant="outline" onClick={() => { setSelected(null); setOverrideTarget(selected) }}>Override payment</Button>
                )}
                {selected.status === 'in_production' && (
                  <>
                    <Button size="sm" variant="secondary" onClick={() => { setSelected(null); setUploadTarget(selected) }}>Upload photo</Button>
                    <Button size="sm" onClick={() => { updateOrder(selected.id, { status: 'completed' }); push('Marked complete.', 'success'); setSelected(null) }}>Mark complete</Button>
                  </>
                )}
                {selected.status === 'completed' && (
                  <Button size="sm" onClick={() => { markDelivered(selected); setSelected(null) }}>Mark delivered</Button>
                )}
              </div>
            </div>
          )
        })()}
      </Modal>

      {/* Approve & Quote Modal */}
      <Modal isOpen={!!approveTarget} onClose={() => { setApproveTarget(null); setQuotePrice('') }} title="Approve & set quote">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
            <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '4px' }}>Order</p>
            <p style={{ fontSize: '13px' }}>{truncate(approveTarget?.description ?? '', 80)}</p>
          </div>
          <Input
            label="Quoted price (₱)"
            type="number"
            min="1"
            step="0.01"
            value={quotePrice}
            onChange={e => setQuotePrice(e.target.value)}
            placeholder="e.g. 3500"
          />
          <p style={{ fontSize: '12px', color: 'var(--text3)' }}>
            The customer will be notified and sent a GCash payment link for this amount.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="secondary" fullWidth onClick={() => { setApproveTarget(null); setQuotePrice('') }}>Cancel</Button>
            <Button fullWidth loading={loading === approveTarget?.id} onClick={handleApprove}>Approve & send quote</Button>
          </div>
        </div>
      </Modal>

      {/* Override Payment Modal */}
      <Modal isOpen={!!overrideTarget} onClose={() => setOverrideTarget(null)} title="Override payment">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#FEF3C7', border: '1px solid #FCD34D', borderRadius: 'var(--radius-md)', padding: '12px', fontSize: '13px', color: '#92400E' }}>
            ⚠️ This will mark the order as paid without GCash confirmation and move it directly to production.
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text2)' }}>
            Order: <strong>#{overrideTarget?.id.slice(-6).toUpperCase()}</strong> · {overrideTarget?.quoted_price ? formatCurrency(overrideTarget.quoted_price) : ''}
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="secondary" fullWidth onClick={() => setOverrideTarget(null)}>Cancel</Button>
            <Button variant="danger" fullWidth loading={loading === overrideTarget?.id} onClick={handleOverride}>Confirm override</Button>
          </div>
        </div>
      </Modal>

      {/* Upload Photo Modal */}
      <Modal isOpen={!!uploadTarget} onClose={() => setUploadTarget(null)} title="Upload completed photo">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text3)' }}>
            Upload the completed product image for order #{uploadTarget?.id.slice(-6).toUpperCase()}.
            The customer will be able to view this in their order history.
          </p>
          <div style={{ position: 'relative', border: '2px dashed var(--border2)', borderRadius: 'var(--radius-lg)', padding: '36px', textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>📸</div>
            <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>Click to choose image</p>
            <p style={{ fontSize: '12px', color: 'var(--text3)' }}>PNG, JPG — max 10MB</p>
            <input type="file" accept="image/*" style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} onChange={handleImageUpload} />
          </div>
          <Button fullWidth loading={loading === uploadTarget?.id} onClick={handleImageUpload}>Upload & mark complete</Button>
        </div>
      </Modal>
    </div>
  )
}
