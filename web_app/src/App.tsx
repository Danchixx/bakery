import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CustomerLayout } from './components/layout/CustomerLayout'
import { AdminLayout } from './components/layout/AdminLayout'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { ToastContainer } from './components/ui/ToastContainer'

// Pages — Customer
import LoginPage from './pages/LoginPage'
import MenuPage from './pages/customer/MenuPage'
import CartPage from './pages/customer/CartPage'
import OrdersPage from './pages/customer/OrdersPage'
import CustomOrderPage from './pages/customer/CustomOrderPage'

// Pages — Admin
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import AdminCustomOrdersPage from './pages/admin/AdminCustomOrdersPage'
import AdminProductionPage from './pages/admin/AdminProductionPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/menu" replace />} />

        {/* Customer routes — layout wraps all */}
        <Route element={<CustomerLayout><Routes /></CustomerLayout>}>
          {/* Accessible to guests too */}
        </Route>

        <Route path="/menu" element={<CustomerLayout><MenuPage /></CustomerLayout>} />
        <Route path="/cart" element={<CustomerLayout><CartPage /></CustomerLayout>} />
        <Route path="/custom-order" element={
          <CustomerLayout>
            <ProtectedRoute>
              <CustomOrderPage />
            </ProtectedRoute>
          </CustomerLayout>
        } />
        <Route path="/orders" element={
          <CustomerLayout>
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          </CustomerLayout>
        } />

        {/* Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/orders" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminOrdersPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/custom-orders" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminCustomOrdersPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/production" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminProductionPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/products" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminProductsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/reports" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout>
              <AdminReportsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/menu" replace />} />
      </Routes>

      <ToastContainer />
    </BrowserRouter>
  )
}
