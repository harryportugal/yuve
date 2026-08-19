import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface CopyProps {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
  style?: React.CSSProperties
}

/**
 * Copy Component using GSAP ScrollTrigger line-reveal effect from code text 17.
 * Perfectly synced with Lenis smooth scroll and guarantees 100% text visibility.
 */
export function Copy({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
  style,
}: CopyProps) {
  const containerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const inners = el.querySelectorAll<HTMLElement>('.copy-line-inner')
    if (!inners.length) return

    // Create GSAP context for safe cleanup
    const ctx = gsap.context(() => {
      gsap.set(inners, { y: '110%', opacity: 0 })

      gsap.to(inners, {
        y: '0%',
        opacity: 1,
        duration: 0.95,
        stagger: 0.04,
        ease: 'power4.out',
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
          onRefresh: (self) => {
            if (self.progress > 0) {
              gsap.set(inners, { y: '0%', opacity: 1 })
            }
          },
        },
      })
    }, el)

    return () => ctx.revert()
  }, [delay])

  // If text string, split by words into masked inner spans
  if (typeof children === 'string') {
    const words = children.split(' ')
    return (
      <Component
        ref={(node: HTMLElement | null) => {
          containerRef.current = node
        }}
        className={className}
        style={style}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden py-0.5 -my-0.5 align-bottom"
          >
            <span className="copy-line-inner inline-block">
              {word}&nbsp;
            </span>
          </span>
        ))}
      </Component>
    )
  }

  // Complex JSX children
  return (
    <Component
      ref={(node: HTMLElement | null) => {
        containerRef.current = node
      }}
      className={className}
      style={style}
    >
      <span className="block overflow-hidden py-0.5 -my-0.5">
        <span className="copy-line-inner block">{children}</span>
      </span>
    </Component>
  )
}

export default Copy
