import React from 'react'

// ── Button ────────────────────────────────────────────────────────────────────
type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type BtnSize = 'xs' | 'sm' | 'md' | 'lg'

const btnStyles: Record<BtnVariant, React.CSSProperties> = {
  primary:   { background: 'var(--primary)', color: 'var(--text-inv)', border: 'none' },
  secondary: { background: 'var(--accent-soft)', color: 'var(--primary)', border: '1px solid var(--border)' },
  ghost:     { background: 'transparent', color: 'var(--text2)', border: 'none' },
  danger:    { background: '#DC2626', color: '#fff', border: 'none' },
  outline:   { background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)' },
}

const btnSizes: Record<BtnSize, React.CSSProperties> = {
  xs: { fontSize: '11px', padding: '4px 10px', borderRadius: 'var(--radius-sm)' },
  sm: { fontSize: '12px', padding: '6px 14px', borderRadius: 'var(--radius-sm)' },
  md: { fontSize: '13px', padding: '8px 18px', borderRadius: 'var(--radius-md)' },
  lg: { fontSize: '14px', padding: '11px 24px', borderRadius: 'var(--radius-md)' },
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant
  size?: BtnSize
  loading?: boolean
  icon?: React.ReactNode
  fullWidth?: boolean
}

export function Button({ variant = 'primary', size = 'md', loading, icon, fullWidth, children, style, disabled, ...rest }: ButtonProps) {
  return (
    <button
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: '6px', fontFamily: 'inherit', fontWeight: 500, cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled || loading ? 0.6 : 1, transition: 'opacity .15s, filter .15s',
        width: fullWidth ? '100%' : undefined,
        ...btnStyles[variant], ...btnSizes[size], ...style,
      }}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <Spinner size={14} />}
      {!loading && icon}
      {children}
    </button>
  )
}

// ── Input ─────────────────────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, style, ...rest }, ref) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text2)' }}>{label}</label>}
      <div style={{ position: 'relative' }}>
        {leftIcon && (
          <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', display: 'flex', alignItems: 'center' }}>
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          style={{
            width: '100%', padding: leftIcon ? '8px 12px 8px 34px' : '8px 12px',
            border: `1px solid ${error ? '#DC2626' : 'var(--border)'}`,
            borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text)',
            background: 'var(--surface)', outline: 'none', transition: 'border-color .15s',
            ...style,
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)' }}
          onBlur={e => { e.currentTarget.style.borderColor = error ? '#DC2626' : 'var(--border)' }}
          {...rest}
        />
      </div>
      {error && <p style={{ fontSize: '11px', color: '#DC2626' }}>{error}</p>}
      {hint && !error && <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{hint}</p>}
    </div>
  )
)
Input.displayName = 'Input'

// ── Textarea ──────────────────────────────────────────────────────────────────
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, style, ...rest }, ref) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text2)' }}>{label}</label>}
      <textarea
        ref={ref}
        style={{
          width: '100%', padding: '8px 12px', border: `1px solid ${error ? '#DC2626' : 'var(--border)'}`,
          borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text)',
          background: 'var(--surface)', outline: 'none', resize: 'vertical', minHeight: '80px',
          fontFamily: 'inherit', transition: 'border-color .15s', ...style,
        }}
        onFocus={e => { e.currentTarget.style.borderColor = 'var(--accent)' }}
        onBlur={e => { e.currentTarget.style.borderColor = error ? '#DC2626' : 'var(--border)' }}
        {...rest}
      />
      {error && <p style={{ fontSize: '11px', color: '#DC2626' }}>{error}</p>}
    </div>
  )
)
Textarea.displayName = 'Textarea'

// ── Select ────────────────────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, children, style, ...rest }, ref) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text2)' }}>{label}</label>}
      <select
        ref={ref}
        style={{
          width: '100%', padding: '8px 12px', border: `1px solid ${error ? '#DC2626' : 'var(--border)'}`,
          borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--text)',
          background: 'var(--surface)', outline: 'none', fontFamily: 'inherit', ...style,
        }}
        {...rest}
      >
        {children}
      </select>
    </div>
  )
)
Select.displayName = 'Select'

// ── Badge ─────────────────────────────────────────────────────────────────────
interface BadgeProps {
  children: React.ReactNode
  bg?: string
  color?: string
  style?: React.CSSProperties
}

export function Badge({ children, bg = 'var(--accent-soft)', color = 'var(--primary)', style }: BadgeProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '3px 10px',
      borderRadius: '99px', fontSize: '11px', fontWeight: 500,
      background: bg, color, whiteSpace: 'nowrap', ...style,
    }}>
      {children}
    </span>
  )
}

// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color = 'var(--accent)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ animation: 'spin .7s linear infinite', flexShrink: 0 }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="3" strokeOpacity="0.25" />
      <path d="M22 12a10 10 0 00-10-10" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

// ── Card ──────────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode
  style?: React.CSSProperties
  onClick?: () => void
  hover?: boolean
}

export function Card({ children, style, onClick, hover }: CardProps) {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: 'var(--surface)', borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)', transition: 'border-color .15s, box-shadow .15s',
        ...(hover && { cursor: 'pointer' }),
        ...(hovered && { borderColor: 'var(--border2)', boxShadow: 'var(--shadow-sm)' }),
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  width?: number
}

export function Modal({ isOpen, onClose, title, children, width = 480 }: ModalProps) {
  if (!isOpen) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(44,26,14,0.35)',
    }}>
      <div style={{
        background: 'var(--surface)', borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-md)', width: '100%', maxWidth: `${width}px`,
        margin: '0 16px', maxHeight: '90vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 16px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '20px', color: 'var(--text3)', lineHeight: 1, cursor: 'pointer', padding: '0 4px' }}>×</button>
        </div>
        <div style={{ padding: '20px 24px' }}>{children}</div>
      </div>
    </div>
  )
}

// ── EmptyState ────────────────────────────────────────────────────────────────
export function EmptyState({ emoji, title, desc, action }: { emoji?: string; title: string; desc?: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', textAlign: 'center', gap: '8px' }}>
      {emoji && <div style={{ fontSize: '40px', marginBottom: '4px' }}>{emoji}</div>}
      <p style={{ fontWeight: 500, color: 'var(--text)' }}>{title}</p>
      {desc && <p style={{ fontSize: '13px', color: 'var(--text3)' }}>{desc}</p>}
      {action && <div style={{ marginTop: '12px' }}>{action}</div>}
    </div>
  )
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, accent }: { label: string; value: string | number; sub?: string; accent?: boolean }) {
  return (
    <div style={{
      background: accent ? 'var(--primary)' : 'var(--surface)',
      border: `1px solid ${accent ? 'var(--primary)' : 'var(--border)'}`,
      borderRadius: 'var(--radius-lg)', padding: '16px 18px',
    }}>
      <p style={{ fontSize: '11px', fontWeight: 500, color: accent ? 'rgba(255,255,255,0.7)' : 'var(--text3)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
      <p style={{ fontSize: '22px', fontWeight: 600, color: accent ? '#fff' : 'var(--text)' }}>{value}</p>
      {sub && <p style={{ fontSize: '11px', color: accent ? 'rgba(255,255,255,0.6)' : 'var(--text3)', marginTop: '2px' }}>{sub}</p>}
    </div>
  )
}

// ── Avatar ────────────────────────────────────────────────────────────────────
export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'var(--accent-soft)', border: '1.5px solid var(--accent)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: `${Math.round(size * 0.35)}px`, fontWeight: 600, color: 'var(--primary)',
      flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider({ style }: { style?: React.CSSProperties }) {
  return <div style={{ height: '1px', background: 'var(--border)', ...style }} />
}

// ── Page Header ───────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: 600 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '13px', color: 'var(--text3)', marginTop: '2px' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
