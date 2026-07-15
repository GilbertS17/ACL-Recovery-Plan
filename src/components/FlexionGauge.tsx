"use client";

import { COLOR, FONT } from "../style/theme";

interface Props {
	/** Current flexion angle in degrees, 0–150. */
	flexion: number;
	/** Extension deficit in degrees — 0 is full extension. */
	extension: number;
	/** The flexion angle you're working toward. */
	targetFlexion?: number;
}

const MAX_FLEXION = 150;
const TICKS = [0, 30, 60, 90, 120, 150];

// Semicircle geometry
const CX = 130;
const CY = 128;
const R = 104;
const ARC_LENGTH = Math.PI * R;

function angleForValue(value: number) {
	// 180deg = leftmost (0 flexion), 0deg = rightmost (max flexion)
	return 180 - (Math.min(Math.max(value, 0), MAX_FLEXION) / MAX_FLEXION) * 180;
}

function pointOnArc(value: number, radius: number) {
	const rad = (angleForValue(value) * Math.PI) / 180;
	return { x: CX + radius * Math.cos(rad), y: CY - radius * Math.sin(rad) };
}

export default function FlexionGauge({ flexion, extension, targetFlexion = 130 }: Props) {
	const progress = Math.min(Math.max(flexion, 0), MAX_FLEXION) / MAX_FLEXION;
	const dashOffset = ARC_LENGTH * (1 - progress);
	const targetPointOuter = pointOnArc(targetFlexion, R + 10);
	const targetPointInner = pointOnArc(targetFlexion, R - 10);

	return (
		<div
			className="rounded-2xl p-6 flex flex-col items-center"
			style={{ backgroundColor: COLOR.surface, border: `1px solid ${COLOR.line}`, boxShadow: COLOR.shadow }}
		>
			<div className="w-full flex items-center justify-between mb-1">
				<span
					className="text-xs uppercase tracking-[0.14em]"
					style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
				>
					Flexion
				</span>
				<span
					className="text-xs uppercase tracking-[0.14em]"
					style={{ color: COLOR.inkMuted, fontFamily: FONT.mono }}
				>
					Target {targetFlexion}°
				</span>
			</div>

			<svg viewBox="0 0 260 150" className="w-full max-w-[280px]" aria-hidden="true">
				{/* Track */}
				<path
					d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
					fill="none"
					stroke={COLOR.mossSoft}
					strokeWidth={14}
					strokeLinecap="round"
				/>
				{/* Progress */}
				<path
					d={`M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`}
					fill="none"
					stroke={COLOR.moss}
					strokeWidth={14}
					strokeLinecap="round"
					strokeDasharray={ARC_LENGTH}
					strokeDashoffset={dashOffset}
					style={{ transition: "stroke-dashoffset 300ms ease" }}
				/>
				{/* Target notch */}
				<line
					x1={targetPointInner.x}
					y1={targetPointInner.y}
					x2={targetPointOuter.x}
					y2={targetPointOuter.y}
					stroke={COLOR.ink}
					strokeWidth={2}
				/>
				{/* Tick labels */}
				{TICKS.map((t) => {
					const p = pointOnArc(t, R + 22);
					return (
						<text
							key={t}
							x={p.x}
							y={p.y}
							textAnchor="middle"
							dominantBaseline="middle"
							fontSize={10}
							fontFamily={FONT.mono}
							fill={COLOR.inkMuted}
						>
							{t}°
						</text>
					);
				})}
				{/* Needle */}
				{(() => {
					const tip = pointOnArc(flexion, R - 14);
					return (
						<line
							x1={CX}
							y1={CY}
							x2={tip.x}
							y2={tip.y}
							stroke={COLOR.ink}
							strokeWidth={2.5}
							strokeLinecap="round"
							style={{ transition: "all 300ms ease" }}
						/>
					);
				})()}
				<circle cx={CX} cy={CY} r={4} fill={COLOR.ink} />
			</svg>

			<div className="flex items-baseline gap-1 -mt-2">
				<span className="text-5xl font-semibold tabular-nums" style={{ color: COLOR.ink, fontFamily: FONT.display }}>
					{flexion}
				</span>
				<span className="text-xl" style={{ color: COLOR.inkMuted, fontFamily: FONT.display }}>
					°
				</span>
			</div>

			<div
				className="mt-3 pt-3 w-full flex items-center justify-center gap-1.5"
				style={{ borderTop: `1px solid ${COLOR.line}` }}
			>
				<span className="text-xs" style={{ color: COLOR.inkMuted, fontFamily: FONT.body }}>
					Extension deficit
				</span>
				<span
					className="text-sm font-semibold tabular-nums"
					style={{ color: extension > 0 ? COLOR.ochre : COLOR.moss, fontFamily: FONT.mono }}
				>
					{extension}°
				</span>
			</div>
		</div>
	);
}