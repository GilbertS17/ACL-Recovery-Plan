"use client";

import { Exercise } from "@/types/Exercise";
import { COLOR, FONT } from "../style/theme";

interface Props {
	exercise: Exercise;
	completed: boolean;
	onToggle: (id: number) => void;
}

function Pill({ children }: { children: React.ReactNode }) {
	return (
		<span
			className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs tabular-nums"
			style={{ backgroundColor: COLOR.mossSoft, color: COLOR.moss, fontFamily: FONT.mono }}
		>
			{children}
		</span>
	);
}

export default function ExerciseCard({ exercise, completed, onToggle }: Props) {
	// console.log(exercise.id, completed);

	return (
		<label
			className="flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors duration-150 hover:bg-[rgba(228,237,231,0.45)] last:border-b-0"
			style={{ borderBottom: `1px solid ${COLOR.line}` }}
		>
			{/* Custom worksheet-style checkbox */}
			<span className="relative shrink-0 mt-0.5">
				<input
					type="checkbox"
					checked={completed}
					onChange={() => onToggle(exercise.id)}
					className="sr-only peer"
				/>
				<span
					className="flex items-center justify-center w-5 h-5 rounded-[5px] transition-all duration-150"
					style={{
						border: `1.5px solid ${completed ? COLOR.moss : COLOR.line}`,
						backgroundColor: completed ? COLOR.moss : "transparent",
					}}
				>
					{completed && (
						<svg width="12" height="10" viewBox="0 0 12 10" fill="none">
							<path
								d="M1 5L4.5 8.5L11 1.5"
								stroke="white"
								strokeWidth={2}
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					)}
				</span>
			</span>

			<div className="flex-1 min-w-0">
				<h3
					className="text-sm font-medium"
					style={{
						fontFamily: FONT.body,
						color: completed ? COLOR.inkMuted : COLOR.ink,
						textDecoration: completed ? "line-through" : "none",
						textDecorationColor: COLOR.inkMuted,
					}}
				>
					{exercise.name}
				</h3>

				{(exercise.reps || exercise.sets || exercise.hold_seconds) && (
					<div className="flex flex-wrap gap-1.5 mt-1.5">
						{exercise.sets && <Pill>{exercise.sets} sets</Pill>}
						{exercise.reps && <Pill>{exercise.reps} reps</Pill>}
						{exercise.hold_seconds && <Pill>hold {exercise.hold_seconds}s</Pill>}
					</div>
				)}
			</div>
		</label>
	);
}