// src/components/SessionCard.tsx

import { Session } from "@/types/Session";
import Link from "next/link";
import { COLOR, FONT } from "@/style/theme";

interface Props {
	session: Session;
}

function formatDate(dateStr: string) {
	const date = new Date(dateStr);

	if (Number.isNaN(date.getTime())) return dateStr;

	return date.toLocaleDateString("en-US", {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric",
	});
}

function Metric({
	label,
	value,
	unit,
}: {
	label: string;
	value: number | null | undefined;
	unit?: string;
}) {
	return (
		<div
			className="rounded-xl p-4"
			style={{ backgroundColor: COLOR.mossSoft }}
		>
			<p
				className="text-xs uppercase tracking-wide"
				style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
			>
				{label}
			</p>

			<p
				className="mt-1 text-xl font-semibold tabular-nums"
				style={{ color: COLOR.ink, fontFamily: FONT.display }}
			>
				{value ?? "—"}
				{value !== null && value !== undefined && unit && (
					<span className="text-sm ml-1" style={{ color: COLOR.inkMuted }}>
						{unit}
					</span>
				)}
			</p>
		</div>
	);
}


export default function SessionCard({ session }: Props) {

	const completion =
		session.total_exercises > 0
			? Math.round(
				(session.completed_exercises /
					session.total_exercises) *
				100
			)
			: 0;


	return (
		<Link href={`/history/${session.id}`} className="block transition-transform duration-150 hover:scale-[1.005]">

			<section
				className="rounded-2xl p-6 md:p-8 space-y-6 transition-shadow duration-150 hover:shadow-md"
				style={{
					backgroundColor: COLOR.surface,
					border: `1px solid ${COLOR.line}`,
					boxShadow: COLOR.shadow,
				}}
			>

				{/* Header */}
				<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

					<div>
						<p
							className="text-xs uppercase tracking-widest"
							style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
						>
							Recovery Session
						</p>

						<h2
							className="text-2xl font-bold mt-1 tracking-tight"
							style={{ color: COLOR.ink, fontFamily: FONT.display }}
						>
							{formatDate(session.session_date)}
						</h2>
					</div>


					<div
						className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold"
						style={{
							backgroundColor: COLOR.mossSoft,
							color: COLOR.moss,
							fontFamily: FONT.body,
						}}
					>
						{completion}% complete
					</div>

				</div>



				{/* Completion */}
				<div>

					<div className="flex justify-between mb-2">

						<span className="text-sm" style={{ color: COLOR.inkMuted }}>
							Exercises completed
						</span>

						<span
							className="text-sm font-semibold tabular-nums"
							style={{ color: COLOR.ink, fontFamily: FONT.mono }}
						>
							{session.completed_exercises} / {session.total_exercises}
						</span>

					</div>


					<div
						className="h-2.5 rounded-full overflow-hidden"
						style={{ backgroundColor: COLOR.mossSoft }}
					>

						<div
							className="h-full rounded-full transition-all duration-300"
							style={{
								width: `${completion}%`,
								backgroundColor: COLOR.moss,
							}}
						/>

					</div>

				</div>




				{/* Recovery metrics */}

				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">

					<Metric
						label="Pain"
						value={session.pain_level}
						unit="/10"
					/>

					<Metric
						label="Swelling"
						value={session.swelling_level}
						unit="/3"
					/>

					<Metric
						label="Flexion"
						value={session.flexion_degree}
						unit="°"
					/>

					<Metric
						label="Extension"
						value={session.extension_degree}
						unit="°"
					/>

				</div>



				{/* Notes */}

				{session.notes && (

					<div
						className="rounded-xl border p-4"
						style={{
							borderColor: COLOR.line,
							backgroundColor: COLOR.paper,
						}}
					>

						<p
							className="text-xs uppercase tracking-wide mb-2"
							style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
						>
							Notes
						</p>

						<p className="text-sm leading-relaxed" style={{ color: COLOR.ink }}>
							{session.notes}
						</p>

					</div>

				)}

			</section>
		</Link>

	);
}
