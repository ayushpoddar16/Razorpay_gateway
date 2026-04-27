import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const statusColor = {
  paid:    { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', color: '#10b981', label: '✅ Paid' },
  pending: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', color: '#f59e0b', label: '⏳ Pending' },
  failed:  { bg: 'rgba(244,63,94,0.15)',  border: 'rgba(244,63,94,0.3)',  color: '#f43f5e', label: '❌ Failed' },
}

export default function Orders() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    axios.get('/api/orders')
      .then(res => { setOrders(res.data.orders); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 40, height: 40, borderRadius: '50%',
        border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <h1 style={{
          fontSize: 32, fontWeight: 900, color: '#f1f5f9', margin: 0,
          fontFamily: "'Syne', sans-serif", letterSpacing: '-1px',
        }}>Order History</h1>
        <span style={{
          background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
          color: '#818cf8', padding: '5px 14px', borderRadius: 99, fontSize: 13, fontWeight: 600,
        }}>{orders.length} orders</span>
      </div>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15 }}>No orders yet</p>
          <Link to="/" style={{
            display: 'inline-block', marginTop: 16, padding: '12px 28px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', borderRadius: 12, textDecoration: 'none', fontWeight: 700,
          }}>Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {orders.map(order => {
            const s = statusColor[order.status] || statusColor.pending
            const isOpen = expanded === order._id

            return (
              <div key={order._id} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, overflow: 'hidden',
                transition: 'border-color 0.2s',
              }}>
                {/* Order header — click to expand */}
                <div
                  onClick={() => setExpanded(isOpen ? null : order._id)}
                  style={{
                    padding: '16px 20px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
                  }}
                >
                  {/* Status badge */}
                  <span style={{
                    background: s.bg, border: `1px solid ${s.border}`,
                    color: s.color, padding: '4px 12px', borderRadius: 99,
                    fontSize: 12, fontWeight: 600, flexShrink: 0,
                  }}>{s.label}</span>

                  {/* Customer */}
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>
                      {order.customerName}
                    </p>
                    <p style={{ margin: '2px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                      {order.customerEmail} • {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {/* Amount */}
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#818cf8', fontFamily: "'Syne', sans-serif" }}>
                    ₹{order.totalAmount?.toLocaleString('en-IN')}
                  </span>

                  {/* Expand arrow */}
                  <span style={{
                    color: 'rgba(255,255,255,0.3)', fontSize: 12,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s',
                  }}>▼</span>
                </div>

                {/* Expanded details */}
                {isOpen && (
                  <div style={{
                    padding: '0 20px 20px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    {/* IDs */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '16px 0' }}>
                      {[
                        { label: 'Razorpay Order ID', value: order.razorpay_order_id || '—' },
                        { label: 'Payment ID',        value: order.razorpay_payment_id || '—' },
                      ].map(row => (
                        <div key={row.label} style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          borderRadius: 8, padding: '10px 12px',
                        }}>
                          <p style={{ margin: '0 0 4px', fontSize: 11, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{row.label}</p>
                          <p style={{ margin: 0, fontSize: 12, fontFamily: 'monospace', color: '#f1f5f9', wordBreak: 'break-all' }}>{row.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Items */}
                    <p style={{ margin: '0 0 10px', fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Items ({order.items?.length})
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {order.items?.map((item, i) => (
                        <div key={i} style={{
                          display: 'flex', alignItems: 'center', gap: 12,
                          padding: '8px 12px',
                          background: 'rgba(255,255,255,0.02)',
                          borderRadius: 8,
                        }}>
                          {item.image && (
                            <img src={item.image} alt={item.name} style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }} />
                          )}
                          <span style={{ flex: 1, fontSize: 13, color: '#f1f5f9' }}>{item.name}</span>
                          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>×{item.quantity}</span>
                          <span style={{ fontSize: 13, color: '#818cf8', fontWeight: 600 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}