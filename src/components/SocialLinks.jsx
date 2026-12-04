import { socialLinks } from '../data/socialLinks.js'

function getSafeSocialUrl(href) {
  try {
    const url = new URL(href)
    return url.protocol === 'https:' || url.protocol === 'mailto:' ? url.href : ''
  } catch {
    return ''
  }
}

function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social profiles">
      {socialLinks.map(({ name, href, icon: Icon }) => {
        const safeHref = getSafeSocialUrl(href)
        return safeHref ? (
          <a
            className="social-link icon-button"
            href={safeHref}
            key={name}
            target={safeHref.startsWith('https:') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={name}
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        ) : (
          <span className="social-link icon-button social-link-disabled" key={name} title={`${name} URL not set or invalid`}>
            <Icon size={18} aria-hidden="true" />
            <span className="sr-only">{name} URL not set</span>
          </span>
        )
      })}
    </div>
  )
}

export default SocialLinks
