import { createClient } from "@/lib/supabase/server";
import { columns } from "./columns";
import { DataTable } from "@/components/data-table";
import { Video } from "@/lib/types";

async function getData(): Promise<Video[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("planning_videos").select();

  if (error) {
    console.error("Error fetching data:", error);
    return [];
  }

  // The data from Supabase needs to be cast to our Video type.
  // Supabase client returns a generic type.
  return data as Video[];
}

export default async function ListePage() {
  const data = await getData();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Liste des Vidéos</h1>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
