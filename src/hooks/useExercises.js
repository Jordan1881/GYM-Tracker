import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

const BUCKET = 'exercise-videos'

export function useExercises(plan) {
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchExercises = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .eq('plan', plan)
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setExercises(data)
    }
    setLoading(false)
  }, [plan])

  useEffect(() => { fetchExercises() }, [fetchExercises])

  async function addExercise({ name, sets, reps, videoFile, plan: exercisePlan }) {
    let video_url = null

    if (videoFile) {
      const ext = videoFile.name.split('.').pop()
      const path = `${crypto.randomUUID()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, videoFile, { cacheControl: '3600', upsert: false })

      if (uploadError) throw new Error(`Video upload failed: ${uploadError.message}`)

      const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(path)
      video_url = urlData.publicUrl
    }

    const { data, error } = await supabase
      .from('exercises')
      .insert([{ name, sets, reps, video_url, plan: exercisePlan }])
      .select()
      .single()

    if (error) throw new Error(error.message)

    setExercises(prev => [data, ...prev])
    return data
  }

  async function deleteExercise(id) {
    const exercise = exercises.find(e => e.id === id)

    if (exercise?.video_url) {
      const path = exercise.video_url.split(`/${BUCKET}/`)[1]
      if (path) await supabase.storage.from(BUCKET).remove([path])
    }

    const { error } = await supabase.from('exercises').delete().eq('id', id)
    if (error) throw new Error(error.message)

    setExercises(prev => prev.filter(e => e.id !== id))
  }

  return { exercises, loading, error, addExercise, deleteExercise, refetch: fetchExercises }
}
