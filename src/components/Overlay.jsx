import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, ArrowLeft, ArrowRight, Menu, X, Phone, MapPin, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import Hero from './Hero'
import Memberships from './Memberships'

const links = [['about','The arena'], ['memberships','Memberships'], ['facility','Facilities'], ['trainers','Our team']]
const coaches = Array.from({ length: 11 }, (_, i) => ({ src: `/coaches/coach-${i + 1}.jpg`, alt: `Strength Arena coach ${i + 1}` }))
const facilities = Array.from({ length: 14 }, (_, i) => ({ src: `/facility/facility-${i + 1}.jpg`, alt: `Inside Strength Arena — facility ${i + 1}` }))
const support = [{src:'/manager/manager-1.jpg',alt:'Arena manager'}, {src:'/reception/receptionist-1.jpg',alt:'Receptionist'}, ...[1,2,3,4].map(i => ({src:`/caretakers/caretaker-${i}.jpg`,alt:`Care team member ${i}`})), {src:'/security/security-1.jpg',alt:'Security team'}]
const events = ['reel/DbP8l4zO08S','reel/DXkC5OVkiNa','reel/DWjfYOVFJRy','p/DTE19oBkkHI','reel/DdywFvEz1zN','reel/DeuZBvGz7QF','reel/DYCcKbVOsDu','reel/DX2GxtvTFru','p/DSEt-2_Eho1','reel/DR9oIrik7Dv']
const faqs = [
  ['How do I choose a membership?', 'Compare the monthly, quarterly, half-yearly and annual options below. Use any plan’s enquiry link to ask our team about access, availability and the next steps.'],
  ['Can I visit before joining?', 'Contact our team on WhatsApp or call +91 888-444-4652 to arrange a visit and confirm a convenient time.'],
  ['Which group classes are available?', 'Explore the class packages in our memberships section, including yoga, Zumba, karate, gymnastics and dance. Please confirm the current schedule and availability with the team.'],
  ['Where is Strength Arena?', 'We are in Davangere, Karnataka. Use Get directions in the contact section for our map location.'],
]

function PhotoDialog({ gallery, close }) {
  const [index, setIndex] = useState(gallery.index)
  const dialog = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.current.querySelector('button').focus()
    const onKey = e => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % gallery.items.length)
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + gallery.items.length) % gallery.items.length)
      if (e.key === 'Tab') {
        e.preventDefault()
        const buttons = [...dialog.current.querySelectorAll('button')]
        const current = buttons.indexOf(document.activeElement)
        buttons[(current + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = overflow; window.removeEventListener('keydown', onKey); previous?.focus() }
  }, [close, gallery.items.length])
  return <div className="photo-dialog" ref={dialog} role="dialog" aria-modal="true" aria-label="Arena photo gallery" onClick={close}>
    <button className="photo-close icon-button" aria-label="Close gallery" onClick={close}><X /></button>
    <button className="photo-prev icon-button" aria-label="Previous photo" onClick={e => { e.stopPropagation(); setIndex((index-1+gallery.items.length)%gallery.items.length) }}><ChevronLeft /></button>
    <img src={gallery.items[index].src} alt={gallery.items[index].alt} onClick={e=>e.stopPropagation()} />
    <button className="photo-next icon-button" aria-label="Next photo" onClick={e=>{e.stopPropagation();setIndex((index+1)%gallery.items.length)}}><ChevronRight /></button>
    <p aria-live="polite">{index+1} / {gallery.items.length} — {gallery.items[index].alt}</p>
  </div>
}

export default function Overlay() {
  const [menu, setMenu] = useState(false)
  const [gallery, setGallery] = useState(null)
  const [showEvents, setShowEvents] = useState(false)
  const menuButton = useRef(null)
  const strip = useRef(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  useEffect(() => {
    if (!menu) return
    const onKey = e => { if (e.key === 'Escape') { setMenu(false); menuButton.current?.focus() } }
    const onResize = () => { if (window.innerWidth > 900) setMenu(false) }
    window.addEventListener('keydown', onKey); window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [menu])
  return <div className="premium-site">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <motion.div className="reading-progress" style={{scaleX:progress}} />
    <header className="arena-header">
      <a href="#home" className="brand" aria-label="Strength Arena home"><img src="/logo.jpeg" alt="" width="42" height="42" /><span>STRENGTH ARENA<small>SPORTS & FITNESS</small></span></a>
      <nav className="desktop-navigation" aria-label="Main navigation">{links.map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <a className="header-contact" href="#contact">Let's talk <ArrowUpRight size={17} /></a>
      <button ref={menuButton} className="navigation-toggle icon-button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={()=>setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      {menu && <nav id="mobile-navigation" aria-label="Mobile navigation">{[...links,['events','Community'],['contact','Contact us']].map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}<ArrowUpRight size={18}/></a>)}</nav>}
    </header>
    <main id="main-content">
      <Hero />
      <div className="discipline-bar" aria-label="Our disciplines"><span>STRENGTH</span><i>✳</i><span>MOVEMENT</span><i>✳</i><span>COMMUNITY</span><i>✳</i><span>PROGRESS</span></div>
      <section id="about" className="arena-section about-layout">
        <div><p className="eyebrow">01 / THE ARENA</p><h2>MORE THAN<br />A PLACE TO <em>TRAIN.</em></h2><p className="section-copy">Your ambition deserves room to grow. Discover 25,000 square feet of sports, fitness and wellness in the heart of Davangere.</p><p className="section-copy">From your first workout to your next milestone, our coaches and community help you show up with confidence. Any age. Any stage.</p><a className="text-link" href="#trainers">Meet the people behind your progress <ArrowUpRight size={18}/></a></div>
        <a href="#facility" className="about-image"><img src="/facility/facility-1.jpg" alt="Training equipment inside Strength Arena" loading="lazy" decoding="async" width="1000" height="750"/><span>YOUR SPACE. YOUR POSSIBILITIES. <ArrowUpRight /></span></a>
      </section>
      <section className="arena-section founder-layout" aria-labelledby="founder-title"><div className="founder-photo"><img src="/ceo.webp" alt="Surya K Ballari, founder of Strength Arena" loading="lazy" decoding="async"/></div><div><p className="eyebrow">A VISION, BUILT WITH PURPOSE</p><h2 id="founder-title">STRONGER<br /><em>TOGETHER.</em></h2><blockquote>“Strength for everybody — any age, any stage.”</blockquote><p className="section-copy">Founded by martial artist Surya K Ballari, Strength Arena brings over a decade of fitness experience to a simple mission: inspiring a healthier, more confident Davangere.</p><p className="founder-name">SURYA K BALLARI<span>FOUNDER & CEO</span></p></div></section>
      <div className="arena-section membership-wrap"><p className="eyebrow">02 / MAKE YOUR MOVE</p><Memberships /></div>
      <section id="facility" className="arena-section"><div className="section-heading"><div><p className="eyebrow">03 / ROOM TO GROW</p><h2>STEP <em>INSIDE.</em></h2></div><div className="gallery-controls"><button className="icon-button" aria-label="Previous facilities" onClick={()=>strip.current.scrollBy({left:-strip.current.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowLeft /></button><button className="icon-button" aria-label="Next facilities" onClick={()=>strip.current.scrollBy({left:strip.current.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowRight /></button></div></div><p className="section-copy">Explore the space. Select any photo for a closer look.</p><div className="facility-strip" ref={strip}>{facilities.map((photo,i)=><button key={photo.src} className="facility-photo" onClick={()=>setGallery({items:facilities,index:i})}><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/><span>THE ARENA / {String(i+1).padStart(2,'0')} <ArrowUpRight size={20}/></span></button>)}</div></section>
      <section id="trainers" className="arena-section"><p className="eyebrow">04 / PEOPLE WHO MOVE YOU</p><div className="section-heading"><h2>EXPERT COACHING.<br /><em>HUMAN CONNECTION.</em></h2><p className="section-copy">Guidance for your goals. Encouragement for every session. Meet your team.</p></div><div className="team-grid">{coaches.map((photo,i)=><button className="team-photo" key={photo.src} onClick={()=>setGallery({items:coaches,index:i})}><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/><span>COACH / {String(i+1).padStart(2,'0')} <ArrowUpRight size={18}/></span></button>)}</div><details className="support-team"><summary>The team behind the arena <span>+</span></summary><p className="section-copy">Our management, reception, care and security team keep your experience running smoothly.</p><div className="team-grid">{support.map((photo,i)=><button className="team-photo" key={photo.src} onClick={()=>setGallery({items:support,index:i})}><img src={photo.src} alt={photo.alt} loading="lazy"/><span>{photo.alt}<ArrowUpRight size={18}/></span></button>)}</div></details></section>
      <section id="events" className="arena-section community-section"><p className="eyebrow">05 / BE PART OF SOMETHING</p><h2>GOOD ENERGY.<br /><em>GREAT COMPANY.</em></h2><p className="section-copy">The arena goes beyond the workout. Explore moments from our events and community.</p><button className="action-secondary" onClick={()=>setShowEvents(!showEvents)} aria-expanded={showEvents} aria-controls="community-events">{showEvents ? 'Hide community events' : 'Load Instagram events'} <ArrowUpRight size={18}/></button>{showEvents && <div id="community-events" className="community-grid">{events.map((post,i)=><article key={post}><iframe src={`https://www.instagram.com/${post}/embed/`} title={`Strength Arena event ${i+1}`} loading="lazy" allowFullScreen /><a href={`https://www.instagram.com/${post}/`} target="_blank" rel="noopener noreferrer">View event {i+1} on Instagram ↗</a></article>)}</div>}</section>
      <section className="arena-section faq-section"><div><p className="eyebrow">BEFORE YOU BEGIN</p><h2>A LITTLE<br /><em>CLARITY.</em></h2></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
      <section id="contact" className="arena-section contact-section"><p className="eyebrow">YOUR NEXT CHAPTER STARTS WITH A CONVERSATION</p><h2>LET'S GET<br /><em>STARTED.</em></h2><div className="contact-actions"><a className="action-primary" href="https://wa.me/918884444652?text=Hi%20Strength%20Arena%2C%20I%20would%20like%20to%20arrange%20a%20visit." target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/>Arrange a visit</a><a className="action-secondary" href="tel:+918884444652"><Phone size={18}/>+91 888-444-4652</a><a className="action-secondary" href="https://maps.app.goo.gl/k1i6pcBQsJG6cjzX6" target="_blank" rel="noopener noreferrer"><MapPin size={18}/>Get directions</a></div><a className="contact-email" href="mailto:strengtharena25@gmail.com">strengtharena25@gmail.com ↗</a><p className="location-note">DAVANGERE, KARNATAKA</p></section>
    </main>
    <footer className="arena-footer"><div className="footer-top"><a className="brand" href="#home"><img src="/logo.jpeg" alt="" width="38" height="38"/><span>STRENGTH ARENA<small>ANY AGE. ANY STAGE.</small></span></a><a className="text-link" href="#home">Back to top ↑</a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Strength Arena</p><nav aria-label="Policies"><Link to="/refund-policy">Refund policy</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms</Link></nav><p className="partner-credit">Digital partner <strong>VEBGENIX <ArrowUpRight size={14}/></strong></p></div></footer>
    <a className="mobile-visit" href="#contact">Plan your visit <ArrowUpRight size={18}/></a>
    {gallery && <PhotoDialog gallery={gallery} close={()=>setGallery(null)} />}
  </div>
}
