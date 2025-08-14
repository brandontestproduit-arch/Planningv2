'use server'

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { Video } from "@/lib/types"

const validStatuts = ["À écrire","En cours d’écriture","À tourner","À monter","À poster","OK"]
const validResponsables = ["Brandon","Marion"]
const validPriorites = ["Haute","Moyenne","Basse"]
// Add other validation arrays as needed

export async function importVideos(videos: Partial<Video>[]) {
  const supabase = createClient()

  const validatedVideos = videos.map(video => {
    // 1. Validate required fields
    if (!video["Titre de la vidéo"]) {
      throw new Error("Le champ 'Titre de la vidéo' est manquant pour une ou plusieurs lignes.")
    }

    // 2. Validate ENUMs
    if (video.Statut && !validStatuts.includes(video.Statut)) {
      throw new Error(`Statut invalide: ${video.Statut}`)
    }
    if (video.Responsable && !validResponsables.includes(video.Responsable)) {
      throw new Error(`Responsable invalide: ${video.Responsable}`)
    }
    if (video.Priorité && !validPriorites.includes(video.Priorité)) {
      throw new Error(`Priorité invalide: ${video.Priorité}`)
    }

    // 3. Format dates (assuming dates are in a format JS can parse)
    const publicationDate = video["Date de publication"]
      ? new Date(video["Date de publication"]).toISOString()
      : null

    return {
      "Type principal": video["Type principal"] || null,
      "Niveau": video["Niveau"] || null,
      "Discipline": video["Discipline"] || null,
      "Titre de la vidéo": video["Titre de la vidéo"],
      "Résumé": video["Résumé"] || null,
      "Statut": video["Statut"] || 'À écrire',
      "Date de publication": publicationDate,
      "Responsable": video["Responsable"] || null,
      "Priorité": video["Priorité"] || null,
      "Lien vidéo": video["Lien vidéo"] || null,
      "Notes": video["Notes"] || null,
    }
  }).filter(Boolean) // Filter out any potential nulls if validation fails

  // Log the import operation
  const { error: logError } = await supabase.from('imports').insert({
    file_name: 'user_upload.csv', // In a real app, you'd get the real filename
    row_count: validatedVideos.length,
    status: 'pending',
  })

  if (logError) {
    console.error("Error logging import:", logError)
    return { success: false, error: "Erreur lors de l'enregistrement de l'opération d'import." }
  }

  // Insert the data
  const { data, error } = await supabase
    .from('planning_videos')
    .insert(validatedVideos)
    .select()

  if (error) {
    console.error('Error importing videos:', error)
    return { success: false, error: error.message }
  }

  // Revalidate paths to show new data
  revalidatePath('/liste')
  revalidatePath('/kanban')
  revalidatePath('/calendrier')

  return { success: true, data }
}
