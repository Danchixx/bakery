import { useState } from 'react'
import { mockOrders, mockCustomOrders } from '@shared/api/mockData'
import { formatCurrency, formatDate, ORDER_STATUS_LABEL, CUSTOM_STATUS_LABEL } from '@shared/utils/helpers'
import type { Order, CustomOrder } from '@shared/api/types'
import { Badge, Button, Card, PageHeader, EmptyState } from '../../components/ui'
import { useNotifStore } from '@shared/hooks/useStores'

type ProductionItem =
  | { kind: 'order'; data: Order }
  | { kind: 'custom'; data: CustomOrder }

export default function AdminProductionPage() {
  const { push } = useNotifStore()
  const [orders, setOrders] = useState(mockOrders)
  const [customOrders, setCustomOrders] = useState(mockCustomOrders)
  const [loading, setLoading] = useState<string | null>(null)

  const inProduction: ProductionItem[] = [
    ...orders.filter(o => o.status === 'in_production').map(o => ({ kind: 'order' as const, data: o })),
    ...customOrders.filter(o => o.status === 'in_production').map(o => ({ kind: 'custom' as const, data: o })),
  ]

  const readyItems: ProductionItem[] = [
    ...orders.filter(o => o.status === 'ready').map(o => ({ kind: 'order' as const, data: o })),
    ...customOrders.filter(o => o.status === 'completed').map(o => ({ kind: 'custom' as const, data: o })),
  ]

  async function markReady(item: ProductionItem) {
    setLoading(item.data.id)
    await new Promise(r => setTimeout(r, 500))
    if (item.kind === 'order') {
      setOrders(os => os.map(o => o.id === item.data.id ? { ...o, status: 'ready' } : o))
    } else {
      setCustomOrders(os => os.map(o => o.id === item.data.id ? { ...o, status: 'completed' } : o))
    }
    push('Item marked as ready!', 'success')
    setLoading(null)
  }

  async function markDelivered(item: ProductionItem) {
    setLoading(item.data.id)
    await new Promise(r => setTimeout(r, 500))
    if (item.kind === 'order') {
      setOrders(os => os.map(o => o.id === item.data.id ? { ...o, status: 'delivered' } : o))
    } else {
      setCustomOrders(os => os.map(o => o.id === item.data.id ? { ...o, status: 'delivered' } : o))
    }
    push('Order marked as delivered!', 'success')
    setLoading(null)
  }

  return (
    <div style={{ padding: '28px 32px' }}>
      <PageHeader
        title="Production queue"
        subtitle={`${inProduction.length} in production · ${readyItems.length} ready`}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
        {/* In Production */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#8B5CF6', flexShrink: 0 }} />
            <h3 style={{ fontSize: '15px', fontWeight: 600 }}>In production</h3>
            <span style={{ fontSize: '13px', color: 'var(--text3)' }}>{inProduction.length}</span>
          </div>

          {inProduction.length === 0
            ? <EmptyState emoji="🏭" title="Nothing in production" desc="Confirmed orders will appear here" />
            : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {inProduction.map(item => (
                  <ProductionCard
                    key={item.data.id}
                    item={item}
                    loading={loading === item.data.id}
                    primaryAction={{ label: 'Mark ready', onClick: () => markReady(item) }}
                  />
                ))}
              </div>
            )
          }
        </div>

        {/* Ready / Completed */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
            <h3 style={{ fontSize: '15px', fontWeight: 600 }}>Ready for pickup</h3>
            <span style={{ fontSize: '13px', color: 'var(--text3)' }}>{readyItems.length}</span>
          </div>

          {readyItems.length === 0
            ? <EmptyState emoji="✅" title="Nothing ready yet" desc="Items will move here when production is done" />
            : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {readyItems.map(item => (
                  <ProductionCard
                    key={item.data.id}
                    item={item}
                    loading={loading === item.data.id}
                    primaryAction={{ label: 'Mark delivered', onClick: () => markDelivered(item) }}
                    isReady
                  />
                ))}
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

function ProductionCard({ item, loading, primaryAction, isReady }: {
  item: ProductionItem
  loading: boolean
  primaryAction: { label: string; onClick: () => void }
  isReady?: boolean
}) {
  const isOrder = item.kind === 'order'
  const order = isOrder ? (item.data as Order) : null
  const custom = !isOrder ? (item.data as CustomOrder) : null

  return (
    <Card style={{ padding: '14px 16px', borderLeft: `3px solid ${isReady ? '#10B981' : '#8B5CF6'}`, borderRadius: 'var(--radius-md)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '13px' }}>#{item.data.id.slice(-6).toUpperCase()}</span>
            {item.kind === 'custom' && <Badge bg="var(--accent-soft)" color="var(--primary)">Custom</Badge>}
          </div>

          {order && (
            <>
              <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '4px' }}>
                {order.order_items?.map(i => `${i.product?.name} ×${i.quantity}`).join(', ')}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text3)' }}>
                {ORDER_STATUS_LABEL[order.status]} · {order.payment_method.toUpperCase()}
              </p>
            </>
          )}

          {custom && (
            <>
              <p style={{ fontSize: '12px', color: 'var(--text2)', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {custom.description}
              </p>
              {custom.desired_date && (
                <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Due: {formatDate(custom.desired_date)}</p>
              )}
            </>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
          {order && <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(order.total)}</p>}
          {custom?.quoted_price && <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(custom.quoted_price)}</p>}
          <Button size="xs" loading={loading} onClick={primaryAction.onClick}>{primaryAction.label}</Button>
        </div>
      </div>
    </Card>
  )
}
