import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, useNotifStore } from '@shared/hooks/useStores'
import { Button, Input, Textarea, Card } from '../../components/ui'

export default function CustomOrderPage() {
  const { user } = useAuthStore()
  const { push } = useNotifStore()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    description: '',
    desiredDate: '',
    referenceImageUrl: '',
    notes: '',
  })

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    if (!form.description) { push('Please describe your order', 'error'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>✨</div>
          <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '8px' }}>Request submitted!</h2>
          <p style={{ color: 'var(--text3)', fontSize: '14px', marginBottom: '6px' }}>
            We'll review your request and send you a quote within 24 hours.
          </p>
          <p style={{ color: 'var(--text3)', fontSize: '13px', marginBottom: '28px' }}>
            Remember: custom orders require GCash payment before production begins.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <Button variant="secondary" onClick={() => navigate('/orders')}>Track requests</Button>
            <Button onClick={() => { setSubmitted(false); setForm({ description: '', desiredDate: '', referenceImageUrl: '', notes: '' }) }}>Submit another</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '28px 32px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 600 }}>Custom order request</h1>
          <p style={{ fontSize: '13px', color: 'var(--text3)', marginTop: '4px' }}>Tell us what you have in mind and we'll get back to you with a quote</p>
        </div>

        {/* Payment note */}
        <div style={{ background: '#FEF3C7', border: '1px solid #FCD34D', borderRadius: 'var(--radius-md)', padding: '12px 16px', marginBottom: '24px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <span style={{ fontSize: '16px', flexShrink: 0 }}>⚠️</span>
          <p style={{ fontSize: '12px', color: '#92400E', lineHeight: 1.6 }}>
            Custom orders require <strong>GCash payment only</strong> before production begins. After admin approval, you'll receive a payment link via email.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card style={{ padding: '24px', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '18px' }}>Order details</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Textarea
                label="Describe your order *"
                name="description"
                value={form.description}
                onChange={onChange}
                placeholder="e.g. 3-tier wedding cake with white fondant and gold accents, serves 80 pax. Fresh flowers on top, rustic style..."
                style={{ minHeight: '120px' }}
                required
              />
              <Input
                label="Desired pickup / delivery date"
                name="desiredDate"
                type="date"
                value={form.desiredDate}
                onChange={onChange}
                min={new Date().toISOString().split('T')[0]}
              />
              <Input
                label="Reference image URL (optional)"
                name="referenceImageUrl"
                type="url"
                value={form.referenceImageUrl}
                onChange={onChange}
                placeholder="https://pinterest.com/..."
              />
              <Textarea
                label="Additional notes (optional)"
                name="notes"
                value={form.notes}
                onChange={onChange}
                placeholder="e.g. Nut-free, gluten-free option, specific colors, serving size..."
                style={{ minHeight: '70px' }}
              />
            </div>
          </Card>

          <Card style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '24px' }}>🔄</span>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 500, marginBottom: '2px' }}>What happens next?</p>
              <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: 1.6 }}>
                1. Submit request → 2. Admin reviews &amp; quotes price → 3. You pay via GCash → 4. Production begins → 5. We upload a photo when done
              </p>
            </div>
          </Card>

          <Button type="submit" loading={loading} fullWidth size="lg">
            Submit custom order request
          </Button>

          {!user && (
            <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text3)', marginTop: '10px' }}>
              You'll be asked to sign in before submitting
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
