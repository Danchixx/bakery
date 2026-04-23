import { useNotifStore } from '@shared/hooks/useStores'

const typeStyles = {
  success: { bg: '#1A4731', icon: '✓' },
  error:   { bg: '#7F1D1D', icon: '✕' },
  warning: { bg: '#78350F', icon: '!' },
  info:    { bg: 'var(--sidebar)', icon: 'i' },
}

export function ToastContainer() {
  const { notifications, dismiss } = useNotifStore()
  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '8px', pointerEvents: 'none' }}>
      {notifications.map(n => {
        const s = typeStyles[n.type]
        return (
          <div key={n.id} style={{
            display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 16px',
            background: s.bg, color: '#fff', borderRadius: 'var(--radius-md)',
            fontSize: '13px', boxShadow: 'var(--shadow-md)',
            pointerEvents: 'all', minWidth: '260px', maxWidth: '360px',
            animation: 'fadeUp .2s ease both',
          }}>
            <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, flexShrink: 0 }}>
              {s.icon}
            </span>
            <span style={{ flex: 1 }}>{n.message}</span>
            <button onClick={() => dismiss(n.id)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '16px', lineHeight: 1, cursor: 'pointer', padding: '0 2px' }}>×</button>
          </div>
        )
      })}
    </div>
  )
}
