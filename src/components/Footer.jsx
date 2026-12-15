import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { useLanguage } from '../i18n/LanguageContext'
import profile from '../data/profile'

const links = [
  { icon: FaLinkedin, label: 'LinkedIn', href: profile.linkedin },
  { icon: FaGithub, label: 'GitHub', href: profile.github },
  { icon: FaEnvelope, label: 'E-mail', href: `mailto:${profile.email}` },
]

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
      <div className="mb-4 flex justify-center gap-5 text-xl">
        {links.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="text-zinc-400 transition hover:text-accent"
          >
            <Icon />
          </a>
        ))}
      </div>
      © {new Date().getFullYear()} {profile.name} · {t.footer}
    </footer>
  )
}
