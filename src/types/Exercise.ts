export interface Exercise {
  id: number;
  category_id: number;
  category_name: string;

  name: string;

  sets: number | null;
  reps: number | null;

  hold_seconds: number | null;
  duration_seconds: number | null;

  notes: string | null;

  display_order: number;
}
