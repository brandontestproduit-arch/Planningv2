import {
  Bell,
  Calendar,
  Grid,
  LayoutGrid,
  List,
  Settings,
  Upload,
} from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-border p-4">
      <div className="flex items-center gap-2 mb-8">
        {/* Placeholder for a logo */}
        <div className="w-8 h-8 rounded-lg bg-primary"></div>
        <h1 className="text-xl font-bold">Planning SES</h1>
      </div>
      <nav className="flex flex-col gap-2">
        <a href="/dashboard" className="flex items-center gap-2 rounded-lg p-2 bg-accent/10 text-accent font-semibold">
          <LayoutGrid className="w-5 h-5" />
          Dashboard
        </a>
        <a href="/liste" className="flex items-center gap-2 rounded-lg p-2 text-muted-foreground hover:bg-accent/5 hover:text-accent">
          <List className="w-5 h-5" />
          Liste
        </a>
        <a href="/kanban" className="flex items-center gap-2 rounded-lg p-2 text-muted-foreground hover:bg-accent/5 hover:text-accent">
          <Grid className="w-5 h-5" />
          Kanban
        </a>
        <a href="/calendrier" className="flex items-center gap-2 rounded-lg p-2 text-muted-foreground hover:bg-accent/5 hover:text-accent">
          <Calendar className="w-5 h-5" />
          Calendrier
        </a>
        <a href="/import" className="flex items-center gap-2 rounded-lg p-2 text-muted-foreground hover:bg-accent/5 hover:text-accent">
          <Upload className="w-5 h-5" />
          Import
        </a>
      </nav>
      <div className="mt-auto flex flex-col gap-2">
         <a href="/parametres" className="flex items-center gap-2 rounded-lg p-2 text-muted-foreground hover:bg-accent/5 hover:text-accent mt-auto">
          <Settings className="w-5 h-5" />
          Paramètres
        </a>
      </div>
    </aside>
  );
}
