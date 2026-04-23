import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@shared/hooks/useStores'
import { Avatar } from '../ui'

const navItems = [
  { to: '/admin', end: true, icon: '📊', label: 'Dashboard' },
  { to: '/admin/orders', icon: '📦', label: 'Orders' },
  { to: '/admin/custom-orders', icon: '✨', label: 'Custom orders' },
  { to: '/admin/production', icon: '🏭', label: 'Production' },
  { to: '/admin/products', icon: '🧁', label: 'Products' },
  { to: '/admin/reports', icon: '📈', label: 'Reports' },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{
        width: '220px', background: 'var(--sidebar)', display: 'flex',
        flexDirection: 'column', flexShrink: 0,
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 16px 16px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '34px', height: '34px', background: 'var(--accent)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>🍞</div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>Little Kitchen</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Admin panel</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto' }}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={{ textDecoration: 'none' }}
            >
              {({ isActive }) => (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 12px', borderRadius: 'var(--radius-md)',
                  background: isActive ? 'var(--accent)' : 'transparent',
                  transition: 'background .15s', cursor: 'pointer',
                }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                >
                  <span style={{ fontSize: '15px', width: '18px', textAlign: 'center' }}>{item.icon}</span>
                  <span style={{ fontSize: '13px', fontWeight: isActive ? 500 : 400, color: isActive ? '#fff' : 'rgba(255,255,255,0.6)' }}>
                    {item.label}
                  </span>
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            {user && <Avatar name={user.full_name} size={30} />}
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: '12px', fontWeight: 500, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.full_name}</p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/menu')}
            style={{ width: '100%', padding: '7px', background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: 'var(--radius-sm)', fontSize: '12px', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', marginBottom: '6px', fontFamily: 'inherit' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
          >
            View storefront
          </button>
          <button
            onClick={() => { logout(); navigate('/login') }}
            style={{ width: '100%', padding: '7px', background: 'transparent', border: 'none', borderRadius: 'var(--radius-sm)', fontSize: '12px', color: 'rgba(255,255,255,0.35)', cursor: 'pointer', fontFamily: 'inherit' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)' }}
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        {children}
      </main>
    </div>
  )
}
