import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart, cart } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = cart.find(i => i._id === product._id)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16, overflow: 'hidden',
      transition: 'transform 0.25s, box-shadow 0.25s',
      cursor: 'default',
      display: 'flex', flexDirection: 'column',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => e.target.src = 'https://via.placeholder.com/400x300/1a1a2e/6366f1?text=No+Image'}
        />
        {/* Category badge */}
        <span style={{
          position: 'absolute', top: 12, left: 12,
          background: 'rgba(99,102,241,0.85)',
          backdropFilter: 'blur(8px)',
          color: '#fff', fontSize: 10, fontWeight: 600,
          padding: '3px 10px', borderRadius: 99,
          textTransform: 'uppercase', letterSpacing: '0.05em',
        }}>{product.category}</span>
        {/* Stock badge */}
        {product.stock <= 5 && (
          <span style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(244,63,94,0.85)',
            color: '#fff', fontSize: 10, fontWeight: 600,
            padding: '3px 10px', borderRadius: 99,
          }}>Only {product.stock} left!</span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <h3 style={{
          margin: 0, fontSize: 14, fontWeight: 700,
          color: '#f1f5f9', lineHeight: 1.4,
          fontFamily: "'Syne', sans-serif",
        }}>{product.name}</h3>

        <p style={{
          margin: 0, fontSize: 12, color: 'rgba(255,255,255,0.45)',
          lineHeight: 1.5, flex: 1,
        }}>{product.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          <div>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginRight: 2 }}>₹</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#818cf8', fontFamily: "'Syne', sans-serif" }}>
              {product.price.toLocaleString('en-IN')}
            </span>
          </div>

          <button onClick={handleAdd} style={{
            padding: '8px 18px',
            background: added ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', border: 'none', borderRadius: 8,
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
            transition: 'all 0.25s',
            boxShadow: added ? '0 4px 12px rgba(16,185,129,0.4)' : '0 4px 12px rgba(99,102,241,0.4)',
          }}>
            {added ? '✓ Added!' : inCart ? `In Cart (${inCart.quantity})` : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  )
}