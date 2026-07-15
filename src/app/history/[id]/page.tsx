"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
	getSessionById,
	SessionDetails
} from "@/services/sessionService";
import { COLOR, FONT } from "@/style/theme";

export default function SessionDetailsPage() {
	const params = useParams();
	const id = Number(params.id);
	const [data, setData] = useState<SessionDetails | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		loadSession();
	}, []);

	async function loadSession() {
		try {
			const result = await getSessionById(id);
			setData(result);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	if (loading) {
		return (
			<div
				className="min-h-screen p-6 flex items-center justify-center text-sm"
				style={{ backgroundColor: COLOR.paper, color: COLOR.inkMuted }}
			>
				Loading workout...
			</div>
		);
	}

	if (!data) {
		return (
			<div
				className="min-h-screen p-6 flex items-center justify-center text-sm"
				style={{ backgroundColor: COLOR.paper, color: COLOR.inkMuted }}
			>
				Session not found
			</div>
		);
	}

	const completed = data.exercises.filter((e) => e.completed === 1).length;
	const percentage = Math.round((completed / data.exercises.length) * 100);

	return (
		<main
			className="min-h-screen p-6 md:p-10"
			style={{ backgroundColor: COLOR.paper }}
		>
			<div className="max-w-4xl mx-auto space-y-6">
				<div
					className="rounded-2xl p-6 md:p-8"
					style={{
						backgroundColor: COLOR.surface,
						border: `1px solid ${COLOR.line}`,
						boxShadow: COLOR.shadow,
					}}
				>
					<p
						className="text-xs uppercase tracking-widest"
						style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
					>
						Recovery Session
					</p>
					<h1
						className="text-3xl font-bold mt-1 tracking-tight"
						style={{ color: COLOR.ink, fontFamily: FONT.display }}
					>
						Workout Details
					</h1>
					<p className="mt-2" style={{ color: COLOR.inkMuted }}>
						{data.session.session_date}
					</p>
				</div>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<StatCard title="Completion" value={`${percentage}%`} />
					<StatCard title="Pain" value={`${data.session.pain_level ?? "-"} /10`} />
					<StatCard title="Swelling" value={`${data.session.swelling_level ?? "-"} /10`} />
					<StatCard title="Flexion" value={`${data.session.flexion_degree ?? "-"}°`} />
				</div>

				<div
					className="rounded-2xl p-6 md:p-8"
					style={{
						backgroundColor: COLOR.surface,
						border: `1px solid ${COLOR.line}`,
						boxShadow: COLOR.shadow,
					}}
				>
					<h2
						className="text-xl font-bold mb-5"
						style={{ color: COLOR.ink, fontFamily: FONT.display }}
					>
						Exercises
					</h2>

					<div className="space-y-3">
						{data.exercises.map((exercise) => (
							<div
								key={exercise.id}
								className="flex items-center justify-between rounded-xl p-4 border transition-colors duration-150"
								style={{
									backgroundColor: exercise.completed ? COLOR.mossSoft : COLOR.ochreSoft,
									borderColor: exercise.completed ? COLOR.moss : COLOR.ochre,
								}}
							>
								<div>
									<h3
										className="font-semibold"
										style={{ color: COLOR.ink, fontFamily: FONT.body }}
									>
										{exercise.name}
									</h3>
									<p
										className="text-sm mt-0.5 tabular-nums"
										style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
									>
										{exercise.completed_sets} sets · {exercise.completed_reps} reps
									</p>
								</div>

								<span
									className="flex items-center justify-center w-6 h-6 rounded-[5px] shrink-0"
									style={{
										backgroundColor: exercise.completed ? COLOR.moss : "transparent",
										border: `1.5px solid ${exercise.completed ? COLOR.moss : COLOR.ochre}`,
									}}
								>
									{exercise.completed ? (
										<svg width="12" height="10" viewBox="0 0 12 10" fill="none">
											<path
												d="M1 5L4.5 8.5L11 1.5"
												stroke="white"
												strokeWidth={2}
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									) : (
										<svg width="10" height="10" viewBox="0 0 10 10" fill="none">
											<path
												d="M2 2L8 8M8 2L2 8"
												stroke={COLOR.ochre}
												strokeWidth={1.75}
												strokeLinecap="round"
											/>
										</svg>
									)}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</main>
	);
}

function StatCard({ title, value }: { title: string; value: string }) {
	return (
		<div
			className="rounded-xl p-4"
			style={{
				backgroundColor: COLOR.surface,
				border: `1px solid ${COLOR.line}`,
				boxShadow: COLOR.shadow,
			}}
		>
			<p className="text-sm" style={{ color: COLOR.inkMuted, fontFamily: FONT.body }}>
				{title}
			</p>
			<p
				className="text-xl font-bold mt-1 tabular-nums"
				style={{ color: COLOR.ink, fontFamily: FONT.display }}
			>
				{value}
			</p>
		</div>
	);
}
