'use server'

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateVideoDate(videoId: string, newDate: Date) {
  const supabase = createClient()

  const { data, error } = await supabase
    .from('planning_videos')
    .update({ 'Date de publication': newDate.toISOString(), 'updated_at': new Date().toISOString() })
    .eq('id', videoId)
    .select()

  if (error) {
    console.error('Error updating video date:', error)
    return { success: false, error: error.message }
  }

  // Revalidate paths to ensure data is fresh
  revalidatePath('/calendrier')
  revalidatePath('/liste')
  revalidatePath('/kanban')

  return { success: true, data }
}
