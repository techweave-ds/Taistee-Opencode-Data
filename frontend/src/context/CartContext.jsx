import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext()

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [orderType, setOrderType] = useState('dine-in')
  const [tableNumber, setTableNumber] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('taistee_cart')
    if (saved) {
      setItems(JSON.parse(saved))
    }
    const savedType = localStorage.getItem('taistee_order_type')
    if (savedType) {
      setOrderType(savedType)
    }
    const savedTable = localStorage.getItem('taistee_table')
    if (savedTable) {
      setTableNumber(savedTable)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('taistee_cart', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('taistee_order_type', orderType)
  }, [orderType])

  useEffect(() => {
    if (tableNumber) {
      localStorage.setItem('taistee_table', tableNumber)
    }
  }, [tableNumber])

  const addItem = (item) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id && i.specialInstructions === item.specialInstructions)
      if (existing) {
        return prev.map(i => 
          i.id === item.id && i.specialInstructions === item.specialInstructions
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
    toast.success(`Added ${item.name} to cart`)
  }

  const removeItem = (itemId, specialInstructions = '') => {
    setItems(prev => prev.filter(i => !(i.id === itemId && i.specialInstructions === specialInstructions)))
  }

  const updateQuantity = (itemId, quantity, specialInstructions = '') => {
    if (quantity <= 0) {
      removeItem(itemId, specialInstructions)
      return
    }
    setItems(prev => prev.map(i => 
      i.id === itemId && i.specialInstructions === specialInstructions
        ? { ...i, quantity }
        : i
    ))
  }

  const clearCart = () => {
    setItems([])
    localStorage.removeItem('taistee_cart')
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const gst = Math.round(subtotal * 0.05 * 100) / 100
  const convenienceFee = Math.round(subtotal * 0.02 * 100) / 100
  const total = subtotal + gst + convenienceFee

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
      gst,
      convenienceFee,
      total,
      orderType,
      setOrderType,
      tableNumber,
      setTableNumber
    }}>
      {children}
    </CartContext.Provider>
  )
}