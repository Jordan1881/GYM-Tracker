import { useTimer } from '../hooks/useTimer'

const PRESETS = [60, 120, 180, 240, 300]
const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function RestTimer() {
  const { remaining, running, progress, totalSeconds, start, pause, reset, setDuration } = useTimer()

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)
  const isDone = remaining === 0 && totalSeconds > 0

  return (
    <section id="timer" className="section">
      <div className="section-header">
        <div className="section-letter">T</div>
        <div className="section-info">
          <div className="section-title">Rest Timer</div>
          <div className="section-sub">Countdown between sets</div>
        </div>
      </div>

      <div className="timer-card">
        {/* Preset buttons */}
        <div className="presets-row">
          {PRESETS.map(sec => (
            <button
              key={sec}
              className={`preset-btn ${totalSeconds === sec ? 'active' : ''}`}
              onClick={() => setDuration(sec)}
            >
              {sec / 60} min
            </button>
          ))}
        </div>

        {/* SVG ring + countdown */}
        <div className="timer-ring-wrapper">
          <svg className="timer-ring" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r={RADIUS}
              fill="none"
              stroke="var(--border)"
              strokeWidth="6"
            />
            <circle
              cx="60" cy="60" r={RADIUS}
              fill="none"
              stroke={isDone ? 'var(--green)' : 'var(--accent)'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="ring-progress"
            />
          </svg>
          <div className="timer-display">
            <span className={`timer-time ${isDone ? 'done' : ''}`}>
              {formatTime(remaining)}
            </span>
            {isDone && <span className="timer-done-label">Done!</span>}
          </div>
        </div>

        {/* Controls */}
        <div className="timer-controls">
          {!running ? (
            <button
              className="btn btn-primary btn-lg"
              onClick={start}
              disabled={remaining === 0}
            >
              {remaining === totalSeconds ? 'Start' : 'Resume'}
            </button>
          ) : (
            <button className="btn btn-outline btn-lg" onClick={pause}>
              Pause
            </button>
          )}
          <button className="btn btn-ghost btn-lg" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </section>
  )
}
