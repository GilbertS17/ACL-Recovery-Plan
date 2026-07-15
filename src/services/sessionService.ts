import { Session } from "../types/Session";

const API_URL = "http://localhost/acl-tracker-api/api";

export async function createSession(data: any) {
  const response = await fetch(`${API_URL}/sessions/create.php`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  const result = await response.json();

  return result;
}

export async function addSessionExercises(data: any) {
  const response = await fetch(`${API_URL}/sessions/addExercises.php`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  const result = await response.json();

  return result;
}

export async function getHistory(): Promise<Session[]> {
  const response = await fetch(`${API_URL}/sessions/getHistory.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch history");
  }

  const result = await response.json();

  return result.data;
}

export interface SessionDetails {
  session: Session & {
    flexion_degree: number | null;
    extension_degree: number | null;
  };

  exercises: {
    id: number;

    name: string;

    category_id: number;

    completed: number;

    completed_sets: number;

    completed_reps: number;

    hold_seconds: number | null;

    duration_seconds: number | null;

    comments: string | null;
  }[];
}

export async function getSessionById(id: number): Promise<SessionDetails> {
  const response = await fetch(`${API_URL}/sessions/getById.php?id=${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch session");
  }

  const result = await response.json();

  return result.data;
}
