import { Exercise } from "@/types/Exercise";

const API_URL = "http://localhost/acl-tracker-api/api";

export async function getExercises(): Promise<Exercise[]> {
  const response = await fetch(`${API_URL}/exercises/getAll.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch exercises.");
  }

  const result = await response.json();

  return result.data;
}
