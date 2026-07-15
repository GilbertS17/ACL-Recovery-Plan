export interface Session {

    id: number;

    session_date: string;

    pain_level: number | null;

    swelling_level: number | null;

    completed_exercises: number;

    total_exercises: number;

    notes: string | null;
}