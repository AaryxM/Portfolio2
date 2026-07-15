import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import BorderGlow from '@/components/BorderGlow/BorderGlow'
import { staggerContainer, fadeSlideUp } from '@/lib/motion'

interface SkillItem {
  name: string
  level: 'Beginner' | 'Intermediate' | 'Learning'
  note?: string
}

interface SkillCategory {
  id: string
  title: string
  emoji: string
  color: string
  borderColors: [string, string, string]
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & Web',
    emoji: '🌐',
    color: 'text-[var(--node)]',
    borderColors: ['#ee6983', '#850e35', '#ee6983'],
    skills: [
      { name: 'HTML', level: 'Intermediate' },
      { name: 'CSS', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate', note: 'var/let/const, closures, DOM' },
      { name: 'React', level: 'Learning', note: 'Actively building projects' },
    ],
  },
  {
    id: 'cv-ar',
    title: 'Computer Vision & AR',
    emoji: '👁️',
    color: 'text-[var(--synapse)]',
    borderColors: ['#ffc4c4', '#ee6983', '#ffc4c4'],
    skills: [
      { name: 'OpenCV', level: 'Beginner' },
      { name: 'MediaPipe', level: 'Beginner' },
      { name: 'AR Prototyping', level: 'Beginner', note: 'Finger tracking, gesture drawing' },
      { name: 'Real-time CV', level: 'Beginner', note: 'Webcam feed processing' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    emoji: '⚡',
    color: 'text-[var(--node)]',
    borderColors: ['#850e35', '#ee6983', '#850e35'],
    skills: [
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'Java', level: 'Beginner', note: 'GUI projects, OOP' },
      { name: 'Python', level: 'Beginner', note: 'Scripts, CV pipelines' },
    ],
  },
  {
    id: 'design',
    title: 'Design & Creative',
    emoji: '🎨',
    color: 'text-[var(--synapse)]',
    borderColors: ['#ee6983', '#ffc4c4', '#ee6983'],
    skills: [
      { name: 'Poster Design', level: 'Intermediate' },
      { name: 'Flyer Design', level: 'Intermediate' },
      { name: 'Visual Communication', level: 'Intermediate' },
      { name: 'Testimonial Scripting', level: 'Intermediate' },
      { name: 'Creative Coordination', level: 'Intermediate' },
      { name: 'German A1', level: 'Beginner', note: 'A1 certified' },
    ],
  },
]

const LEVEL_STYLE: Record<SkillItem['level'], string> = {
  Beginner:     'skill-badge-beginner',
  Intermediate: 'skill-badge-intermediate',
  Learning:     'skill-badge-learning',
}

function CategoryCard({ cat }: { cat: SkillCategory }) {
  return (
    <motion.div variants={fadeSlideUp} className="h-full">
      <BorderGlow
        backgroundColor="var(--bg-2)"
        borderRadius={20}
        glowRadius={45}
        glowIntensity={0.8}
        coneSpread={28}
        colors={cat.borderColors}
        edgeSensitivity={35}
        className="h-full"
      >
        <div className="p-6 h-full">
          {/* Header */}
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xl" role="img" aria-hidden="true">{cat.emoji}</span>
            <h3 className={`font-display text-base font-bold ${cat.color}`}>
              {cat.title}
            </h3>
          </div>

          {/* Skills list */}
          <div className="flex flex-wrap gap-2">
            {cat.skills.map((skill) => (
              <div key={skill.name} className="group relative">
                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono ${LEVEL_STYLE[skill.level]}`}>
                  <span>{skill.name}</span>
                  <span className="opacity-60 text-[10px]">{skill.level}</span>
                </div>
                {/* Tooltip */}
                {skill.note && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5
                                  bg-[var(--bg-3)] border border-[var(--border)] rounded-lg text-[11px]
                                  text-[var(--fg-muted)] whitespace-nowrap opacity-0 group-hover:opacity-100
                                  transition-opacity duration-200 pointer-events-none z-20 shadow-card">
                    {skill.note}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </BorderGlow>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section ref={ref} id="skills" className="relative z-10 section-padding">
      <div className="section-container">
        <SectionTitle
          label="// skills"
          title="What I work with"
          subtitle="Honest skill indicators — Beginner, Intermediate, or Learning. No inflated progress bars."
        />

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-5"
        >
          {SKILL_CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} cat={cat} />
          ))}
        </motion.div>

        {/* Honest disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center font-mono text-xs text-[var(--fg-muted)]/60"
        >
          ✦ Skill levels reflect actual proficiency — not aspirational self-assessment.
        </motion.p>
      </div>
    </section>
  )
}
