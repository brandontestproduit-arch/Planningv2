-- #############################################################################
-- # 1. Création des types ENUM pour les listes de valeurs fermées
-- #############################################################################

CREATE TYPE public.statut_enum AS ENUM (
    'À écrire',
    'En cours d’écriture',
    'À tourner',
    'À monter',
    'À poster',
    'OK'
);

CREATE TYPE public.responsable_enum AS ENUM (
    'Brandon',
    'Marion'
);

CREATE TYPE public.priorite_enum AS ENUM (
    'Haute',
    'Moyenne',
    'Basse'
);

CREATE TYPE public.niveau_enum AS ENUM (
    'Seconde',
    'Première',
    'Terminale',
    'Tous'
);

CREATE TYPE public.discipline_enum AS ENUM (
    'Économie',
    'Sociologie-Sciences politiques',
    'Regards croisés',
    'SES général'
);

CREATE TYPE public.type_principal_enum AS ENUM (
    'Correction annales BAC',
    'Explications cours',
    'Hors-série',
    'Quiz SES',
    'Amorces',
    'Méthodes',
    'En dessin',
    'Les chapitres en 10 minutes',
    'Actus',
    'Les SES dans...',
    'Comprendre le débat sur...',
    'Les lectures SES',
    'Idées de GO',
    'Analyses statistiques'
);


-- #############################################################################
-- # 2. Création de la table principale `planning_videos`
-- #############################################################################

CREATE TABLE public.planning_videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    "Type principal" public.type_principal_enum,
    "Niveau" public.niveau_enum,
    "Discipline" public.discipline_enum,
    "Titre de la vidéo" TEXT NOT NULL,
    "Résumé" TEXT,
    "Statut" public.statut_enum DEFAULT 'À écrire',
    "Date de publication" TIMESTAMPTZ,
    "Responsable" public.responsable_enum,
    "Priorité" public.priorite_enum,
    "Lien vidéo" TEXT,
    "Notes" TEXT,
    thumbnail_url TEXT
);

-- Ajout d'un commentaire pour la table
COMMENT ON TABLE public.planning_videos IS 'Table principale pour la planification des vidéos "Comprendre les SES".';
COMMENT ON COLUMN public.planning_videos.thumbnail_url IS 'URL de la miniature stockée dans Supabase Storage.';

-- Création d'une fonction pour mettre à jour `updated_at` automatiquement
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Création du trigger sur la table `planning_videos`
CREATE TRIGGER on_planning_videos_updated
BEFORE UPDATE ON public.planning_videos
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();


-- #############################################################################
-- # 3. Création des tables de support (`imports` et `history`)
-- #############################################################################

CREATE TABLE public.imports (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    file_name TEXT NOT NULL,
    row_count INTEGER NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed', 'rolled_back')),
    errors JSONB
);

COMMENT ON TABLE public.imports IS 'Journal des imports de fichiers CSV.';

CREATE TABLE public.history (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    user_id UUID REFERENCES auth.users(id),
    table_name TEXT NOT NULL,
    record_id UUID,
    operation TEXT NOT NULL CHECK (operation IN ('INSERT', 'UPDATE', 'DELETE')),
    old_values JSONB,
    new_values JSONB
);

COMMENT ON TABLE public.history IS 'Historique des modifications pour la fonctionnalité Undo/Redo.';


-- #############################################################################
-- # 4. Configuration de Supabase Storage pour les miniatures
-- #############################################################################

-- Création du bucket `thumbnails`
INSERT INTO storage.buckets (id, name, public)
VALUES ('thumbnails', 'thumbnails', false)
ON CONFLICT (id) DO NOTHING;

COMMENT ON BUCKET thumbnails IS 'Bucket pour stocker les miniatures des vidéos.';


-- #############################################################################
-- # 5. Activation de RLS et création des Policies de sécurité
-- #############################################################################

-- Activer RLS pour toutes les tables
ALTER TABLE public.planning_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.imports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.history ENABLE ROW LEVEL SECURITY;

--
-- Policies pour `planning_videos`
--
CREATE POLICY "Allow authenticated users to read all videos"
ON public.planning_videos
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users to insert videos"
ON public.planning_videos
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update videos"
ON public.planning_videos
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete videos"
ON public.planning_videos
FOR DELETE
TO authenticated
USING (true);

--
-- Policies pour `imports` et `history` (accès réservé pour l'instant)
--
CREATE POLICY "Allow admin access to imports"
ON public.imports
FOR ALL
USING (false)
WITH CHECK (false);

CREATE POLICY "Allow admin access to history"
ON public.history
FOR ALL
USING (false)
WITH CHECK (false);


--
-- Policies pour le bucket `thumbnails`
--
CREATE POLICY "Allow public read access to thumbnails"
ON storage.objects
FOR SELECT
USING (bucket_id = 'thumbnails');

CREATE POLICY "Allow authenticated users to upload thumbnails"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'thumbnails');

CREATE POLICY "Allow authenticated users to update their own thumbnails"
ON storage.objects
FOR UPDATE
TO authenticated
USING (auth.uid() = owner)
WITH CHECK (bucket_id = 'thumbnails');

CREATE POLICY "Allow authenticated users to delete their own thumbnails"
ON storage.objects
FOR DELETE
TO authenticated
USING (auth.uid() = owner);

-- #############################################################################
-- # Fin du script
-- #############################################################################
