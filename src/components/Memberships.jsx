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
            MEMBERSHIP <span>PACKAGES</span>
          </motion.h2>

          {/* Short Term Memberships */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {[{m: '01-MONTH', p: '2999'}, {m: '03-MONTH', p: '7999'}, {m: '06-MONTH', p: '12999'}].map((plan, i) => (
              <motion.div 
                key={i}
                className="glass-card"
                style={{ padding: '1.5rem', flex: '1 1 300px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255, 219, 23, 0.5)' }}
                whileHover={{ y: -5, boxShadow: '0 5px 15px rgba(255, 219, 23, 0.2)' }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              >
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{plan.m} MEMBERSHIP</span>
                <span style={{ color: '#FFDB17', fontSize: '1.5rem', fontWeight: 'bold' }}>₹ {plan.p}/-</span>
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
              whileHover={{ y: -10, borderColor: '#FFDB17', boxShadow: '0 10px 30px rgba(255, 219, 23, 0.2)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#FFDB17', marginBottom: '1rem' }}>1-YEAR BASIC MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Full floor access, excluding therapy room</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> General locker use</li>
              </ul>
              <p style={{ color: '#FF3278', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 16,899/-</p>
            </motion.div>

            {/* 1-Year Premium */}
            <motion.div 
              className="glass-card" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', border: '1px solid #FFDB17' }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(255, 219, 23, 0.4)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#FFDB17', marginBottom: '1rem' }}>1-YEAR PREMIUM MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Complete access to the entire floor</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to the therapy room for one session per month</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Personal locker with customizable number and name engraving</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Complimentary Wi-Fi access</li>
              </ul>
              <p style={{ color: '#FF3278', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 22,899/-</p>
            </motion.div>

            {/* 1-Year Elite */}
            <motion.div 
              className="glass-card" 
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}
              variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -10, borderColor: '#FFDB17', boxShadow: '0 10px 30px rgba(255, 219, 23, 0.2)' }}
            >
              <h3 style={{ fontSize: '2rem', fontFamily: 'Bebas Neue', color: '#FFDB17', marginBottom: '1rem' }}>1-YEAR ELITE MEMBERSHIP</h3>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', fontSize: '1rem', flex: 1, color: '#e5e7eb' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Exclusive access to the entire floor</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to the therapy room for one session per month</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Personal locker with customizable number and name engraving</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Access to scheduled group classes as planed from the management</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Customized diet meals as requested by the client (50 meals per membership)</li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}><CheckCircle2 size={18} color="#FFDB17" style={{ flexShrink: 0, marginTop: '4px' }} /> Complimentary Wi-Fi access</li>
              </ul>
              <p style={{ color: '#FF3278', fontSize: '2rem', fontWeight: 'bold', marginTop: 'auto' }}>₹ 28,899/-</p>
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
              <h3 style={{ fontSize: '1.8rem', color: '#FFDB17', marginBottom: '0.2rem' }}>INDOOR BOULDERING WALL</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 19 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#FF3278'}}>BATCH-1:</strong> 06AM TO 07AM<br/><strong style={{color:'#FF3278'}}>BATCH-2:</strong> 07PM TO 08PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Yoga */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#FFDB17', marginBottom: '0.2rem' }}>YOGA CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#FF3278'}}>BATCH-1:</strong> 05AM TO 06AM<br/><strong style={{color:'#FF3278'}}>BATCH-2:</strong> 05PM TO 06PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹1499/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹3999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹7499/-</span>
              </div>
            </motion.div>

            {/* Karate */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#FFDB17', marginBottom: '0.2rem' }}>KARATE CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#FF3278'}}>BATCH-1:</strong> 06AM TO 07AM<br/><strong style={{color:'#FF3278'}}>BATCH-2:</strong> 05PM TO 06PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Gymnastics */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#FFDB17', marginBottom: '0.2rem' }}>GYMNASTIC CLASSES</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '0.9rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}><strong style={{color:'#FF3278'}}>BATCH-1:</strong> 07AM TO 08AM<br/><strong style={{color:'#FF3278'}}>BATCH-2:</strong> 06PM TO 07PM</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹1999/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹4999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹9999/-</span>
              </div>
            </motion.div>

            {/* Dance */}
            <motion.div className="glass-card" variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '1.8rem', color: '#FFDB17', marginBottom: '0.2rem' }}>DANCE CLASSES</h3>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.8rem' }}>
                <div>
                  <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>FITNESS</p>
                  <p><strong style={{color:'#FF3278'}}>B1:</strong> 06-07AM (L)</p>
                  <p><strong style={{color:'#FF3278'}}>B2:</strong> 07-08AM (G)</p>
                  <p><strong style={{color:'#FF3278'}}>B3:</strong> 10:30-11:30AM (L)</p>
                  <p><strong style={{color:'#FF3278'}}>B4:</strong> 06-07PM (L)</p>
                </div>
                <div>
                  <p style={{ color: '#9ca3af', marginBottom: '0.5rem' }}>REGULAR</p>
                  <p><strong style={{color:'#FF3278'}}>B1:</strong> 05-06PM (C)</p>
                  <p><strong style={{color:'#FF3278'}}>B2:</strong> 06-07PM</p>
                  <p><strong style={{color:'#FF3278'}}>B3:</strong> 07-08PM</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                <span>01-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹1499/-</span>
                <span>03-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹3999/-</span>
                <span>06-MONTH CLASSES</span> <span style={{ color: '#FF3278' }}>₹7499/-</span>
              </div>
            </motion.div>

            {/* Combo */}
            <motion.div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', border: '1px solid #FF3278' }} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}>
              <h3 style={{ fontSize: '2rem', color: '#FFDB17', marginBottom: '0.5rem' }}>KARATE + GYMNASTICS</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1rem', fontSize: '1rem' }}>3 TO 18 YEARS</p>
              <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#FF3278' }}>₹2999 <span style={{fontSize:'1rem'}}>/MONTH</span></p>
            </motion.div>

          </div>
        </motion.div>
      </section>
  )
}
