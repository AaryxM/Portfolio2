/**
 * TextType — GSAP-powered typewriter component
 * React Bits component (verbatim spec with TypeScript types)
 * Dependency: gsap
 */
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './TextType.css'

interface TextTypeProps {
  /** Single string or array to cycle through */
  text: string | string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  loop?: boolean
  showCursor?: boolean
  cursorCharacter?: string
  cursorBlinkDuration?: number
  /** Optional per-sentence colors (cycles with text array) */
  textColors?: string[]
  /** Add human-like jitter to typing speed */
  variableSpeed?: boolean
  /** Only start once scrolled into view */
  startOnVisible?: boolean
  className?: string
}

export default function TextType({
  text,
  typingSpeed = 50,
  deletingSpeed = 85,
  pauseDuration = 1600,
  loop = true,
  showCursor = true,
  cursorCharacter = '|',
  cursorBlinkDuration = 0.7,
  textColors,
  variableSpeed = false,
  startOnVisible = false,
  className = '',
}: TextTypeProps) {
  const sentences = Array.isArray(text) ? text : [text]
  const [displayed, setDisplayed] = useState('')
  const [cursorColor, setCursorColor] = useState<string | undefined>(textColors?.[0])
  const rootRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const stateRef = useRef({
    sentenceIdx: 0,
    charIdx: 0,
    deleting: false,
    started: !startOnVisible,
  })
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cursorTweenRef = useRef<gsap.core.Tween | null>(null)

  // Cursor blink via GSAP
  useEffect(() => {
    if (!showCursor || !cursorRef.current) return
    cursorTweenRef.current = gsap.to(cursorRef.current, {
      opacity: 0,
      duration: cursorBlinkDuration / 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    })
    return () => { cursorTweenRef.current?.kill() }
  }, [showCursor, cursorBlinkDuration])

  // Intersection observer for startOnVisible
  useEffect(() => {
    if (!startOnVisible) return
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stateRef.current.started = true
          io.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [startOnVisible])

  // Main typewriter loop
  useEffect(() => {
    const tick = () => {
      if (!stateRef.current.started) {
        timerRef.current = setTimeout(tick, 100)
        return
      }

      const { sentenceIdx, charIdx, deleting } = stateRef.current
      const sentence = sentences[sentenceIdx]

      if (!deleting) {
        // Typing
        if (charIdx < sentence.length) {
          const next = charIdx + 1
          setDisplayed(sentence.slice(0, next))
          stateRef.current.charIdx = next
          const speed = variableSpeed
            ? typingSpeed * (0.6 + Math.random() * 0.8)
            : typingSpeed
          timerRef.current = setTimeout(tick, speed)
        } else {
          // Done typing — pause then delete
          timerRef.current = setTimeout(() => {
            if (sentences.length > 1 || loop) {
              stateRef.current.deleting = true
              tick()
            }
          }, pauseDuration)
        }
      } else {
        // Deleting
        if (charIdx > 0) {
          const next = charIdx - 1
          setDisplayed(sentence.slice(0, next))
          stateRef.current.charIdx = next
          timerRef.current = setTimeout(tick, deletingSpeed)
        } else {
          // Done deleting — move to next sentence
          stateRef.current.deleting = false
          const nextIdx = (sentenceIdx + 1) % sentences.length
          if (!loop && nextIdx === 0) return
          stateRef.current.sentenceIdx = nextIdx
          if (textColors) setCursorColor(textColors[nextIdx % textColors.length])
          timerRef.current = setTimeout(tick, 200)
        }
      }
    }

    timerRef.current = setTimeout(tick, 400)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <span ref={rootRef} className={`texttype-root ${className}`}>
      <span style={cursorColor ? { color: cursorColor } : undefined}>
        {displayed}
      </span>
      {showCursor && (
        <span
          ref={cursorRef}
          className="texttype-cursor"
          aria-hidden="true"
          style={{ color: cursorColor ?? 'currentColor' }}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  )
}
