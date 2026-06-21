import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { OrderProvider } from './context/OrderContext'
import CustomerLayout from './components/CustomerLayout'
import MenuPage from './pages/MenuPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/AdminDashboard'
import InventoryPage from './pages/InventoryPage'
import MenuManagementPage from './pages/MenuManagementPage'
import KitchenDisplay from './pages/KitchenDisplay'

function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <Routes>
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<MenuPage />} />
            <Route path="/order" element={<MenuPage />} />
            <Route path="/order/:tableId" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          </Route>
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="menu" element={<MenuManagementPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
          </Route>
          
          <Route path="/kitchen" element={<KitchenDisplay />} />
        </Routes>
      </OrderProvider>
    </CartProvider>
  )
}

function AdminOrdersPage() {
  return <div className="p-6">Admin Orders Page - Coming Soon</div>
}

export default App