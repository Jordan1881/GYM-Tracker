import { useState } from 'react'

export default function ExerciseCard({ exercise, index, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 2500)
      return
    }
    setDeleting(true)
    try {
      await onDelete(exercise.id)
    } catch {
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

  return (
    <div className={`exercise-card ${deleting ? 'deleting' : ''}`}>
      {exercise.video_url && (
        <div className="video-wrapper">
          <video
            src={exercise.video_url}
            controls
            preload="metadata"
            playsInline
            className="exercise-video"
          />
        </div>
      )}

      <div className="card-body">
        <div className="card-header-row">
          <div>
            <div className="exercise-number">Exercise {String(index + 1).padStart(2, '0')}</div>
            <div className="exercise-name">{exercise.name}</div>
          </div>
          <button
            className={`delete-btn ${confirmDelete ? 'confirm' : ''}`}
            onClick={handleDelete}
            disabled={deleting}
            title={confirmDelete ? 'Click again to confirm delete' : 'Delete exercise'}
          >
            {deleting ? '…' : confirmDelete ? '?' : '×'}
          </button>
        </div>

        <div className="stats-row">
          <div className="stat-chip">
            <div className="stat-label">Sets</div>
            <div className="stat-value">{exercise.sets}</div>
            <div className="stat-unit">sets</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-chip">
            <div className="stat-label">Reps</div>
            <div className="stat-value">{exercise.reps}</div>
            <div className="stat-unit">reps</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-chip">
            <div className="stat-label">Total</div>
            <div className="stat-value">{exercise.sets * exercise.reps}</div>
            <div className="stat-unit">total</div>
          </div>
        </div>
      </div>
    </div>
  )
}
