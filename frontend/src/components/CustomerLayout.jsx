import { Outlet, Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Home, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function CustomerLayout() {
  const { itemCount } = useCart()
  const location = useLocation()
  const [showCartPreview, setShowCartPreview] = useState(false)

  return (
    <div className="min-h-screen bg-brand-black pb-20">
      <header className="sticky top-0 z-40 bg-brand-black/95 backdrop-blur-md border-b border-brand-gray-light/20">
        <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center font-bold text-xl">
              T
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">TAISTEE</h1>
              <p className="text-xs text-gray-400">Order & Enjoy</p>
            </div>
          </Link>
          
          <Link 
            to="/cart" 
            className="relative p-2 bg-brand-gray rounded-xl hover:bg-brand-gray-light transition-colors"
          >
            <ShoppingCart className="w-6 h-6" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange rounded-full text-xs font-bold flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </header>

      <main className="max-w-lg mx-auto">
        <Outlet />
      </main>

      <AnimatePresence>
        {itemCount > 0 && location.pathname === '/' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 max-w-lg mx-auto z-50"
          >
            <Link
              to="/cart"
              className="flex items-center justify-between bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold py-4 px-6 rounded-2xl shadow-2xl shadow-brand-orange/30"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5" />
                {itemCount} item{itemCount > 1 ? 's' : ''} in cart
              </span>
              <span>View Cart</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}