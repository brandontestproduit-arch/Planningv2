import { createClient } from "@/lib/supabase/server";
import { Video } from "@/lib/types";
import { CalendarView } from "@/components/calendar-view";

async function getData(): Promise<Video[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("planning_videos").select();

  if (error) {
    console.error("Error fetching data:", error);
    return [];
  }
  return data as Video[];
}

export default async function CalendrierPage() {
  const data = await getData();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Calendrier</h1>
      <CalendarView initialEvents={data} />
    </div>
  );
}
