"use client"

"use client"

import { Table } from "@tanstack/react-table"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataTableFacetedFilter } from "./data-table-faceted-filter"

// These options should match the ENUM types in the database
const statuses = [
  { value: "À écrire", label: "À écrire" },
  { value: "En cours d’écriture", label: "En cours d’écriture" },
  { value: "À tourner", label: "À tourner" },
  { value: "À monter", label: "À monter" },
  { value: "À poster", label: "À poster" },
  { value: "OK", label: "OK" },
]

const priorities = [
  { value: "Haute", label: "Haute" },
  { value: "Moyenne", label: "Moyenne" },
  { value: "Basse", label: "Basse" },
]


interface DataTableToolbarProps<TData> {
  table: Table<TData>
}

"use client"

import { Table } from "@tanstack/react-table"
import { Download, X } from "lucide-react"
import Papa from "papaparse"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataTableFacetedFilter } from "./data-table-faceted-filter"

// These options should match the ENUM types in the database
const statuses = [
  { value: "À écrire", label: "À écrire" },
  { value: "En cours d’écriture", label: "En cours d’écriture" },
  { value: "À tourner", label: "À tourner" },
  { value: "À monter", label: "À monter" },
  { value: "À poster", label: "À poster" },
  { value: "OK", label: "OK" },
]

const priorities = [
  { value: "Haute", label: "Haute" },
  { value: "Moyenne", label: "Moyenne" },
  { value: "Basse", label: "Basse" },
]


interface DataTableToolbarProps<TData> {
  table: Table<TData>
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  const handleExport = () => {
    const dataToExport = table.getFilteredRowModel().rows.map(row => row.original)

    // Exact headers as requested
    const headers = [
      "Type principal", "Niveau", "Discipline", "Titre de la vidéo",
      "Résumé", "Statut", "Date de publication", "Responsable",
      "Priorité", "Lien vidéo", "Notes"
    ];

    const csv = Papa.unparse({
      fields: headers,
      data: dataToExport,
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "planning_videos.csv");
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Rechercher (titre, résumé, notes)..."
          value={table.getState().globalFilter ?? ""}
          onChange={(event) =>
            table.setGlobalFilter(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        {table.getColumn("Statut") && (
          <DataTableFacetedFilter
            column={table.getColumn("Statut")}
            title="Statut"
            options={statuses}
          />
        )}
        {table.getColumn("Priorité") && (
          <DataTableFacetedFilter
            column={table.getColumn("Priorité")}
            title="Priorité"
            options={priorities}
          />
        )}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <Button variant="outline" size="sm" className="ml-4 h-8" onClick={handleExport}>
        <Download className="mr-2 h-4 w-4" />
        Exporter
      </Button>
    </div>
  )
}
