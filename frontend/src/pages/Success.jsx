import { useLocation, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Success() {
  const { state } = useLocation()
  const order = state?.order
  const customerName = state?.customerName || 'Customer'
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => setShow(true), 100)
  }, [])

  return (
    <div style={{
      minHeight: '80vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px 24px',
    }}>
      <div style={{
        maxWidth: 520, width: '100%', textAlign: 'center',
        opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {/* Animated checkmark */}
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          boxShadow: '0 0 40px rgba(16,185,129,0.4)',
          fontSize: 42,
          animation: show ? 'popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both' : 'none',
        }}>✓</div>

        <h1 style={{
          fontSize: 36, fontWeight: 900, color: '#f1f5f9',
          fontFamily: "'Syne', sans-serif", margin: '0 0 8px',
          letterSpacing: '-1px',
        }}>Payment Successful!</h1>

        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, margin: '0 0 32px' }}>
          Thank you, <strong style={{ color: '#818cf8' }}>{customerName}</strong>! Your order has been confirmed.
        </p>

        {/* Order details card */}
        {order && (
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 16, padding: 24, marginBottom: 28, textAlign: 'left',
          }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Order Details
            </h3>
            {[
              { label: 'Order ID',    value: order.razorpay_order_id },
              { label: 'Payment ID',  value: order.razorpay_payment_id },
              { label: 'Amount Paid', value: `₹${order.totalAmount?.toLocaleString('en-IN')}` },
              { label: 'Status',      value: '✅ Paid', green: true },
            ].map(row => (
              <div key={row.label} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                alignItems: 'center',
              }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{row.label}</span>
                <span style={{
                  fontSize: 12, fontFamily: row.label !== 'Amount Paid' && row.label !== 'Status' ? 'monospace' : 'inherit',
                  color: row.green ? '#10b981' : '#f1f5f9',
                  fontWeight: row.green || row.label === 'Amount Paid' ? 700 : 400,
                  maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {row.value}
                </span>
              </div>
            ))}

            {/* Items */}
            {order.items && order.items.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <p style={{ margin: '0 0 10px', fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Items</p>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{item.name} × {item.quantity}</span>
                    <span style={{ fontSize: 13, color: '#818cf8', fontWeight: 600 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/orders" style={{
            padding: '12px 24px',
            background: 'rgba(99,102,241,0.15)',
            border: '1px solid rgba(99,102,241,0.3)',
            color: '#818cf8', borderRadius: 12,
            textDecoration: 'none', fontWeight: 600, fontSize: 14,
          }}>View Orders</Link>
          <Link to="/" style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', borderRadius: 12,
            textDecoration: 'none', fontWeight: 700, fontSize: 14,
            boxShadow: '0 8px 24px rgba(99,102,241,0.4)',
          }}>Continue Shopping</Link>
        </div>
      </div>

      <style>{`
        @keyframes popIn {
          from { transform: scale(0.5); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
      `}</style>
    </div>
  )
}