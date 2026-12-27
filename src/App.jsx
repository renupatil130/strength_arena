import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import InfernoCheckout from './pages/InfernoCheckout'
import './index.css'
import './premium.css'

const Overlay = lazy(() => import('./components/Overlay'))
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))

export default function App() {
  return <BrowserRouter><MotionConfig reducedMotion="user">
    <Suspense fallback={<div className="page-loading" role="status">STRENGTH ARENA<span>Getting ready…</span></div>}>
      <Routes>
        <Route path="/" element={<Overlay />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/checkout" element={<InfernoCheckout />} />
        <Route path="*" element={<main className="page-loading"><h1>Page not found</h1><Link to="/">Back to Strength Arena</Link></main>} />
      </Routes>
    </Suspense>
  </MotionConfig></BrowserRouter>
}
