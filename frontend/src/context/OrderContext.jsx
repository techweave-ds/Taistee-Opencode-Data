import { createContext, useContext, useState } from 'react'

const OrderContext = createContext()

export function useOrder() {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider')
  }
  return context
}

export function OrderProvider({ children }) {
  const [currentOrder, setCurrentOrder] = useState(null)
  const [orders, setOrders] = useState([])

  const createOrder = (orderData) => {
    const order = {
      ...orderData,
      id: `ORD${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setCurrentOrder(order)
    setOrders(prev => [order, ...prev])
    return order
  }

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ))
    if (currentOrder?.id === orderId) {
      setCurrentOrder(prev => ({ ...prev, status }))
    }
  }

  return (
    <OrderContext.Provider value={{
      currentOrder,
      orders,
      createOrder,
      updateOrderStatus,
      setCurrentOrder
    }}>
      {children}
    </OrderContext.Provider>
  )
}