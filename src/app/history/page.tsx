// src/app/history/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Session } from "@/types/Session";
import { getHistory } from "@/services/sessionService";
import SessionCard from "@/components/SessionCard";
import { COLOR, FONT } from "@/style/theme";

export default function HistoryPage() {
	const [sessions, setSessions] = useState<Session[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		loadHistory();
	}, []);

	async function loadHistory() {
		try {
			const data = await getHistory();
			setSessions(data);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	return (
		<main
			className="min-h-screen p-6 md:p-10"
			style={{ backgroundColor: COLOR.paper }}
		>
			<div className="max-w-4xl mx-auto space-y-8">
				<div>
					<h1
						className="text-2xl md:text-3xl font-bold tracking-tight"
						style={{ color: COLOR.ink, fontFamily: FONT.display }}
					>
						Workout History
					</h1>
					<p className="text-sm mt-1.5" style={{ color: COLOR.inkMuted }}>
						{sessions.length > 0
							? `${sessions.length} logged session${sessions.length === 1 ? "" : "s"}`
							: "Your session log"}
					</p>
				</div>

				{/* Column header — desktop only, mirrors the card grid */}
				{!loading && sessions.length > 0 && (
					<div
						className="hidden md:grid grid-cols-[140px_1fr_120px_170px_130px] gap-6 px-5 text-[11px] font-medium uppercase tracking-wider"
						style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
					>
						<span>Date</span>
						<span>Completion</span>
						<span>Exercises</span>
						<span>Pain</span>
						<span>Swelling</span>
					</div>
				)}

				<div className="flex flex-col gap-4">
					{loading ? (
						<div
							className="rounded-2xl px-5 py-10 text-center text-sm animate-pulse"
							style={{
								backgroundColor: COLOR.surface,
								border: `1px solid ${COLOR.line}`,
								boxShadow: COLOR.shadow,
								color: COLOR.inkMuted,
							}}
						>
							Loading history...
						</div>
					) : sessions.length === 0 ? (
						<div
							className="rounded-2xl px-5 py-10 text-center text-sm"
							style={{
								backgroundColor: COLOR.surface,
								border: `1px solid ${COLOR.line}`,
								boxShadow: COLOR.shadow,
								color: COLOR.inkMuted,
							}}
						>
							No workouts yet. Complete a session to see it here.
						</div>
					) : (
						sessions.map((session) => (
							<SessionCard key={session.id} session={session} />
						))
					)}
				</div>
			</div>
		</main>
	);
}
