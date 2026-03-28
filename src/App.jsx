import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, WhatsappLogo, Phone, ShieldCheck, Syringe, Heart, Sparkle, Eye, Scissors, Certificate, MapPin, Clock } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548984285678?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Paulo%20Mendes.'
const TEL = 'tel:+554832224202'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">Clínica Mendes</div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Agendar
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="mx hero-inner">
        <div className="hero-content">
          <motion.div className="hero-badge" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <Certificate size={14} weight="fill" /> CRM/SC 5169 • Cirurgião Plástico
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            Dr. Paulo<br />Mendes
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Cirurgião plástico referência em Florianópolis. Procedimentos estéticos e reparadores com técnica avançada, resultado natural e segurança hospitalar.
          </motion.p>
          <motion.div className="hero-btns" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-prim">
              <WhatsappLogo size={18} weight="duotone" /> <span>Agendar Consulta</span>
            </a>
            <a href={TEL} className="btn-sec">
              <Phone size={18} weight="duotone" /> <span>(48) 3222-4202</span>
            </a>
          </motion.div>
        </div>
        <motion.div className="hero-card" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
          <div className="hc-rating">
            <div className="hc-stars">{[0,1,2,3,4].map(i => <Star key={i} size={16} weight="fill" color="#B87333" />)}</div>
            <strong>4.7</strong>
          </div>
          <p>200+ avaliações no Google</p>
          <div className="hc-divider" />
          <div className="hc-item"><ShieldCheck size={16} weight="duotone" /> Membro SBCP</div>
          <div className="hc-item"><MapPin size={16} weight="duotone" /> Centro, Florianópolis</div>
          <div className="hc-item"><Clock size={16} weight="duotone" /> Agendamento flexível</div>
        </motion.div>
      </div>
    </section>
  )
}

const procedimentos = [
  { icon: <Heart size={26} weight="duotone" />, title: 'Prótese de Mama', desc: 'Implantes mamários com técnica personalizada para resultado harmonioso e natural.' },
  { icon: <Scissors size={26} weight="duotone" />, title: 'Abdominoplastia', desc: 'Contorno abdominal com remoção de excesso de pele e fortalecimento muscular.' },
  { icon: <Sparkle size={26} weight="duotone" />, title: 'Lipoaspiração', desc: 'Remoção localizada de gordura com técnica avançada para definição corporal.' },
  { icon: <Eye size={26} weight="duotone" />, title: 'Blefaroplastia', desc: 'Rejuvenescimento do olhar com correção de pálpebras superiores e inferiores.' },
  { icon: <Syringe size={26} weight="duotone" />, title: 'Lifting Facial', desc: 'Rejuvenescimento facial completo com resultado natural e duradouro.' },
  { icon: <Certificate size={26} weight="duotone" />, title: 'Cirurgia Reparadora', desc: 'Reconstrução e correção cirúrgica com técnica especializada e cuidado integral.' },
]

function Procedimentos() {
  return (
    <section className="sp proc-sec" id="procedimentos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Procedimentos</span>
          <h2>Cirurgia plástica com excelência</h2>
          <p>Técnica avançada e resultado natural em cada procedimento</p>
        </motion.div>
        <motion.div className="proc-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {procedimentos.map((p, i) => (
            <motion.div key={i} className="proc-card" variants={fadeUp} custom={i}>
              <div className="proc-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const reviews = [
  { text: 'Dr. Paulo é um profissional excepcional. Minha cirurgia ficou perfeita e o resultado é muito natural.', author: 'Camila R.' },
  { text: 'Atendimento impecável do início ao fim. Me senti segura e acolhida. Resultado superou expectativas!', author: 'Fernanda S.' },
  { text: 'Cirurgião de mão cheia. Fiz abdominoplastia e estou maravilhada com o resultado. Obrigada!', author: 'Patricia L.' },
  { text: 'Profissional sério, competente e humano. Explica tudo com paciência e o resultado é impecável.', author: 'Amanda M.' },
  { text: 'Referência em cirurgia plástica em Florianópolis. Experiência e técnica que fazem diferença.', author: 'Roberto T.' },
  { text: 'Minha prótese ficou natural e linda. Dr. Paulo é um artista. Recomendo de olhos fechados!', author: 'Juliana P.' },
]

function Avaliacoes() {
  return (
    <section className="sp" id="avaliacoes">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Avaliações</span>
          <h2>Pacientes recomendam</h2>
          <p>200+ avaliações com nota 4.7 no Google</p>
        </motion.div>
        <motion.div className="rev-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {reviews.map((r, i) => (
            <motion.div key={i} className="rev-card" variants={fadeUp} custom={i}>
              <div className="rev-stars">{[0,1,2,3,4].map(j => <Star key={j} size={14} weight="fill" color="#B87333" />)}</div>
              <p>&ldquo;{r.text}&rdquo;</p>
              <span className="rev-author">{r.author}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2>Agende sua<br /><span className="accent">consulta</span></h2>
          <p>R. Dom Joaquim, 885, Sala 501 — Centro, Florianópolis</p>
          <div className="cta-btns">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-prim">
              <WhatsappLogo size={18} weight="duotone" /> <span>WhatsApp</span>
            </a>
            <a href={TEL} className="btn-sec">
              <Phone size={18} weight="duotone" /> <span>(48) 3222-4202</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand">Clínica Mendes</div>
        <div className="footer-sub">Dr. Paulo Mendes — CRM/SC 5169 — Cirurgia Plástica</div>
        <div className="footer-info">R. Dom Joaquim, 885, Sala 501 — Centro, Florianópolis, SC<br />(48) 3222-4202 • (48) 98428-5678</div>
        <div className="footer-links">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
          <a href={TEL} className="fl"><Phone size={14} weight="duotone" /> Telefone</a>
        </div>
        <div className="footer-copy">&copy; 2026 Clínica Mendes - Cirurgia Plástica. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingWa() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={20} weight="duotone" />
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Clínica Mendes | Dr. Paulo Mendes — Cirurgia Plástica, Florianópolis</title>
        <meta name="description" content="Dr. Paulo Mendes - Cirurgião plástico em Florianópolis. CRM/SC 5169. 200+ avaliações, nota 4.7. Prótese, abdominoplastia, lipo, lifting." />
      </Helmet>
      <Navbar />
      <Hero />
      <Procedimentos />
      <Avaliacoes />
      <Cta />
      <Footer />
      <FloatingWa />
    </>
  )
}

export default App
