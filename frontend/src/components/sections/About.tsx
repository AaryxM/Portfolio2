import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { fadeSlideUp, fadeSlideLeft, staggerContainer } from '@/lib/motion'
import { Code2, Eye, Palette, Languages } from 'lucide-react'

const HIGHLIGHTS = [
  {
    icon: <Code2 size={20} />,
    title: 'Web Development',
    color: 'text-[var(--node)] bg-[var(--node)]/10',
    desc: 'Building full-stack apps with HTML, CSS, and JavaScript — currently deepening React skills through real projects like an e-commerce system and a Netflix clone.',
  },
  {
    icon: <Eye size={20} />,
    title: 'Computer Vision & AR',
    color: 'text-[var(--synapse)] bg-[var(--synapse)]/10',
    desc: 'Exploring OpenCV and MediaPipe to build AR finger-tracking prototypes — real-time gesture drawing tools that bridge the physical and digital worlds.',
  },
  {
    icon: <Palette size={20} />,
    title: 'Design & Communication',
    color: 'text-pink-400 bg-pink-400/10',
    desc: 'Designing posters, flyers, and visual materials through club/org work. Scripting testimonials and coordinating creative projects beyond code.',
  },
  {
    icon: <Languages size={20} />,
    title: 'Continuous Learner',
    color: 'text-amber-400 bg-amber-400/10',
    desc: 'German A1 certified — evidence of self-directed curiosity and commitment to cross-cultural communication. Always picking up new skills both technical and human.',
  },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="relative z-10 section-padding">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Text column */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeSlideLeft}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-heading mb-8">
              Building at the intersection of{' '}
              <span className="gradient-text">web, vision & design</span>
            </h2>

            <div className="space-y-5 text-[var(--fg-muted)] leading-relaxed">
              <p>
                I'm Aarya Mahajan — a developer who's genuinely excited by the overlap between 
                software, computer vision, and design. I build real things: a full-stack e-commerce 
                app, a streaming platform clone, a civic hazard reporting tool, and AR finger-tracking 
                prototypes using OpenCV and MediaPipe. Every project has been a chance to push my 
                understanding a little further.
              </p>
              <p>
                My web foundation is HTML, CSS, and JavaScript — and I'm actively building my React 
                skills through hands-on projects rather than just tutorials. On the CV/AR side, I'm 
                a beginner who ships: I've built gesture-based drawing tools in the webcam feed that 
                feel genuinely surprising when they work.
              </p>
              <p>
                Beyond code, I'm involved in club coordination and creative work — designing posters, 
                scripting testimonials, and organizing events. I'm also A1 certified in German, 
                which reflects how I approach any new skill: with deliberate effort and real follow-through.
              </p>
            </div>

            {/* "Beyond Code" callout */}
            <div className="mt-8 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-2)]/60">
              <p className="font-mono text-xs text-[var(--node)] mb-2 tracking-widest uppercase">
                Beyond Code
              </p>
              <p className="text-sm text-[var(--fg-muted)]">
                Design coordination · Poster & flyer design · Testimonial scripting ·{' '}
                <span className="text-amber-400">German A1 certified</span>
              </p>
            </div>
          </motion.div>

          {/* Highlight cards column */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid gap-4"
          >
            {HIGHLIGHTS.map((h) => (
              <motion.div
                key={h.title}
                variants={fadeSlideUp}
                className="glass-hover rounded-2xl p-5 flex gap-4 items-start cursor-default"
              >
                <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${h.color}`}>
                  {h.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--fg)] mb-1">{h.title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
