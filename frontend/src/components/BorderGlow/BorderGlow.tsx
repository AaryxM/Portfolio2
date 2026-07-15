/**
 * BorderGlow — pointer-reactive glowing card border
 * React Bits component (verbatim spec with TypeScript types)
 * No external dependencies beyond React
 */
import { useRef, useCallback, useEffect, useState, type ReactNode, type CSSProperties } from 'react'
import './BorderGlow.css'

interface BorderGlowProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** How close (px) the pointer must be before glow appears */
  edgeSensitivity?: number
  /** HSL triplet string e.g. "262 80 60" */
  glowColor?: string
  backgroundColor?: string
  borderRadius?: number
  /** Glow spread radius in px */
  glowRadius?: number
  glowIntensity?: number
  /** Directional cone spread angle */
  coneSpread?: number
  /** Play a sweep animation on mount */
  animated?: boolean
  /** 3-stop mesh gradient colors for the border */
  colors?: [string, string, string]
}

export default function BorderGlow({
  children,
  className = '',
  style,
  edgeSensitivity = 30,
  glowColor = '262 80 60',
  backgroundColor = 'transparent',
  borderRadius = 20,
  glowRadius = 40,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = false,
  colors = ['#a78bfa', '#22d3ee', '#a78bfa'],
}: BorderGlowProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (animated) {
      // Brief sweep on mount
      const t = setTimeout(() => setMounted(true), 50)
      return () => clearTimeout(t)
    }
  }, [animated])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = rootRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if near an edge
    const nearEdge =
      x < edgeSensitivity ||
      y < edgeSensitivity ||
      x > rect.width - edgeSensitivity ||
      y > rect.height - edgeSensitivity

    setActive(nearEdge)
    setPos({ x: x / rect.width, y: y / rect.height })
  }, [edgeSensitivity])

  const handleMouseLeave = useCallback(() => setActive(false), [])

  const angle = Math.atan2(pos.y - 0.5, pos.x - 0.5) * (180 / Math.PI)
  const half = coneSpread / 2

  // Gradient stops for border glow
  const borderGrad = `conic-gradient(
    from ${angle - half}deg at ${pos.x * 100}% ${pos.y * 100}%,
    transparent ${-half}deg,
    ${colors[0]},
    ${colors[1]},
    ${colors[2]},
    transparent ${half}deg
  )`

  // Radial glow behind the card
  const bgGlow = `radial-gradient(
    ${glowRadius * 3}px circle at ${pos.x * 100}% ${pos.y * 100}%,
    hsl(${glowColor} / ${glowIntensity * 0.15}),
    transparent 60%
  )`

  const showBorder = active || mounted

  return (
    <div
      ref={rootRef}
      className={`border-glow-root ${className}`}
      style={{
        borderRadius,
        backgroundColor,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background glow layer */}
      <div
        className="border-glow-bg"
        style={{
          borderRadius,
          background: bgGlow,
          opacity: showBorder ? 1 : 0,
        }}
      />

      {/* Border gradient layer (1px inset trick) */}
      <div
        className="border-glow-border"
        style={{
          borderRadius: borderRadius + 1,
          background: showBorder ? borderGrad : 'transparent',
          opacity: showBorder ? glowIntensity : 0,
          transition: 'opacity 0.25s ease, background 0.05s',
        }}
      >
        {/* Mask to show only the border */}
        <div
          style={{
            position: 'absolute',
            inset: 1,
            borderRadius,
            backgroundColor,
          }}
        />
      </div>

      {/* Content */}
      <div className="border-glow-content">
        {children}
      </div>
    </div>
  )
}
