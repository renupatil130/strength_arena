import { useEffect, useRef, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'

const API = 'https://newyearinferno.in/api'
const INFERNO = 'https://newyearinferno.in/'

export default function InfernoCheckout() {
  const [booking, setBooking] = useState(null)
  const [scriptReady, setScriptReady] = useState(false)
  const [state, setState] = useState('loading')
  const [message, setMessage] = useState('Preparing your secure checkout…')
  const started = useRef(false)
  const leaving = useRef(false)
  const params = new URLSearchParams(window.location.search)
  const orderId = params.get('orderId')
  const token = params.get('token')

  useEffect(() => {
    let disposed = false
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => { if (!disposed) setScriptReady(true) }
    script.onerror = () => { if (!disposed) { setState('error'); setMessage('Could not load Razorpay. Check your connection and retry.') } }
    document.body.appendChild(script)
    if (!orderId || !token) {
      const timer = window.setTimeout(() => {
        setState('error')
        setMessage('This checkout link is missing or invalid.')
      }, 0)
      return () => {
        window.clearTimeout(timer)
        script.remove()
      }
    }
    fetch(`${API}/orders/checkout-session?orderId=${encodeURIComponent(orderId)}&token=${encodeURIComponent(token)}`, { cache: 'no-store' })
      .then(async (response) => {
        const data = await response.json()
        if (disposed) return
        if (!response.ok) throw new Error(data.error || 'Checkout unavailable')
        if (data.status === 'paid') throw new Error('This order has already been paid.')
        setBooking(data)
        setState('ready')
      })
      .catch((error) => { if (disposed) return; setState('error'); setMessage(error.message) })
    return () => { disposed = true; script.remove() }
  }, [orderId, token])

  useEffect(() => {
    if (!booking || !scriptReady || state !== 'ready' || started.current) return
    const goBack = (result) => {
      if (leaving.current) return
      leaving.current = true
      const next = new URL('tickets.html', INFERNO)
      next.searchParams.set('payment', result)
      next.searchParams.set('orderId', booking.orderId)
      window.location.replace(next.href)
    }
    const pay = () => {
      started.current = true
      if (!booking || typeof window.Razorpay !== 'function') {
        setState('error')
        setMessage('Payment service is loading. Please refresh and try again.')
        return
      }
      setState('paying')
      const checkout = new window.Razorpay({
        key: booking.keyId,
        amount: booking.amount,
        currency: booking.currency,
        order_id: booking.orderId,
        name: 'New Year Inferno',
        description: `${booking.quantity} × ${booking.ticketName}`,
        theme: { color: '#d4a55b' },
        prefill: {
          name: booking.customerName || '',
          email: booking.email || '',
          contact: booking.mobile || '',
        },
        handler: (payment) => {
          if (leaving.current) return
          setMessage('Returning to New Year Inferno…')
          // Keep verification running on the API while returning immediately.
          // Inferno polls the authoritative order status and shows the wait there.
          fetch(`${API}/orders/verify`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payment),
            keepalive: true,
          }).catch(() => undefined)
          goBack('processing')
        },
        modal: { ondismiss: () => goBack('cancelled') },
      })
      checkout.on('payment.failed', () => {
        if (!leaving.current) setMessage('Payment was not completed. Close Razorpay to return to tickets.')
      })
      checkout.open()
    }
    const task = window.setTimeout(() => {
      try { pay() } catch { setState('error'); setMessage('Checkout could not open. Return to tickets or retry.') }
    }, 0)
    return () => window.clearTimeout(task)
  }, [booking, scriptReady, state])

  return <main className="inferno-checkout-page">
    <div className="inferno-checkout-orb" />
    <Motion.div className="inferno-checkout-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <div className="inferno-checkout-kicker"><Sparkles size={16} /> NEW YEAR INFERNO · SECURE CHECKOUT</div>
      <h1>One night.<br /><span>All in.</span></h1>
      <p className="inferno-checkout-copy">Opening the secure Razorpay payment page…</p>
      <div className={`inferno-checkout-status ${state === 'error' ? 'is-error' : state === 'success' ? 'is-success' : ''}`}>
        {state === 'success' ? <CheckCircle2 size={18} /> : <ShieldCheck size={18} />}{message}
      </div>
      {state === 'error' && <button className="inferno-pay-button" onClick={() => window.location.reload()}>Try again <span>→</span></button>}
      {state === 'success' && <a className="inferno-pay-button" href={INFERNO}>Return to New Year Inferno <span>→</span></a>}
      <a className="inferno-back-link" href={new URL('tickets.html', INFERNO).href}><ArrowLeft size={15} /> Return to ticket page</a>
      <p className="inferno-payment-note">Razorpay securely processes your payment. We never see or store your card or UPI credentials.</p>
    </Motion.div>
  </main>
}
