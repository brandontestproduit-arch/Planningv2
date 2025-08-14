"use client"

import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import { Video } from '@/lib/types'
import { EventInput } from '@fullcalendar/core'

interface CalendarViewProps {
  initialEvents: Video[]
}

import { updateVideoDate } from "@/app/calendrier/actions"

export function CalendarView({ initialEvents }: CalendarViewProps) {
  // We manage events in state for optimistic updates
  const [events, setEvents] = React.useState<EventInput[]>(
    initialEvents
      .filter(video => video["Date de publication"])
      .map(video => ({
        id: video.id,
        title: video["Titre de la vidéo"],
        start: video["Date de publication"]!,
        allDay: true,
        extendedProps: video,
        // You can add custom colors based on status or priority here
        // backgroundColor: getEventColor(video.Priorité),
      }))
  )

  const handleEventDrop = async (info) => {
    const { event } = info
    const videoId = event.id
    const newDate = event.start

    if (!newDate) return;

    const originalEvents = events

    // Optimistic update
    setEvents(currentEvents =>
      currentEvents.map(e =>
        e.id === videoId ? { ...e, start: newDate } : e
      )
    )

    const result = await updateVideoDate(videoId, newDate)

    if (!result.success) {
      // Revert on error
      setEvents(originalEvents)
      console.error("Failed to update video date:", result.error)
      // You might want to show a toast notification to the user
    }
  }

  return (
    <div className="p-4 bg-card rounded-lg shadow-lg">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek'
        }}
        events={events}
        editable={true}
        droppable={true}
        eventDrop={handleEventDrop}
        height="auto" // Adjust height to fit container
        // Ensure consistent timezone handling
        timeZone="UTC"
        eventTimeFormat={{ // Example: 10:30
          hour: '2-digit',
          minute: '2-digit',
          meridiem: false
        }}
      />
    </div>
  )
}
