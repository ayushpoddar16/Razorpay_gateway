import { useState, useEffect } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [filter, setFilter]     = useState('All')

  useEffect(() => {
    axios.get('/api/products')
      .then(res => {
        setProducts(res.data.products)
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load products. Is the backend running?')
        setLoading(false)
      })
  }, [])

  const categories = ['All', ...new Set(products.map(p => p.category))]
  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter)

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <div style={{
        width: 48, height: 48, borderRadius: '50%',
        border: '3px solid rgba(99,102,241,0.2)',
        borderTopColor: '#6366f1',
        animation: 'spin 0.8s linear infinite',
      }} />
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>Loading products...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  if (error) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)',
        borderRadius: 16, padding: '32px 40px', textAlign: 'center',
      }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
        <p style={{ color: '#f87171', fontSize: 15, margin: 0 }}>{error}</p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginTop: 8 }}>
          Make sure your backend is running on port 5000
        </p>
      </div>
    </div>
  )

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      {/* Hero */}
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900,
          color: '#f1f5f9', margin: '0 0 12px',
          fontFamily: "'Syne', sans-serif",
          letterSpacing: '-1.5px', lineHeight: 1.1,
        }}>
          Premium <span style={{
            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>Gadgets</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, margin: 0 }}>
          {products.length} products • Powered by Razorpay
        </p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} style={{
            padding: '7px 18px', borderRadius: 99,
            border: filter === cat ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.1)',
            background: filter === cat ? 'rgba(99,102,241,0.2)' : 'transparent',
            color: filter === cat ? '#818cf8' : 'rgba(255,255,255,0.5)',
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
            transition: 'all 0.2s',
          }}>{cat}</button>
        ))}
      </div>

      {/* Products Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 20,
      }}>
        {filtered.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}