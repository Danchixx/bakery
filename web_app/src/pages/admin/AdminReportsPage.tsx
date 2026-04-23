import { mockOrders, mockCustomOrders, mockPayments, mockProducts } from '@shared/api/mockData'
import { formatCurrency, formatDate, ORDER_STATUS_LABEL, CUSTOM_STATUS_LABEL } from '@shared/utils/helpers'
import { StatCard, Card, Badge, PageHeader } from '../../components/ui'

export default function AdminReportsPage() {
  const paidPayments = mockPayments.filter(p => p.status === 'paid' || p.status === 'overridden')
  const totalRevenue = paidPayments.reduce((s, p) => s + p.amount, 0)
  const gcashRevenue = paidPayments.filter(p => p.provider === 'paymongo').reduce((s, p) => s + p.amount, 0)
  const codRevenue = paidPayments.filter(p => p.provider === 'cod').reduce((s, p) => s + p.amount, 0)

  const totalOrders = mockOrders.length
  const deliveredOrders = mockOrders.filter(o => o.status === 'delivered').length
  const customCompleted = mockCustomOrders.filter(o => ['completed', 'delivered'].includes(o.status)).length

  // Top products by order count
  const productCounts: Record<string, number> = {}
  mockOrders.forEach(o => {
    o.order_items?.forEach(item => {
      productCounts[item.product_id] = (productCounts[item.product_id] ?? 0) + item.quantity
    })
  })
  const topProducts = Object.entries(productCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, qty]) => ({ product: mockProducts.find(p => p.id === id), qty }))

  // Orders by status
  const ordersByStatus = Object.entries(
    mockOrders.reduce((acc, o) => { acc[o.status] = (acc[o.status] ?? 0) + 1; return acc }, {} as Record<string, number>)
  )

  return (
    <div style={{ padding: '28px 32px' }}>
      <PageHeader title="Reports" subtitle="Sales and production overview" />

      {/* Revenue stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '28px' }}>
        <StatCard label="Total revenue" value={formatCurrency(totalRevenue)} sub="All time" accent />
        <StatCard label="GCash revenue" value={formatCurrency(gcashRevenue)} sub={`${paidPayments.filter(p => p.provider === 'paymongo').length} transactions`} />
        <StatCard label="COD collected" value={formatCurrency(codRevenue)} sub={`${paidPayments.filter(p => p.provider === 'cod').length} transactions`} />
        <StatCard label="Avg order value" value={formatCurrency(totalOrders ? totalRevenue / totalOrders : 0)} sub={`${totalOrders} orders total`} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Order summary */}
        <Card style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Orders by status</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ordersByStatus.map(([status, count]) => {
              const pct = Math.round((count / totalOrders) * 100)
              return (
                <div key={status}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text2)' }}>{ORDER_STATUS_LABEL[status as keyof typeof ORDER_STATUS_LABEL] ?? status}</span>
                    <span style={{ fontWeight: 500 }}>{count} <span style={{ color: 'var(--text3)' }}>({pct}%)</span></span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--bg)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'var(--accent)', borderRadius: '99px', transition: 'width .4s ease' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Custom order summary */}
        <Card style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Custom orders</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: '12px', textAlign: 'center' }}>
              <p style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary)' }}>{mockCustomOrders.length}</p>
              <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Total requests</p>
            </div>
            <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: '12px', textAlign: 'center' }}>
              <p style={{ fontSize: '24px', fontWeight: 600, color: '#10B981' }}>{customCompleted}</p>
              <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Completed</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {mockCustomOrders.map(o => (
              <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, marginRight: '8px' }}>
                  #{o.id.slice(-6).toUpperCase()}
                </span>
                <span style={{ color: 'var(--text3)', marginRight: '8px' }}>{formatDate(o.created_at)}</span>
                <span style={{ fontWeight: 600, color: 'var(--primary)', flexShrink: 0 }}>
                  {o.quoted_price ? formatCurrency(o.quoted_price) : '—'}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top products */}
      <Card style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Top selling products</h3>
        {topProducts.length === 0
          ? <p style={{ fontSize: '13px', color: 'var(--text3)' }}>No sales data yet</p>
          : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topProducts.map(({ product, qty }, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text3)', width: '20px', textAlign: 'right', flexShrink: 0 }}>#{idx + 1}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 500 }}>{product?.name ?? 'Unknown'}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{qty} sold</span>
                    </div>
                    <div style={{ height: '5px', background: 'var(--bg)', borderRadius: '99px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.round((qty / (topProducts[0]?.qty ?? 1)) * 100)}%`, background: 'var(--accent)', borderRadius: '99px' }} />
                    </div>
                  </div>
                  {product && <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', flexShrink: 0 }}>{formatCurrency(product.price * qty)}</span>}
                </div>
              ))}
            </div>
          )
        }
      </Card>
    </div>
  )
}
