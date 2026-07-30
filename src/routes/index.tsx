import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Scale, Clock, Zap, BarChart3, TrendingUp, ShieldCheck, Award, BadgeCheck, ScanSearch, LineChart, Handshake, ChevronLeft, ChevronRight, ArrowRight, Sparkles, FileCheck, Cpu, Banknote, Crown, Lock, Layers } from 'lucide-react'

import mainLogo from '../assets/main-logo.svg'
import nixoleLogo from '../assets/nixole-logo.svg'
import browserMockup from '../assets/browser-mockup.png'
import nurseVideo from '../assets/nurse-video.mp4'
import nutanixAvatar from '../assets/nutanix-avatar.svg'
import frame207 from '../assets/frame-207.svg'
import programmingArrow from '../assets/programming-arrow.svg'
import nurseIcon from '../assets/nurse-icon.svg'
import pessoasImg from '../assets/pessoas.png'
import yuveLogo from '../assets/yuve logo.png'

import btgLogo from '../assets/btg.svg'
import xpLogo from '../assets/xp.svg'
import jusbrasilLogo from '../assets/jusbrasil.svg'
import vinciLogo from '../assets/vinci.svg'
import mattosLogo from '../assets/mattos.svg'
import b3Logo from '../assets/b3.svg'

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const Route = createFileRoute('/')({
  component: IndexComponent,
})

// --- REUSABLE COMPONENTS ---

interface AnimatedWordsProps {
  text: string
  className?: string
  lastWordClassName?: string
  delayStart?: number
  stagger?: number
  inView?: boolean
}

function AnimatedWords({
  text,
  className = '',
  lastWordClassName = '',
  delayStart = 0,
  stagger = 0.06,
  inView = false,
}: AnimatedWordsProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isVisible = useInView(ref, { once: true, margin: '-80px' })
  const shouldAnimate = inView ? isVisible : true

  const words = text.split(' ')

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.25em]">
            <motion.span
              className={`inline-block${isLast && lastWordClassName ? ' ' + lastWordClassName : ''}`}
              initial={{ y: '110%', opacity: 0 }}
              animate={
                shouldAnimate
                  ? { y: '0%', opacity: 1 }
                  : { y: '110%', opacity: 0 }
              }
              transition={{
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1],
                delay: delayStart + i * stagger,
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        )
      })}
    </span>
  )
}

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isVisible = useInView(ref, { once: true, margin: '-40px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    const duration = 1400
    const startTime = performance.now()

    function update(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(easeProgress * value)
      setDisplayValue(current)

      if (progress < 1) {
        requestAnimationFrame(update)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(update)
  }, [isVisible, value])

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}

// ── Scroll-Fill Text Section (GSAP ScrollTrigger) ─────────────────
const FILL_WORDS = [
  { w: 'Na', hl: null },
  { w: 'Yuve,', hl: null },
  { w: 'transformamos', hl: null },
  { w: 'precatórios', hl: null },
  { w: 'em', hl: null },
  { w: 'liquidez', hl: 'liquidez' },
  { w: 'real.', hl: 'liquidez' },
  { w: 'Com', hl: null },
  { w: 'mais', hl: null },
  { w: 'de', hl: null },
  { w: '40', hl: null },
  { w: 'anos', hl: null },
  { w: 'de', hl: null },
  { w: 'expertise', hl: null },
  { w: 'em', hl: null },
  { w: 'finanças', hl: null },
  { w: 'e', hl: null },
  { w: 'auditoria,', hl: null },
  { w: 'antecipamos', hl: null },
  { w: 'o', hl: null },
  { w: 'valor', hl: null },
  { w: 'dos', hl: null },
  { w: 'seus', hl: null },
  { w: 'ativos', hl: null },
  { w: 'judiciais', hl: null },
  { w: 'com', hl: null },
  { w: 'transparência,', hl: 'transparencia' },
  { w: 'segurança', hl: null },
  { w: 'e', hl: null },
  { w: 'agilidade.', hl: 'agilidade' },
  { w: 'Seu', hl: null },
  { w: 'crédito', hl: null },
  { w: 'merece', hl: null },
  { w: 'chegar', hl: null },
  { w: 'agora.', hl: null },
]

const UNDERLINE_CFG: Record<string, { color: string }> = {
  liquidez:      { color: '#2563eb' },
  transparencia: { color: '#f59e0b' },
  agilidade:     { color: '#f59e0b' },
}

function ScrollFillSection() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const stickyRef     = useRef<HTMLDivElement>(null)
  const wordRefs      = useRef<(HTMLSpanElement | null)[]>([])
  const pathRefs      = useRef<Record<string, SVGPathElement | null>>({})
  const pathLens      = useRef<Record<string, number>>({})

  // Render the DOM first, then drive everything with GSAP
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const container = containerRef.current
    if (!container) return

    const N = FILL_WORDS.length
    const PATH_LEN = 300 // matches viewBox

    Object.keys(pathRefs.current).forEach(id => {
      const el = pathRefs.current[id]
      if (!el) return
      const len = el.getTotalLength() || PATH_LEN
      pathLens.current[id] = len
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
    })

    // Master timeline — scrub: 1.2 = natural fill during normal page scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        end: 'bottom 35%',
        scrub: 1.2,
      },
    })

    // Word fill: each word animates from muted gray → near-black
    const spread = 84
    const wordDur = (spread / N) * 1.4
    wordRefs.current.forEach((el, i) => {
      if (!el) return
      tl.fromTo(el,
        { color: '#c2ccd8' },
        { color: '#0a0a0a', ease: 'power1.inOut', duration: wordDur },
        (i / N) * spread
      )
    })

    // SVG underline strokes — draw after their last word is filled
    const underlineCfg: { id: string; wordIdx: number }[] = [
      { id: 'liquidez',      wordIdx: 6  },
      { id: 'transparencia', wordIdx: 26 },
      { id: 'agilidade',     wordIdx: 29 },
    ]
    underlineCfg.forEach(({ id, wordIdx }) => {
      const el = pathRefs.current[id]
      if (!el) return
      const len = pathLens.current[id] || PATH_LEN
      const startPos = (wordIdx / N) * spread + wordDur * 0.6
      tl.to(el,
        { strokeDashoffset: 0, ease: 'power3.out', duration: 12 },
        startPos
      )
    })

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="w-full bg-background py-24 md:py-36 px-6 md:px-[64px] flex items-center justify-center"
    >
      <div className="max-w-[840px] mx-auto text-center">
        <p
          className="text-[clamp(22px,3.3vw,46px)] font-normal leading-[1.55] tracking-tight text-center"
          style={{
            fontFamily: 'Inter Tight, Inter, sans-serif',
            textWrap: 'balance',
          } as React.CSSProperties}
        >
          {FILL_WORDS.map((token, i) => {
            const isHighlightEnd =
              token.hl !== null &&
              (i === FILL_WORDS.length - 1 || FILL_WORDS[i + 1].hl !== token.hl)

            const wordSpan = (
              <span
                key={i}
                ref={el => { wordRefs.current[i] = el }}
                style={{ color: '#c2ccd8' }}
              >
                {token.w}{' '}
              </span>
            )

            // Wrap last word of a highlight group with the SVG underline
            if (isHighlightEnd && token.hl) {
              const cfg = UNDERLINE_CFG[token.hl]
              const L = 300
              return (
                <span key={`hl-${i}`} className="relative inline">
                  {wordSpan}
                  <svg
                    aria-hidden
                    viewBox={`0 0 ${L} 16`}
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '-4px',
                      bottom: '-9px',
                      width: 'calc(100% + 8px)',
                      height: '14px',
                      pointerEvents: 'none',
                      overflow: 'visible',
                    }}
                  >
                    <path
                      ref={el => { pathRefs.current[token.hl!] = el }}
                      d={`M3,12 Q${L*0.2},4 ${L*0.5},12 Q${L*0.8},20 ${L-3},12`}
                      fill="none"
                      stroke={cfg.color}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )
            }

            return wordSpan
          })}
        </p>
      </div>
    </section>
  )
}


function AnimatedDottedFrame({
  className = '',
  style,
  startDelay = 0,
}: {
  className?: string
  style?: React.CSSProperties
  startDelay?: number
}) {
  const pathRef = useRef<SVGPathElement>(null)
  const [points, setPoints] = useState<{ x: number; y: number }[]>([])

  useEffect(() => {
    if (pathRef.current) {
      const path = pathRef.current
      const total = path.getTotalLength()
      const pts: { x: number; y: number }[] = []
      for (let d = 2; d <= total; d += 4) {
        const pt = path.getPointAtLength(d)
        pts.push({ x: pt.x, y: pt.y })
      }
      setPoints(pts)
    }
  }, [])

  return (
    <svg
      width="141"
      height="107"
      viewBox="0 0 141 107"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        ref={pathRef}
        d="M140.75 3.75H5.75C2.98857 3.75 0.75 5.98858 0.75 8.75V95.75C0.75 98.5114 2.98858 100.75 5.75 100.75H40"
        stroke="none"
        fill="none"
      />
      <g>
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={1.5}
            fill="white"
            className="dot-pop"
            style={{ animationDelay: `${startDelay + i * 40}ms` }}
          />
        ))}
      </g>
    </svg>
  )
}

// --- INLINE BRAND SVG COMPONENTS (LEGAL & FINANCIAL NICHE) ---

function BTGPactualLogo() {
  return (
    <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity select-none">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
      <span className="text-[13px] font-extrabold tracking-widest uppercase font-mono">BTG PACTUAL</span>
    </div>
  )
}

function XPInvestimentosLogo() {
  return (
    <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity select-none">
      <span className="bg-white text-black text-[11px] font-black px-1.5 py-0.5 rounded tracking-tighter">XP</span>
      <span className="text-[12px] font-bold tracking-wider uppercase">INVESTIMENTOS</span>
    </div>
  )
}

function JusbrasilLogo() {
  return (
    <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity select-none">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M4 7h16M4 7l3 6a3 3 0 0 0 6 0L10 7M14 7l3 6a3 3 0 0 0 6 0L20 7" />
      </svg>
      <span className="text-[13px] font-bold tracking-tight">jusbrasil</span>
    </div>
  )
}

function VinciPartnersLogo() {
  return (
    <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity select-none">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
      </svg>
      <span className="text-[12px] font-bold tracking-widest uppercase">VINCI PARTNERS</span>
    </div>
  )
}

function MattosFilhoLogo() {
  return (
    <div className="flex items-center gap-1 opacity-90 hover:opacity-100 transition-opacity select-none">
      <span className="text-[13px] font-serif font-bold tracking-wider uppercase">MATTOS FILHO</span>
      <span className="text-[9px] font-sans font-light tracking-widest text-white/60 ml-0.5">ADVOGADOS</span>
    </div>
  )
}

function B3Logo() {
  return (
    <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity select-none">
      <span className="border border-white text-white text-[11px] font-black px-1.5 py-0.2 rounded-xs">B3</span>
      <span className="text-[11px] font-semibold tracking-wider text-white/80 uppercase">BRASIL, BOLSA, BALCÃO</span>
    </div>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function YuveCreditFlowVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 3.6 }}
      className="w-full max-w-[260px] bg-[#0F172A] text-white rounded-xl p-3 border border-slate-800 shadow-2xl overflow-hidden"
    >
      {/* Header status */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-medium text-slate-300">Processo #4829-DF</span>
        </div>
        <span className="text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
          Aprovado
        </span>
      </div>

      {/* Main Metric */}
      <div className="mb-2.5">
        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block">Crédito Antecipado</span>
        <div className="flex items-baseline justify-between mt-0.5">
          <span className="text-[17px] font-bold text-white tracking-tight">R$ 450.000,00</span>
          <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-0.5">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            +100% Liquidez
          </span>
        </div>
      </div>

      {/* Animated SVG Chart Wave */}
      <div className="h-[42px] w-full relative mb-2.5 overflow-hidden rounded bg-slate-950/60 p-1">
        <svg className="w-full h-full" viewBox="0 0 200 50" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0,40 Q 40,10 80,30 T 160,15 T 200,5 L 200,50 L 0,50 Z"
            fill="url(#chartGrad)"
          />
          <motion.path
            d="M 0,40 Q 40,10 80,30 T 160,15 T 200,5"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 3.8, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="200"
            cy="5"
            r="3.5"
            fill="#38BDF8"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </svg>
      </div>

      {/* Timeline Steps */}
      <div className="space-y-1 text-[10px]">
        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[8px] font-bold">✓</span>
            Cessão de Precatório
          </span>
          <span className="text-slate-400 font-mono text-[9px]">Concluído</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[8px] font-bold">✓</span>
            Validação AI Yuve
          </span>
          <span className="text-slate-400 font-mono text-[9px]">Concluído</span>
        </div>
        <div className="flex items-center justify-between text-white font-medium bg-slate-800/90 px-2 py-0.5 rounded border border-amber-400/30">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[8px] font-bold">⚡</span>
            Pagamento via PIX
          </span>
          <span className="text-amber-300 font-mono font-bold text-[9px]">&lt; 24h</span>
        </div>
      </div>
    </motion.div>
  )
}

// ── Valores Corporativos Carousel Section ──────────────────────────────────
function ValoresCorporativosSection() {
  const cards = [
    {
      id: 1,
      category: 'Qualidade',
      title: 'Excelência Operacional',
      description: (
        <>
          Mantemos os <strong className="font-semibold text-slate-900">mais altos padrões de qualidade</strong> em todos os processos, desde a <strong className="font-semibold text-slate-900">análise jurídica</strong> até a <strong className="font-semibold text-slate-900">execução financeira</strong>.
        </>
      ),
      icon: Crown,
      badgeBg: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      hoverColor: 'group-hover:text-blue-600',
      btnHover: 'group-hover:bg-blue-600',
    },
    {
      id: 2,
      category: 'Visibilidade',
      title: 'Transparência Integral',
      description: (
        <>
          Todos os processos são <strong className="font-semibold text-slate-900">documentados e auditáveis</strong>, garantindo <strong className="font-semibold text-slate-900">total visibilidade</strong> e previsibilidade para nossos parceiros.
        </>
      ),
      icon: FileCheck,
      badgeBg: 'bg-[#fbbf24]/20 text-[#b45309] group-hover:bg-[#fbbf24] group-hover:text-slate-950',
      hoverColor: 'group-hover:text-[#b45309]',
      btnHover: 'group-hover:bg-[#fbbf24]',
    },
    {
      id: 3,
      category: 'Tecnologia',
      title: 'Inovação Contínua',
      description: (
        <>
          Investimos constantemente em <strong className="font-semibold text-slate-900">tecnologia de ponta</strong> e metodologias ágeis para manter nossa <strong className="font-semibold text-slate-900">posição de liderança</strong> no mercado.
        </>
      ),
      icon: Cpu,
      badgeBg: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      hoverColor: 'group-hover:text-blue-600',
      btnHover: 'group-hover:bg-blue-600',
    },
    {
      id: 4,
      category: 'Governança',
      title: 'Compliance Rigoroso',
      description: (
        <>
          Operamos em <strong className="font-semibold text-slate-900">estrita conformidade</strong> com todas as regulamentações aplicáveis, mantendo <strong className="font-semibold text-slate-900">certificações internacionais</strong> de qualidade.
        </>
      ),
      icon: Lock,
      badgeBg: 'bg-[#fbbf24]/20 text-[#b45309] group-hover:bg-[#fbbf24] group-hover:text-slate-950',
      hoverColor: 'group-hover:text-[#b45309]',
      btnHover: 'group-hover:bg-[#fbbf24]',
    },
    {
      id: 5,
      category: 'Agilidade',
      title: 'Liquidez Imediata',
      description: (
        <>
          Antecipação ágil de recebíveis judiciais transformando <strong className="font-semibold text-slate-900">ativos acumulados</strong> em <strong className="font-semibold text-slate-900">caixa disponível</strong> com máxima rapidez.
        </>
      ),
      icon: Banknote,
      badgeBg: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      hoverColor: 'group-hover:text-blue-600',
      btnHover: 'group-hover:bg-blue-600',
    },
    {
      id: 6,
      category: 'Segurança',
      title: 'Solidez Jurídica',
      description: (
        <>
          Análise detalhada por <strong className="font-semibold text-slate-900">equipe especializada</strong> garantindo <strong className="font-semibold text-slate-900">previsibilidade, precisão</strong> e mitigação de riscos.
        </>
      ),
      icon: Scale,
      badgeBg: 'bg-[#fbbf24]/20 text-[#b45309] group-hover:bg-[#fbbf24] group-hover:text-slate-950',
      hoverColor: 'group-hover:text-[#b45309]',
      btnHover: 'group-hover:bg-[#fbbf24]',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerPage, setCardsPerPage] = useState(3)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1)
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2)
      } else {
        setCardsPerPage(3)
      }
    }

    updateCardsPerPage()
    window.addEventListener('resize', updateCardsPerPage)
    return () => window.removeEventListener('resize', updateCardsPerPage)
  }, [])

  const maxIndex = Math.max(0, cards.length - cardsPerPage)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  useEffect(() => {
    if (isHovered) return
    const timer = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(timer)
  }, [currentIndex, isHovered, maxIndex])

  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      {/* Container cinza claro arredondado com bordas suaves */}
      <div className="max-w-[1240px] mx-auto bg-[#f4f4f6] rounded-[32px] md:rounded-[40px] p-8 sm:p-12 md:p-14 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <h2
              className="text-[32px] sm:text-[42px] md:text-[52px] font-normal leading-[1.15] tracking-tight text-slate-950"
              style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
            >
              Valores Corporativos
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              Diretrizes e pilares fundamentais que norteiam nossas <strong className="font-semibold text-slate-900">soluções financeiras</strong> e a <strong className="font-semibold text-slate-900">gestão de ativos judiciais</strong>.
            </p>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              aria-label="Anterior"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Próximo"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="overflow-hidden cursor-grab active:cursor-grabbing -mx-2 px-2 py-2"
        >
          <motion.div
            className="flex gap-6"
            style={{ willChange: 'transform' }}
            animate={{
              x: cardsPerPage === 1
                ? `calc(-${currentIndex * 100}% - ${currentIndex * 24}px)`
                : `-${currentIndex * (100 / cardsPerPage)}%`
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 34,
              mass: 0.9,
            }}
          >
            {cards.map((card, index) => {
              const IconComponent = card.icon
              return (
                <div
                  key={card.id}
                  style={{
                    flex: cardsPerPage === 1
                      ? '0 0 100%'
                      : `0 0 calc(${100 / cardsPerPage}% - ${(24 * (cardsPerPage - 1)) / cardsPerPage}px)`,
                  }}
                  className="min-w-0"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.2 },
                    }}
                    className="h-full min-h-[310px] bg-white rounded-[26px] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden shadow-xs border border-slate-200/60"
                  >
                    <div>
                      {/* Icon */}
                      <div className="mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-xs ${card.badgeBg}`}>
                          <IconComponent className="w-6 h-6 stroke-[1.8]" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3
                        className={`text-xl md:text-2xl font-normal text-slate-950 mb-3 ${card.hoverColor} transition-colors leading-snug`}
                        style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
                      >
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs md:text-sm font-medium text-slate-500 group-hover:text-slate-900 transition-colors">
                        Saiba mais
                      </span>
                      <div
                        className={`w-9 h-9 rounded-full bg-slate-100 ${card.btnHover} group-hover:text-white text-slate-700 flex items-center justify-center transition-all duration-300 transform group-hover:translate-x-1`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para o slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                currentIndex === idx
                  ? 'w-8 bg-blue-600'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10">
          <a
            href="#contato"
            className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#fbbf24] text-white shadow-xs"
          >
            <span className="relative z-10 transition-all duration-500 font-semibold">
              Falar com um especialista
            </span>
            <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-white text-slate-950 rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </div>
          </a>
        </div>

      </div>
    </section>
  )
}

// --- MAIN PAGE COMPONENT ---

function IndexComponent() {
  const logoLetters = 'Yuve'.split('')

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // Wire Lenis into GSAP ticker so ScrollTrigger stays perfectly in sync
    lenis.on('scroll', ScrollTrigger.update)
    const tickerFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(tickerFn)
    }
  }, [])

  return (
    <>
    {/* Full-screen Mobile View Block (Visible only on screens < md) */}
    <div className="md:hidden fixed inset-0 z-[999999] bg-background flex flex-col items-center justify-center p-8 text-center select-none">
      <motion.img
        src={yuveLogo}
        alt="Yuve Logo"
        className="h-12 w-auto object-contain"
        style={{ filter: 'brightness(0) saturate(100%) invert(29%) sepia(98%) saturate(1500%) hue-rotate(208deg) brightness(95%) contrast(105%)' }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>

    <div className="min-h-screen bg-background text-foreground w-full max-w-[1400px] mx-auto px-4 md:px-[32px] flex flex-col justify-between py-2 md:py-3">
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 md:gap-3">
        {/* 1) HEADER */}
        <header className="shrink-0 pt-1 md:pt-2 flex items-center justify-between">
          {/* Left: Logo */}
          <a href="/" className="flex items-center group">
            <motion.img
              src={yuveLogo}
              alt="Yuve Logo"
              className="h-[36px] w-auto object-contain"
              style={{ filter: 'brightness(0) saturate(100%) invert(29%) sepia(98%) saturate(1500%) hue-rotate(208deg) brightness(95%) contrast(105%)' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
            />
          </a>


        </header>

        {/* 2) HERO SECTION */}
        <section className="shrink-0 pt-1 md:pt-2 text-center max-w-[1200px] mx-auto">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1.5 }}
            className="inline-flex items-center gap-[8px] p-[2px_8px_2px_2px] rounded-[7px] bg-[rgba(192,192,192,0.17)] text-foreground text-[11px] md:text-[12px] font-medium"
          >
            <div className="w-[22px] h-[18px] bg-white rounded-[4px] flex items-center justify-center shadow-xs">
              <Scale size={12} className="text-slate-900" />
            </div>
            <span>Soluções em Antecipação de Créditos Judiciais</span>
          </motion.div>

          {/* H1 Heading */}
          <h1 className="max-w-[1050px] mt-1.5 md:mt-2 text-[34px] sm:text-[44px] md:text-[54px] lg:text-[58px] font-medium leading-[1.05] tracking-[-0.035em] text-foreground mx-auto">
            <div>
              <AnimatedWords
                text="Transforme créditos judiciais"
                delayStart={1.7}
                stagger={0.05}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <AnimatedWords
                text="em caixa"
                delayStart={1.95}
                stagger={0.05}
              />
              <AnimatedWords
                text="imediato para seu negócio"
                delayStart={2.1}
                stagger={0.05}
              />
            </div>
          </h1>

          {/* Subheading Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 2.5 }}
            className="mt-1.5 md:mt-2 max-w-[740px] text-[13px] md:text-[14px] font-normal leading-[1.35] text-foreground mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Seja um <span className="font-semibold">parceiro Yuve</span> e ofereça a <span className="font-semibold">melhor solução</span> em <span className="font-semibold">antecipação de precatórios</span> para os seus clientes.
            <br />
            Tenha <span className="font-semibold">fluxo de caixa</span> e <span className="font-semibold">segurança</span> para o seu escritório e empresa.
          </motion.p>

          {/* CTA Row */}
          <div className="mt-2.5 md:mt-3 flex flex-wrap items-center justify-center gap-3">
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 2.7 }}
              className="rounded-full bg-white px-5 py-2.5 text-[13px] md:text-[14px] font-medium shadow-[0_2px_12px_rgba(0,0,0,0.10)] hover:shadow-[0_4px_18px_rgba(0,0,0,0.14)] transition-all cursor-pointer"
            >
              Solicite uma proposta
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 2.82 }}
              className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#fbbf24] text-black shadow-xs"
            >
              <span className="relative z-10 transition-all duration-500 font-semibold">
                Quero saber mais
              </span>
              <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-slate-950 text-white rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </div>
            </motion.button>
          </div>
        </section>

        {/* 3) SHOWCASE CARD */}
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1], delay: 3.0 }}
          className="flex-1 min-h-0 mesh-showcase my-1 md:my-2 rounded-[20px] md:rounded-[24px] overflow-hidden p-3 md:p-[16px] flex flex-col justify-between"
        >
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {/* LEFT INNER CARD */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 3.2 }}
              className="relative flex-1 min-h-0 rounded-[16px] bg-white text-[#111114] flex flex-col justify-between p-4 md:p-[20px] overflow-hidden"
            >
              {/* Text content from 1 prompt ago - do not touch */}
              <div className="relative z-10 flex-1 flex flex-col justify-between max-w-[250px] md:max-w-[290px] h-full pointer-events-none">
                <div>
                  <motion.div
                    initial={{ scale: 2.4, opacity: 0.2 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      ease: [0.25, 1, 0.5, 1],
                      delay: 3.45,
                    }}
                    className="w-[72px] h-[20px] rounded-[4px] bg-[#0F172A] text-white text-[10px] font-semibold flex items-center justify-center uppercase tracking-wider mb-1.5"
                  >
                    Yuve B2B
                  </motion.div>
                  <h2 className="mt-[6px] text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-[1.06] tracking-tight text-[#111114]">
                    <div>
                      <AnimatedWords
                        text="Antecipação de"
                        delayStart={3.6}
                        stagger={0.06}
                      />
                    </div>
                    <div>
                      <AnimatedWords
                        text="Créditos Judiciais"
                        className="text-blue-600 font-medium"
                        delayStart={3.75}
                        stagger={0.06}
                      />
                    </div>
                  </h2>
                </div>

                <div className="mt-auto pt-2 max-w-[180px] md:max-w-[200px]">
                  <p className="text-[12px] md:text-[13px] font-normal leading-[1.35] text-[#111114]/85">
                    Transformamos honorários e precatórios em caixa disponível para seu escritório em menos de 24h.
                  </p>
                </div>
              </div>

              {/* Uncropped image using object-contain to prevent any cropping */}
              <motion.img
                src={pessoasImg}
                alt="Equipe Yuve"
                initial={{ opacity: 0, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 3.5 }}
                className="absolute right-0 bottom-0 top-0 h-full w-auto max-w-[55%] md:max-w-[60%] object-contain object-right-bottom pointer-events-none"
              />
            </motion.div>

            {/* RIGHT INNER CARD */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 3.3 }}
              className="relative flex-1 min-h-0 rounded-[16px] bg-white p-4 md:p-[18px] text-foreground flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Top row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={frame207}
                      alt="Customer avatars"
                      className="h-[32px] w-auto"
                    />
                    <span className="text-[13px] font-medium text-foreground">
                      Depoimento de parceiros
                    </span>
                  </div>
                  {/* Pagination indicator */}
                  <div className="flex flex-col gap-[3px]">
                    <div className="w-[24px] h-[3px] rounded-[3px] bg-[#131318]" />
                    <div className="w-[12px] h-[3px] rounded-[3px] bg-[#DCDCDC]" />
                  </div>
                </div>

                {/* Date */}
                <p className="mt-[16px] md:mt-[20px] text-[11px] text-muted-foreground">
                  02 Fev, 2026
                </p>

                {/* Quote */}
                <blockquote className="mt-[4px] max-w-[430px] text-[21px] md:text-[25px] font-medium leading-[1.22] tracking-tight">
                  <AnimatedWords
                    text="Obtivemos 100% de liquidez"
                    className="text-foreground"
                    delayStart={3.6}
                    stagger={0.05}
                  />{' '}
                  <AnimatedWords
                    text="nos precatórios dos clientes com pagamento rápido e total segurança."
                    className="text-muted-foreground"
                    delayStart={3.75}
                    stagger={0.04}
                  />
                </blockquote>
              </div>

              {/* Bottom row */}
              <div className="mt-4 flex items-center justify-end">

                {/* 5 Stars (4 full + 1 half) */}
                <div className="flex items-center gap-1">
                  <svg width="0" height="0" className="absolute">
                    <defs>
                      <linearGradient id="half-star">
                        <stop offset="50%" stopColor="currentColor" />
                        <stop offset="50%" stopColor="rgba(0, 0, 0, 0.15)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {[...Array(4)].map((_, i) => (
                    <svg
                      key={i}
                      className="star w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.5l2.95 6.2 6.8.78-5.05 4.66 1.4 6.66L12 17.6l-6.1 3.2 1.4-6.66L2.25 9.48l6.8-.78L12 2.5z" />
                    </svg>
                  ))}
                  <svg
                    className="star w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="url(#half-star)"
                  >
                    <path d="M12 2.5l2.95 6.2 6.8.78-5.05 4.66 1.4 6.66L12 17.6l-6.1 3.2 1.4-6.66L2.25 9.48l6.8-.78L12 2.5z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>

          {/* TRUSTED-BY ROW (LEGAL & FINANCIAL NICHE) */}
          <div className="shrink-0 mt-[12px] md:mt-[14px] px-1 text-white flex flex-col md:flex-row items-center justify-between gap-3 overflow-hidden">
            <p className="max-w-md text-[11px] leading-[1.35] text-white/75 shrink-0">
              Confiado por grandes escritórios de advocacia, fundos (FIDC)
              <br />
              e legaltechs referências em ativos judiciais no Brasil.
            </p>

            <div className="w-full md:max-w-[65%] overflow-hidden [mask-image:linear-gradient(to_right,transparent_0,#000_50px,#000_calc(100%-50px),transparent_100%)]">
              <div className="flex items-center gap-[36px] w-max animate-marquee">
                {[1, 2].map((groupKey) => (
                  <div
                    key={groupKey}
                    className="flex items-center gap-[40px] pr-[40px] text-white shrink-0"
                  >
                    <img src={btgLogo} alt="BTG Pactual" className="h-[24px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                    <img src={xpLogo} alt="XP Investimentos" className="h-[24px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                    <img src={jusbrasilLogo} alt="Jusbrasil" className="h-[22px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                    <img src={vinciLogo} alt="Vinci Partners" className="h-[20px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                    <img src={mattosLogo} alt="Mattos Filho" className="h-[22px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                    <img src={b3Logo} alt="B3" className="h-[26px] w-auto brightness-0 invert opacity-85 hover:opacity-100 transition-opacity" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>

    {/* ── SOBRE A YUVE ── */}

    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px]">
      <div className="max-w-[1240px] mx-auto flex flex-col items-center">
        


        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-center text-[34px] sm:text-[44px] md:text-[54px] lg:text-[60px] font-normal leading-[1.12] tracking-tight text-foreground max-w-[980px] mb-16 md:mb-20"
          style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
        >
          <span className="block">Uma parceira de precatórios</span>
          <span className="block mt-1 sm:mt-2">
            dedicada a construir{' '}
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-11 md:h-11 rounded-full bg-blue-600 text-white align-middle mx-1.5 shadow-xs">
              <Clock className="w-4 h-4 md:w-5.5 md:h-5.5" />
            </span>{' '}
            soluções
          </span>
          <span className="block mt-1 sm:mt-2 text-zinc-400 font-light">
            e{' '}
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-11 md:h-11 rounded-full bg-[#fbbf24] text-black align-middle mx-1.5 shadow-xs font-normal">
              <Zap className="w-4 h-4 md:w-5.5 md:h-5.5 fill-current" />
            </span>{' '}
            mais eficientes
          </span>
        </motion.h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch">

          {/* CARD 1: Blue Card with Image & Bottom Overlay Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#0047ff] to-[#002aa8] p-6 md:p-8 flex flex-col justify-between overflow-hidden min-h-[460px]"
          >
            {/* Top header row inside blue card */}
            <div className="relative z-10 flex items-center justify-between">
              <img
                src={yuveLogo}
                alt="Yuve Logo"
                className="h-[28px] w-auto object-contain brightness-0 invert"
              />
              <div className="w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xs">
                <BarChart3 className="w-4.5 h-4.5" />
              </div>
            </div>

            {/* Background image */}
            <img
              src={pessoasImg}
              alt="Equipe Yuve"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-85 pointer-events-none"
            />

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

            {/* Bottom White Overlay Card */}
            <div className="relative z-10 rounded-[22px] bg-white p-6 md:p-7 shadow-xs text-slate-950 mt-auto">
              <div className="text-[44px] md:text-[50px] font-medium leading-none tracking-tight text-slate-950">
                <AnimatedNumber value={120} suffix="+" />
              </div>
              <p className="mt-2 text-[13px] md:text-[14px] text-slate-600 font-normal leading-snug">
                Escritórios de advocacia e empresas parceiras atendidas.
              </p>
            </div>
          </motion.div>

          {/* CARD 2: Center Light Gray Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="relative overflow-hidden rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#f8f8fb] via-[#f4f4f6] to-[#eaeaea] p-7 md:p-9 flex flex-col justify-between min-h-[460px]"
          >
            {/* Refined low-opacity background watermark icon */}
            <TrendingUp className="absolute -right-3 -top-3 w-36 h-36 text-slate-900/[0.035] pointer-events-none stroke-[1] -rotate-6" />

            <div className="relative z-10">
              <div className="text-[13px] md:text-[14px] font-medium text-slate-500">
                Compromisso com liquidez
              </div>
              <div className="text-[52px] md:text-[64px] font-medium tracking-tight text-slate-950 leading-none mt-2">
                <AnimatedNumber value={100} suffix="%" />
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-slate-200/80">
              {/* Avatars */}
              <div className="flex items-center">
                <img
                  src={frame207}
                  alt="Fundadores e parceiros"
                  className="h-[36px] w-auto object-contain"
                />
              </div>

              {/* Quote text */}
              <p className="mt-4 text-[13px] md:text-[14px] leading-relaxed text-slate-600 font-normal">
                "Nossa visão em antecipação de precatórios nasceu para transformar recebíveis judiciais em caixa imediato com total transparência e segurança."
              </p>
            </div>
          </motion.div>

          {/* CARD 3: Right Column with 2 Stacked Cards */}
          <div className="flex flex-col gap-5 justify-between min-h-[460px]">
            
            {/* Top Yellow Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="relative overflow-hidden rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#fde047] via-[#fbbf24] to-[#f59e0b] p-7 md:p-8 flex-1 flex flex-col justify-between min-h-[260px]"
            >
              {/* Refined low-opacity background watermark icon */}
              <Award className="absolute -right-3 -top-3 w-36 h-36 text-slate-950/[0.06] pointer-events-none stroke-[1] rotate-12" />

              <div className="relative z-10">
                <div className="text-[13px] md:text-[14px] font-medium text-slate-900/75">
                  Expertise acumulada
                </div>
                <div className="text-[48px] md:text-[58px] font-medium tracking-tight text-slate-950 leading-none mt-2">
                  <AnimatedNumber value={40} suffix="+ anos" />
                </div>
              </div>

              <p className="relative z-10 mt-6 text-[13px] md:text-[14px] leading-relaxed text-slate-900/85 font-normal">
                De experiência em finanças, auditoria e gestão eficiente de ativos judiciais no mercado brasileiro.
              </p>
            </motion.div>

            {/* Bottom Dark Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.58 }}
              className="relative overflow-hidden rounded-[22px] md:rounded-[26px] bg-gradient-to-r from-[#09090b] via-[#18181b] to-[#09090b] p-6 md:p-7 flex items-center justify-between text-white"
            >
              {/* Refined low-opacity background watermark icon */}
              <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 w-20 h-20 text-white/[0.06] pointer-events-none stroke-[1]" />

              <span className="relative z-10 text-[14px] md:text-[15px] font-medium text-slate-300">
                Operação & Compliance
              </span>
              <span className="relative z-10 text-[26px] md:text-[32px] font-semibold text-white tracking-tight">
                100% seguro
              </span>
            </motion.div>

          </div>

        </div>

      </div>
    </section>

    {/* ── SCROLL-FILL TEXT SECTION ── */}
    <ScrollFillSection />

    {/* ── VALORES CORPORATIVOS ── */}
    <ValoresCorporativosSection />

  </>
  )
}

