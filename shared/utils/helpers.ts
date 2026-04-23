import type { OrderStatus, CustomOrderStatus, PaymentStatus, PaymentMethod } from '../api/types'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-PH', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-PH', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

export function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  in_production: 'In Production',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

export const ORDER_STATUS_COLOR: Record<OrderStatus, { bg: string; text: string }> = {
  pending:       { bg: '#FEF3C7', text: '#92400E' },
  confirmed:     { bg: '#DBEAFE', text: '#1E40AF' },
  in_production: { bg: '#EDE9FE', text: '#5B21B6' },
  ready:         { bg: '#D1FAE5', text: '#065F46' },
  delivered:     { bg: '#F3F4F6', text: '#374151' },
  cancelled:     { bg: '#FEE2E2', text: '#991B1B' },
}

export const CUSTOM_STATUS_LABEL: Record<CustomOrderStatus, string> = {
  pending_review:   'Pending Review',
  approved:         'Approved',
  awaiting_payment: 'Awaiting Payment',
  paid:             'Paid',
  in_production:    'In Production',
  completed:        'Completed',
  delivered:        'Delivered',
  rejected:         'Rejected',
}

export const CUSTOM_STATUS_COLOR: Record<CustomOrderStatus, { bg: string; text: string }> = {
  pending_review:   { bg: '#FEF3C7', text: '#92400E' },
  approved:         { bg: '#DBEAFE', text: '#1E40AF' },
  awaiting_payment: { bg: '#FFEDD5', text: '#9A3412' },
  paid:             { bg: '#D1FAE5', text: '#065F46' },
  in_production:    { bg: '#EDE9FE', text: '#5B21B6' },
  completed:        { bg: '#D1FAE5', text: '#065F46' },
  delivered:        { bg: '#F3F4F6', text: '#374151' },
  rejected:         { bg: '#FEE2E2', text: '#991B1B' },
}

export const PAYMENT_STATUS_COLOR: Record<PaymentStatus, { bg: string; text: string }> = {
  unpaid:     { bg: '#FEE2E2', text: '#991B1B' },
  paid:       { bg: '#D1FAE5', text: '#065F46' },
  overridden: { bg: '#E0E7FF', text: '#3730A3' },
  refunded:   { bg: '#F3F4F6', text: '#374151' },
}

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  cod:   'Cash on Delivery',
  gcash: 'GCash',
}

export function truncate(str: string, max = 60): string {
  return str.length > max ? str.slice(0, max) + '…' : str
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
}
