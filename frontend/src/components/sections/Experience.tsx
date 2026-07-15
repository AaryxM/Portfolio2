import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Brush, Globe, Users, BookOpen } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { staggerContainer, fadeSlideUp } from '@/lib/motion'

interface JourneyItem {
  id: number
  title: string
  organization: string
  type: 'design' | 'ar' | 'club' | 'language' | 'education'
  date: string
  description: string
  tags?: string[]
}

const TYPE_META: Record<JourneyItem['type'], { icon: React.ReactNode; label: string; color: string }> = {
  design: {
    icon: <Brush size={13} />,
    label: 'Design',
    color: 'text-pink-400 border-pink-400/40 bg-pink-400/10',
  },
  ar: {
    icon: <Globe size={13} />,
    label: 'AR / CV',
    color: 'text-[var(--synapse)] border-[var(--synapse)]/40 bg-[var(--synapse)]/10',
  },
  club: {
    icon: <Users size={13} />,
    label: 'Club & Org',
    color: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
  },
  language: {
    icon: <Globe size={13} />,
    label: 'Language',
    color: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
  },
  education: {
    icon: <BookOpen size={13} />,
    label: 'Education',
    color: 'text-[var(--node)] border-[var(--node)]/40 bg-[var(--node)]/10',
  },
}

const JOURNEY: JourneyItem[] = [
  {
    id: 1,
    title: '[DEGREE] in [FIELD]',
    organization: '[INSTITUTION]',
    type: 'education',
    date: '[YEARS]',
    description:
      'Studying computer science fundamentals while building real projects alongside coursework — full-stack web apps, computer vision prototypes, and creative design work.',
    tags: ['[INSTITUTION]'],
  },
  {
    id: 2,
    title: 'Creative Coordinator',
    organization: '[CLUB / ORGANIZATION NAME]',
    type: 'club',
    date: '[DATES]',
    description:
      'Designed posters and flyers, scripted testimonials, and coordinated creative output for club events and campaigns. Applied visual communication skills in a real collaborative setting.',
    tags: ['Poster Design', 'Flyer Design', 'Creative Direction'],
  },
  {
    id: 3,
    title: 'AR Finger-Tracking Prototypes',
    organization: 'Self-Directed',
    type: 'ar',
    date: '[DATES]',
    description:
      'Built AR gesture-based drawing tools using OpenCV and MediaPipe — real-time hand landmark detection at 30fps enabling gesture-controlled drawing directly in a webcam feed.',
    tags: ['OpenCV', 'MediaPipe', 'Python', 'Computer Vision'],
  },
  {
    id: 4,
    title: 'E-Commerce & Web App Projects',
    organization: 'Self-Directed',
    type: 'design',
    date: '[DATES]',
    description:
      'Designed and built a full-stack e-commerce system, a Netflix streaming clone with authentication, and a civic hazard reporting app — each focused on real UX decisions, not just code.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 5,
    title: 'German A1 Certification',
    organization: 'Self-Directed Study',
    type: 'language',
    date: '[YEAR]',
    description:
      'Earned A1 certification in German through self-directed study — demonstrating cross-cultural curiosity and consistent follow-through on self-set learning goals.',
    tags: ['German', 'A1 Certified', 'Cross-cultural'],
  },
]

function TimelineCard({ item, index }: { item: JourneyItem; index: number }) {
  const meta = TYPE_META[item.type]
  const isLeft = index % 2 === 0

  return (
    <motion.div
      variants={fadeSlideUp}
      className={`relative flex flex-col md:flex-row gap-4 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Timeline dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 z-10">
        <div className="w-3 h-3 rounded-full bg-[var(--node)] shadow-[0_0_12px_var(--glow-node)]" />
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-1/2" />

      {/* Card */}
      <div className={`md:w-1/2 ${isLeft ? 'md:pl-8' : 'md:pr-8'}`}>
        <div className="glass-hover rounded-2xl p-5">
          {/* Type badge */}
          <span className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1
                           rounded-full border mb-3 ${meta.color}`}>
            {meta.icon} {meta.label}
          </span>

          <h3 className="font-display text-base font-bold text-[var(--fg)] mb-0.5">
            {item.title}
          </h3>
          <p className="font-medium text-[var(--node)] text-sm mb-2">{item.organization}</p>

          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)] font-mono mb-3">
            <Calendar size={12} />
            {item.date}
          </div>

          <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-3">
            {item.description}
          </p>

          {item.tags && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="relative z-10 section-padding bg-[var(--bg-2)]/30">
      <div className="section-container">
        <SectionTitle
          label="// journey"
          title="How I got here"
          subtitle="Club coordination, AR prototypes, design work, web apps — real applied experience from the ground up."
        />

        <div className="relative">
          {/* Vertical line desktop */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px
                        bg-gradient-to-b from-[var(--node)] via-[var(--border)] to-transparent"
            aria-hidden="true"
          />
          {/* Mobile line */}
          <div
            className="md:hidden absolute left-4 top-0 bottom-0 w-px
                        bg-gradient-to-b from-[var(--node)] via-[var(--border)] to-transparent"
            aria-hidden="true"
          />

          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="space-y-8 md:space-y-12 pl-10 md:pl-0"
          >
            {JOURNEY.map((item, i) => (
              <TimelineCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
