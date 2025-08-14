"use client"

import { useState } from 'react'
import Papa from 'papaparse'
import { toast } from "sonner"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Video } from '@/lib/types'

import { importVideos } from './actions'

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null)
  const [parsedData, setParsedData] = useState<Partial<Video>[]>([])
  const [isParsing, setIsParsing] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  const requiredHeaders = [
    "Type principal", "Niveau", "Discipline", "Titre de la vidéo",
    "Résumé", "Statut", "Date de publication", "Responsable",
    "Priorité", "Lien vidéo", "Notes"
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
      setParsedData([])
    }
  }

  const handleParseFile = () => {
    if (!file) {
      toast.error("Aucun fichier sélectionné")
      return
    }

    setIsParsing(true)
    toast.info("Analyse du fichier en cours...")
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || []
        const missingHeaders = requiredHeaders.filter(h => !headers.includes(h))

        if (missingHeaders.length > 0) {
          toast.error("En-têtes manquants", { description: `Les en-têtes suivants sont requis : ${missingHeaders.join(', ')}`})
          setIsParsing(false)
          return
        }

        // Basic client-side validation
        const validatedData = (results.data as Partial<Video>[]).filter(row => row["Titre de la vidéo"])
        const skippedRows = results.data.length - validatedData.length;

        setParsedData(validatedData)
        setIsParsing(false)
        toast.success("Analyse terminée", { description: `${validatedData.length} lignes valides trouvées. ${skippedRows > 0 ? `${skippedRows} lignes ignorées (titre manquant).` : ''}`})
      },
      error: (error) => {
        toast.error("Erreur lors de l'analyse du fichier", { description: error.message })
        setIsParsing(false)
      }
    })
  }

  const handleImport = async () => {
    if (parsedData.length === 0) {
      toast.error("Aucune donnée à importer")
      return
    }
    setIsImporting(true)
    try {
      const result = await importVideos(parsedData)
      if (result.success) {
        toast.success("Importation réussie", { description: `${parsedData.length} vidéos importées.` })
        setParsedData([])
        setFile(null)
      } else {
        toast.error("Erreur lors de l'importation", { description: result.error })
      }
    } catch (e) {
      toast.error("Une erreur inattendue est survenue.", { description: e.message })
    } finally {
      setIsImporting(false)
    }
  }


  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Importer des données CSV</h1>
      <div className="space-y-4 max-w-xl">
        <div className="space-y-2">
          <label htmlFor="csv-input" className="font-medium">1. Sélectionnez un fichier CSV</label>
          <p className="text-sm text-muted-foreground">Le fichier doit contenir les 11 en-têtes exactes pour être importé automatiquement.</p>
          <Input id="csv-input" type="file" accept=".csv" onChange={handleFileChange} />
        </div>

        <Button onClick={handleParseFile} disabled={!file || isParsing}>
          {isParsing ? "Analyse en cours..." : "2. Analyser et valider le fichier"}
        </Button>

        {parsedData.length > 0 && (
          <div className="space-y-4 border-t pt-4">
            <h2 className="text-lg font-semibold">3. Confirmer l'importation</h2>
            <p>{parsedData.length} lignes prêtes à être importées.</p>
            <Button onClick={handleImport}>
              Lancer l'importation
            </Button>
            <div className="rounded-md border h-64 overflow-y-auto bg-muted/20">
               <h3 className="p-2 text-sm font-medium sticky top-0 bg-muted/50">Aperçu des 5 premières lignes :</h3>
              <pre className="p-2 text-xs">{JSON.stringify(parsedData.slice(0, 5), null, 2)}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
