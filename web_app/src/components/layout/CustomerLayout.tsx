import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@shared/hooks/useStores'
import { useCartStore } from '@shared/hooks/useCartStore'
import { Avatar } from '../ui'

const navItems = [
  { to: '/menu', icon: <GridIcon />, label: 'Menu' },
  { to: '/cart', icon: <CartIcon />, label: 'Cart', showBadge: true },
  { to: '/orders', icon: <OrderIcon />, label: 'Orders' },
  { to: '/custom-order', icon: <StarIcon />, label: 'Custom' },
]

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore()
  const cartCount = useCartStore(s => s.totalItems())
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '64px', background: 'var(--sidebar)', display: 'flex',
        flexDirection: 'column', alignItems: 'center', padding: '16px 0',
        gap: '4px', flexShrink: 0, zIndex: 10,
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '16px', width: '40px', height: '40px', background: 'var(--accent)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '20px' }}>🍞</span>
        </div>

        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} style={{ textDecoration: 'none', width: '100%', display: 'flex', justifyContent: 'center' }}>
            {({ isActive }) => (
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px', display: 'flex',
                alignItems: 'center', justifyContent: 'center', transition: 'background .15s',
                background: isActive ? 'var(--accent)' : 'transparent',
                position: 'relative', cursor: 'pointer',
              }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
              >
                {React.cloneElement(item.icon, { color: '#fff', size: 18 })}
                {item.showBadge && cartCount > 0 && (
                  <div style={{
                    position: 'absolute', top: '6px', right: '6px',
                    width: '14px', height: '14px', background: '#DC2626',
                    borderRadius: '50%', fontSize: '9px', fontWeight: 700,
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1.5px solid var(--sidebar)',
                  }}>
                    {cartCount > 9 ? '9+' : cartCount}
                  </div>
                )}
              </div>
            )}
          </NavLink>
        ))}

        {/* Bottom: Profile / Admin */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          {user?.role === 'admin' && (
            <button
              onClick={() => navigate('/admin')}
              title="Admin panel"
              style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              <SettingsIcon color="rgba(255,255,255,0.6)" size={18} />
            </button>
          )}

          {/* Avatar / login */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => user ? setShowMenu(s => !s) : navigate('/login')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px' }}
            >
              {user
                ? <Avatar name={user.full_name} size={32} />
                : <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UserIcon color="rgba(255,255,255,0.7)" size={16} />
                  </div>
              }
            </button>

            {showMenu && user && (
              <div style={{
                position: 'absolute', bottom: '0', left: '52px',
                background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)',
                padding: '8px', width: '180px', zIndex: 20,
              }}>
                <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text)', padding: '6px 10px' }}>{user.full_name}</p>
                <p style={{ fontSize: '11px', color: 'var(--text3)', padding: '0 10px 8px' }}>{user.email}</p>
                <div style={{ height: '1px', background: 'var(--border)', margin: '4px 0' }} />
                <button
                  onClick={() => { logout(); setShowMenu(false); navigate('/login') }}
                  style={{ width: '100%', padding: '7px 10px', background: 'none', border: 'none', textAlign: 'left', fontSize: '12px', color: '#DC2626', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none' }}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {children}
      </main>
    </div>
  )
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function Icon({ size = 20, color = 'currentColor', children }: { size?: number; color?: string; children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

function GridIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></Icon>
}
function CartIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.55l1.65-8.45H6"/></Icon>
}
function OrderIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></Icon>
}
function StarIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></Icon>
}
function SettingsIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></Icon>
}
function UserIcon({ size, color }: { size?: number; color?: string }) {
  return <Icon size={size} color={color}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></Icon>
}
