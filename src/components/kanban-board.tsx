"use client"

import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core"
import { Video } from "@/lib/types"
import React from "react"

const statuses = [
  "À écrire",
  "En cours d’écriture",
  "À tourner",
  "À monter",
  "À poster",
  "OK",
]

function KanbanCard({ video }: { video: Video }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: video.id,
    data: video,
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-card p-4 rounded-lg shadow"
    >
      <h3 className="font-semibold">{video["Titre de la vidéo"]}</h3>
      <p className="text-sm text-muted-foreground">{video.Priorité}</p>
    </div>
  )
}

function KanbanColumn({ title, videos }: { title: string, videos: Video[] }) {
  const { setNodeRef } = useDroppable({
    id: title,
  })

  return (
    <div ref={setNodeRef} className="flex-shrink-0 w-72 bg-muted/50 rounded-lg p-2">
      <h2 className="font-bold text-lg mb-2 p-2">{title}</h2>
      <div className="space-y-2">
        {videos.map((video) => (
          <KanbanCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  )
}


import { updateVideoStatus } from "@/app/kanban/actions"

export function KanbanBoard({ initialData }: { initialData: Video[] }) {
  const [videos, setVideos] = React.useState(initialData)

  const handleDragEnd = async (event) => {
    const { over, active } = event
    if (over && active) {
      const newStatus = over.id as string
      const videoId = active.id as string

      // Optimistic update
      const originalVideos = videos
      setVideos((currentVideos) =>
        currentVideos.map((v) =>
          v.id === videoId ? { ...v, Statut: newStatus } : v
        )
      )

      const result = await updateVideoStatus(videoId, newStatus)

      if (!result.success) {
        // Revert on error
        setVideos(originalVideos)
        console.error("Failed to update video status:", result.error)
        // Here you might want to show a toast notification to the user
      }
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex gap-4 p-4 overflow-x-auto">
        {statuses.map((status) => (
          <KanbanColumn
            key={status}
            title={status}
            videos={videos.filter((video) => video.Statut === status)}
          />
        ))}
      </div>
    </DndContext>
  )
}
