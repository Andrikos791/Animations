import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const OUTLINE = "#23123d";

const BowingGuard: React.FC<{
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  tieColor: string;
  hasHat?: boolean;
  hasGlasses?: boolean;
  hasMustache?: boolean;
  bobOffset?: number;
  frame: number;
}> = ({
  x,
  y,
  scale,
  flip = false,
  tieColor,
  hasHat = false,
  hasGlasses = false,
  hasMustache = false,
  bobOffset = 0,
  frame,
}) => {
  const bob = Math.sin(frame * 0.14 + bobOffset) * 3;
  return (
    <g
      transform={`translate(${x}, ${y + bob}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      {/* Shadow */}
      <ellipse cx="0" cy="215" rx="68" ry="16" fill="rgba(16,8,30,0.45)" />
      {/* Legs */}
      <rect x="-42" y="105" width="32" height="105" rx="14" fill="#1b182c" stroke={OUTLINE} strokeWidth="6" />
      <rect x="10" y="105" width="32" height="105" rx="14" fill="#1b182c" stroke={OUTLINE} strokeWidth="6" />
      {/* Shoes */}
      <ellipse cx="-26" cy="210" rx="22" ry="11" fill="#120e1e" stroke={OUTLINE} strokeWidth="5" />
      <ellipse cx="26" cy="210" rx="22" ry="11" fill="#120e1e" stroke={OUTLINE} strokeWidth="5" />
      {/* Torso leaning forward */}
      <g transform="rotate(14, 0, 100)">
        <rect x="-56" y="-12" width="112" height="128" rx="34" fill="#232038" stroke={OUTLINE} strokeWidth="7" />
        {/* Shirt V & Tie */}
        <polygon points="-24,-10 24,-10 0,58" fill="#f7f5ff" stroke={OUTLINE} strokeWidth="5" />
        <polygon points="-7,4 7,4 12,56 0,72 -12,56" fill={tieColor} stroke={OUTLINE} strokeWidth="4" />
        {/* Arms */}
        <rect x="-66" y="10" width="26" height="92" rx="13" fill="#232038" stroke={OUTLINE} strokeWidth="6" />
        <rect x="40" y="10" width="26" height="92" rx="13" fill="#232038" stroke={OUTLINE} strokeWidth="6" />
        {/* Big Hands */}
        <circle cx="-53" cy="108" r="15" fill="#f5f3ff" stroke={OUTLINE} strokeWidth="5" />
        <circle cx="53" cy="108" r="15" fill="#f5f3ff" stroke={OUTLINE} strokeWidth="5" />
        {/* Head */}
        <circle cx="6" cy="-58" r="56" fill="#faf8ff" stroke={OUTLINE} strokeWidth="7" />
        {/* Hair */}
        <path
          d="M -48 -72 C -40 -122, 52 -122, 60 -70 C 40 -84, -22 -84, -48 -72 Z"
          fill="#261b33"
          stroke={OUTLINE}
          strokeWidth="5"
        />
        {hasHat && (
          <g transform="translate(4,-102)">
            <ellipse cx="0" cy="18" rx="70" ry="14" fill="#1e172a" stroke={OUTLINE} strokeWidth="6" />
            <path d="M -44 14 L -32 -28 Q 0 -38 32 -28 L 44 14 Z" fill="#241c33" stroke={OUTLINE} strokeWidth="6" />
            <rect x="-38" y="0" width="76" height="10" fill={tieColor} />
          </g>
        )}
        {/* Eyes */}
        {hasGlasses ? (
          <g>
            <rect x="-26" y="-66" width="26" height="18" rx="5" fill="#151020" stroke={OUTLINE} strokeWidth="4" />
            <rect x="12" y="-66" width="26" height="18" rx="5" fill="#151020" stroke={OUTLINE} strokeWidth="4" />
            <line x1="0" y1="-58" x2="12" y2="-58" stroke={OUTLINE} strokeWidth="4" />
          </g>
        ) : (
          <g>
            <path d="M -22 -56 Q -10 -48 2 -56" fill="none" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
            <path d="M 16 -56 Q 28 -48 40 -56" fill="none" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
        {/* Eyebrows */}
        <line x1="-26" y1="-74" x2="-2" y2="-70" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" />
        <line x1="14" y1="-70" x2="38" y2="-74" stroke={OUTLINE} strokeWidth="6" strokeLinecap="round" />
        {/* Mustache / Mouth */}
        {hasMustache ? (
          <path d="M -8 -36 Q 8 -46 24 -36 Q 8 -30 -8 -36 Z" fill="#2e2138" stroke={OUTLINE} strokeWidth="3" />
        ) : (
          <line x1="-2" y1="-34" x2="20" y2="-34" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

const MainCharacter: React.FC<{ frame: number }> = ({ frame }) => {
  const walkBob = Math.sin(frame * 0.25) * 8;
  const blink = frame % 72 > 68 ? 0.15 : 1;
  const sweatY = (frame % 48) * 0.35;

  return (
    <g transform={`translate(960, ${690 + walkBob})`}>
      {/* Warm rim glow */}
      <ellipse cx="0" cy="40" rx="135" ry="215" fill="rgba(255,215,120,0.16)" />
      {/* Shadow */}
      <ellipse cx="0" cy="252" rx="92" ry="22" fill="rgba(16,8,30,0.48)" />
      {/* Legs */}
      <rect x="-48" y="130" width="38" height="118" rx="16" fill="#231c35" stroke={OUTLINE} strokeWidth="8" />
      <rect x="10" y="130" width="38" height="118" rx="16" fill="#231c35" stroke={OUTLINE} strokeWidth="8" />
      {/* Shoes */}
      <ellipse cx="-29" cy="250" rx="28" ry="13" fill="#181228" stroke={OUTLINE} strokeWidth="7" />
      <ellipse cx="29" cy="250" rx="28" ry="13" fill="#181228" stroke={OUTLINE} strokeWidth="7" />
      {/* Blue shirt torso */}
      <rect x="-68" y="-22" width="136" height="162" rx="44" fill="#2979d6" stroke={OUTLINE} strokeWidth="8" />
      {/* Yellow apron */}
      <path d="M -46 -12 L 46 -12 L 62 146 L -62 146 Z" fill="#ffb82e" stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round" />
      <rect x="-26" y="64" width="52" height="44" rx="10" fill="#f09d12" stroke={OUTLINE} strokeWidth="6" />
      {/* Arms holding tray */}
      <rect x="-98" y="-4" width="36" height="106" rx="18" fill="#2979d6" stroke={OUTLINE} strokeWidth="8" transform="rotate(24, -80, 10)" />
      <rect x="62" y="-4" width="36" height="106" rx="18" fill="#2979d6" stroke={OUTLINE} strokeWidth="8" transform="rotate(-24, 80, 10)" />
      {/* Silver tray */}
      <ellipse cx="0" cy="48" rx="126" ry="24" fill="#d9dff0" stroke={OUTLINE} strokeWidth="7" />
      <ellipse cx="0" cy="44" rx="106" ry="16" fill="#f2f5ff" stroke={OUTLINE} strokeWidth="3" />
      {/* 3 Turkish tea glasses (çay) */}
      {[-62, 0, 62].map((tx, i) => (
        <g key={i} transform={`translate(${tx}, 42)`}>
          <ellipse cx="0" cy="0" rx="22" ry="7" fill="#eef1fc" stroke={OUTLINE} strokeWidth="4" />
          <path d="M -11 -4 C -15 -18, -6 -26, -12 -46 L 12 -46 C 6 -26, 15 -18, 11 -4 Z" fill="#d94420" stroke={OUTLINE} strokeWidth="4" />
          <path d="M -9 -36 L 9 -36 L 11 -45 L -11 -45 Z" fill="rgba(255,245,235,0.65)" />
        </g>
      ))}
      {/* Detailed hands gripping tray */}
      {[-98, 98].map((hx, i) => (
        <g key={i} transform={`translate(${hx}, 44)`}>
          <ellipse cx="0" cy="6" rx="20" ry="16" fill="#faf8ff" stroke={OUTLINE} strokeWidth="6" />
          <line x1="-8" y1="-2" x2="-8" y2="14" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <line x1="0" y1="-4" x2="0" y2="15" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="8" y2="14" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      {/* Head */}
      <circle cx="0" cy="-96" r="76" fill="#ffffff" stroke={OUTLINE} strokeWidth="9" />
      {/* Blush */}
      <ellipse cx="-42" cy="-76" rx="14" ry="7" fill="#ff9bb5" opacity="0.7" />
      <ellipse cx="42" cy="-76" rx="14" ry="7" fill="#ff9bb5" opacity="0.7" />
      {/* Eyes */}
      <g transform={`translate(0, -96) scale(1, ${blink})`}>
        <ellipse cx="-24" cy="0" rx="9" ry="13" fill={OUTLINE} />
        <ellipse cx="24" cy="0" rx="9" ry="13" fill={OUTLINE} />
        <circle cx="-27" cy="-4" r="3.5" fill="#ffffff" />
        <circle cx="21" cy="-4" r="3.5" fill="#ffffff" />
      </g>
      {/* Eyebrows (slightly smirk/confident) */}
      <line x1="-42" y1="-124" x2="-10" y2="-128" stroke={OUTLINE} strokeWidth="8" strokeLinecap="round" />
      <path d="M 10 -124 Q 26 -140 42 -128" fill="none" stroke={OUTLINE} strokeWidth="8" strokeLinecap="round" />
      {/* Smile */}
      <path d="M -18 -64 Q 0 -52 18 -66" fill="none" stroke={OUTLINE} strokeWidth="7" strokeLinecap="round" />
      {/* Sweat drop */}
      <path
        d={`M 68 ${-150 + sweatY} Q 80 ${-130 + sweatY} 68 ${-124 + sweatY} Q 56 ${-130 + sweatY} 68 ${-150 + sweatY} Z`}
        fill="#70d0ff"
        stroke={OUTLINE}
        strokeWidth="4"
      />
    </g>
  );
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const pan = interpolate(frame, [0, durationInFrames], [-42, 42]);
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#140b24", overflow: "hidden" }}>
      {/* 1. KATMAN: Uzak Arka Plan (0.3x yavaş paralaks) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 0.3}px) scale(${1.05 + (zoom - 1) * 0.3})`,
        }}
      >
        <Img
          src={staticFile("bg.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* 2. KATMAN: Boş Mekan (1.0x normal paralaks) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan}px) scale(${zoom})`,
        }}
      >
        <Img
          src={staticFile("room.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* 3. KATMAN: 2D Karakterler (1.2x hızlı paralaks) */}
      <AbsoluteFill
        style={{
          transform: `translateX(${pan * 1.2}px) scale(${1 + (zoom - 1) * 1.2})`,
        }}
      >
        <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
          {/* Arka korumalar */}
          <BowingGuard x={640} y={640} scale={0.58} tieColor="#2ca56a" bobOffset={0.6} frame={frame} />
          <BowingGuard x={1280} y={640} scale={0.58} flip tieColor="#e0a82e" bobOffset={1.2} frame={frame} />

          {/* Orta korumalar */}
          <BowingGuard x={510} y={690} scale={0.78} hasMustache tieColor="#d93b50" bobOffset={0.3} frame={frame} />
          <BowingGuard x={1410} y={690} scale={0.78} flip hasHat tieColor="#2985d6" bobOffset={0.9} frame={frame} />

          {/* Ön korumalar */}
          <BowingGuard x={335} y={745} scale={1.0} hasGlasses tieColor="#d93b50" bobOffset={0.0} frame={frame} />
          <BowingGuard x={1585} y={745} scale={1.0} flip hasHat hasMustache tieColor="#2ca56a" bobOffset={1.5} frame={frame} />

          {/* Ana karakter (çaycı / patron) */}
          <MainCharacter frame={frame} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
