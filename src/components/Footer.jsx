import { EMAIL, LOCATION } from '../lib/constants'

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/thesahejedit/',
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sahejkaur18/',
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-wisteria/10 bg-plum-950/60">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-5 py-10 text-sm text-parchment-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-base text-parchment">Sahej Kaur</p>
          <p className="mt-1">{LOCATION}</p>
        </div>

        <div className="flex flex-col gap-1 sm:text-right">
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-lilac">
            {EMAIL}
          </a>
        </div>

        <nav aria-label="Social links" className="flex gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="inline-flex min-h-[44px] items-center py-2 text-parchment-faint transition-all duration-300 hover:text-lilac hover:scale-110"
            >
              {s.icon}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
