import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Languages, Trophy, Star, Plus } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import BorderGlow from '@/components/BorderGlow/BorderGlow'
import { staggerContainer, fadeSlideUp } from '@/lib/motion'

interface Achievement {
  id: number
  title: string
  subtitle: string
  description: string
  icon: React.ReactNode
  iconBg: string
  iconColor: string
  borderColors: [string, string, string]
  badge?: string
  placeholder?: boolean
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: 'German A1 Certification',
    subtitle: 'Language Proficiency',
    description:
      'Earned A1 certification in German through self-directed study — reflecting cross-cultural curiosity, deliberate practice, and a commitment to learning beyond the technical.',
    icon: <Languages size={24} />,
    iconBg: 'bg-[var(--node)]/10',
    iconColor: 'text-[var(--node)]',
    borderColors: ['#ee6983', '#850e35', '#ee6983'],
    badge: 'A1 Certified',
  },
  {
    id: 2,
    title: '[HACKATHON NAME]',
    subtitle: 'Hackathon / Competition',
    description:
      'Add a hackathon, competition, or open-source contribution here. Placeholder — replace with your actual achievement and a short description of what you built or won.',
    icon: <Trophy size={24} />,
    iconBg: 'bg-[var(--synapse)]/10',
    iconColor: 'text-[var(--synapse)]',
    borderColors: ['#ffc4c4', '#ee6983', '#ffc4c4'],
    placeholder: true,
  },
  {
    id: 3,
    title: '[AWARD OR RECOGNITION]',
    subtitle: 'Recognition / Open Source',
    description:
      'Add any award, recognition, or notable open-source contribution here. Placeholder — replace with your actual achievement.',
    icon: <Star size={24} />,
    iconBg: 'bg-[var(--node)]/10',
    iconColor: 'text-[var(--node)]',
    borderColors: ['#850e35', '#ee6983', '#850e35'],
    placeholder: true,
  },
]

function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <motion.div variants={fadeSlideUp} className="h-full">
      <BorderGlow
        backgroundColor="var(--bg-2)"
        borderRadius={20}
        glowRadius={50}
        glowIntensity={0.85}
        coneSpread={30}
        colors={achievement.borderColors}
        edgeSensitivity={40}
        className="h-full"
      >
        <div className={`p-6 h-full flex flex-col gap-4 ${achievement.placeholder ? 'opacity-50' : ''}`}>
          {/* Icon + badge */}
          <div className="flex items-start justify-between">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${achievement.iconBg} ${achievement.iconColor}`}>
              {achievement.icon}
            </div>
            {achievement.badge && (
              <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[var(--node)]/10
                               border border-[var(--node)]/30 text-[var(--node)]">
                {achievement.badge}
              </span>
            )}
            {achievement.placeholder && (
              <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[var(--bg-3)]
                               border border-[var(--border)] text-[var(--fg-muted)] flex items-center gap-1">
                <Plus size={10} /> Add yours
              </span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1">
            <p className="font-mono text-xs text-[var(--fg-muted)] mb-1">{achievement.subtitle}</p>
            <h3 className="font-display text-lg font-bold text-[var(--fg)] mb-3">
              {achievement.title}
            </h3>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              {achievement.description}
            </p>
          </div>
        </div>
      </BorderGlow>
    </motion.div>
  )
}

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="achievements" className="relative z-10 section-padding">
      <div className="section-container">
        <SectionTitle
          label="// achievements"
          title="Milestones & Recognition"
          subtitle="Certifications, competitions, and contributions that mark the journey."
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {ACHIEVEMENTS.map((a) => (
            <AchievementCard key={a.id} achievement={a} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
