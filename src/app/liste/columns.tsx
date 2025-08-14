"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Video } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


// Helper function to create a sortable header
const createSortableHeader = (title: string) => {
  return ({ column }) => {
    return (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        {title}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    )
  }
}

export const columns: ColumnDef<Video>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "Type principal",
    header: createSortableHeader("Type principal"),
  },
  {
    accessorKey: "Niveau",
    header: createSortableHeader("Niveau"),
  },
  {
    accessorKey: "Discipline",
    header: createSortableHeader("Discipline"),
  },
  {
    accessorKey: "Titre de la vidéo",
    header: createSortableHeader("Titre de la vidéo"),
  },
  {
    accessorKey: "Résumé",
    header: createSortableHeader("Résumé"),
  },
  {
    accessorKey: "Statut",
    header: createSortableHeader("Statut"),
  },
  {
    accessorKey: "Date de publication",
    header: createSortableHeader("Date de publication"),
  },
  {
    accessorKey: "Responsable",
    header: createSortableHeader("Responsable"),
  },
  {
    accessorKey: "Priorité",
    header: createSortableHeader("Priorité"),
  },
  {
    accessorKey: "Lien vidéo",
    header: createSortableHeader("Lien vidéo"),
  },
  {
    accessorKey: "Notes",
    header: createSortableHeader("Notes"),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const video = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(video.id)}
            >
              Copier l'ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Modifier</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Supprimer</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
