import { motion } from 'framer-motion'
import { ArrowDown, Mail, Download, ExternalLink } from 'lucide-react'
import Grainient from '@/components/Grainient/Grainient'
import TextType from '@/components/TextType/TextType'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { letterVariant, staggerFast, fadeSlideUp } from '@/lib/motion'

const NAME = 'Aarya Mahajan'

const ROLES = [
  'Aspiring Full-Stack Developer',
  'Computer Vision & AR Explorer',
  'Designer at Heart',
]

const SOCIAL_LINKS = [
  { icon: <GithubIcon size={18} />, href: 'https://github.com/[GITHUB_USERNAME]', label: 'GitHub' },
  { icon: <LinkedinIcon size={18} />, href: 'https://linkedin.com/in/[LINKEDIN_USERNAME]', label: 'LinkedIn' },
  { icon: <Mail size={18} />, href: 'mailto:[YOUR_EMAIL]', label: 'Email' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Animated WebGL background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Grainient
          color1="#850e35"
          color2="#ee6983"
          color3="#ffc4c4"
          timeSpeed={0.15}
          colorBalance={0.08}
          warpStrength={0.7}
          warpFrequency={1.8}
          warpSpeed={1.2}
          warpAmplitude={35}
          blendAngle={120}
          blendSoftness={0.3}
          rotationAmount={380}
          noiseScale={1.6}
          grainAmount={0.05}
          grainScale={2.0}
          grainAnimated={false}
          contrast={1.15}
          gamma={1.05}
          saturation={0.85}
          centerX={0.0}
          centerY={-0.05}
          zoom={0.9}
        />
        {/* Overlay to darken the gradient for readability */}
        <div className="absolute inset-0 bg-[var(--bg)]/75 backdrop-blur-[2px]" />
      </div>

      {/* Decorative rings */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1]"
      >
        <div className="w-[700px] h-[700px] rounded-full border border-[var(--border)] animate-pulse-slow" />
        <div className="absolute w-[450px] h-[450px] rounded-full border border-[var(--border)] animate-pulse-slow animation-delay-400" />
        <div className="absolute w-[240px] h-[240px] rounded-full border border-[var(--border)] animate-pulse-slow animation-delay-200" />
      </div>

      {/* Main content */}
      <div className="relative z-10 section-container px-4">
        {/* Mono label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] uppercase mb-8 text-[var(--node)]"
        >
          ⟨ portfolio ⟩
        </motion.p>

        {/* Name — letter by letter */}
        <motion.h1
          variants={staggerFast}
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: 0.35 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-black leading-none
                     text-[var(--fg)] mb-6 flex flex-wrap justify-center gap-x-[0.06em]"
          aria-label={NAME}
        >
          {NAME.split('').map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariant}
              className={char === ' ' ? 'w-[0.25em]' : 'inline-block'}
              aria-hidden="true"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* TextType subtitle */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.0 }}
          className="flex items-center justify-center gap-2 mb-10 min-h-[2rem]"
        >
          <p className="font-mono text-base sm:text-lg text-[var(--fg-muted)]">
            <TextType
              text={ROLES}
              typingSpeed={45}
              deletingSpeed={30}
              pauseDuration={1800}
              showCursor={true}
              cursorCharacter="|"
              cursorBlinkDuration={0.6}
              variableSpeed={true}
              className="text-[var(--node)] font-semibold"
            />
          </p>
        </motion.div>

        {/* Brief tagline */}
        <motion.p
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.15 }}
          className="max-w-xl mx-auto text-[var(--fg-muted)] text-sm sm:text-base leading-relaxed mb-10"
        >
          Building full-stack apps, prototyping AR/CV tools, and designing experiences — one commit at a time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            id="hero-view-projects"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
            style={{
              background: 'linear-gradient(135deg, #ee6983, #850e35)',
              boxShadow: '0 0 28px rgba(238, 105, 131, 0.4)',
              color: '#fff5e4',
            }}
          >
            <ExternalLink size={16} />
            View Projects
          </a>
          <a
            href="/resume.pdf"
            id="hero-download-resume"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.45 }}
          className="flex items-center justify-center gap-4"
        >
          {SOCIAL_LINKS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-xl border border-[var(--border)] text-[var(--fg-muted)]
                         hover:border-[var(--node)]/60 hover:text-[var(--node)]
                         hover:bg-[var(--node)]/8 transition-all duration-200"
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center
                   gap-2 text-[var(--fg-muted)] hover:text-[var(--node)] transition-colors z-10"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-xs tracking-widest opacity-60">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
