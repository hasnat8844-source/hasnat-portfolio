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
  const availableLinks = socialLinks.filter(({ href }) => getSafeSocialUrl(href))

  if (!availableLinks.length) return null

  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social profiles">
      {availableLinks.map(({ name, href, icon: Icon }) => {
        const safeHref = getSafeSocialUrl(href)
        return (
          <a
            className="social-link icon-button"
            href={safeHref}
            key={name}
            target={safeHref.startsWith('https:') ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label={name}
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}

export default SocialLinks
