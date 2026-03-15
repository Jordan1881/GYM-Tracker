import { useState, useEffect, useRef, useCallback } from 'react'

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(880, ctx.currentTime)
    gainNode.gain.setValueAtTime(0.4, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.6)
  } catch {
    // AudioContext not available
  }
}

export function useTimer(onComplete) {
  const [totalSeconds, setTotalSeconds] = useState(60)
  const [remaining, setRemaining] = useState(60)
  const [running, setRunning] = useState(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (!running) return
    if (remaining <= 0) return

    const id = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(id)
          setRunning(false)
          playBeep()
          onCompleteRef.current?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(id)
  }, [running, remaining])

  const setDuration = useCallback((seconds) => {
    setTotalSeconds(seconds)
    setRemaining(seconds)
    setRunning(false)
  }, [])

  const start = useCallback(() => {
    if (remaining > 0) setRunning(true)
  }, [remaining])

  const pause = useCallback(() => setRunning(false), [])

  const reset = useCallback(() => {
    setRunning(false)
    setRemaining(totalSeconds)
  }, [totalSeconds])

  const progress = totalSeconds > 0 ? 1 - remaining / totalSeconds : 1

  return { remaining, running, progress, totalSeconds, start, pause, reset, setDuration }
}
