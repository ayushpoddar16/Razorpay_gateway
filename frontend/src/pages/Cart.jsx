import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handlePayment = async () => {
    // Validate form
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in all fields')
      return
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter a valid email')
      return
    }
    if (cart.length === 0) {
      setError('Your cart is empty')
      return
    }

    setError('')
    setLoading(true)

    try {
      // STEP 1 — Call backend to create Razorpay order
      const { data } = await axios.post('/api/payment/create-order', {
        customerName:  form.name,
        customerEmail: form.email,
        totalAmount:   total,
        items: cart.map(i => ({
          productId: i._id,
          name:      i.name,
          price:     i.price,
          quantity:  i.quantity,
          image:     i.image,
        })),
      })

      // STEP 2 — Open Razorpay popup
      const options = {
        key:      data.key_id,
        amount:   data.amount,
        currency: data.currency,
        name:     'GadgetPay Store',
        description: `Order of ${cart.length} item(s)`,
        order_id: data.order_id,
        prefill: {
          name:    form.name,
          email:   form.email,
          contact: form.phone,
        },
        theme: { color: '#6366f1' },

        // STEP 3 — After user pays, Razorpay calls this
        //Yes — the handler function is called automatically by Razorpay after the user completes payment successfully in the popup.
        handler: async (response) => {
          try {
            // STEP 4 — Verify payment on backend
            const verify = await axios.post('/api/payment/verify-payment', {
              razorpay_order_id:   response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature:  response.razorpay_signature,
            })

            if (verify.data.success) {
              clearCart()
              navigate('/success', {
                state: {
                  order:      verify.data.order,
                  customerName: form.name,
                }
              })
            }
          } catch (err) {
            setError('Payment verification failed. Contact support.')
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false)
            setError('Payment cancelled. Try again when ready.')
          }
        }
      }

      const rzp = new window.Razorpay(options)
      rzp.open()

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.')
      setLoading(false)
    }
  }

  // ── Empty cart ──────────────────────────────────────
  if (cart.length === 0) return (
    <div style={{
      minHeight: '70vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 20,
    }}>
      <div style={{ fontSize: 64 }}>🛒</div>
      <h2 style={{ color: '#f1f5f9', fontFamily: "'Syne', sans-serif", margin: 0 }}>Your cart is empty</h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0 }}>Add some gadgets to get started!</p>
      <Link to="/" style={{
        padding: '12px 28px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        color: '#fff', borderRadius: 12, textDecoration: 'none',
        fontWeight: 700, fontSize: 14,
      }}>Browse Products</Link>
    </div>
  )

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{
        fontSize: 32, fontWeight: 900, color: '#f1f5f9',
        fontFamily: "'Syne', sans-serif", margin: '0 0 32px',
        letterSpacing: '-1px',
      }}>Your Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'start' }}>

        {/* ── Cart Items ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {cart.map(item => (
            <div key={item._id} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14, padding: '14px 18px',
              display: 'flex', gap: 16, alignItems: 'center',
            }}>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                onError={e => e.target.src = 'https://via.placeholder.com/70x70/1a1a2e/6366f1?text=?'}
              />
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>{item.name}</p>
                <p style={{ margin: 0, fontSize: 13, color: '#818cf8', fontWeight: 700 }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </p>
              </div>
              {/* Qty controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => updateQty(item._id, item.quantity - 1)} style={qtyBtn}>−</button>
                <span style={{ color: '#fff', fontSize: 14, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button onClick={() => updateQty(item._id, item.quantity + 1)} style={qtyBtn}>+</button>
              </div>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#a78bfa', minWidth: 80, textAlign: 'right' }}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </p>
              <button onClick={() => removeFromCart(item._id)} style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.3)', fontSize: 18, padding: '4px',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#f43f5e'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
              >✕</button>
            </div>
          ))}
        </div>

        {/* ── Checkout Panel ── */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16, padding: 24,
          position: 'sticky', top: 80,
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700, color: '#f1f5f9', fontFamily: "'Syne', sans-serif" }}>
            Order Summary
          </h3>

          {/* Order total */}
          <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 16, marginBottom: 20 }}>
            {cart.map(item => (
              <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{item.name} × {item.quantity}</span>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Total</span>
              <span style={{ fontSize: 20, fontWeight: 800, color: '#818cf8', fontFamily: "'Syne', sans-serif" }}>
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Customer form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
            {[
              { name: 'name',  placeholder: 'Your full name',    type: 'text' },
              { name: 'email', placeholder: 'Email address',     type: 'email' },
              { name: 'phone', placeholder: 'Phone number',      type: 'tel' },
            ].map(field => (
              <input
                key={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '11px 14px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, color: '#f1f5f9',
                  fontSize: 13, outline: 'none',
                  transition: 'border-color 0.2s',
                  fontFamily: 'inherit',
                }}
                onFocus={e => e.target.style.borderColor = '#6366f1'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            ))}
          </div>

          {/* Error message */}
          {error && (
            <div style={{
              background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)',
              borderRadius: 8, padding: '10px 14px', marginBottom: 14,
              color: '#f87171', fontSize: 12,
            }}>{error}</div>
          )}

          {/* Pay button */}
          <button onClick={handlePayment} disabled={loading} style={{
            width: '100%', padding: '14px',
            background: loading
              ? 'rgba(99,102,241,0.4)'
              : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', border: 'none', borderRadius: 12,
            fontSize: 15, fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            boxShadow: loading ? 'none' : '0 8px 24px rgba(99,102,241,0.4)',
            fontFamily: "'Syne', sans-serif",
            letterSpacing: '0.3px',
          }}>
            {loading ? '⏳ Opening Payment...' : `💳 Pay ₹${total.toLocaleString('en-IN')}`}
          </button>

          <p style={{ textAlign: 'center', margin: '12px 0 0', fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
            🔒 Secured by Razorpay
          </p>
        </div>
      </div>
    </div>
  )
}

const qtyBtn = {
  width: 28, height: 28, borderRadius: 6,
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#fff', fontSize: 16, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}