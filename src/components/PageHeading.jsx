import Reveal from './Reveal.jsx'

function PageHeading({ eyebrow, title, description, centered = false }) {
  return (
    <Reveal className={`page-heading${centered ? ' page-heading-centered' : ''}`}>
      <span className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </Reveal>
  )
}

export default PageHeading
