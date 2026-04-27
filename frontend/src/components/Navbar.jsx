import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  const loc = useLocation()
  const isActive = (path) => loc.pathname === path

  return (
    <nav style={{
      background: 'rgba(10,10,20,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 24px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', fontFamily: "'Syne', sans-serif" }}>
            Gadget<span style={{ color: '#818cf8' }}>Pay</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {[
            { path: '/', label: '🏠 Shop' },
            { path: '/orders', label: '📦 Orders' },
          ].map(({ path, label }) => (
            <Link key={path} to={path} style={{
              padding: '7px 16px', borderRadius: 8,
              textDecoration: 'none', fontSize: 13, fontWeight: 500,
              transition: 'all 0.2s',
              background: isActive(path) ? 'rgba(99,102,241,0.2)' : 'transparent',
              color: isActive(path) ? '#818cf8' : 'rgba(255,255,255,0.6)',
              border: isActive(path) ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
            }}>{label}</Link>
          ))}

          {/* Cart Button */}
          <Link to="/cart" style={{
            position: 'relative', padding: '8px 20px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', borderRadius: 10,
            textDecoration: 'none', fontSize: 13, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            🛒 Cart
            {count > 0 && (
              <span style={{
                background: '#f43f5e', color: '#fff',
                borderRadius: '50%', width: 18, height: 18,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800,
              }}>{count}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}