import { useState } from 'react'
import ExerciseCard from './ExerciseCard'
import AddExerciseModal from './AddExerciseModal'
import { useExercises } from '../hooks/useExercises'

const PLAN_LABELS = { A: 'Back Day', B: 'Chest Day', C: 'Leg Day' }

export default function ExerciseManager({ activePlan }) {
  const { exercises, loading, error, addExercise, deleteExercise } = useExercises(activePlan)
  const [showModal, setShowModal] = useState(false)

  return (
    <section id="exercises" className="section">
      <div className="section-header">
        <div className="section-letter">{activePlan}</div>
        <div className="section-info">
          <div className="section-title">Plan {activePlan} — {PLAN_LABELS[activePlan]}</div>
          <div className="section-sub">
            {loading ? 'Loading…' : `${exercises.length} exercise${exercises.length !== 1 ? 's' : ''}`}
            &nbsp;·&nbsp; 4 Sets × 8 Reps
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Exercise
        </button>
      </div>

      {error && <div className="db-error">⚠ {error}</div>}

      {loading ? (
        <div className="loading-grid">
          {[1, 2, 3].map(n => <div key={n} className="card-skeleton" />)}
        </div>
      ) : exercises.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏋️</div>
          <p className="empty-title">No Exercises Yet</p>
          <p className="empty-sub">Add your first exercise to Plan {activePlan}</p>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + Add Exercise
          </button>
        </div>
      ) : (
        <div className="exercises-grid">
          {exercises.map((ex, i) => (
            <ExerciseCard key={ex.id} exercise={ex} index={i} onDelete={deleteExercise} />
          ))}
        </div>
      )}

      {showModal && (
        <AddExerciseModal
          activePlan={activePlan}
          onAdd={addExercise}
          onClose={() => setShowModal(false)}
        />
      )}
    </section>
  )
}
