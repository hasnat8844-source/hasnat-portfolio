import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

function CvDownload() {
  const [status, setStatus] = useState('checking')
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

  useEffect(() => {
    const controller = new AbortController()

    async function checkCv() {
      try {
        let response = await fetch(resumeUrl, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        })

        if (response.status === 405 || response.status === 501) {
          response = await fetch(resumeUrl, { signal: controller.signal })
          if (response.body) await response.body.cancel()
        }

        const contentType = response.headers.get('content-type') || ''
        const isPdf = /application\/(pdf|octet-stream)/i.test(contentType)
        setStatus(response.ok && isPdf ? 'available' : 'missing')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('unavailable')
      }
    }

    checkCv()
    return () => controller.abort()
  }, [resumeUrl])

  if (status === 'available') {
    return (
      <a className="button button-quiet" href={resumeUrl} download>
        Download resume <Download size={15} aria-hidden="true" />
      </a>
    )
  }

  if (status === 'checking') {
    return <span className="button button-quiet button-disabled" aria-live="polite">Checking CV…</span>
  }

  return (
    <span className="cv-download-unavailable" role="status">
      {status === 'missing'
        ? 'Resume not available yet.'
        : 'Resume availability could not be checked. Refresh the page to try again.'}
    </span>
  )
}

export default CvDownload
