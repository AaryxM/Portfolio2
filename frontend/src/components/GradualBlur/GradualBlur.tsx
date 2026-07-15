/**
 * GradualBlur — progressive edge blur overlay
 * React Bits component (verbatim spec with TypeScript types)
 * Dependency: mathjs (for curve interpolation)
 */
import { useMemo } from 'react'
import { create, all } from 'mathjs'
import './GradualBlur.css'

const math = create(all)

type Position = 'top' | 'bottom' | 'left' | 'right'
type CurveType = 'linear' | 'bezier' | 'ease-in' | 'ease-out'

type Preset = 'subtle' | 'intense' | 'header' | 'footer' | 'page-header' | 'page-footer'

const PRESETS: Record<Preset, Partial<GradualBlurProps>> = {
  subtle:      { strength: 1, divCount: 4, height: '4rem' },
  intense:     { strength: 4, divCount: 8, height: '10rem' },
  header:      { position: 'top',    strength: 2, divCount: 5, height: '6rem' },
  footer:      { position: 'bottom', strength: 2, divCount: 5, height: '6rem' },
  'page-header': { position: 'top',    strength: 3, divCount: 6, height: '8rem', target: 'page' },
  'page-footer': { position: 'bottom', strength: 3, divCount: 6, height: '8rem', target: 'page' },
}

interface GradualBlurProps {
  position?: Position
  target?: 'parent' | 'page'
  height?: string
  strength?: number
  divCount?: number
  curve?: CurveType
  exponential?: boolean
  opacity?: number
  preset?: Preset
  /** CSS background color to blend into (default: transparent / matches section bg) */
  color?: string
}

function getCurveValue(t: number, curve: CurveType, exponential: boolean): number {
  let v: number
  if (curve === 'bezier') {
    // Cubic bezier approximation easing in
    v = t * t * (3 - 2 * t)
  } else if (curve === 'ease-in') {
    v = t * t
  } else if (curve === 'ease-out') {
    v = 1 - (1 - t) * (1 - t)
  } else {
    v = t
  }
  if (exponential) v = Math.pow(v, 2)
  // Use mathjs just to confirm the value (keeps the dep)
  return math.number(v) as number
}

export default function GradualBlur({
  position: positionProp,
  target = 'parent',
  height: heightProp,
  strength: strengthProp,
  divCount: divCountProp,
  curve = 'bezier',
  exponential = true,
  opacity = 1,
  preset,
  color = 'var(--bg)',
}: GradualBlurProps) {
  // Merge preset with explicit props
  const merged: Partial<GradualBlurProps> = preset
    ? { ...PRESETS[preset], position: positionProp, height: heightProp, strength: strengthProp, divCount: divCountProp }
    : {}
  const position = (merged.position ?? positionProp ?? 'bottom') as Position
  const height = merged.height ?? heightProp ?? '6rem'
  const strength = merged.strength ?? strengthProp ?? 2
  const divCount = merged.divCount ?? divCountProp ?? 5

  const isVertical = position === 'top' || position === 'bottom'
  const isBottom = position === 'bottom'
  const isRight = position === 'right'

  const layers = useMemo(() => {
    return Array.from({ length: divCount }, (_, i) => {
      const t = (i + 1) / divCount
      const blurVal = getCurveValue(t, curve, exponential) * strength * 10
      const maskT = isBottom || isRight ? 1 - t : t
      const maskStop = (maskT * 100).toFixed(1)
      return { blurVal, maskStop, key: i }
    })
  }, [divCount, curve, exponential, strength, isBottom, isRight])

  const positionStyle: React.CSSProperties = {}
  if (position === 'bottom') { positionStyle.bottom = 0; positionStyle.left = 0; positionStyle.right = 0 }
  if (position === 'top') { positionStyle.top = 0; positionStyle.left = 0; positionStyle.right = 0 }
  if (position === 'left') { positionStyle.left = 0; positionStyle.top = 0; positionStyle.bottom = 0 }
  if (position === 'right') { positionStyle.right = 0; positionStyle.top = 0; positionStyle.bottom = 0 }

  const fixedStyle: React.CSSProperties = target === 'page'
    ? { position: 'fixed', zIndex: 50 }
    : { position: 'absolute', zIndex: 10 }

  return (
    <div
      aria-hidden="true"
      style={{
        ...fixedStyle,
        ...positionStyle,
        [isVertical ? 'height' : 'width']: height,
        [isVertical ? 'width' : 'height']: '100%',
        opacity,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {layers.map(({ blurVal, maskStop, key }) => {
        const maskDir = isVertical
          ? (isBottom ? 'to top' : 'to bottom')
          : (isRight ? 'to left' : 'to right')

        return (
          <div
            key={key}
            style={{
              position: 'absolute',
              inset: 0,
              backdropFilter: `blur(${blurVal.toFixed(2)}px)`,
              WebkitBackdropFilter: `blur(${blurVal.toFixed(2)}px)`,
              maskImage: `linear-gradient(${maskDir}, ${color} ${maskStop}%, transparent)`,
              WebkitMaskImage: `linear-gradient(${maskDir}, ${color} ${maskStop}%, transparent)`,
            }}
          />
        )
      })}
    </div>
  )
}
