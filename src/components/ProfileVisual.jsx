import { ArrowUpRight, ScanFace, Sparkles } from 'lucide-react'

function ProfileVisual() {
  return (
    <div className="profile-visual" aria-label="Profile photo placeholder">
      <div className="profile-glow profile-glow-one" />
      <div className="profile-glow profile-glow-two" />
      <div className="profile-frame">
        <div className="profile-grid" />
        <div className="profile-orbit profile-orbit-one" />
        <div className="profile-orbit profile-orbit-two" />
        <div className="profile-monogram" aria-hidden="true">MH</div>
        <div className="profile-placeholder-note">
          <ScanFace size={18} />
          <span>Add your portrait</span>
        </div>
        <span className="profile-spark profile-spark-one"><Sparkles size={18} /></span>
        <span className="profile-spark profile-spark-two"><Sparkles size={13} /></span>
      </div>
      <div className="profile-caption">
        <div>
          <span className="profile-caption-label">FOCUSED ON</span>
          <strong>Intelligence, made useful.</strong>
        </div>
        <ArrowUpRight size={18} aria-hidden="true" />
      </div>
      <span className="profile-index">01 — 06</span>
    </div>
  )
}

export default ProfileVisual
