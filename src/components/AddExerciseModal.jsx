import { useState, useRef } from 'react'

const MAX_VIDEO_BYTES = 50 * 1024 * 1024

export default function AddExerciseModal({ activePlan, onAdd, onClose }) {
  const [name, setName] = useState('')
  const [sets, setSets] = useState(4)
  const [reps, setReps] = useState(8)
  const [videoFile, setVideoFile] = useState(null)
  const [videoError, setVideoError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const fileInputRef = useRef(null)

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > MAX_VIDEO_BYTES) {
      setVideoError(`Video is ${(file.size / 1024 / 1024).toFixed(1)} MB — max 50 MB.`)
      setVideoFile(null)
      e.target.value = ''
      return
    }
    setVideoError('')
    setVideoFile(file)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    setSubmitError('')
    try {
      await onAdd({
        name: name.trim(),
        sets: Number(sets),
        reps: Number(reps),
        videoFile: videoFile || null,
        plan: activePlan,
      })
      onClose()
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong.')
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Add to Plan {activePlan}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label className="form-label">Exercise Name</label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. Cable Chest Fly"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Sets</label>
              <input className="form-input" type="number" min="1" max="20" value={sets} onChange={(e) => setSets(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Reps</label>
              <input className="form-input" type="number" min="1" max="50" value={reps} onChange={(e) => setReps(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Video (optional)</label>
            <input ref={fileInputRef} type="file" accept="video/mp4,video/webm,video/quicktime,.mov" onChange={handleFileChange} style={{ display: 'none' }} />
            <button type="button" className="upload-btn" onClick={() => fileInputRef.current?.click()}>
              <span className="upload-icon">↑</span>
              {videoFile ? videoFile.name : 'Choose video file'}
            </button>
            {videoFile && <p className="upload-hint">{(videoFile.size / 1024 / 1024).toFixed(1)} MB — uploading to Supabase Storage</p>}
            {videoError && <p className="form-error">{videoError}</p>}
            {!videoFile && <p className="upload-hint">Max 50 MB · .mp4, .mov, .webm</p>}
          </div>

          {submitError && <p className="form-error">{submitError}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (videoFile ? 'Uploading…' : 'Saving…') : 'Add Exercise'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
