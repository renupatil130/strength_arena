import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'

const API = 'https://newyearinferno.in/api'
const INFERNO = 'https://newyearinferno.in/'

export default function InfernoCheckout() {
  const [booking, setBooking] = useState(null)
  const [scriptReady, setScriptReady] = useState(false)
  const [state, setState] = useState('loading')
  const [message, setMessage] = useState('Preparing your secure checkout…')
  const params = new URLSearchParams(window.location.search)
  const orderId = params.get('orderId')
  const token = params.get('token')

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => setScriptReady(true)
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
        if (!response.ok) throw new Error(data.error || 'Checkout unavailable')
        if (data.status === 'paid') throw new Error('This order has already been paid.')
        setBooking(data)
        setState('ready')
      })
      .catch((error) => { setState('error'); setMessage(error.message) })
    return () => script.remove()
  }, [orderId, token])

  const pay = () => {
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
      handler: async (payment) => {
        setMessage('Verifying payment and preparing your pass…')
        try {
          await fetch(`${API}/orders/verify`, {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payment),
          })
        } catch {
          // The webhook/status check below remains authoritative.
        }
        for (let attempt = 0; attempt < 20; attempt += 1) {
          await new Promise(resolve => window.setTimeout(resolve, 1500))
          const statusResponse = await fetch(`${API}/orders/status?orderId=${encodeURIComponent(booking.orderId)}`, { cache: 'no-store' })
          if (!statusResponse.ok) continue
          const status = await statusResponse.json()
          if (status.status === 'paid' && status.ticketNumber) {
            setState('success')
            setMessage('Payment verified. Downloading your ticket…')
            const downloadUrl = status.downloadUrl?.startsWith('http')
              ? status.downloadUrl
              : `${API}${status.downloadUrl || ''}`
            if (downloadUrl) {
              // A hidden cross-origin iframe may fetch the PDF without starting
              // a browser download. Use a real download navigation instead and
              // keep a visible fallback for browsers that block scripted downloads.
              const link = document.createElement('a')
              link.href = downloadUrl
              link.download = `new-year-inferno-${status.ticketNumber}.pdf`
              link.target = '_blank'
              link.rel = 'noopener'
              link.textContent = 'Download your ticket PDF'
              link.className = 'inferno-ticket-download'
              document.body.appendChild(link)
              link.click()
            }
            window.setTimeout(() => {
              const successUrl = new URL(INFERNO)
              successUrl.searchParams.set('payment', 'success')
              successUrl.searchParams.set('ticketNumber', status.ticketNumber)
              if (downloadUrl) successUrl.searchParams.set('downloadUrl', downloadUrl)
              window.location.replace(successUrl.toString())
            }, 3000)
            return
          }
        }
        setState('error')
        setMessage('Payment received, but ticket generation is still processing. Please check your email shortly.')
      },
      modal: { ondismiss: () => { setState('ready'); setMessage('Checkout closed. You can try again.') } },
    })
    checkout.on('payment.failed', () => { setState('error'); setMessage('Payment was not completed. You can try again.') })
    checkout.open()
  }

  useEffect(() => {
    if (booking && scriptReady && state === 'ready') pay()
  }, [booking, scriptReady, state])

  return <main className="inferno-checkout-page">
    <div className="inferno-checkout-orb" />
    <motion.div className="inferno-checkout-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <div className="inferno-checkout-kicker"><Sparkles size={16} /> NEW YEAR INFERNO · SECURE CHECKOUT</div>
      <h1>One night.<br /><span>All in.</span></h1>
      <p className="inferno-checkout-copy">Opening the secure Razorpay payment page…</p>
      <div className={`inferno-checkout-status ${state === 'error' ? 'is-error' : state === 'success' ? 'is-success' : ''}`}>
        {state === 'success' ? <CheckCircle2 size={18} /> : <ShieldCheck size={18} />}{message}
      </div>
      {state === 'error' && <button className="inferno-pay-button" onClick={() => window.location.reload()}>Try again <span>→</span></button>}
      {state === 'success' && <a className="inferno-pay-button" href={INFERNO}>Return to New Year Inferno <span>→</span></a>}
      <a className="inferno-back-link" href={INFERNO}><ArrowLeft size={15} /> Return to ticket page</a>
      <p className="inferno-payment-note">Razorpay securely processes your payment. We never see or store your card or UPI credentials.</p>
    </motion.div>
  </main>
}
