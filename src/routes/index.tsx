import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Scale, Clock, Zap, BarChart3, TrendingUp, ShieldCheck, Award, BadgeCheck, ScanSearch, LineChart, Handshake, ChevronLeft, ChevronRight, ArrowRight, FileCheck, Cpu, Banknote, Crown, Lock, Layers, Building2, Check, ChevronDown, SlidersHorizontal } from 'lucide-react'

import mainLogo from '../assets/main-logo.svg'
import nixoleLogo from '../assets/nixole-logo.svg'
import browserMockup from '../assets/browser-mockup.png'
import nurseVideo from '../assets/nurse-video.mp4'
import nutanixAvatar from '../assets/nutanix-avatar.svg'
import frame207 from '../assets/frame-207.svg'
import programmingArrow from '../assets/programming-arrow.svg'
import nurseIcon from '../assets/nurse-icon.svg'
import pessoasImg from '../assets/pessoas.png'
import expertiseImg from '../assets/expertise.png'
import techAnalysisImg from '../assets/tech-analysis.png'
import scalableBusinessImg from '../assets/scalable-business.png'
import riskManagementImg from '../assets/risk-management.png'
import complianceGovernanceImg from '../assets/compliance-governance.png'
import operationalFlexibilityImg from '../assets/operational-flexibility.png'
import investmentFundImg from '../assets/investment-fund.png'
import lawFirmOfficeImg from '../assets/law-firm-office.png'
import yuveLogo from '../assets/logozin.png'

import btgLogo from '../assets/btg.svg'
import xpLogo from '../assets/xp.svg'
import jusbrasilLogo from '../assets/jusbrasil.svg'
import vinciLogo from '../assets/vinci.svg'
import mattosLogo from '../assets/mattos.svg'
import b3Logo from '../assets/b3.svg'

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Copy from '../components/Copy'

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

interface AnimatedNumberProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  padZero?: boolean
}

function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  padZero = false,
}: AnimatedNumberProps) {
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
      const current = easeProgress * value
      setDisplayValue(current)

      if (progress < 1) {
        requestAnimationFrame(update)
      } else {
        setDisplayValue(value)
      }
    }

    requestAnimationFrame(update)
  }, [isVisible, value])

  const numVal = decimals > 0 ? displayValue : Math.floor(displayValue)
  const formatted = decimals > 0
    ? numVal.toFixed(decimals)
    : numVal.toString()

  const finalString = padZero && Math.floor(displayValue) < 10
    ? `0${formatted}`
    : formatted

  return (
    <span ref={ref}>
      {prefix}
      {finalString}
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
  { w: 'e', hl: 'liquidez' },
  { w: 'rentabilidade', hl: 'liquidez' },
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
  liquidez:      { color: '#c9a86a' },
  transparencia: { color: '#d1b488' },
  agilidade:     { color: '#c9a86a' },
}

function ScrollFillSection() {
  const containerRef  = useRef<HTMLDivElement>(null)
  const wordRefs      = useRef<(HTMLSpanElement | null)[]>([])
  const pathRefs      = useRef<Record<string, SVGPathElement | null>>({})
  const pathLens      = useRef<Record<string, number>>({})

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const container = containerRef.current
    if (!container) return

    const N = FILL_WORDS.length
    const PATH_LEN = 300

    // Set up underline paths
    Object.keys(pathRefs.current).forEach(id => {
      const el = pathRefs.current[id]
      if (!el) return
      const len = el.getTotalLength() || PATH_LEN
      pathLens.current[id] = len
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
    })

    // Master timeline — scrub: 0.8 = responsive sync with scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 82%',
        end: 'center 42%',
        scrub: 0.8,
      },
    })

    // Word color fill animation: muted gray → deep charcoal or champagne gold
    const wordDur = 100 / N
    wordRefs.current.forEach((el, i) => {
      if (!el) return
      const isGold = FILL_WORDS[i].hl !== null
      tl.fromTo(
        el,
        { color: '#c2ccd8' },
        {
          color: isGold ? '#c9a86a' : '#0a0a0a',
          fontWeight: isGold ? 500 : 400,
          ease: 'power1.out',
          duration: wordDur * 1.4,
        },
        i * wordDur * 0.95
      )
    })

    // SVG wave underline strokes — draw smoothly under key words as scroll reaches them
    const underlineIds = ['liquidez', 'expertise', 'agilidade']
    underlineIds.forEach(id => {
      const el = pathRefs.current[id]
      if (!el) return
      let lastIdx = 0
      FILL_WORDS.forEach((item, idx) => {
        if (item.hl === id) lastIdx = idx
      })
      const startPos = (lastIdx / N) * 100
      tl.to(
        el,
        { strokeDashoffset: 0, ease: 'power2.out', duration: 16 },
        startPos * 0.88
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
      className="w-full bg-background py-24 md:py-36 px-6 md:px-[64px] flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-[1040px] mx-auto text-center px-4 sm:px-8 py-6">
        <p
          className="text-[clamp(28px,4.2vw,56px)] font-normal leading-[1.4] tracking-tight text-center"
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

            // Wrap last word of a highlight group with the SVG wave underline
            if (isHighlightEnd && token.hl) {
              const cfg = UNDERLINE_CFG[token.hl] || { color: '#c9a86a' }
              const L = 300
              return (
                <span key={`hl-${i}`} className="relative inline-block">
                  {wordSpan}
                  <svg
                    aria-hidden
                    viewBox={`0 0 ${L} 16`}
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      left: '-4px',
                      bottom: '-8px',
                      width: 'calc(100% + 8px)',
                      height: '14px',
                      pointerEvents: 'none',
                      overflow: 'visible',
                    }}
                  >
                    <path
                      ref={el => { pathRefs.current[token.hl!] = el }}
                      d={`M4,10 Q${L * 0.25},3 ${L * 0.5},10 Q${L * 0.75},17 ${L - 4},10`}
                      fill="none"
                      stroke={cfg.color}
                      strokeWidth="2.8"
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
      className="w-full max-w-[260px] bg-[#0F172A] text-white rounded-xl p-3 border border-slate-800 overflow-hidden"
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
      badgeBg: 'bg-[#c9a86a]/15 text-[#967434] group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
      hoverColor: 'group-hover:text-[#c9a86a]',
      btnHover: 'group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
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
      badgeBg: 'bg-slate-100 text-slate-800 group-hover:bg-[#171717] group-hover:text-white',
      hoverColor: 'group-hover:text-[#171717]',
      btnHover: 'group-hover:bg-[#171717] group-hover:text-white',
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
      badgeBg: 'bg-[#c9a86a]/15 text-[#967434] group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
      hoverColor: 'group-hover:text-[#c9a86a]',
      btnHover: 'group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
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
      badgeBg: 'bg-slate-100 text-slate-800 group-hover:bg-[#171717] group-hover:text-white',
      hoverColor: 'group-hover:text-[#171717]',
      btnHover: 'group-hover:bg-[#171717] group-hover:text-white',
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
      badgeBg: 'bg-[#c9a86a]/15 text-[#967434] group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
      hoverColor: 'group-hover:text-[#c9a86a]',
      btnHover: 'group-hover:bg-[#c9a86a] group-hover:text-[#0b0b0c]',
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
      badgeBg: 'bg-slate-100 text-slate-800 group-hover:bg-[#171717] group-hover:text-white',
      hoverColor: 'group-hover:text-[#171717]',
      btnHover: 'group-hover:bg-[#171717] group-hover:text-white',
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

  // Disabled auto-roll carousel as requested

  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      {/* Container cinza claro arredondado com bordas suaves */}
      <div className="max-w-[1240px] mx-auto bg-[#f4f4f6] rounded-[32px] md:rounded-[40px] p-8 sm:p-12 md:p-14 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <Copy
              as="h2"
              className="text-[32px] sm:text-[42px] md:text-[52px] font-normal leading-[1.15] tracking-tight text-slate-950"
              style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
            >
              Valores Corporativos
            </Copy>
            <Copy
              as="p"
              className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
              delay={0.1}
            >
              Diretrizes e pilares fundamentais que norteiam nossas <strong className="font-semibold text-slate-900">soluções financeiras</strong> e a <strong className="font-semibold text-slate-900">gestão de ativos judiciais</strong>.
            </Copy>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              aria-label="Anterior"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Próximo"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 cursor-pointer"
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
                    initial={{ scale: 0.88, opacity: 0, y: 32 }}
                    whileInView={{ scale: 1, opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.2 },
                    }}
                    className="h-full min-h-[310px] bg-white rounded-[26px] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden border border-slate-200/60"
                  >
                    <div>
                      {/* Icon */}
                      <div className="mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${card.badgeBg}`}>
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
                  ? 'w-8 bg-[#c9a86a]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10">
          <a
            href="#contato"
            className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355]"
          >
            <span className="relative z-10 transition-all duration-500 font-semibold">
              Falar com um especialista
            </span>
            <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </div>
          </a>
        </div>

      </div>
    </section>
  )
}

// ── SERVIÇOS SECTION ────────────────────────────────────────────────
function ServicosSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerPage, setCardsPerPage] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1)
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2)
      } else {
        setCardsPerPage(3)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const cards = [
    {
      id: 1,
      title: 'Antecipação de Créditos Judiciais Corporativos',
      description: (
        <>
          Estruturamos operações de antecipação para empresas com créditos próprios, oferecendo <strong className="font-semibold text-slate-900">liquidez imediata</strong> para otimização de <strong className="font-semibold text-slate-900">capital de giro</strong>. Nosso modelo permite antecipar desde RPVs individuais até portfólios complexos de precatórios, sempre com <strong className="font-semibold text-slate-900">análise jurídica especializada</strong> e gestão integral de riscos.
        </>
      ),
      icon: FileCheck,
      badgeBg: 'bg-[#c9a86a]/15 text-[#967434]',
      hoverColor: 'group-hover:text-[#c9a86a]',
      btnHover: 'group-hover:bg-[#c9a86a]',
    },
    {
      id: 2,
      title: (
        <>
          Soluções de <span className="inline-block">Co-investimento</span>
        </>
      ),
      description: (
        <>
          Estruturamos parcerias de <strong className="font-semibold text-slate-900">co-investimento</strong> que permitem <strong className="font-semibold text-slate-900">compartilhamento de riscos e retornos</strong>. Este modelo é ideal para parceiros que desejam manter participação nos resultados enquanto se beneficiam de nossa <strong className="font-semibold text-slate-900">expertise operacional</strong>.
        </>
      ),
      icon: Handshake,
      badgeBg: 'bg-slate-100 text-slate-800',
      hoverColor: 'group-hover:text-[#171717]',
      btnHover: 'group-hover:bg-[#171717]',
    },
    {
      id: 3,
      title: 'Due Diligence e Avaliação de Ativos Judiciais',
      description: (
        <>
          Oferecemos serviços especializados de análise e avaliação de carteiras de créditos judiciais, incluindo <strong className="font-semibold text-slate-900">due diligence jurídica</strong>, análise de riscos e <strong className="font-semibold text-slate-900">precificação de ativos</strong>. Estes serviços são fundamentais para fusões, aquisições e <strong className="font-semibold text-slate-900">estruturações de investimento</strong>.
        </>
      ),
      icon: BadgeCheck,
      badgeBg: 'bg-[#c9a86a]/15 text-[#967434]',
      hoverColor: 'group-hover:text-[#c9a86a]',
      btnHover: 'group-hover:bg-[#c9a86a]',
    },
  ]

  const maxIndex = Math.max(0, cards.length - cardsPerPage)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      {/* Container cinza claro arredondado com bordas suaves */}
      <div className="max-w-[1240px] mx-auto bg-[#f4f4f6] rounded-[32px] md:rounded-[40px] p-8 sm:p-12 md:p-14 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <Copy
              as="h2"
              className="text-[32px] sm:text-[42px] md:text-[52px] font-normal leading-[1.15] tracking-tight text-slate-950"
              style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
            >
              Serviços
            </Copy>
            <Copy
              as="p"
              className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
              delay={0.1}
            >
              Soluções financeiras e jurídicas estruturadas para <strong className="font-semibold text-slate-900">acelerar resultados</strong> e <strong className="font-semibold text-slate-900">maximizar o valor de ativos processuais</strong>.
            </Copy>
          </div>

          {/* Nav Buttons */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              aria-label="Anterior"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Próximo"
              className="p-3.5 rounded-full bg-white border border-slate-200/80 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing -mx-2 px-2 py-2">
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
                    initial={{ scale: 0.88, opacity: 0, y: 32 }}
                    whileInView={{ scale: 1, opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: [0.25, 1, 0.5, 1],
                    }}
                    whileHover={{
                      y: -6,
                      transition: { duration: 0.2 },
                    }}
                    className="h-full min-h-[310px] bg-white rounded-[26px] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden border border-slate-200/60"
                  >
                    <div>
                      {/* Icon */}
                      <div className="mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${card.badgeBg}`}>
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
                  ? 'w-8 bg-[#c9a86a]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-10">
          <a
            href="#contato"
            className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355]"
          >
            <span className="relative z-10 transition-all duration-500 font-semibold">
              Solicite uma proposta
            </span>
            <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

// --- REAL GOOGLE REVIEWS / TESTIMONIALS ---
const HERO_TESTIMONIALS = [
  {
    id: 1,
    author: 'Thàles Maciel',
    badge: 'Local Guide',
    date: 'Há 3 semanas',
    highlight: 'Atendimento ágil,',
    quote: 'para mim o melhor deságio do mercado e pagamento rápido também. Com certeza voltarei a fazer negócios.',
  },
  {
    id: 2,
    author: 'Hayne Sandrine',
    badge: 'Cliente Yuve',
    date: 'Há 2 meses',
    highlight: 'Atendimento eficiente e excelente',
    quote: 'realizado pelo Felipe. Negociação rápida e sem burocracia. Recomendamos!',
  },
  {
    id: 3,
    author: 'Isabely Cristine',
    badge: 'Cliente RPV',
    date: 'Há 6 meses',
    highlight: 'Super recomendo,',
    quote: 'vendi meu RPV e em menos de 3h já caiu no Pix. Proposta justa e equipe nota mil!',
  },
]

// --- MAIN PAGE COMPONENT ---

function IndexComponent() {
  const logoLetters = 'Yuve'.split('')
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const testimonialCardRef = useRef<HTMLDivElement>(null)
  const isTestimonialInView = useInView(testimonialCardRef, { once: true, amount: 0.2 })

  useEffect(() => {
    if (!isTestimonialInView) return

    let intervalTimer: NodeJS.Timeout
    const startDelay = setTimeout(() => {
      intervalTimer = setInterval(() => {
        setTestimonialIndex((prev) => (prev + 1) % HERO_TESTIMONIALS.length)
      }, 4000)
    }, 3000)

    return () => {
      clearTimeout(startDelay)
      if (intervalTimer) clearInterval(intervalTimer)
    }
  }, [isTestimonialInView])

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
        style={{ filter: 'brightness(0)' }}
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
              style={{ filter: 'brightness(0)' }}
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
            <div className="w-[22px] h-[18px] bg-white rounded-[4px] flex items-center justify-center">
              <Scale size={12} className="text-[#c9a86a]" />
            </div>
            <span>Soluções em Antecipação de Créditos Judiciais</span>
          </motion.div>

          {/* H1 Heading */}
          <h1 className="max-w-[1050px] mt-1.5 md:mt-2 text-[34px] sm:text-[44px] md:text-[54px] lg:text-[58px] font-medium leading-[1.05] tracking-[-0.035em] text-foreground mx-auto">
            <div>
              <AnimatedWords
                text="Yuve Finance: Capital em movimento,"
                delayStart={1.7}
                stagger={0.05}
              />
            </div>
            <div>
              <AnimatedWords
                text="negócios em evolução"
                delayStart={1.95}
                stagger={0.05}
              />
            </div>
          </h1>

          {/* Subheading Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 2.5 }}
            className="mt-[4px] md:mt-[6px] max-w-[740px] text-[13px] md:text-[14px] font-normal leading-[1.35] text-foreground mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Seja um <span className="font-semibold">parceiro Yuve</span> e ofereça a <span className="font-semibold">melhor solução</span> em <span className="font-semibold">antecipação de precatórios</span> para os seus clientes.
            <br />
            Tenha <span className="font-semibold">fluxo de caixa</span> e <span className="font-semibold">segurança</span> para o seu escritório e empresa.
          </motion.p>

          {/* CTA Row */}
          <div className="mt-2.5 md:mt-3 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#contato"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 2.7 }}
              className="rounded-full bg-[#171717] text-white hover:bg-black px-5 py-2.5 text-[13px] md:text-[14px] font-medium transition-all cursor-pointer flex items-center justify-center"
            >
              Solicite uma proposta
            </motion.a>
            <motion.a
              href="#contato"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 2.82 }}
              className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355] hero-solicite-btn"
            >
              <span className="relative z-10 transition-all duration-500 font-semibold">
                Quero saber mais
              </span>
              <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </div>
            </motion.a>
          </div>
        </section>

        {/* 3) SHOWCASE CARD */}
        <motion.section
          initial={{ scale: 0.2, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="flex-1 min-h-0 mesh-showcase my-1 md:my-2 rounded-[20px] md:rounded-[24px] overflow-hidden p-3 md:p-[16px] flex flex-col justify-between"
        >
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {/* LEFT INNER CARD */}
            <motion.div
              initial={{ scale: 0.2, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="relative flex-1 min-h-0 rounded-[16px] bg-white text-[#111114] flex flex-col justify-between p-4 md:p-[20px] overflow-hidden"
            >
              {/* Text content */}
              <div className="relative z-10 flex-1 flex flex-col justify-between max-w-[250px] md:max-w-[290px] h-full pointer-events-none">
                <div>
                  <motion.div
                    initial={{ scale: 0.2, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.75,
                    }}
                    className="w-[72px] h-[20px] rounded-[4px] bg-[#171717] text-[#c9a86a] text-[10px] font-semibold flex items-center justify-center uppercase tracking-wider mb-1.5"
                  >
                    Yuve B2B
                  </motion.div>
                  <h2 className="mt-[6px] text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-[1.06] tracking-tight text-[#111114]">
                    <div>
                      <AnimatedWords
                        text="Antecipação de"
                        delayStart={0.8}
                        stagger={0.05}
                      />
                    </div>
                    <div>
                      <AnimatedWords
                        text="Créditos Judiciais"
                        className="text-[#c9a86a] font-medium"
                        delayStart={0.9}
                        stagger={0.05}
                      />
                    </div>
                  </h2>
                </div>

                <motion.div
                  initial={{ scale: 0.2, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
                  className="mt-auto pt-2 max-w-[180px] md:max-w-[200px]"
                >
                  <p className="text-[12px] md:text-[13px] font-normal leading-[1.35] text-[#111114]/85">
                    Transformamos honorários e precatórios em caixa disponível para seu escritório em menos de 24h.
                  </p>
                </motion.div>
              </div>

              {/* Uncropped image with smooth scale entry */}
              <motion.img
                src={pessoasImg}
                alt="Equipe Yuve"
                initial={{ scale: 0.2, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
                className="absolute right-0 bottom-0 top-0 h-full w-auto max-w-[55%] md:max-w-[60%] object-contain object-right-bottom pointer-events-none"
              />
            </motion.div>

            {/* RIGHT INNER CARD */}
            <motion.div
              ref={testimonialCardRef}
              initial={{ scale: 0.2, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.72 }}
              className="relative flex-1 min-h-0 rounded-[16px] bg-white p-4 md:p-[18px] text-foreground flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Top row */}
                <motion.div
                  initial={{ scale: 0.2, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.85 }}
                  className="flex items-start justify-between gap-3"
                >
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
                  <div className="flex items-center gap-1.5 pt-1">
                    {HERO_TESTIMONIALS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setTestimonialIndex(i)}
                        aria-label={`Ver depoimento ${i + 1}`}
                        className={`h-[3.5px] rounded-full transition-all duration-500 cursor-pointer ${
                          testimonialIndex === i
                            ? 'w-6 bg-[#131318]'
                            : 'w-2 bg-[#DCDCDC] hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Animated Testimonial Content with Smooth Blur Transition */}
                <motion.div
                  initial={{ scale: 0.2, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
                  className="relative min-h-[140px] md:min-h-[155px] flex flex-col justify-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={HERO_TESTIMONIALS[testimonialIndex].id}
                      initial={{ opacity: 0, y: 8, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -8, filter: 'blur(8px)' }}
                      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                      className="w-full"
                    >
                      {/* Author & Date */}
                      <p className="mt-[10px] md:mt-[14px] text-[11px] text-muted-foreground flex items-center gap-2">
                        <strong className="font-semibold text-slate-900">
                          {HERO_TESTIMONIALS[testimonialIndex].author}
                        </strong>
                        <span className="text-slate-300">•</span>
                        <span>{HERO_TESTIMONIALS[testimonialIndex].date}</span>
                      </p>

                      {/* Quote */}
                      <blockquote className="mt-[6px] max-w-[500px] text-[25px] sm:text-[29px] md:text-[33px] lg:text-[36px] font-medium leading-[1.16] tracking-tight">
                        <span className="text-foreground">
                          {HERO_TESTIMONIALS[testimonialIndex].highlight}
                        </span>{' '}
                        <span className="text-muted-foreground font-normal">
                          {HERO_TESTIMONIALS[testimonialIndex].quote}
                        </span>
                      </blockquote>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Bottom row */}
              <motion.div
                initial={{ scale: 0.2, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
                className="mt-2 flex items-center justify-end"
              >
                {/* 5 Full Gold Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="star w-3.5 h-3.5 text-[#c9a86a]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2.5l2.95 6.2 6.8.78-5.05 4.66 1.4 6.66L12 17.6l-6.1 3.2 1.4-6.66L2.25 9.48l6.8-.78L12 2.5z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* TRUSTED-BY ROW (LEGAL & FINANCIAL NICHE) */}
          <motion.div
            initial={{ scale: 0.2, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
            className="shrink-0 mt-[12px] md:mt-[14px] px-1 text-white flex flex-col md:flex-row items-center justify-between gap-3 overflow-hidden"
          >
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
          </motion.div>
        </motion.section>
      </div>
    </div>

    {/* ── SOBRE A YUVE ── */}

    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px]">
      <div className="max-w-[1240px] mx-auto flex flex-col items-center">
        


        {/* Headline */}
        <h2
          className="text-center text-[34px] sm:text-[44px] md:text-[54px] lg:text-[60px] font-normal leading-[1.12] tracking-tight text-foreground max-w-[1140px] mx-auto mb-16 md:mb-20"
          style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
        >
          <Copy delay={0.05}>
            Uma parceira de precatórios
          </Copy>
          <Copy delay={0.12} className="mt-1 sm:mt-2">
            dedicada a construir{' '}
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-11 md:h-11 rounded-full bg-[#171717] text-[#c9a86a] align-middle mx-1.5">
              <Clock className="w-4 h-4 md:w-5.5 md:h-5.5" />
            </span>{' '}
            <span className="inline-block whitespace-nowrap">soluções rápidas</span>
          </Copy>
          <Copy delay={0.18} className="mt-1 sm:mt-2 text-zinc-400 font-light">
            e{' '}
            <span className="inline-flex items-center justify-center w-8 h-8 md:w-11 md:h-11 rounded-full bg-[#c9a86a] text-[#0b0b0c] align-middle mx-1.5 font-normal">
              <Zap className="w-4 h-4 md:w-5.5 md:h-5.5 fill-current" />
            </span>{' '}
            <span className="inline-block whitespace-nowrap">mais eficientes</span>
          </Copy>
        </h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch">

          {/* CARD 1: Dark Luxury Card with Image & Bottom Overlay Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="relative rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#1c1c1f] via-[#121214] to-[#0b0b0c] border border-white/10 p-6 md:p-8 flex flex-col justify-between overflow-hidden min-h-[460px]"
          >
            {/* Top header row inside dark card */}
            <div className="relative z-10 flex items-center justify-between">
              <img
                src={yuveLogo}
                alt="Yuve Logo"
                className="h-[28px] w-auto object-contain brightness-0 invert"
              />
              <div className="w-9 h-9 rounded-full bg-[#c9a86a] text-[#0b0b0c] flex items-center justify-center font-semibold">
                <BarChart3 className="w-4.5 h-4.5" />
              </div>
            </div>

            {/* Background image */}
            <img
              src={pessoasImg}
              alt="Equipe Yuve"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none"
            />

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 pointer-events-none" />

            {/* Bottom White Overlay Card */}
            <div className="relative z-10 rounded-[22px] bg-white p-6 md:p-7 text-slate-950 mt-auto">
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
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
            className="relative overflow-hidden rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#f8f8fb] via-[#f4f4f6] to-[#eaeaea] p-7 md:p-9 flex flex-col justify-between min-h-[460px]"
          >
            {/* Yuve Logo Box Low-Opacity Watermark in Right Center */}
            <img
              src={yuveLogo}
              alt=""
              className="absolute right-[-10px] md:right-[-16px] top-1/2 -translate-y-1/2 w-48 md:w-56 h-auto pointer-events-none opacity-[0.06] select-none"
            />

            <div className="relative z-10">
              <div className="text-[13px] md:text-[14px] font-medium text-slate-900">
                Compromisso com liquidez
              </div>
              <div className="text-[48px] md:text-[56px] font-medium tracking-tight text-slate-950 leading-none mt-1.5">
                <AnimatedNumber value={100} suffix="%" />
              </div>
            </div>

            {/* Animated Bank Transfer Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative z-10 my-3 md:my-4 rounded-[18px] bg-white/95 border border-[#c9a86a]/30 p-3.5 sm:p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] backdrop-blur-sm overflow-hidden"
            >
              {/* Header row of transfer pill */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-[#171717] text-[#c9a86a] flex items-center justify-center shadow-xs">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-900 tracking-tight">
                    Transferência Pix Concluída
                  </span>
                </div>
              </div>

              {/* Transfer amount with gold accent */}
              <div className="flex items-baseline justify-between mb-2.5">
                <div className="text-[19px] sm:text-[21px] font-semibold text-slate-950 tracking-tight font-sans">
                  R$ 485.000<span className="text-[13px] text-slate-500 font-normal">,00</span>
                </div>
                <span className="text-[10.5px] text-slate-400 font-normal">Hoje, 14:32</span>
              </div>

              {/* Animated Transfer Beam Path between Yuve & Client */}
              <div className="relative py-1.5 px-2.5 rounded-xl bg-[#f4f4f6] flex items-center justify-between overflow-hidden">
                {/* Animated glowing beam line traveling across to end and fading out */}
                <motion.div
                  animate={{
                    left: ['-35%', '115%'],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    ease: 'easeInOut',
                    times: [0, 0.15, 0.85, 1],
                    repeatDelay: 0.2,
                  }}
                  className="absolute top-0 bottom-0 w-28 bg-gradient-to-r from-transparent via-[#c9a86a]/45 to-transparent pointer-events-none"
                />

                {/* Sender */}
                <div className="relative z-10 flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md bg-[#171717] text-[#c9a86a] flex items-center justify-center text-[9px] font-bold">
                    Y
                  </div>
                  <span className="text-[11px] font-medium text-slate-700">Yuve B2B</span>
                </div>

                {/* Arrow */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="w-5.5 h-5.5 rounded-full bg-white text-[#c9a86a] border border-[#c9a86a]/30 flex items-center justify-center shadow-xs">
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>

                {/* Receiver */}
                <div className="relative z-10 flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md bg-[#c9a86a] text-[#0b0b0c] flex items-center justify-center text-[9px] font-bold">
                    P
                  </div>
                  <span className="text-[11px] font-medium text-slate-700">Parceiro</span>
                </div>
              </div>
            </motion.div>

            <div className="relative z-10 mt-2 pt-5 border-t border-slate-200/80">
              {/* Avatars */}
              <div className="flex items-center">
                <img
                  src={frame207}
                  alt="Fundadores e parceiros"
                  className="h-[36px] w-auto object-contain"
                />
              </div>

              {/* Quote text */}
              <p className="mt-4 text-[13px] md:text-[14px] leading-relaxed text-slate-900 font-medium">
                R$ 54 Milhões de reais negociados em 2026
              </p>
            </div>
          </motion.div>

          {/* CARD 3: Right Column with 2 Stacked Cards */}
          <div className="flex flex-col gap-5 justify-between min-h-[460px]">
            
            {/* Top Champagne Gold Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              className="relative overflow-hidden rounded-[28px] md:rounded-[32px] bg-gradient-to-br from-[#dfc8a0] via-[#d1b488] to-[#c19f6a] p-7 md:p-8 flex-1 flex flex-col justify-between min-h-[260px]"
            >
              {/* Refined low-opacity background watermark icon */}
              <Award className="absolute -right-3 -top-3 w-36 h-36 text-slate-950/[0.08] pointer-events-none stroke-[1] rotate-12" />

              <div className="relative z-10">
                <div className="text-[13px] md:text-[14px] font-medium text-slate-900/80">
                  Expertise acumulada
                </div>
                <div className="text-[44px] md:text-[54px] font-medium tracking-tight text-slate-950 leading-none mt-2">
                  <AnimatedNumber value={40} suffix=" anos" />
                </div>
                <div className="text-[17px] md:text-[20px] font-medium text-slate-900/90 tracking-tight mt-1.5">
                  +7 anos de mercado
                </div>
              </div>

              <p className="relative z-10 mt-6 text-[17px] sm:text-[19px] md:text-[22px] leading-[1.35] tracking-tight text-slate-950/90 font-normal">
                De <strong className="font-bold text-slate-950">experiência em finanças</strong>, <strong className="font-bold text-slate-950">auditoria</strong> e <strong className="font-bold text-slate-950">gestão eficiente</strong> de ativos judiciais no mercado brasileiro.
              </p>
            </motion.div>

            {/* Bottom Dark Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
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

    {/* ── SERVIÇOS ── */}
    <ServicosSection />

    {/* ── ALGUNS NÚMEROS ── */}
    <AlgunsNumerosSection />

    {/* ── VANTAGENS ESTRATÉGICAS ── */}
    <VantagensEstrategicasSection />

    {/* ── CRITÉRIOS DE ELEGIBILIDADE ── */}
    <CriteriosElegibilidadeSection />

    {/* ── DOCUMENTAÇÃO & PARA QUEM É ── */}
    <DocumentacaoParaQuemESection />

    {/* ── FORMULÁRIO DE SIMULAÇÃO ── */}
    <FormularioSection />

    {/* ── FOOTER ── */}
    <FooterSection />

  </>
  )
}

// ── VANTAGENS ESTRATÉGICAS SECTION ─────────────────────────────────
function VantagensEstrategicasSection() {
  const [activeId1, setActiveId1] = useState<number>(1)
  const [activeId2, setActiveId2] = useState<number>(6)

  const bloco1 = [
    {
      id: 1,
      title: 'Expertise',
      description: (
        <>
          Nossa origem em <strong className="font-semibold text-slate-900">finanças, direito e gestão</strong> garante diagnóstico e apoio completo. Compreendemos as nuances processuais e os riscos de cada <strong className="font-semibold text-slate-900">crédito judicial</strong>, reduzindo exposições operacionais.
        </>
      ),
      icon: Scale,
      badgeBg: 'bg-[#171717] text-[#c9a86a]',
      image: expertiseImg,
    },
    {
      id: 2,
      title: 'Tecnologia Proprietária',
      description: (
        <>
          Algoritmos proprietários que analisam variáveis jurídicas e financeiras para <strong className="font-semibold text-slate-900">otimizar a precificação</strong>. Permitimos escala com <strong className="font-semibold text-slate-900">monitoramento em tempo real</strong> e total transparência.
        </>
      ),
      icon: Cpu,
      badgeBg: 'bg-[#c9a86a] text-[#0b0b0c]',
      image: techAnalysisImg,
    },
    {
      id: 3,
      title: 'Modelo Escalável',
      description: (
        <>
          Estrutura desenhada para <strong className="font-semibold text-slate-900">crescimento exponencial</strong>. Processamos desde operações pontuais até <strong className="font-semibold text-slate-900">portfólios corporativos milionários</strong> com máxima agilidade.
        </>
      ),
      icon: Layers,
      badgeBg: 'bg-[#171717] text-[#c9a86a]',
      image: scalableBusinessImg,
    },
  ]

  const bloco2 = [
    {
      id: 4,
      title: 'Liquidez Imediata',
      description: (
        <>
          Transformamos <strong className="font-semibold text-slate-900">créditos judiciais e precatórios</strong> em fluxo de caixa imediato. Liquidação ágil com <strong className="font-semibold text-slate-900">recursos disponíveis em até 24h</strong> e total transparência.
        </>
      ),
      icon: Banknote,
      badgeBg: 'bg-[#c9a86a] text-[#0b0b0c]',
      image: riskManagementImg,
    },
    {
      id: 5,
      title: 'Compliance e Governança',
      description: (
        <>
          Padrões rigorosos com <strong className="font-semibold text-slate-900">sócios certificados ISO</strong> e processos auditáveis. Garantimos <strong className="font-semibold text-slate-900">segurança jurídica total</strong> para parceiros corporativos e investidores.
        </>
      ),
      icon: BadgeCheck,
      badgeBg: 'bg-[#171717] text-[#c9a86a]',
      image: complianceGovernanceImg,
    },
    {
      id: 6,
      title: 'Flexibilidade Operacional',
      description: (
        <>
          Modalidades desde <strong className="font-semibold text-slate-900">antecipação simples</strong> até estruturas de <strong className="font-semibold text-slate-900">co-investimento e gestão de portfólios</strong> alinhadas aos seus objetivos.
        </>
      ),
      icon: Handshake,
      badgeBg: 'bg-[#c9a86a] text-[#0b0b0c]',
      image: operationalFlexibilityImg,
    },
  ]

  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      <div className="max-w-[1240px] mx-auto space-y-6">
        {/* Header Superior */}
        <div className="flex flex-col items-center text-center mb-14 md:mb-16">
          {/* Main Title */}
          <Copy
            as="h2"
            className="text-[34px] sm:text-[46px] md:text-[54px] lg:text-[58px] font-normal leading-[1.08] tracking-[-0.03em] text-slate-950 max-w-[880px]"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Vantagens Estratégicas da Parceria com a Yuve
          </Copy>

          {/* Subtitle */}
          <Copy
            as="p"
            className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-[640px]"
            delay={0.1}
          >
            Conheça os <strong className="font-semibold text-slate-900">diferenciais estratégicos</strong> que tornam nossa plataforma a <strong className="font-semibold text-slate-900">parceira ideal</strong> para escritórios e empresas em <strong className="font-semibold text-slate-900">ativos judiciais</strong>.
          </Copy>

          {/* Pill CTA Button (Idêntico ao Hero) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6"
          >
            <a
              href="#contato"
              className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355]"
            >
              <span className="relative z-10 transition-all duration-500 font-semibold">
                Seja um Parceiro
              </span>
              <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </div>
            </a>
          </motion.div>
        </div>

        {/* Moldura Cinza Fina Unificada para Todos os 6 Cards */}
        <div className="bg-[#f0f0f2] rounded-[24px] md:rounded-[28px] p-2.5 sm:p-3 flex flex-col gap-2.5 sm:gap-3">
          {/* LINHA 1: Primeiros 3 Cards */}
          <div className="flex flex-col md:flex-row gap-2.5 sm:gap-3 items-stretch">
            {bloco1.map((item, index) => {
              const IconComp = item.icon
              const isActive = activeId1 === item.id

              return (
                <motion.div
                  key={item.id}
                  onMouseEnter={() => setActiveId1(item.id)}
                  initial={{ scale: 0.98, opacity: 0, y: 20 }}
                  whileInView={{ scale: 1, opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`bg-white rounded-[20px] md:rounded-[22px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 overflow-hidden cursor-pointer min-h-[290px] md:min-h-[310px] ${
                    isActive
                      ? 'md:flex-[1.7]'
                      : 'md:flex-[1] hover:bg-slate-50/80'
                  }`}
                >
                  {/* Top Header Row in Card */}
                  <div className="flex items-start justify-between gap-3 w-full">
                    {/* Icon Badge */}
                    <div className={`w-10 h-10 rounded-xl ${item.badgeBg} flex items-center justify-center shrink-0`}>
                      <IconComp className="w-5 h-5" />
                    </div>

                    {/* Smooth Image Reveal Container */}
                    <motion.div
                      initial={false}
                      animate={{
                        width: isActive ? 180 : 0,
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 0.94,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.25, 1, 0.5, 1],
                      }}
                      className="h-[115px] rounded-[16px] overflow-hidden shrink-0 ml-auto"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-[180px] h-full object-cover object-center"
                      />
                    </motion.div>
                  </div>

                  {/* Stable Text Area */}
                  <div className="mt-auto pt-4 max-w-[280px]">
                    <h3
                      className="text-[20px] sm:text-[22px] md:text-[24px] font-medium tracking-tight text-slate-950 mb-2 leading-[1.2]"
                      style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* LINHA 2: Segundos 3 Cards */}
          <div className="flex flex-col md:flex-row gap-2.5 sm:gap-3 items-stretch">
            {bloco2.map((item, index) => {
              const IconComp = item.icon
              const isActive = activeId2 === item.id

              return (
                <motion.div
                  key={item.id}
                  onMouseEnter={() => setActiveId2(item.id)}
                  initial={{ scale: 0.98, opacity: 0, y: 20 }}
                  whileInView={{ scale: 1, opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`bg-white rounded-[20px] md:rounded-[22px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 overflow-hidden cursor-pointer min-h-[290px] md:min-h-[310px] ${
                    isActive
                      ? 'md:flex-[1.7]'
                      : 'md:flex-[1] hover:bg-slate-50/80'
                  }`}
                >
                  {/* Top Header Row in Card */}
                  <div className="flex items-start justify-between gap-3 w-full">
                    {/* Icon Badge */}
                    <div className={`w-10 h-10 rounded-xl ${item.badgeBg} flex items-center justify-center shrink-0`}>
                      <IconComp className="w-5 h-5" />
                    </div>

                    {/* Smooth Image Reveal Container */}
                    <motion.div
                      initial={false}
                      animate={{
                        width: isActive ? 180 : 0,
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 0.94,
                      }}
                      transition={{
                        duration: 0.45,
                        ease: [0.25, 1, 0.5, 1],
                      }}
                      className="h-[115px] rounded-[16px] overflow-hidden shrink-0 ml-auto"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-[180px] h-full object-cover object-center"
                      />
                    </motion.div>
                  </div>

                  {/* Stable Text Area */}
                  <div className="mt-auto pt-4 max-w-[280px]">
                    <h3
                      className="text-[20px] sm:text-[22px] md:text-[24px] font-medium tracking-tight text-slate-950 mb-2 leading-[1.2]"
                      style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[13.5px] text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

// ── ALGUNS NÚMEROS SECTION ──────────────────────────────────────────
function AlgunsNumerosSection() {
  const stats = [
    {
      id: 1,
      prefix: '',
      value: 54,
      suffix: 'mi',
      numberColor: 'text-[#c9a86a]',
      title: null,
      description: (
        <>
          em volume total de <strong className="font-semibold text-slate-900">créditos judiciais</strong> administrados e processados através de nossa <strong className="font-semibold text-slate-900">plataforma proprietária</strong>
        </>
      ),
    },
    {
      id: 2,
      prefix: '+',
      value: 120,
      suffix: '',
      numberColor: 'text-slate-950',
      title: 'empresas e escritórios',
      description: (
        <>
          atendidos com <strong className="font-semibold text-slate-900">soluções personalizadas</strong> de antecipação de créditos judiciais
        </>
      ),
    },
    {
      id: 3,
      prefix: '',
      value: 7,
      padZero: true,
      suffix: '',
      numberColor: 'text-[#c9a86a]',
      title: 'anos',
      description: (
        <>
          de <strong className="font-semibold text-slate-900">atuação especializada</strong> no mercado jurídico-financeiro, com <strong className="font-semibold text-slate-900">track record comprovado</strong> de crescimento sustentável
        </>
      ),
    },
    {
      id: 4,
      prefix: '',
      value: 98.5,
      decimals: 1,
      suffix: '%',
      numberColor: 'text-slate-950',
      title: null,
      description: (
        <>
          de taxa de êxito na <strong className="font-semibold text-slate-900">recuperação e liquidação</strong> de créditos judiciais processados
        </>
      ),
    },
    {
      id: 5,
      prefix: '',
      value: 24,
      suffix: 'h',
      numberColor: 'text-[#c9a86a]',
      title: 'horas',
      description: (
        <>
          prazo médio para <strong className="font-semibold text-slate-900">liquidação financeira</strong> após aprovação jurídica com <strong className="font-semibold text-slate-900">cobertura nacional</strong>
        </>
      ),
    },
  ]

  return (
    <section className="bg-background w-full py-20 md:py-32 px-6 md:px-[64px] border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="text-[32px] sm:text-[42px] md:text-[52px] font-normal leading-[1.15] tracking-tight text-slate-950"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Alguns Números:
          </h2>
        </motion.div>

        {/* 5-Column Clean Centered Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/60 items-start">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.06,
              }}
              className={`flex flex-col items-center text-center pt-6 sm:pt-0 px-2 lg:px-4 ${
                index > 0 ? 'lg:pl-6' : ''
              }`}
            >
              {/* Big Animated Number */}
              <div className={`text-[44px] sm:text-[48px] md:text-[54px] font-normal tracking-tight leading-none mb-3 font-sans text-center ${stat.numberColor}`}>
                <AnimatedNumber
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  padZero={stat.padZero}
                />
              </div>

              {/* Title if present */}
              {stat.title && (
                <div className="text-[14px] md:text-[15px] font-bold text-slate-950 mb-2 leading-snug text-center max-w-[210px]">
                  {stat.title}
                </div>
              )}

              {/* Subtext */}
              <p
                className="text-[13px] md:text-[13.5px] text-slate-600 leading-relaxed font-normal text-center max-w-[220px] mx-auto"
                style={{ textWrap: 'balance' } as React.CSSProperties}
              >
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CRITÉRIOS DE ELEGIBILIDADE SECTION ─────────────────────────────────
function CriteriosElegibilidadeSection() {
  const [activeTab, setActiveTab] = useState<'advocacia' | 'empresas' | 'fundos'>('advocacia')

  const categorias = [
    {
      id: 'advocacia',
      label: 'Escritórios de Advocacia',
      title: 'Escritórios de Advocacia',
      icon: Scale,
      theme: {
        bannerBg: 'bg-gradient-to-br from-[#09090b] via-[#18181b] to-[#09090b]',
        textColor: 'text-white',
        subTextColor: 'text-slate-300',
        checkBg: 'bg-[#c9a86a]/20 text-[#c9a86a]',
        boldColor: 'text-white font-semibold',
      },
      image: expertiseImg,
      criteria: [
        <>
          Carteira mínima de <strong className="font-semibold text-white">50 processos</strong> com créditos judiciais pendentes
        </>,
        <>
          Faturamento anual superior a <strong className="font-semibold text-white">R$ 2 milhões</strong>
        </>,
        <>
          Equipe jurídica especializada em <strong className="font-semibold text-white">direito previdenciário, trabalhista ou administrativo</strong>
        </>,
        <>
          Sistemas de gestão processual estruturados (<strong className="font-semibold text-white">Projuris, Astrea</strong>, ou similares)
        </>,
        <>
          Certificação <strong className="font-semibold text-white">OAB em dia</strong> e histórico de conformidade ética
        </>,
      ],
    },
    {
      id: 'empresas',
      label: 'Empresas e Corporações',
      title: 'Empresas e Corporações',
      icon: Building2,
      theme: {
        bannerBg: 'bg-gradient-to-br from-[#09090b] via-[#18181b] to-[#09090b]',
        textColor: 'text-white',
        subTextColor: 'text-slate-300',
        checkBg: 'bg-[#c9a86a]/20 text-[#c9a86a]',
        boldColor: 'text-white font-semibold',
      },
      image: scalableBusinessImg,
      criteria: [
        <>
          Processos próprios com valores superiores a <strong className="font-semibold text-white">R$ 100.000 por ação</strong>
        </>,
        <>
          <strong className="font-semibold text-white">Departamento jurídico estruturado</strong> ou assessoria jurídica especializada
        </>,
        <>
          Capacidade de fornecimento de <strong className="font-semibold text-white">documentação processual completa</strong>
        </>,
        <>
          Aprovação em <strong className="font-semibold text-white">due diligence corporativa</strong> e compliance
        </>,
        <>
          Interesse em soluções de <strong className="font-semibold text-white">otimização de capital de giro</strong>
        </>,
      ],
    },
    {
      id: 'fundos',
      label: 'Fundos & Family Offices',
      title: 'Fundos de Investimento e Family Offices',
      icon: LineChart,
      theme: {
        bannerBg: 'bg-gradient-to-br from-[#09090b] via-[#18181b] to-[#09090b]',
        textColor: 'text-white',
        subTextColor: 'text-slate-300',
        checkBg: 'bg-[#c9a86a]/20 text-[#c9a86a]',
        boldColor: 'text-white font-semibold',
      },
      image: investmentFundImg,
      criteria: [
        <>
          Patrimônio sob gestão superior a <strong className="font-semibold text-white">R$ 50 milhões</strong>
        </>,
        <>
          Apetite para <strong className="font-semibold text-white">investimentos alternativos</strong> e ativos judiciais
        </>,
        <>
          Estrutura de <strong className="font-semibold text-white">compliance e gestão de riscos</strong> estabelecida
        </>,
        <>
          Horizonte de investimento compatível com prazos processuais (<strong className="font-semibold text-white">12-36 meses</strong>)
        </>,
        <>
          Registro <strong className="font-semibold text-white">CVM</strong> ou estrutura de investimento qualificado
        </>,
      ],
    },
  ]

  const currentData = categorias.find((c) => c.id === activeTab)!

  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      <div className="max-w-[1240px] mx-auto">
        {/* Header Superior */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-14">
          <Copy
            as="h2"
            className="text-[32px] sm:text-[44px] md:text-[52px] lg:text-[56px] font-normal leading-[1.1] tracking-[-0.03em] text-slate-950 max-w-[850px]"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Critérios de Elegibilidade para Parcerias Estratégicas
          </Copy>

          {/* Interactive Category Selector Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#f0f0f2] rounded-full max-w-full">
            {categorias.map((cat) => {
              const TabIcon = cat.icon
              const isSelected = activeTab === cat.id

              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id as any)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] sm:text-[14px] font-semibold transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#171717] text-[#c9a86a]'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isSelected ? 'text-[#c9a86a]' : 'text-slate-500'}`} />
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Wide Banner Card (Estilo Escuro Sofisticado Idêntico ao Terceiro Card) */}
        <motion.div
          key={currentData.id}
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          className={`relative overflow-hidden rounded-[28px] md:rounded-[36px] ${currentData.theme.bannerBg} p-7 sm:p-10 md:p-14 min-h-[460px] md:min-h-[500px] flex flex-col justify-between`}
        >
          {/* Background Image on Right side with Progressive Backdrop Blur Fade */}
          <div className="absolute top-0 right-0 w-full md:w-[65%] h-full pointer-events-none overflow-hidden">
            <img
              src={currentData.image}
              alt={currentData.title}
              className="w-full h-full object-cover object-center scale-[1.01] transition-all duration-700"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 20%, rgba(0,0,0,0.7) 50%, black 85%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 20%, rgba(0,0,0,0.7) 50%, black 85%)',
              }}
            />
            {/* Soft progressive backdrop blur edge fade (no black overlay) */}
            <div
              className="absolute inset-y-0 left-0 w-[45%] backdrop-blur-md hidden md:block"
              style={{
                maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
              }}
            />
          </div>

          {/* Left Content Area */}
          <div className="relative z-10 max-w-[620px]">
            {/* Title */}
            <h3
              className={`text-[28px] sm:text-[36px] md:text-[42px] font-normal tracking-tight ${currentData.theme.textColor} mb-6 sm:mb-8 leading-[1.15]`}
              style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
            >
              {currentData.title}
            </h3>

            {/* Checklist items */}
            <div className="space-y-3.5 sm:space-y-4 mb-8 sm:mb-10">
              {currentData.criteria.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 sm:gap-3.5">
                  <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${currentData.theme.checkBg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
                  </div>
                  <p className={`text-[13.5px] sm:text-[15px] ${currentData.theme.subTextColor} leading-relaxed font-normal`}>
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button (Ouro Champanhe) */}
            <div>
              <a
                href="#contato"
                className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355] shadow-md"
              >
                <span className="relative z-10 transition-all duration-500 font-semibold">
                  Solicite uma proposta
                </span>
                <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footnote / Informative Note below the Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-4.5 rounded-2xl bg-[#f4f4f6] text-slate-600 text-[13.5px] sm:text-[14px]"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c9a86a]/15 text-[#967434] flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-4 h-4 stroke-[2]" />
            </div>
            <p className="leading-snug text-slate-700">
              <strong className="text-slate-950 font-semibold">Análise sob medida:</strong> Caso sua operação possua características específicas ou valores diferenciados, nossa equipe técnica realiza avaliações customizadas com diagnóstico ágil e confidencialidade garantida.
            </p>
          </div>
          <div className="flex items-center gap-4 text-slate-500 shrink-0 text-xs sm:text-[13px] self-end md:self-center font-medium">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#c9a86a]" />
              Retorno em até 24h
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              100% Confidencial
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── DOCUMENTAÇÃO & PARA QUEM É SECTION ─────────────────────────────────
function DocumentacaoParaQuemESection() {
  return (
    <section className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      <div className="max-w-[1240px] mx-auto">
        
        {/* Bloco Superior: Documentação Necessária */}
        <div className="flex flex-col items-center text-center max-w-[860px] mx-auto mb-16 md:mb-20">
          {/* Icon Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="w-12 h-12 rounded-2xl bg-[#c9a86a]/15 text-[#967434] flex items-center justify-center mb-5"
          >
            <FileCheck className="w-6 h-6 stroke-[1.75]" />
          </motion.div>

          {/* Title */}
          <Copy
            as="h2"
            className="text-[32px] sm:text-[42px] md:text-[50px] font-normal leading-[1.12] tracking-tight text-slate-950 mb-4"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Documentação Necessária para Análise
          </Copy>

          {/* Subtitle / Copy */}
          <Copy
            as="p"
            className="text-base sm:text-lg text-slate-800 font-normal leading-relaxed max-w-[780px]"
            delay={0.1}
          >
            <strong className="font-semibold text-slate-950">Documentação Jurídica:</strong> Contrato social atualizado da empresa, documentos pessoais dos sócios e certidão de nada consta tributário (ou nada consta positiva com efeitos negativos).
          </Copy>

          {/* Animated Down Arrow */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-6 text-[#c9a86a]"
          >
            <ChevronDown className="w-7 h-7 stroke-[2]" />
          </motion.div>
        </div>

        {/* Divider Title: Para quem é */}
        <div className="text-center mb-10 md:mb-12">
          <Copy
            as="h3"
            className="text-[28px] sm:text-[36px] md:text-[42px] font-normal tracking-tight text-slate-950"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Para quem é:
          </Copy>
        </div>

        {/* Moldura Cinza Fina sem Contorno / sem Bordas */}
        <div className="bg-[#f0f0f2] rounded-[24px] md:rounded-[28px] p-2.5 sm:p-3 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 items-stretch">
            
            {/* Card 1: Advocacia */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="bg-white rounded-[20px] md:rounded-[22px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              {/* Image Container */}
              <div className="h-[220px] sm:h-[250px] rounded-[16px] overflow-hidden mb-6">
                <img
                  src={lawFirmOfficeImg}
                  alt="Escritórios de Advocacia"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Paragraph */}
              <p className="text-[14px] sm:text-[15px] text-slate-700 leading-relaxed font-normal">
                Escritórios focados em <strong className="font-semibold text-slate-950">direito previdenciário, trabalhista e administrativo</strong> com carteiras significativas de <strong className="font-semibold text-slate-950">créditos judiciais</strong>. Estruturas para diversificar receitas e transformar conhecimento em <strong className="font-semibold text-slate-950">oportunidades financeiras</strong>.
              </p>
            </motion.div>

            {/* Card 2: Corporações */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="bg-white rounded-[20px] md:rounded-[22px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              {/* Image Container */}
              <div className="h-[220px] sm:h-[250px] rounded-[16px] overflow-hidden mb-6">
                <img
                  src={complianceGovernanceImg}
                  alt="Corporações e Empresas"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Paragraph */}
              <p className="text-[14px] sm:text-[15px] text-slate-700 leading-relaxed font-normal">
                Corporações com <strong className="font-semibold text-slate-950">processos judiciais ativos</strong> que buscam otimizar acordos. Estruturas para <strong className="font-semibold text-slate-950">antecipar recebíveis judiciais próprios</strong>, melhorar indicadores de balanço e acelerar a resolução de contingências.
              </p>
            </motion.div>

          </div>
        </div>

        {/* CTA Button at Bottom */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7 }}
          >
            <a
              href="#contato"
              className="relative text-sm font-semibold rounded-full h-11 md:h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center justify-center bg-[#c9a86a] text-[#0b0b0c] hover:bg-[#b89355]"
            >
              <span className="relative z-10 transition-all duration-500 font-semibold">
                Solicite uma proposta
              </span>
              <div className="absolute right-1 w-9 h-9 md:w-10 md:h-10 bg-[#0b0b0c] text-[#c9a86a] rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-40px)] md:group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </div>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  )
}

// ── FORMULÁRIO DE SIMULAÇÃO SECTION ─────────────────────────────────
function FormularioSection() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    tipoPessoa: '',
    valor: '',
    andamento: '',
    numeroProcesso: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contato" className="bg-background w-full py-20 md:py-28 px-4 md:px-[32px] overflow-hidden select-none">
      <div className="max-w-[880px] mx-auto bg-[#f4f4f6] rounded-[32px] md:rounded-[40px] p-7 sm:p-11 md:p-14 relative">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <Copy
            as="h2"
            className="text-[30px] sm:text-[40px] md:text-[48px] font-normal leading-[1.15] tracking-tight text-slate-950"
            style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
          >
            Formulário para Simulação Gratuita
          </Copy>
          <Copy
            as="p"
            className="mt-3 text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
            delay={0.1}
          >
            Preencha seus dados abaixo para receber sua simulação personalizada!
          </Copy>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[24px] p-8 md:p-12 text-center flex flex-col items-center justify-center my-6"
          >
            <div className="w-16 h-16 rounded-full bg-[#c9a86a]/15 text-[#967434] flex items-center justify-center mb-6">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h3
              className="text-2xl sm:text-3xl font-medium text-slate-950 mb-3"
              style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}
            >
              Simulação Solicitada com Sucesso!
            </h3>
            <p className="text-slate-600 text-base max-w-[500px] leading-relaxed mb-8">
              Obrigado! Recebemos suas informações. Nossa equipe especializada em ativos judiciais entrará em contato em breve.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
            >
              Nova Simulação
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            {/* Grid Row 1: Nome + WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div>
                <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                  Nome Completo <span className="text-[#c9a86a]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full h-12 md:h-13 px-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px]"
                />
              </div>

              <div>
                <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                  WhatsApp <span className="text-[#c9a86a]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full h-12 md:h-13 px-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px]"
                />
              </div>
            </div>

            {/* Field 2: E-mail */}
            <div>
              <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                E-mail <span className="text-[#c9a86a]">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full h-12 md:h-13 px-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px]"
              />
            </div>

            {/* Field 3: Tipo de pessoa */}
            <div>
              <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                Tipo de pessoa <span className="text-[#c9a86a]">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formData.tipoPessoa}
                  onChange={(e) => setFormData({ ...formData, tipoPessoa: e.target.value })}
                  className="w-full h-12 md:h-13 px-4 pr-10 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px] appearance-none cursor-pointer"
                >
                  <option value="" disabled>Selecione o tipo</option>
                  <option value="fisica">Pessoa Física</option>
                  <option value="juridica">Pessoa Jurídica / Empresa</option>
                  <option value="advocacia">Escritório de Advocacia</option>
                </select>
                <ChevronDown className="w-5 h-5 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 4: Valor que receberá */}
            <div>
              <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                Valor que receberá (R$) <span className="text-[#c9a86a]">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Ex: R$ 150.000,00"
                value={formData.valor}
                onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                className="w-full h-12 md:h-13 px-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px]"
              />
            </div>

            {/* Field 5: Último andamento do processo */}
            <div>
              <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                Último andamento do processo <span className="text-[#c9a86a]">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formData.andamento}
                  onChange={(e) => setFormData({ ...formData, andamento: e.target.value })}
                  className="w-full h-12 md:h-13 px-4 pr-10 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px] appearance-none cursor-pointer"
                >
                  <option value="" disabled>Selecione</option>
                  <option value="aguardando_pagamento">Aguardando Pagamento / Expedição</option>
                  <option value="em_execucao">Em Execução de Sentença</option>
                  <option value="fase_conhecimento">Fase de Conhecimento / Recurso</option>
                  <option value="nao_sei">Não Sei Informar</option>
                </select>
                <ChevronDown className="w-5 h-5 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 6: Número do Processo */}
            <div>
              <label className="text-[13.5px] sm:text-[14px] font-semibold text-slate-900 mb-2 block">
                Número do Processo <span className="text-[#c9a86a]">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Ex: 00000-00.2020.4.03.6100 ou digite 0"
                value={formData.numeroProcesso}
                onChange={(e) => setFormData({ ...formData, numeroProcesso: e.target.value })}
                className="w-full h-12 md:h-13 px-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-[#c9a86a] focus:ring-2 focus:ring-[#c9a86a]/20 transition-all text-[14px] sm:text-[15px]"
              />
              <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 mt-2 font-medium">
                💡 Caso não saiba o número, inclua o número <strong className="font-semibold text-slate-900">0</strong>
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full h-13 md:h-14 rounded-full bg-[#c9a86a] text-[#0b0b0c] font-semibold text-base hover:bg-[#b89355] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer group shadow-md"
              >
                <span>Simular Minha Proposta</span>
                <div className="w-9 h-9 rounded-full bg-[#0b0b0c] text-[#c9a86a] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight size={18} />
                </div>
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  )
}

const footerCardParentVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1] as any,
      when: 'beforeChildren',
      staggerChildren: 0.05,
    },
  },
}

const footerChildParentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const footerChildVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as any,
    },
  },
}

// ── FOOTER SECTION ──────────────────────────────────────────────────
function FooterSection() {
  return (
    <footer id="contato" className="relative z-20 w-full bg-white pt-4 -mt-px select-none overflow-hidden pb-12">
      <div className="max-w-[1480px] mx-auto flex flex-col gap-6 w-full px-4 sm:px-8">
        
        {/* ─── Deck do Rodapé ─── */}
        <div className="relative z-10 w-full flex flex-col lg:flex-row gap-6 text-slate-900 text-left mt-2">
          
          {/* Card Esquerdo (Dark Luxury Slogan & Branding) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={footerCardParentVariants}
            className="relative w-full lg:w-[34%] rounded-[32px] overflow-hidden bg-gradient-to-br from-[#171717] via-[#121214] to-[#0b0b0c] border border-white/10 px-8 py-10 md:p-12 flex flex-col justify-between min-h-[440px] text-white"
          >
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_30%,rgba(201,168,106,0.22),transparent_65%)] pointer-events-none" />
            
            {/* Logo */}
            <motion.div variants={footerChildParentVariants} className="relative z-10">
              <img 
                src={yuveLogo} 
                alt="Yuve Logo" 
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </motion.div>

            {/* Slogan */}
            <div className="relative z-10 mt-auto flex flex-col gap-6">
              <motion.h3 variants={footerChildVariants} className="text-[30px] sm:text-[36px] md:text-[40px] font-normal leading-[1.18] tracking-tight text-white max-w-[380px]" style={{ fontFamily: 'Inter Tight, Inter, sans-serif' }}>
                Sua empresa com liquidez imediata, <span className="font-semibold text-[#c9a86a]">powered by Yuve.</span>
              </motion.h3>
            </div>
          </motion.div>

          {/* Card Direito (Links Navegação, Contato e Termos Legais) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={footerCardParentVariants}
            className="relative w-full lg:w-[66%] rounded-[32px] bg-[#f4f4f6] p-8 md:p-12 flex flex-col justify-between min-h-[440px]"
          >
            {/* 3 Colunas de Links */}
            <div className="relative z-10 flex flex-col sm:flex-row gap-10 sm:gap-16 w-full">

              {/* SOLUÇÕES */}
              <motion.div variants={footerChildParentVariants} className="flex flex-col gap-4">
                <h4 className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">Soluções</h4>
                <div className="flex flex-col gap-2.5">
                  <a href="#servicos" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Antecipação de Créditos
                  </a>
                  <a href="#servicos" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Soluções de Co-investimento
                  </a>
                  <a href="#servicos" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Due Diligence & Avaliação
                  </a>
                  <a href="#elegibilidade" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Critérios de Elegibilidade
                  </a>
                </div>
              </motion.div>

              {/* INSTITUCIONAL */}
              <motion.div variants={footerChildParentVariants} className="flex flex-col gap-4">
                <h4 className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">Institucional</h4>
                <div className="flex flex-col gap-2.5">
                  <a href="#" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Sobre a Yuve
                  </a>
                  <a href="#numeros" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Alguns Números
                  </a>
                  <a href="#vantagens" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Vantagens Estratégicas
                  </a>
                  <a href="#documentacao" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Para Quem É
                  </a>
                </div>
              </motion.div>

              {/* AJUDA & CONTATO */}
              <motion.div variants={footerChildParentVariants} className="flex flex-col gap-4">
                <h4 className="text-[11px] uppercase tracking-widest text-slate-400 font-bold">Contato</h4>
                <div className="flex flex-col gap-2.5">
                  <a href="#contato" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Simulação Gratuita
                  </a>
                  <a href="#" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Política de Compliance
                  </a>
                  <a href="#" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Código de Ética
                  </a>
                  <a href="#" className="text-[14px] font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200">
                    Termos de Uso
                  </a>
                </div>
              </motion.div>

            </div>

            {/* Rodapé Legal Inferior */}
            <div className="relative z-10 flex flex-col gap-3 mt-10 md:mt-auto pt-6 border-t border-slate-200/60">
              <motion.div variants={footerChildVariants} className="text-slate-500 text-[11.5px] leading-relaxed max-w-full font-normal">
                A Yuve Soluções Corporativas (Yuve Gestão e Ativos Judiciais LTDA) é uma plataforma de inteligência e estruturação financeira especializada em antecipação de créditos judiciais, precatórios e RPVs no Brasil. Atuamos em estrita conformidade com as normas legais e regulatórias vigentes, oferecendo aos nossos clientes e parceiros corporativos soluções transparentes de cessão de crédito e gestão integral de riscos.
              </motion.div>
              <motion.div variants={footerChildVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-1">
                <span className="text-slate-400 text-[12px] font-medium">
                  &copy; {new Date().getFullYear()} Yuve Soluções Corporativas. Todos os direitos reservados.
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div>
      
      {/* Marca d'água gigante da LOGO Yuve no fundo */}
      <div className="w-full flex items-center justify-center select-none pointer-events-none overflow-hidden mt-8 md:mt-12 pb-4">
        <img
          src={yuveLogo}
          alt="Yuve Logo Watermark"
          className="w-[96vw] max-w-[1380px] h-auto object-contain select-none opacity-[0.09] grayscale brightness-0"
          aria-hidden="true"
        />
      </div>
    </footer>
  )
}


