import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function Memberships() {
  return (
      <section id="memberships" className="section" style={{ paddingBottom: '4rem', paddingTop: '4rem' }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          <motion.h2 
            className="section-title"
            variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
            style={{ marginBottom: '1rem' }}
          >
            YOUR PACE. <span>YOUR PLAN.</span>
          </motion.h2>

          <p className="section-copy">Find your starting point. Compare memberships, then talk to our team to confirm your plan and availability.</p>
          <a className="text-link" href="https://wa.me/918884444652?text=Hi%20Strength%20Arena%2C%20please%20help%20me%20choose%20a%20membership." target="_blank" rel="noopener noreferrer">Help me choose a plan ↗</a>
          {/* Short Term Memberships */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {[{m: '01-MONTH', p: '2999'}, {m: '03-MONTH', p: '7999'}, {m: '06-MONTH', p: '12999'}].map((plan, i) => (
              <motion.div 
                key={i}
                className="glass-card"
                style={{ padding: '1.5rem', flex: '1 1 300px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(215, 255, 63, 0.5)' }}
                whileHover={{ y: -5, boxShadow: '0 5px 15px rgba(215, 255, 63, 0.2)' }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{plan.m} MEMBERSHIP</span>
                <span style={{ color: '#d7ff3f', fontSize: '1.5rem', fontWeight: 'bold' }}>₹ {plan.p}/-</span>
                <a className="plan-enquire" aria-label={`Enquire about ${plan.m} membership`} href={`https://wa.me/918884444652?text=${encodeURIComponent(`Hi Strength Arena, I am interested in the ${plan.m} membership (₹${plan.p}). Please share the next steps.`)}`} target="_blank" rel="noopener noreferrer">Enquire ↗</a>
              </motion.div>
            ))}
          </div>

          {/* 1-Year Memberships */}
          <div className="grid-3" style={{ marginBottom: '5rem' }}>
            {/* 1-Year Basic */}
            <motion.div 
              className="glass-card" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -10, borderColor: '#d7ff3f', boxShadow: '0 10px 30px rgba(215, 255, 63, 0.2)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#d7ff3f', marginBottom: '1rem' }}>1-YEAR BASIC MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Full floor access, excluding therapy room</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> General locker use</li>
              </ul>
              <p style={{ color: '#d7ff3f', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 16,899/-</p>
              <a className="plan-enquire" href="https://wa.me/918884444652?text=Hi%20Strength%20Arena%2C%20I%20am%20interested%20in%20the%20annual%20Basic%20membership." target="_blank" rel="noopener noreferrer">Enquire about Basic ↗</a>
            </motion.div>

            {/* 1-Year Premium */}
            <motion.div 
              className="glass-card" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', border: '1px solid #d7ff3f' }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(215, 255, 63, 0.4)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#d7ff3f', marginBottom: '1rem' }}>1-YEAR PREMIUM MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Complete access to the entire floor</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to the therapy room for one session per month</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Personal locker with customizable number and name engraving</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Complimentary Wi-Fi access</li>
              </ul>
              <p style={{ color: '#d7ff3f', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 22,899/-</p>
              <a className="plan-enquire" href="https://wa.me/918884444652?text=Hi%20Strength%20Arena%2C%20I%20am%20interested%20in%20the%20annual%20Premium%20membership." target="_blank" rel="noopener noreferrer">Enquire about Premium ↗</a>
            </motion.div>

            {/* 1-Year Elite */}
            <motion.div 
              className="glass-card" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -10, borderColor: '#d7ff3f', boxShadow: '0 10px 30px rgba(215, 255, 63, 0.2)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#d7ff3f', marginBottom: '1rem' }}>1-YEAR ELITE MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Exclusive access to the entire floor</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to the therapy room for one session per month</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Personal locker with customizable number and name engraving</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Customized diet meals as requested by the client (50 meals per membership)</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#d7ff3f" style={{ flexShrink: 0, marginTop: '4px' }} /> Complimentary Wi-Fi access</li>
              </ul>
              <p style={{ color: '#d7ff3f', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 28,899/-</p>
              <a className="plan-enquire" href="https://wa.me/918884444652?text=Hi%20Strength%20Arena%2C%20I%20am%20interested%20in%20the%20annual%20Elite%20membership." target="_blank" rel="noopener noreferrer">Enquire about Elite ↗</a>
            </motion.div>
          </div>

          {/* Group Classes Section */}
          <motion.h2 
            className="section-title"
            variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
            style={{ marginBottom: '1.5rem', marginTop: '2rem' }}
          >
            GROUP CLASS <span>PACKAGES</span>
          </motion.h2>

          <div className="grid-3">
            
            {/* Bouldering */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#d7ff3f', marginBottom: '0.2rem' }}>INDOOR BOULDERING WALL</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 19 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#d7ff3f'}}>BATCH-1:</strong> 06AM TO 07AM<br/><strong style={{color:'#d7ff3f'}}>BATCH-2:</strong> 07PM TO 08PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Yoga */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#d7ff3f', marginBottom: '0.2rem' }}>YOGA CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#d7ff3f'}}>BATCH-1:</strong> 05AM TO 06AM<br/><strong style={{color:'#d7ff3f'}}>BATCH-2:</strong> 05PM TO 06PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹1499/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹3999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹7499/-</span>
              </div>
            </motion.div>

            {/* Karate */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#d7ff3f', marginBottom: '0.2rem' }}>KARATE CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#d7ff3f'}}>BATCH-1:</strong> 06AM TO 07AM<br/><strong style={{color:'#d7ff3f'}}>BATCH-2:</strong> 05PM TO 06PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Gymnastics */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#d7ff3f', marginBottom: '0.2rem' }}>GYMNASTIC CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#d7ff3f'}}>BATCH-1:</strong> 07AM TO 08AM<br/><strong style={{color:'#d7ff3f'}}>BATCH-2:</strong> 06PM TO 07PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Dance */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#d7ff3f', marginBottom: '0.2rem' }}>DANCE CLASSES</h3>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.8rem' }}>
                <div>
                  <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>FITNESS</p>
                  <p><strong style={{color:'#d7ff3f'}}>B1:</strong> 06-07AM (L)</p>
                  <p><strong style={{color:'#d7ff3f'}}>B2:</strong> 07-08AM (G)</p>
                  <p><strong style={{color:'#d7ff3f'}}>B3:</strong> 10:30-11:30AM (L)</p>
                  <p><strong style={{color:'#d7ff3f'}}>B4:</strong> 06-07PM (L)</p>
                </div>
                <div>
                  <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>REGULAR</p>
                  <p><strong style={{color:'#d7ff3f'}}>B1:</strong> 05-06PM (C)</p>
                  <p><strong style={{color:'#d7ff3f'}}>B2:</strong> 06-07PM</p>
                  <p><strong style={{color:'#d7ff3f'}}>B3:</strong> 07-08PM</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹1499/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹3999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#d7ff3f' }}>₹7499/-</span>
              </div>
            </motion.div>

            {/* Combo */}
            <motion.div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', border: '1px solid #d7ff3f' }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '2rem', color: '#d7ff3f', marginBottom: '0.5rem' }}>KARATE + GYMNASTICS</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '1rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#d7ff3f' }}>₹2999 <span style={{fontSize:'1rem'}}>/MONTH</span></p>
            </motion.div>

          </div>
        </motion.div>
      </section>
  )
}
