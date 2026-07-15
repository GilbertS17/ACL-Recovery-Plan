"use client";

import { COLOR, FONT } from "../style/theme";

export interface VitalsState {
	pain_level: number;
	swelling_level: number;
	flexion_degree: number;
	extension_degree: number;
	notes: string;
}

interface Props {
	vitals: VitalsState;
	onChange: (vitals: VitalsState) => void;
}

const SWELLING_LABELS = ["None", "Mild", "Moderate", "Severe"];

function Slider({
	label,
	value,
	max,
	onChange,
	accent = COLOR.moss,
	unit = "",
}: {
	label: string;
	value: number;
	max: number;
	onChange: (v: number) => void;
	accent?: string;
	unit?: string;
}) {
	return (
		<div>
			<div className="flex items-baseline justify-between mb-1.5">
				<span className="text-sm" style={{ color: COLOR.ink, fontFamily: FONT.body }}>
					{label}
				</span>
				<span
					className="text-sm font-semibold tabular-nums"
					style={{ color: accent, fontFamily: FONT.mono }}
				>
					{value}
					{unit}
				</span>
			</div>
			<input
				type="range"
				min={0}
				max={max}
				value={value}
				onChange={(e) => onChange(Number(e.target.value))}
				className="w-full accent-current"
				style={{ color: accent }}
			/>
		</div>
	);
}

export default function SessionVitals({ vitals, onChange }: Props) {
	function set<K extends keyof VitalsState>(key: K, value: VitalsState[K]) {
		onChange({ ...vitals, [key]: value });
	}

	return (
		<div
			className="rounded-2xl p-6 flex flex-col gap-5"
			style={{ backgroundColor: COLOR.surface, border: `1px solid ${COLOR.line}`, boxShadow: COLOR.shadow }}
		>
			<span
				className="text-xs uppercase tracking-[0.14em]"
				style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
			>
				Today&rsquo;s Check-In
			</span>

			<Slider
				label="Pain level"
				value={vitals.pain_level}
				max={10}
				accent={vitals.pain_level >= 6 ? COLOR.ochre : COLOR.moss}
				onChange={(v) => set("pain_level", v)}
			/>

			<div>
				<div className="flex items-baseline justify-between mb-1.5">
					<span className="text-sm" style={{ color: COLOR.ink, fontFamily: FONT.body }}>
						Swelling
					</span>
					<span
						className="text-sm font-semibold"
						style={{
							color: vitals.swelling_level >= 2 ? COLOR.ochre : COLOR.moss,
							fontFamily: FONT.mono,
						}}
					>
						{SWELLING_LABELS[vitals.swelling_level]}
					</span>
				</div>
				<div className="flex gap-2">
					{SWELLING_LABELS.map((lbl, i) => (
						<button
							key={lbl}
							type="button"
							onClick={() => set("swelling_level", i)}
							className="flex-1 h-9 rounded-xl text-xs font-medium transition-all duration-150 active:scale-[0.98]"
							style={{
								fontFamily: FONT.body,
								backgroundColor: i === vitals.swelling_level ? COLOR.moss : COLOR.mossSoft,
								color: i === vitals.swelling_level ? "#fff" : COLOR.inkMuted,
							}}
						>
							{lbl}
						</button>
					))}
				</div>
			</div>

			<Slider
				label="Flexion (bend)"
				value={vitals.flexion_degree}
				max={150}
				unit="°"
				onChange={(v) => set("flexion_degree", v)}
			/>

			<Slider
				label="Extension deficit"
				value={vitals.extension_degree}
				max={20}
				unit="°"
				accent={vitals.extension_degree > 0 ? COLOR.ochre : COLOR.moss}
				onChange={(v) => set("extension_degree", v)}
			/>

			<div>
				<label
					className="block text-sm mb-1.5"
					style={{ color: COLOR.ink, fontFamily: FONT.body }}
				>
					Notes
				</label>
				<textarea
					value={vitals.notes}
					onChange={(e) => set("notes", e.target.value)}
					placeholder="How did today feel?"
					rows={2}
					className="w-full rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none transition-shadow duration-150 focus:shadow-[0_0_0_3px_rgba(62,107,82,0.15)]"
					style={{
						fontFamily: FONT.body,
						border: `1px solid ${COLOR.line}`,
						color: COLOR.ink,
						backgroundColor: COLOR.paper,
					}}
				/>
			</div>
		</div>
	);
}