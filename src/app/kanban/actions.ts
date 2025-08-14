'use server'

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateVideoStatus(videoId: string, newStatus: string) {
  const supabase = createClient()

  const { data, error } = await supabase
    .from('planning_videos')
    .update({ 'Statut': newStatus, 'updated_at': new Date().toISOString() })
    .eq('id', videoId)
    .select()

  if (error) {
    console.error('Error updating video status:', error)
    return { success: false, error: error.message }
  }

  // Revalidate the kanban and list paths to ensure data is fresh everywhere
  revalidatePath('/kanban')
  revalidatePath('/liste')

  return { success: true, data }
}
