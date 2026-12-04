import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { courses } from '../data/experience.js'

const courseCertificates = courses.map((course) => ({
  title: course.title,
  issuer: course.provider,
  dates: course.dates,
  type: course.credential,
  file: course.certificate,
  alt: `${course.title} course completion certificate from ${course.provider}, awarded to Muhammad Hasnat`,
}))

function isPdf(file) {
  return file.toLocaleLowerCase().endsWith('.pdf')
}

function CertificateDialog({ certificate, onClose }) {
  const dialogRef = useRef(null)
  const certificateUrl = `${import.meta.env.BASE_URL}${certificate.file}`
  const pdfCertificate = isPdf(certificate.file)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      className="certificate-dialog"
      ref={dialogRef}
      aria-label={`Certificate preview: ${certificate.title}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close()
      }}
    >
      <div className="certificate-dialog-head">
        <div>
          <span className="eyebrow">{certificate.type}</span>
          <h2>{certificate.title}</h2>
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label="Close certificate preview"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={19} aria-hidden="true" />
        </button>
      </div>
      <div className={`certificate-dialog-document${pdfCertificate ? ' certificate-dialog-pdf' : ''}`}>
        {pdfCertificate ? (
          <object data={certificateUrl} type="application/pdf" aria-label={`${certificate.title} PDF`}>
            <p>
              PDF preview is unavailable in this browser.{' '}
              <a href={certificateUrl} target="_blank" rel="noopener noreferrer">Open the certificate PDF</a>.
            </p>
          </object>
        ) : (
          <img src={certificateUrl} alt={certificate.alt} />
        )}
      </div>
      <a className="text-link certificate-dialog-link" href={certificateUrl} target="_blank" rel="noopener noreferrer">
        Open original file <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </dialog>
  )
}

function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null)

  return (
    <div className="page-enter">
      <section className="page-container interior-page certificates-page">
        <PageHeading
          eyebrow="COURSES & CERTIFICATES"
          title={<>A record of <span className="gradient-text">learning.</span></>}
          description="The supplied course certificate is preserved here. Open the image or PDF for a larger preview."
        />
        <div className="certificate-gallery">
          {courseCertificates.map((certificate, index) => {
            const certificateUrl = `${import.meta.env.BASE_URL}${certificate.file}`
            const pdfCertificate = isPdf(certificate.file)

            return (
              <Reveal className="certificate-card" key={`${certificate.title}-${certificate.issuer}`} delay={index * 70}>
                <div className="certificate-card-meta">
                  <span>0{index + 1} / {certificate.type.toUpperCase()}</span>
                  <span>{certificate.dates}</span>
                </div>
                <button
                  className={`certificate-preview${pdfCertificate ? ' certificate-preview-pdf' : ''}`}
                  type="button"
                  onClick={() => setActiveCertificate(certificate)}
                  aria-label={`Preview ${certificate.title} certificate`}
                >
                  {pdfCertificate ? (
                    <span className="certificate-pdf-preview">
                      <FileText size={42} strokeWidth={1.2} aria-hidden="true" />
                      <span>PDF DOCUMENT</span>
                    </span>
                  ) : (
                    <img src={certificateUrl} alt={certificate.alt} loading="lazy" />
                  )}
                  <span className="certificate-preview-label">OPEN PREVIEW <ArrowUpRight size={14} aria-hidden="true" /></span>
                </button>
                <div className="certificate-card-copy">
                  <span className="eyebrow">{certificate.type}</span>
                  <h2>{certificate.title}</h2>
                  <p>{certificate.issuer}</p>
                  <span className="certificate-card-date">{certificate.dates}</span>
                  <button className="text-link certificate-open-button" type="button" onClick={() => setActiveCertificate(certificate)}>
                    View certificate <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
      {activeCertificate && (
        <CertificateDialog
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}
    </div>
  )
}

export default Certificates
