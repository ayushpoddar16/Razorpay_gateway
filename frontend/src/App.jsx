import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar  from './components/Navbar'
import Home    from './pages/Home'
import Cart    from './pages/Cart'
import Success from './pages/Success'
import Orders  from './pages/Orders'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Global dark background */}
        <div style={{ minHeight: '100vh', background: '#0a0a14', color: '#f1f5f9' }}>
          <Navbar />
          <Routes>
            <Route path="/"        element={<Home />}    />
            <Route path="/cart"    element={<Cart />}    />
            <Route path="/success" element={<Success />} />
            <Route path="/orders"  element={<Orders />}  />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}