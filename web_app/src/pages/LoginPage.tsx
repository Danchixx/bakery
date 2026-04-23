import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore, useNotifStore } from '@shared/hooks/useStores'
import { mockUsers } from '@shared/api/mockData'
import { Button, Input } from '../components/ui'

type Mode = 'login' | 'register'

export default function LoginPage() {
  const { setUser } = useAuthStore()
  const { push } = useNotifStore()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('login')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', fullName: '', phone: '' })

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))

    if (mode === 'login') {
      const found = mockUsers.find(u => u.email === form.email)
      if (!found) {
        push('No account found with that email. Try: maria@email.com', 'error')
        setLoading(false); return
      }
      setUser(found)
      push(`Welcome back, ${found.full_name}!`, 'success')
      navigate(found.role === 'admin' ? '/admin' : '/menu')
    } else {
      const newUser = {
        id: `u_${Date.now()}`,
        email: form.email,
        full_name: form.fullName || 'New User',
        role: 'customer' as const,
        phone: form.phone || null,
        address: null,
        created_at: new Date().toISOString(),
      }
      setUser(newUser)
      push('Account created! Welcome to Little Kitchen.', 'success')
      navigate('/menu')
    }
    setLoading(false)
  }

  const demoAccounts = [
    { email: 'maria@email.com', label: 'Customer' },
    { email: 'admin@littlekitchen.ph', label: 'Admin' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ width: '100%', maxWidth: '380px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: '56px', height: '56px', background: 'var(--accent)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', margin: '0 auto 12px' }}>🍞</div>
          <h1 style={{ fontSize: '22px', fontWeight: 600 }}>Little Kitchen</h1>
          <p style={{ color: 'var(--text3)', fontSize: '13px', marginTop: '4px' }}>Fresh baked with love</p>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', padding: '28px' }}>
          {/* Mode tabs */}
          <div style={{ display: 'flex', background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: '3px', marginBottom: '24px' }}>
            {(['login', 'register'] as Mode[]).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: '7px', border: 'none', borderRadius: 'var(--radius-sm)',
                fontSize: '13px', fontWeight: 500, fontFamily: 'inherit', cursor: 'pointer',
                background: mode === m ? 'var(--surface)' : 'transparent',
                color: mode === m ? 'var(--text)' : 'var(--text3)',
                boxShadow: mode === m ? 'var(--shadow-sm)' : 'none',
                transition: 'all .15s',
              }}>
                {m === 'login' ? 'Sign in' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {mode === 'register' && (
              <>
                <Input label="Full name" name="fullName" value={form.fullName} onChange={onChange} placeholder="Maria Santos" required />
                <Input label="Phone (optional)" name="phone" value={form.phone} onChange={onChange} placeholder="+63 9XX XXX XXXX" type="tel" />
              </>
            )}
            <Input label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@email.com" required />
            <Input label="Password" name="password" type="password" value={form.password} onChange={onChange} placeholder="••••••••" required minLength={6} />
            <Button type="submit" loading={loading} fullWidth size="lg" style={{ marginTop: '4px' }}>
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </Button>
          </form>

          {/* Demo accounts */}
          <div style={{ marginTop: '20px', padding: '12px', background: 'var(--bg)', borderRadius: 'var(--radius-md)' }}>
            <p style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text3)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Demo accounts</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {demoAccounts.map(acc => (
                <button
                  key={acc.email}
                  onClick={() => setForm(f => ({ ...f, email: acc.email, password: 'password' }))}
                  style={{
                    flex: 1, padding: '6px', background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)', fontSize: '11px', cursor: 'pointer',
                    color: 'var(--text2)', fontFamily: 'inherit',
                  }}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text3)', marginTop: '16px' }}>
          <Link to="/menu" style={{ color: 'var(--accent)' }}>Browse menu as guest →</Link>
        </p>
      </div>
    </div>
  )
}
