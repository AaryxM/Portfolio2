import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import Tag from '@/components/ui/Tag'
import BorderGlow from '@/components/BorderGlow/BorderGlow'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { staggerContainer, scaleIn } from '@/lib/motion'
import GradualBlur from '@/components/GradualBlur/GradualBlur'

// Static project data — replace with API call if backend is available
interface ProjectData {
  id: number
  title: string
  description: string
  challenge: string
  features: string[]
  tech_stack: string[]
  github_url?: string
  demo_url?: string
  featured: boolean
  gradient: string
  icon: string
}

const PROJECTS: ProjectData[] = [
  {
    id: 1,
    title: 'E-Commerce System',
    description:
      'Full-stack e-commerce application with product listings, shopping cart, and checkout flow — focused on user experience and clean UI design.',
    challenge:
      'Designing a seamless cart-to-checkout flow that kept conversion high without overwhelming the user.',
    features: [
      'Product catalogue with search & filter',
      'Persistent shopping cart with quantity management',
      'Clean checkout UI with order confirmation',
    ],
    tech_stack: ['HTML', 'CSS', 'JavaScript', 'Full-Stack', 'UI/UX'],
    github_url: 'https://github.com/[GITHUB_USERNAME]/ecommerce-system',
    demo_url: undefined,
    featured: true,
    gradient: 'from-[#850e35]/30 to-[#ee6983]/10',
    icon: '🛒',
  },
  {
    id: 2,
    title: 'Netflix Clone',
    description:
      'Streaming platform clone with responsive design, dynamic content rendering, and user authentication — demonstrating front-end depth and API integration.',
    challenge:
      'Replicating Netflix\'s fluid carousels and category rows with smooth performance across all screen sizes.',
    features: [
      'Dynamic content grid with API integration',
      'User authentication flow',
      'Fully responsive across mobile, tablet, desktop',
    ],
    tech_stack: ['React', 'API Integration', 'Responsive Design', 'Authentication'],
    github_url: 'https://github.com/[GITHUB_USERNAME]/netflix-clone',
    demo_url: undefined,
    featured: true,
    gradient: 'from-[#ee6983]/30 to-[#ffc4c4]/10',
    icon: '🎬',
  },
  {
    id: 3,
    title: 'Civic Hazard Reporting App',
    description:
      'Web app for reporting community hazards — emphasizing usability, structured workflows, and civic engagement through technology.',
    challenge:
      'Making hazard reporting fast enough that a bystander does it in the field, not after they get home.',
    features: [
      'Structured hazard submission workflow',
      'Location-based reporting',
      'Community dashboard for local issues',
    ],
    tech_stack: ['Web App', 'UX Design', 'Civic Tech', 'JavaScript'],
    github_url: 'https://github.com/[GITHUB_USERNAME]/civic-hazard-app',
    demo_url: undefined,
    featured: false,
    gradient: 'from-[#850e35]/20 to-[var(--bg-2)]/0',
    icon: '🗺️',
  },
  {
    id: 4,
    title: 'AR Finger-Tracking & Drawing',
    description:
      'Computer-vision-powered AR tools using OpenCV and MediaPipe for real-time finger tracking — enabling gesture-based drawing in the webcam feed.',
    challenge:
      'Getting MediaPipe\'s hand landmarks stable enough at 30fps to feel like actual drawing, not lag.',
    features: [
      'Real-time hand landmark detection via MediaPipe',
      'Gesture-based drawing in webcam feed',
      'Multiple brush modes triggered by finger gestures',
    ],
    tech_stack: ['OpenCV', 'MediaPipe', 'Computer Vision', 'AR', 'Python'],
    github_url: 'https://github.com/[GITHUB_USERNAME]/ar-finger-drawing',
    demo_url: undefined,
    featured: true,
    gradient: 'from-[#ee6983]/20 to-[var(--bg-2)]/0',
    icon: '✋',
  },
]

const ALL_TAGS = ['All', 'React', 'JavaScript', 'Computer Vision', 'AR', 'Full-Stack', 'UI/UX', 'Python']

function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <motion.article variants={scaleIn}>
      <BorderGlow
        backgroundColor="var(--bg-2)"
        borderRadius={20}
        glowRadius={50}
        glowIntensity={0.9}
        coneSpread={30}
        colors={['#ee6983', '#850e35', '#ee6983']}
        edgeSensitivity={40}
        animated={project.featured}
        className="h-full"
      >
        <div className="p-6 flex flex-col gap-4 h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl" role="img" aria-hidden="true">{project.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <Sparkles size={13} className="text-[var(--node)] fill-[var(--node)]" />
                  )}
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-2 shrink-0">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon"
                  aria-label={`GitHub for ${project.title}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <GithubIcon size={15} />
                </a>
              )}
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon"
                  aria-label={`Live demo for ${project.title}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Decorative gradient band */}
          <div className={`h-0.5 rounded-full bg-gradient-to-r ${project.gradient} opacity-60`} />

          {/* Description */}
          <p className="text-[var(--fg-muted)] text-sm leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Features */}
          <ul className="space-y-1">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs text-[var(--fg-muted)]">
                <span className="text-[var(--node)] mt-0.5 shrink-0">▸</span>
                {f}
              </li>
            ))}
          </ul>

          {/* Challenge */}
          <div className="p-3 rounded-lg bg-[var(--bg-3)] border border-[var(--border)]">
            <p className="font-mono text-xs text-[var(--synapse)] mb-1">Challenge solved</p>
            <p className="text-xs text-[var(--fg-muted)] leading-relaxed">{project.challenge}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.tech_stack.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>
      </BorderGlow>
    </motion.article>
  )
}

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const filtered = activeTag === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) =>
        p.tech_stack.some((t) => t.toLowerCase().includes(activeTag.toLowerCase()))
      )

  return (
    <section id="projects" className="relative z-10 section-padding bg-[var(--bg-2)]/30">
      {/* Top blur fade from previous section */}
      <GradualBlur position="top" height="4rem" strength={1.5} divCount={4} curve="bezier" />

      <div className="section-container">
        <SectionTitle
          label="// projects"
          title="Things I've built"
          subtitle="A selection of projects across full-stack web, computer vision, and civic tech."
        />

        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter projects by technology">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`font-mono text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                activeTag === tag
                  ? 'border-[var(--node)] text-[var(--node)] bg-[var(--node)]/10'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--node)]/50 hover:text-[var(--node)]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-5"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>

      {/* Bottom blur fade to next section */}
      <GradualBlur position="bottom" height="4rem" strength={1.5} divCount={4} curve="bezier" />
    </section>
  )
}
