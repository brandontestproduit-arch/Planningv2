# Comprendre les SES - Planning v2

Ce projet est une application web complète de planification et d'organisation conçue pour la chaîne "Comprendre les SES". Elle est connectée à une base de données Supabase (PostgreSQL) et offre une interface moderne et riche en fonctionnalités pour gérer un planning de production de vidéos.

## Stack Technique

- **Framework**: Next.js (App Router)
- **Langage**: TypeScript
- **Backend & BDD**: Supabase (PostgreSQL, Storage, RLS)
- **Style**: Tailwind CSS v4
- **Composants UI**: shadcn/ui, Sonner (notifications)
- **Tableau de données**: TanStack Table
- **Drag & Drop**: dnd-kit
- **Calendrier**: FullCalendar
- **Gestion de données client**: React State
- **Parsing CSV**: PapaParse

## Fonctionnalités Implémentées

- **Dashboard**: Vue analytique avec des statistiques sur l'état d'avancement des projets.
- **Vue Liste**: Un tableau de données complet avec :
  - Pagination (50 éléments/page)
  - Tri multi-colonnes
  - Recherche floue sur les champs "Titre", "Résumé", et "Notes"
  - Filtres à facettes pour les colonnes à valeurs prédéfinies (Statut, Priorité)
  - Sélection multiple de lignes
- **Vue Kanban**: Un tableau de type Kanban avec des colonnes pour chaque statut. Les cartes peuvent être déplacées pour mettre à jour le statut, et le changement est sauvegardé en base de données.
- **Vue Calendrier**: Une vue calendrier (mois/semaine) où les vidéos sont placées à leur date de publication. Les événements peuvent être déplacés pour reprogrammer une vidéo, et le changement est sauvegardé.
- **Import / Export CSV**:
  - **Export**: Téléchargez les données actuellement affichées dans le tableau au format CSV, avec les 11 en-têtes exacts.
  - **Import**: Une page dédiée pour uploader un fichier CSV, le valider, et importer les données en masse.
- **Thème**: Thème clair et sombre "violet pastel" entièrement personnalisable via des variables CSS.

## Installation et Lancement

### 1. Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Un projet Supabase créé

### 2. Configuration de Supabase

1.  **Créez un projet** sur [supabase.com](https://supabase.com).
2.  **Récupérez votre URL de projet et votre clé `anon`** dans les paramètres du projet (Project Settings > API).
3.  **Exécutez les scripts SQL**:
    - Allez dans l'éditeur SQL de votre projet Supabase (SQL Editor).
    - Copiez-collez et exécutez le contenu du fichier `supabase/setup.sql`. Ce script créera les tables, les types de données, et les policies de sécurité.
    - Copiez-collez et exécutez le contenu du fichier `supabase/functions.sql`. Ce script créera les fonctions d'agrégation pour le dashboard.

### 3. Configuration du Projet Local

1.  **Clonez le dépôt** et naviguez dans le dossier du projet.
2.  **Installez les dépendances** :
    ```bash
    npm install
    ```
3.  **Créez un fichier d'environnement** :
    - Copiez le fichier `.env.local.example` et renommez-le en `.env.local`.
    - Remplissez les variables avec votre URL de projet et votre clé `anon` Supabase :
      ```
      NEXT_PUBLIC_SUPABASE_URL=VOTRE_URL_SUPABASE_ICI
      NEXT_PUBLIC_SUPABASE_ANON_KEY=VOTRE_CLE_ANON_SUPABASE_ICI
      ```

### 4. Lancement de l'Application

Lancez le serveur de développement :
```bash
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur pour voir l'application.
