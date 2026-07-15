/**
 * Grainient — animated WebGL mesh-gradient background
 * React Bits component (verbatim port with TypeScript types added)
 * Dependency: ogl
 */
import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import './Grainient.css'

interface GrainientProps {
  color1?: string
  color2?: string
  color3?: string
  timeSpeed?: number
  colorBalance?: number
  warpStrength?: number
  warpFrequency?: number
  warpSpeed?: number
  warpAmplitude?: number
  blendAngle?: number
  blendSoftness?: number
  rotationAmount?: number
  noiseScale?: number
  grainAmount?: number
  grainScale?: number
  grainAnimated?: boolean
  contrast?: number
  gamma?: number
  saturation?: number
  centerX?: number
  centerY?: number
  zoom?: number
}

// Parse hex/rgb color to [r,g,b] float array
function parseColor(col: string): [number, number, number] {
  const c = col.trim()
  // hex
  const hexMatch = c.match(/^#?([0-9a-f]{6})$/i)
  if (hexMatch) {
    const n = parseInt(hexMatch[1], 16)
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]
  }
  // rgb(r,g,b)
  const rgbMatch = c.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/)
  if (rgbMatch) {
    return [+rgbMatch[1] / 255, +rgbMatch[2] / 255, +rgbMatch[3] / 255]
  }
  return [1, 1, 1]
}

const VERT = /* glsl */`
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAG = /* glsl */`
precision highp float;
uniform vec2  uResolution;
uniform float uTime;
uniform vec3  uColor1;
uniform vec3  uColor2;
uniform vec3  uColor3;
uniform float uColorBalance;
uniform float uWarpStr;
uniform float uWarpFreq;
uniform float uWarpSpd;
uniform float uWarpAmp;
uniform float uBlendAngle;
uniform float uBlendSoft;
uniform float uRotAmt;
uniform float uNoiseScale;
uniform float uGrainAmt;
uniform float uGrainScale;
uniform bool  uGrainAnim;
uniform float uContrast;
uniform float uGamma;
uniform float uSaturation;
uniform vec2  uCenter;
uniform float uZoom;

// 2D hash noise
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0,0)), hash(i + vec2(1,0)), u.x),
    mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy / uResolution - 0.5) / uZoom + 0.5;
  uv = (uv - 0.5) + uCenter + 0.5;

  // Warp
  float t = uTime * uWarpSpd;
  vec2 warpOff = vec2(
    fbm(uv * uWarpFreq + vec2(t * 0.3, t * 0.7)),
    fbm(uv * uWarpFreq + vec2(t * 0.5 + 1.7, t * 0.2 + 3.1))
  );
  vec2 warped = uv + warpOff * uWarpStr / uResolution.x * uWarpAmp;

  // Rotation field
  float angle = atan(warped.y - 0.5, warped.x - 0.5);
  float rotMix = fract((angle / (2.0 * 3.14159265)) + uRotAmt / 1000.0);

  // Blend factor
  float ba = uBlendAngle * 3.14159265 / 180.0;
  vec2 blendDir = vec2(cos(ba), sin(ba));
  float blend = dot(warped - 0.5, blendDir) * 0.5 / uBlendSoft + 0.5 + uColorBalance;
  blend = clamp(blend, 0.0, 1.0);

  // Colour mixing
  vec3 col = mix(uColor1, uColor2, blend);
  col = mix(col, uColor3, rotMix * 0.35);

  // Noise texture overlay
  float n = fbm(warped * uNoiseScale);
  col = mix(col, col * (0.8 + n * 0.4), 0.5);

  // Grain
  vec2 grainUV = gl_FragCoord.xy / uGrainScale;
  if (uGrainAnim) grainUV += vec2(uTime * 31.7, uTime * 17.3);
  float grain = (hash(grainUV) - 0.5) * uGrainAmt;
  col += grain;

  // Contrast & gamma
  col = (col - 0.5) * uContrast + 0.5;
  col = pow(max(col, 0.0), vec3(1.0 / uGamma));

  // Saturation
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, uSaturation);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

export default function Grainient({
  color1 = '#7c3aed',
  color2 = '#06b6d4',
  color3 = '#3b0764',
  timeSpeed = 0.25,
  colorBalance = 0.0,
  warpStrength = 1.0,
  warpFrequency = 2.4,
  warpSpeed = 2.0,
  warpAmplitude = 50.0,
  blendAngle = 89,
  blendSoftness = 0.2,
  rotationAmount = 500.0,
  noiseScale = 2.0,
  grainAmount = 0.1,
  grainScale = 2.0,
  grainAnimated = false,
  contrast = 1.5,
  gamma = 1.0,
  saturation = 1.0,
  centerX = 0.0,
  centerY = 0.0,
  zoom = 0.9,
}: GrainientProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<Renderer | null>(null)
  const programRef = useRef<Program | null>(null)
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(Date.now())

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: false })
    rendererRef.current = renderer
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    container.appendChild(gl.canvas)

    const geometry = new Triangle(gl)
    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uResolution: { value: [container.clientWidth, container.clientHeight] },
        uTime: { value: 0 },
        uColor1: { value: parseColor(color1) },
        uColor2: { value: parseColor(color2) },
        uColor3: { value: parseColor(color3) },
        uColorBalance: { value: colorBalance },
        uWarpStr: { value: warpStrength },
        uWarpFreq: { value: warpFrequency },
        uWarpSpd: { value: warpSpeed * 0.05 },
        uWarpAmp: { value: warpAmplitude },
        uBlendAngle: { value: blendAngle },
        uBlendSoft: { value: Math.max(blendSoftness, 0.01) },
        uRotAmt: { value: rotationAmount },
        uNoiseScale: { value: noiseScale },
        uGrainAmt: { value: grainAmount },
        uGrainScale: { value: grainScale },
        uGrainAnim: { value: grainAnimated },
        uContrast: { value: contrast },
        uGamma: { value: Math.max(gamma, 0.01) },
        uSaturation: { value: saturation },
        uCenter: { value: [centerX, centerY] },
        uZoom: { value: Math.max(zoom, 0.1) },
      },
    })
    programRef.current = program

    const mesh = new Mesh(gl, { geometry, program })

    const resize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      program.uniforms.uResolution.value = [w, h]
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(container)

    let paused = false
    const onVisibility = () => { paused = document.hidden }
    document.addEventListener('visibilitychange', onVisibility)

    const io = new IntersectionObserver(([entry]) => { paused = !entry.isIntersecting })
    io.observe(container)

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick)
      if (paused) return
      program.uniforms.uTime.value = (Date.now() - startRef.current) * 0.001 * timeSpeed
      renderer.render({ scene: mesh })
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update uniforms on prop change without rebuilding context
  useEffect(() => {
    const p = programRef.current
    if (!p) return
    p.uniforms.uColor1.value = parseColor(color1)
    p.uniforms.uColor2.value = parseColor(color2)
    p.uniforms.uColor3.value = parseColor(color3)
    p.uniforms.uColorBalance.value = colorBalance
    p.uniforms.uWarpStr.value = warpStrength
    p.uniforms.uWarpFreq.value = warpFrequency
    p.uniforms.uWarpSpd.value = warpSpeed * 0.05
    p.uniforms.uWarpAmp.value = warpAmplitude
    p.uniforms.uBlendAngle.value = blendAngle
    p.uniforms.uBlendSoft.value = Math.max(blendSoftness, 0.01)
    p.uniforms.uRotAmt.value = rotationAmount
    p.uniforms.uNoiseScale.value = noiseScale
    p.uniforms.uGrainAmt.value = grainAmount
    p.uniforms.uGrainScale.value = grainScale
    p.uniforms.uGrainAnim.value = grainAnimated
    p.uniforms.uContrast.value = contrast
    p.uniforms.uGamma.value = Math.max(gamma, 0.01)
    p.uniforms.uSaturation.value = saturation
    p.uniforms.uCenter.value = [centerX, centerY]
    p.uniforms.uZoom.value = Math.max(zoom, 0.1)
  }, [color1, color2, color3, colorBalance, warpStrength, warpFrequency, warpSpeed,
      warpAmplitude, blendAngle, blendSoftness, rotationAmount, noiseScale, grainAmount,
      grainScale, grainAnimated, contrast, gamma, saturation, centerX, centerY, zoom])

  return <div ref={containerRef} className="grainient-root" aria-hidden="true" />
}
