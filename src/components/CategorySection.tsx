"use client";

import { Exercise } from "@/types/Exercise";
import { COLOR, FONT } from "../style/theme";
import ExerciseCard from "@/components/ExerciseCard";

interface Props {
	category: string;
	exercises: Exercise[];
	completedIds: number[];
	onToggle: (id: number) => void;
}

export default function CategorySection({ category, exercises, completedIds, onToggle }: Props) {
	const doneCount = exercises.filter((e) => completedIds.includes(e.id)).length;
	const progress = exercises.length > 0 ? doneCount / exercises.length : 0;

	return (
		<section
			className="rounded-2xl overflow-hidden mb-5"
			style={{ backgroundColor: COLOR.surface, border: `1px solid ${COLOR.line}`, boxShadow: COLOR.shadow }}
		>
			<div className="flex items-center justify-between px-4 py-4">
				<h2 className="text-base font-semibold" style={{ fontFamily: FONT.display, color: COLOR.ink }}>
					{category}
				</h2>
				<span
					className="text-xs tabular-nums"
					style={{ fontFamily: FONT.mono, color: doneCount === exercises.length ? COLOR.moss : COLOR.inkMuted }}
				>
					{doneCount}/{exercises.length}
				</span>
			</div>

			{/* Thin progress rail */}
			<div className="h-1 w-full mx-4 mb-1 rounded-full overflow-hidden" style={{ backgroundColor: COLOR.mossSoft, width: "calc(100% - 2rem)" }}>
				<div
					className="h-full rounded-full transition-all duration-300"
					style={{ width: `${progress * 100}%`, backgroundColor: COLOR.moss }}
				/>
			</div>

			<div>
				{exercises.map((exercise) => (
					<ExerciseCard
						key={exercise.id}
						exercise={exercise}
						completed={completedIds.includes(exercise.id)}
						onToggle={onToggle}
					/>
				))}
			</div>
		</section>
	);
}