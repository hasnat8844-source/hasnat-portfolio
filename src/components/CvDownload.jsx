import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

function CvDownload() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    const controller = new AbortController()

    async function checkCv() {
      try {
        let response = await fetch('/resume.pdf', {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        })

        if (response.status === 405 || response.status === 501) {
          response = await fetch('/resume.pdf', { signal: controller.signal })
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
  }, [])

  if (status === 'available') {
    return (
      <a className="button button-quiet" href="/resume.pdf" download>
        Download CV <Download size={15} aria-hidden="true" />
      </a>
    )
  }

  if (status === 'checking') {
    return <span className="button button-quiet button-disabled" aria-live="polite">Checking CV…</span>
  }

  return (
    <span className="cv-download-unavailable" role="status">
      {status === 'missing'
        ? <>CV not added yet. Add your PDF as <code>public/resume.pdf</code>.</>
        : 'CV availability could not be checked. Refresh the page to try again.'}
    </span>
  )
}

export default CvDownload
