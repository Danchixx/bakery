import { useNavigate } from 'react-router-dom'
import { mockDashboardStats, mockOrders, mockCustomOrders } from '@shared/api/mockData'
import { formatCurrency, formatRelative, ORDER_STATUS_LABEL, ORDER_STATUS_COLOR, CUSTOM_STATUS_LABEL, CUSTOM_STATUS_COLOR } from '@shared/utils/helpers'
import { StatCard, Badge, Card, PageHeader } from '../../components/ui'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const stats = mockDashboardStats
  const recentOrders = [...mockOrders].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5)
  const pendingCustom = mockCustomOrders.filter(o => o.status === 'pending_review')
  const awaitingPayment = mockCustomOrders.filter(o => o.status === 'awaiting_payment')

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto' }}>
      <PageHeader title="Dashboard" subtitle="Overview of Little Kitchen" />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '28px' }}>
        <StatCard label="Today's revenue" value={formatCurrency(stats.todayRevenue)} sub="GCash + COD" accent />
        <StatCard label="Month revenue" value={formatCurrency(stats.monthRevenue)} sub="April 2024" />
        <StatCard label="Active orders" value={stats.totalOrders} sub={`${stats.pendingOrders} pending`} />
        <StatCard label="In production" value={stats.inProductionOrders} sub={`${stats.pendingCustomOrders} custom pending`} />
      </div>

      {/* Alert banners */}
      {pendingCustom.length > 0 && (
        <div
          onClick={() => navigate('/admin/custom-orders')}
          style={{ background: '#FEF3C7', border: '1px solid #FCD34D', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '18px' }}>⏳</span>
            <p style={{ fontSize: '13px', color: '#92400E', fontWeight: 500 }}>{pendingCustom.length} custom order{pendingCustom.length > 1 ? 's' : ''} awaiting your review</p>
          </div>
          <span style={{ fontSize: '12px', color: '#92400E' }}>Review →</span>
        </div>
      )}
      {awaitingPayment.length > 0 && (
        <div
          onClick={() => navigate('/admin/custom-orders')}
          style={{ background: '#FFEDD5', border: '1px solid #FED7AA', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '18px' }}>💳</span>
            <p style={{ fontSize: '13px', color: '#9A3412', fontWeight: 500 }}>{awaitingPayment.length} custom order{awaitingPayment.length > 1 ? 's' : ''} awaiting payment</p>
          </div>
          <span style={{ fontSize: '12px', color: '#9A3412' }}>View →</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '20px', alignItems: 'start' }}>
        {/* Recent Orders */}
        <Card style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600 }}>Recent orders</h3>
            <button onClick={() => navigate('/admin/orders')} style={{ background: 'none', border: 'none', fontSize: '12px', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'inherit' }}>View all →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {recentOrders.map(order => {
              const sc = ORDER_STATUS_COLOR[order.status]
              return (
                <div
                  key={order.id}
                  onClick={() => navigate('/admin/orders')}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: 'background .1s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>📦</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>#{order.id.slice(-6).toUpperCase()}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{formatRelative(order.created_at)} · {order.payment_method.toUpperCase()}</p>
                  </div>
                  <Badge bg={sc.bg} color={sc.text}>{ORDER_STATUS_LABEL[order.status]}</Badge>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)', flexShrink: 0 }}>{formatCurrency(order.total)}</p>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Custom Order Queue */}
        <Card style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600 }}>Custom orders</h3>
            <button onClick={() => navigate('/admin/custom-orders')} style={{ background: 'none', border: 'none', fontSize: '12px', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'inherit' }}>View all →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {mockCustomOrders.slice(0, 4).map(order => {
              const sc = CUSTOM_STATUS_COLOR[order.status]
              return (
                <div key={order.id} style={{ padding: '10px 12px', background: 'var(--bg)', borderRadius: 'var(--radius-md)', cursor: 'pointer' }} onClick={() => navigate('/admin/custom-orders')}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>#{order.id.slice(-6).toUpperCase()}</span>
                    <Badge bg={sc.bg} color={sc.text}>{CUSTOM_STATUS_LABEL[order.status]}</Badge>
                  </div>
                  <p style={{ fontSize: '11px', color: 'var(--text3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{order.description}</p>
                  {order.quoted_price && <p style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary)', marginTop: '4px' }}>{formatCurrency(order.quoted_price)}</p>}
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
