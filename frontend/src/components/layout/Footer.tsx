import { Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

const SOCIAL_LINKS = [
  { icon: <GithubIcon size={17} />,   href: 'https://github.com/[GITHUB_USERNAME]',      label: 'GitHub' },
  { icon: <LinkedinIcon size={17} />, href: 'https://linkedin.com/in/[LINKEDIN_USERNAME]', label: 'LinkedIn' },
  { icon: <Mail size={17} />,         href: 'mailto:[YOUR_EMAIL]',                          label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-10">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: copyright */}
          <div className="text-center sm:text-left">
            <p className="font-mono text-sm text-[var(--fg-muted)]">
              © {year}{' '}
              <span className="gradient-text font-semibold">Aarya Mahajan</span>
              {' '}— Built with React + FastAPI
            </p>
            <p className="font-mono text-xs text-[var(--fg-muted)]/50 mt-1">
              Designed & developed with 💜
            </p>
          </div>

          {/* Right: social + back to top */}
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="text-[var(--fg-muted)] hover:text-[var(--node)] transition-colors duration-200"
              >
                {icon}
              </a>
            ))}

            <div className="w-px h-4 bg-[var(--border)]" aria-hidden="true" />

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-icon"
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
