"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

/**
 * A handloom at work, drawn in SVG: the shuttle carries the weft across the warp, the reed beats each
 * thread into place, and a Kanchipuram-style cloth (gold borders, zari stripes, small motifs) grows
 * row by row, then the loop restarts. Everything is SVG/SMIL — no video, no extra download.
 * With "reduce motion" switched on in the visitor's system, a finished still is shown instead.
 */

// Canvas and timing
const W = 320;
const H = 569;
const T = 18; // seconds per full loop
const START = 0.8; // first pick begins
const PICK = 1.1; // time per row
const TRAVEL = 0.8; // shuttle crossing time within a pick
const ROWS = 14;
const ROW_H = 14;

// Warp (the vertical threads)
const WARP_L = 62;
const WARP_W = 196;
const WARP_R = WARP_L + WARP_W;
const WARP_TOP = 114;
const CLOTH_BEAM_Y = 486;
const THREADS = 25;

const GOLD = "#D8B565";
const WOOD_DARK = "#4A2D18";
const WOOD = "#6E4627";
const CREAM = "#F3E6CF";

const f = (n: number) => String(Math.round(n * 10000) / 10000);
const at = (sec: number) => f(sec / T);
const pickStart = (k: number) => START + k * PICK;
const rowTop = (k: number) => CLOTH_BEAM_Y - (k + 1) * ROW_H;
const rowMid = (k: number) => rowTop(k) + ROW_H / 2;
const leftToRight = (k: number) => k % 2 === 0;

/** SMIL needs matching keyTimes ("0;…;1") and values lists. */
function track(first: string, points: [number, string][], last: string) {
  return {
    keyTimes: ["0", ...points.map(([s]) => at(s)), "1"].join(";"),
    values: [first, ...points.map(([, v]) => v), last].join(";"),
  };
}

const threadX = (i: number) => WARP_L + (i * WARP_W) / (THREADS - 1);

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(q.matches);
    const on = () => setReduced(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function LoomAnimation({ badge, caption, className }: { badge: string; caption: string; className?: string }) {
  const reduced = useReducedMotion();
  const animated = !reduced;
  const picks = Array.from({ length: ROWS }, (_, k) => k);

  // Shuttle path: crosses each row in turn, rising one row between picks.
  const shuttlePts: [number, string][] = picks.flatMap((k): [number, string][] => {
    const [from, to] = leftToRight(k) ? [50, 270] : [270, 50];
    return [
      [pickStart(k), `${from},${rowMid(k)}`],
      [pickStart(k) + TRAVEL, `${to},${rowMid(k)}`],
    ];
  });
  const lastEnd = leftToRight(ROWS - 1) ? 270 : 50;
  const shuttle = track(`50,${rowMid(0)}`, shuttlePts, `${lastEnd},${rowMid(ROWS - 1)}`);

  // Reed: rides just above the row being woven and beats it down after the shuttle passes.
  const reedPts: [number, string][] = picks.flatMap((k): [number, string][] => [
    [pickStart(k), `0,${rowMid(k) - 17}`],
    [pickStart(k) + TRAVEL, `0,${rowMid(k) - 17}`],
    [pickStart(k) + TRAVEL + 0.15, `0,${rowMid(k) - 8}`],
  ]);
  const reed = track(`0,${rowMid(0) - 17}`, reedPts, `0,${rowMid(ROWS - 1) - 8}`);

  // Shed: alternate warp threads / heddle frames rise and fall once per pick.
  const wave = (amp: number, axis: "x" | "y") =>
    track(
      "0,0",
      picks.flatMap((k): [number, string][] => [
        [pickStart(k) + 0.05, "0,0"],
        [pickStart(k) + 0.4, axis === "x" ? `${amp},0` : `0,${amp}`],
        [pickStart(k) + TRAVEL, "0,0"],
      ]),
      "0,0",
    );
  const shedX = wave(1.6, "x");
  const heddleUp = wave(-5, "y");
  const heddleDown = wave(5, "y");

  // Whole scene fades in at the start of the loop and out at the end, so the restart is smooth.
  const fade = track("0", [[0.35, "1"], [T - 1.1, "1"]], "0");

  const fadeAnim = animated ? (
    <animate attributeName="opacity" keyTimes={fade.keyTimes} values={fade.values} dur={`${T}s`} repeatCount="indefinite" />
  ) : null;

  return (
    <div
      className={cn("relative aspect-[9/16] overflow-hidden rounded-[22px] bg-[#3B1218] shadow-2xl", className)}
      role="img"
      aria-label="A handloom weaving a Kanchipuram silk saree: the shuttle crosses the warp threads and the gold-bordered cloth grows row by row"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="loomBg" cx="50%" cy="46%" r="75%">
            <stop offset="0" stopColor="#7B2A3A" />
            <stop offset="1" stopColor="#2E0E12" />
          </radialGradient>
          <linearGradient id="loomWood" x1="0" x2="1">
            <stop offset="0" stopColor={WOOD_DARK} />
            <stop offset="0.5" stopColor={WOOD} />
            <stop offset="1" stopColor={WOOD_DARK} />
          </linearGradient>
          <linearGradient id="loomShuttle" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#F2D98E" />
            <stop offset="1" stopColor="#B98B34" />
          </linearGradient>
          <pattern id="loomReed" width="8.17" height="10" patternUnits="userSpaceOnUse">
            <rect width="8.17" height="10" fill={WOOD} />
            <rect x="3.6" width="1" height="10" fill={WOOD_DARK} />
          </pattern>
          {picks.map((k) => {
            const sec = pickStart(k);
            const ltr = leftToRight(k);
            const wTrack = track("0", [[sec, "0"], [sec + TRAVEL, String(WARP_W)]], String(WARP_W));
            const xTrack = track(String(WARP_R), [[sec, String(WARP_R)], [sec + TRAVEL, String(WARP_L)]], String(WARP_L));
            return (
              <clipPath id={`loomRow${k}`} key={k}>
                <rect x={ltr ? WARP_L : animated ? WARP_R : WARP_L} y={rowTop(k)} width={animated ? 0 : WARP_W} height={ROW_H}>
                  {animated ? (
                    <>
                      <animate attributeName="width" keyTimes={wTrack.keyTimes} values={wTrack.values} dur={`${T}s`} repeatCount="indefinite" />
                      {!ltr ? <animate attributeName="x" keyTimes={xTrack.keyTimes} values={xTrack.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
                    </>
                  ) : null}
                </rect>
              </clipPath>
            );
          })}
        </defs>

        <rect width={W} height={H} fill="url(#loomBg)" />
        <rect y="522" width={W} height={H - 522} fill="#240A0E" />

        {/* Loom frame */}
        <rect x="30" y="92" width="18" height="432" rx="3" fill="url(#loomWood)" />
        <rect x="272" y="92" width="18" height="432" rx="3" fill="url(#loomWood)" />
        <rect x="22" y="92" width="276" height="22" rx="4" fill="url(#loomWood)" />
        <circle cx="26" cy="103" r="6" fill={GOLD} />
        <circle cx="294" cy="103" r="6" fill={GOLD} />
        <rect x="26" y="486" width="268" height="18" rx="9" fill="url(#loomWood)" />
        <rect x="18" y="518" width="44" height="8" rx="2" fill={WOOD_DARK} />
        <rect x="258" y="518" width="44" height="8" rx="2" fill={WOOD_DARK} />

        {/* Warp threads (behind the cloth) */}
        <g stroke={CREAM} strokeOpacity="0.6" strokeWidth="0.9">
          {Array.from({ length: THREADS }, (_, i) =>
            i % 2 === 0 ? <line key={i} x1={threadX(i)} x2={threadX(i)} y1={WARP_TOP} y2={CLOTH_BEAM_Y} /> : null,
          )}
          <g>
            {animated ? <animateTransform attributeName="transform" type="translate" keyTimes={shedX.keyTimes} values={shedX.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
            {Array.from({ length: THREADS }, (_, i) =>
              i % 2 === 1 ? <line key={i} x1={threadX(i)} x2={threadX(i)} y1={WARP_TOP} y2={CLOTH_BEAM_Y} /> : null,
            )}
          </g>
        </g>

        {/* Heddle frames lifting alternate threads */}
        <g>
          {animated ? <animateTransform attributeName="transform" type="translate" keyTimes={heddleUp.keyTimes} values={heddleUp.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
          <rect x="54" y="158" width="212" height="6" rx="3" fill={WOOD} />
        </g>
        <g>
          {animated ? <animateTransform attributeName="transform" type="translate" keyTimes={heddleDown.keyTimes} values={heddleDown.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
          <rect x="54" y="180" width="212" height="6" rx="3" fill={WOOD_DARK} />
        </g>

        {/* Cloth: rows appear as the shuttle passes, newest row nearest the reed */}
        <g>
          {fadeAnim}
          {picks.map((k) => {
            const y = rowTop(k);
            const zari = k % 5 === 4;
            return (
              <g key={k} clipPath={`url(#loomRow${k})`}>
                <rect x={WARP_L} y={y} width={WARP_W} height={ROW_H} fill={k % 2 === 0 ? "#A21C42" : "#8F1738"} />
                {zari ? <rect x={WARP_L + 14} y={y} width={WARP_W - 28} height={ROW_H} fill={GOLD} /> : null}
                <rect x={WARP_L} y={y} width="14" height={ROW_H} fill={GOLD} />
                <rect x={WARP_L + 5} y={y} width="3" height={ROW_H} fill="#8F1738" />
                <rect x={WARP_R - 14} y={y} width="14" height={ROW_H} fill={GOLD} />
                <rect x={WARP_R - 8} y={y} width="3" height={ROW_H} fill="#8F1738" />
                {!zari && k % 2 === 0
                  ? Array.from({ length: 6 }, (_, j) => (
                      <circle key={j} cx={WARP_L + 14 + ((WARP_W - 28) * (j + 0.5)) / 6} cy={y + ROW_H / 2} r="2" fill={GOLD} />
                    ))
                  : null}
                <line x1={WARP_L} x2={WARP_R} y1={y + ROW_H} y2={y + ROW_H} stroke="#000" strokeOpacity="0.18" />
              </g>
            );
          })}
          {/* warp texture over the finished cloth */}
          <g stroke="#000" strokeOpacity="0.14" strokeWidth="0.7">
            {Array.from({ length: THREADS }, (_, i) => (
              <line key={i} x1={threadX(i)} x2={threadX(i)} y1={rowTop(ROWS - 1)} y2={CLOTH_BEAM_Y} />
            ))}
          </g>
        </g>

        {/* Reed (beater) and shuttle */}
        <g>
          {fadeAnim}
          <g transform={animated ? undefined : `translate(0,${rowMid(ROWS - 1) - 8})`}>
            {animated ? <animateTransform attributeName="transform" type="translate" keyTimes={reed.keyTimes} values={reed.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
            <rect x="50" y="0" width="220" height="10" rx="2" fill="url(#loomReed)" stroke={WOOD_DARK} />
            <rect x="44" y="-2" width="8" height="14" rx="2" fill={GOLD} />
            <rect x="268" y="-2" width="8" height="14" rx="2" fill={GOLD} />
          </g>
          <g transform={animated ? undefined : `translate(160,${rowMid(ROWS - 1)})`}>
            {animated ? <animateTransform attributeName="transform" type="translate" keyTimes={shuttle.keyTimes} values={shuttle.values} dur={`${T}s`} repeatCount="indefinite" /> : null}
            <path d="M-20,0 Q-9,-7 17,-5 L25,0 L17,5 Q-9,7 -20,0Z" fill="url(#loomShuttle)" stroke="#7A5A1E" strokeWidth="0.8" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#8A6420" strokeWidth="1" />
          </g>
        </g>
      </svg>

      <span className="absolute left-3 top-3 flex gap-1.5">
        <Badge dark>{badge}</Badge>
      </span>
      <span className="absolute inset-x-4 bottom-8 text-center font-display text-lg font-semibold italic text-cream/95 drop-shadow">{caption}</span>
      <span className="zari-stripe absolute inset-x-0 bottom-0 h-2.5" />
    </div>
  );
}
