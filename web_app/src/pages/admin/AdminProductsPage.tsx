import { useState } from 'react'
import { mockProducts, mockCategories, categoryEmoji } from '@shared/api/mockData'
import { formatCurrency } from '@shared/utils/helpers'
import type { Product, Category } from '@shared/api/types'
import { Badge, Button, Card, Input, Textarea, Select, Modal, PageHeader, EmptyState } from '../../components/ui'
import { useNotifStore } from '@shared/hooks/useStores'

type ProductForm = {
  name: string
  description: string
  price: string
  category_id: string
  is_available: boolean
  stock_qty: string
}

const EMPTY_FORM: ProductForm = {
  name: '', description: '', price: '', category_id: 'cat1', is_available: true, stock_qty: '',
}

export default function AdminProductsPage() {
  const { push } = useNotifStore()
  const [products, setProducts] = useState(mockProducts)
  const [filterCat, setFilterCat] = useState('all')
  const [editTarget, setEditTarget] = useState<Product | null>(null)
  const [showCreate, setShowCreate] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM)
  const [loading, setLoading] = useState(false)

  const filtered = filterCat === 'all' ? products : products.filter(p => p.category_id === filterCat)

  function openEdit(p: Product) {
    setEditTarget(p)
    setForm({
      name: p.name,
      description: p.description ?? '',
      price: String(p.price),
      category_id: p.category_id,
      is_available: p.is_available,
      stock_qty: String(p.stock_qty ?? ''),
    })
  }

  function openCreate() {
    setForm(EMPTY_FORM)
    setShowCreate(true)
  }

  async function handleSave() {
    const price = parseFloat(form.price)
    if (!form.name || isNaN(price) || price <= 0) {
      push('Name and valid price are required', 'error'); return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))

    if (editTarget) {
      setProducts(ps => ps.map(p => p.id === editTarget.id ? {
        ...p, name: form.name, description: form.description || null,
        price, category_id: form.category_id, is_available: form.is_available,
        stock_qty: form.stock_qty ? parseInt(form.stock_qty) : null,
      } : p))
      push('Product updated!', 'success')
      setEditTarget(null)
    } else {
      const newProduct: Product = {
        id: `p_${Date.now()}`, category_id: form.category_id, name: form.name,
        description: form.description || null, price, image_url: null,
        is_available: form.is_available,
        stock_qty: form.stock_qty ? parseInt(form.stock_qty) : null,
        created_at: new Date().toISOString(),
      }
      setProducts(ps => [newProduct, ...ps])
      push('Product created!', 'success')
      setShowCreate(false)
    }
    setLoading(false)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    setProducts(ps => ps.filter(p => p.id !== deleteTarget.id))
    push('Product deleted.', 'info')
    setDeleteTarget(null)
    setLoading(false)
  }

  function toggleAvailable(productId: string) {
    setProducts(ps => ps.map(p => p.id === productId ? { ...p, is_available: !p.is_available } : p))
    const p = products.find(p => p.id === productId)
    push(`${p?.name} ${p?.is_available ? 'hidden from menu' : 'shown on menu'}`, 'info')
  }

  return (
    <div style={{ padding: '28px 32px' }}>
      <PageHeader
        title="Products"
        subtitle={`${products.length} total · ${products.filter(p => p.is_available).length} available`}
        action={<Button onClick={openCreate}>+ Add product</Button>}
      />

      {/* Category filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[{ id: 'all', name: 'All products' }, ...mockCategories].map(cat => (
          <button key={cat.id} onClick={() => setFilterCat(cat.id)} style={{
            padding: '6px 14px', borderRadius: '99px', fontSize: '12px', fontWeight: 500,
            border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .15s',
            background: filterCat === cat.id ? 'var(--sidebar)' : 'var(--surface)',
            color: filterCat === cat.id ? '#fff' : 'var(--text2)',
            outline: filterCat !== cat.id ? '1px solid var(--border)' : 'none',
          }}>
            {cat.id !== 'all' && categoryEmoji[cat.id]} {cat.name}
          </button>
        ))}
      </div>

      {filtered.length === 0
        ? <EmptyState emoji="🧁" title="No products here" desc="Add your first product to get started" action={<Button onClick={openCreate}>Add product</Button>} />
        : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
            {filtered.map(p => {
              const cat = mockCategories.find(c => c.id === p.category_id)
              return (
                <Card key={p.id} style={{ padding: '16px', opacity: p.is_available ? 1 : 0.65 }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-md)', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: 0 }}>
                      {categoryEmoji[p.category_id] ?? '🍞'}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '6px' }}>{cat?.name}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--primary)' }}>{formatCurrency(p.price)}</span>
                        {p.stock_qty !== null && (
                          <span style={{ fontSize: '11px', color: 'var(--text3)' }}>Stock: {p.stock_qty}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {p.description && (
                    <p style={{ fontSize: '12px', color: 'var(--text3)', marginTop: '10px', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>
                      {p.description}
                    </p>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                    <Badge
                      bg={p.is_available ? '#D1FAE5' : '#FEE2E2'}
                      color={p.is_available ? '#065F46' : '#991B1B'}
                    >
                      {p.is_available ? 'Available' : 'Hidden'}
                    </Badge>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <Button size="xs" variant="ghost" onClick={() => toggleAvailable(p.id)}>
                        {p.is_available ? 'Hide' : 'Show'}
                      </Button>
                      <Button size="xs" variant="secondary" onClick={() => openEdit(p)}>Edit</Button>
                      <Button size="xs" variant="danger" onClick={() => setDeleteTarget(p)}>Delete</Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )
      }

      {/* Create / Edit Modal */}
      <Modal
        isOpen={!!(showCreate || editTarget)}
        onClose={() => { setShowCreate(false); setEditTarget(null) }}
        title={editTarget ? `Edit: ${editTarget.name}` : 'Add new product'}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Input label="Product name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Ube Chiffon Cake" />
          <Textarea label="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the product..." style={{ minHeight: '70px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input label="Price (₱) *" type="number" min="1" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="0.00" />
            <Input label="Stock qty" type="number" min="0" value={form.stock_qty} onChange={e => setForm(f => ({ ...f, stock_qty: e.target.value }))} placeholder="Leave blank if unlimited" />
          </div>
          <Select label="Category" value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}>
            {mockCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
            <input type="checkbox" checked={form.is_available} onChange={e => setForm(f => ({ ...f, is_available: e.target.checked }))} />
            Available on menu
          </label>
          <div style={{ display: 'flex', gap: '10px', paddingTop: '4px' }}>
            <Button variant="secondary" fullWidth onClick={() => { setShowCreate(false); setEditTarget(null) }}>Cancel</Button>
            <Button fullWidth loading={loading} onClick={handleSave}>{editTarget ? 'Save changes' : 'Create product'}</Button>
          </div>
        </div>
      </Modal>

      {/* Delete confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete product">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text2)' }}>
            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="secondary" fullWidth onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" fullWidth loading={loading} onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
