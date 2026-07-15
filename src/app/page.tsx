"use client";

import { useEffect, useState } from "react";
import { getExercises } from "@/services/exerciseService";
import { Exercise } from "@/types/Exercise";
import { addSessionExercises, createSession } from "@/services/sessionService";
import FlexionGauge from "../components/FlexionGauge";
import SessionVitals, { VitalsState } from "../components/SessionVitals";
import CategorySection from "../components/CategorySection";
import { COLOR, FONT } from "../style/theme";

const DEFAULT_VITALS: VitalsState = {
  pain_level: 0,
  swelling_level: 0,
  flexion_degree: 90,
  extension_degree: 0,
  notes: "",
};

function LoadingSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-8 w-56 rounded mb-8" style={{ backgroundColor: COLOR.mossSoft }} />
      <div className="h-64 rounded-2xl mb-4" style={{ backgroundColor: COLOR.mossSoft }} />
      <div className="h-40 rounded-2xl" style={{ backgroundColor: COLOR.mossSoft }} />
    </div>
  );
}

export default function Home() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [vitals, setVitals] = useState<VitalsState>(DEFAULT_VITALS);
  const [submitting, setSubmitting] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const groupedExercises = exercises.reduce((groups, exercise) => {
    if (!groups[exercise.category_name]) {
      groups[exercise.category_name] = [];
    }
    groups[exercise.category_name].push(exercise);
    return groups;
  }, {} as Record<string, Exercise[]>);

  useEffect(() => {
    async function fetchExercises() {
      try {
        const data = await getExercises();
        setExercises(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchExercises();
  }, []);

  function toggleExercise(id: number) {
    setCompletedExercises((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((exerciseId) => exerciseId !== id)
        : [...prev, id];


      return updated;
    });
  }

  async function finishWorkout() {
    setSubmitting(true);
    setSavedMessage(null);
    try {
      const sessionResponse = await createSession({
        session_date: new Date().toISOString().split("T")[0],
        pain_level: vitals.pain_level,
        swelling_level: vitals.swelling_level,
        flexion_degree: vitals.flexion_degree,
        extension_degree: vitals.extension_degree,
        notes: vitals.notes,
      });

      const sessionId = sessionResponse.session_id;

      const sessionExercises = exercises.map((exercise) => ({
        exercise_id: Number(exercise.id),
        completed: completedExercises.includes(exercise.id),
        completed_sets: exercise.sets ?? 0,
        completed_reps: exercise.reps ?? 0,
      }));

      await addSessionExercises({ session_id: sessionId, exercises: sessionExercises });

      setSavedMessage("Workout saved. Nice work today.");
      setCompletedExercises([]);
      setVitals(DEFAULT_VITALS);
    } catch (error) {
      console.error(error);
      setSavedMessage("Something went wrong saving this session — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: COLOR.paper }}>
        <LoadingSkeleton />
      </div>
    );
  }

  const totalCount = exercises.length;
  const doneCount = completedExercises.length;
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen pb-28" style={{ backgroundColor: COLOR.paper, fontFamily: FONT.body }}>
      {/* Header */}
      <header
        className="px-4 py-5 sticky top-0 z-10 backdrop-blur-md"
        style={{
          backgroundColor: "rgba(241, 244, 243, 0.85)",
          boxShadow: "0 1px 0 rgba(22, 48, 46, 0.06)",
        }}
      >
        <div className="max-w-2xl mx-auto w-full flex items-center justify-between">
          <div>
            <h1
              className="text-xl font-semibold tracking-tight"
              style={{ fontFamily: FONT.display, color: COLOR.ink }}
            >
              ACL Recovery
            </h1>
            <p className="text-xs mt-0.5" style={{ color: COLOR.inkMuted, fontFamily: FONT.body }}>
              {todayLabel}
            </p>
          </div>
          <span
            className="text-xs tabular-nums px-2.5 py-1 rounded-full"
            style={{ fontFamily: FONT.mono, color: COLOR.moss, backgroundColor: COLOR.mossSoft }}
          >
            {doneCount}/{totalCount} done
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {savedMessage && (
          <div
            className="rounded-xl px-4 py-3 mb-6 text-sm border-l-[3px]"
            style={{
              backgroundColor: COLOR.mossSoft,
              color: COLOR.moss,
              fontFamily: FONT.body,
              borderLeftColor: COLOR.moss,
            }}
          >
            {savedMessage}
          </div>
        )}

        {/* Hero: gauge + vitals */}
        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          <FlexionGauge flexion={vitals.flexion_degree} extension={vitals.extension_degree} />
          <SessionVitals vitals={vitals} onChange={setVitals} />
        </div>

        {/* Exercise checklist */}
        {totalCount === 0 ? (
          <div
            className="rounded-2xl p-8 text-center"
            style={{ backgroundColor: COLOR.surface, border: `1px solid ${COLOR.line}`, boxShadow: COLOR.shadow }}
          >
            <p style={{ color: COLOR.inkMuted, fontFamily: FONT.body }}>
              No exercises assigned yet — check back once your plan is set up.
            </p>
          </div>
        ) : (
          Object.entries(groupedExercises).map(([category, categoryExercises]) => (
            <CategorySection
              key={category}
              category={category}
              exercises={categoryExercises}
              completedIds={completedExercises}
              onToggle={toggleExercise}
            />
          ))
        )}
      </main>

      {/* Sticky finish bar */}
      {totalCount > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            borderTop: `1px solid ${COLOR.line}`,
            boxShadow: "0 -4px 24px rgba(22, 48, 46, 0.06)",
          }}
        >
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <span
              className="text-sm tabular-nums"
              style={{ fontFamily: FONT.mono, color: COLOR.inkMuted }}
            >
              {doneCount}/{totalCount} completed
            </span>
            <button
              onClick={finishWorkout}
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
              style={{ backgroundColor: COLOR.moss, fontFamily: FONT.body }}
            >
              {submitting ? "Saving…" : "Finish Workout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}