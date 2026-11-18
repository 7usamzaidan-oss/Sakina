import {
  AbsoluteFill,
  Html5Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { families, rouletteOrder, type Product } from "./data";
import { fontFamily } from "./fonts";
import { Poster } from "./Poster";

// Timeline (30 fps, 45 s)
const HOOK = 90;
const ROULETTE_END = 450;
const SHOT = 63;
const shots = families.flatMap((f, fi) => f.items.map((product) => ({ product, fi })));
const SHOWCASE_END = ROULETTE_END + shots.length * SHOT;
export const ETHAR_DURATION = 1350;

const GOLD = "#F2C14E";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const sfx = (name: string, from: number, volume = 1, key?: string) => (
  <Sequence key={key ?? `${name}-${from}`} from={from} durationInFrames={45} layout="none">
    <Html5Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);

// Roulette schedule: fast constant flashes, then a slow-down that lands on
// the first showcase product.
const rouletteSwitches = (() => {
  const durs = [...Array<number>(60).fill(5), 6, 7, 8, 10, 12, 17];
  const offset = (rouletteOrder.length - ((durs.length - 1) % rouletteOrder.length)) % rouletteOrder.length;
  let at = HOOK;
  return durs.map((dur, i) => {
    const s = { from: at, dur, product: rouletteOrder[(i + offset) % rouletteOrder.length] };
    at += dur;
    return s;
  });
})();

export const EtharPromo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0B0503", fontFamily, direction: "rtl" }}>
    <Sequence durationInFrames={HOOK}>
      <Hook />
    </Sequence>
    <Sequence from={HOOK} durationInFrames={ROULETTE_END - HOOK}>
      <Roulette />
    </Sequence>
    <Sequence from={ROULETTE_END} durationInFrames={SHOWCASE_END - ROULETTE_END}>
      <Showcase />
    </Sequence>
    <Sequence from={SHOWCASE_END}>
      <Outro />
    </Sequence>

    {/* Sound effects */}
    {sfx("boom", 3)}
    {sfx("pop", 14)}
    {sfx("pop", 30)}
    {sfx("pop", 42)}
    {rouletteSwitches.map((s) => sfx("tick", s.from, 0.6))}
    {shots.map((_, i) => sfx("whoosh", ROULETTE_END + i * SHOT, 0.7))}
    {sfx("boom", SHOWCASE_END)}
    {sfx("pop", SHOWCASE_END + 25)}
    {sfx("ding", SHOWCASE_END + 55)}
    {sfx("pop", SHOWCASE_END + 75)}
  </AbsoluteFill>
);

/* ---------- 0–3 s: hook ---------- */

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = rouletteOrder[Math.floor(frame / 4) % rouletteOrder.length];
  const pop = (start: number) => spring({ frame: frame - start, fps, config: { damping: 9, stiffness: 160 } });
  const flash = interpolate(frame, [0, 8], [1, 0], clamp);
  const out = interpolate(frame, [80, 90], [1, 1.25], clamp);
  const outOpacity = interpolate(frame, [82, 90], [1, 0], clamp);

  return (
    <AbsoluteFill>
      <BlurredBg product={bg} brightness={0.4} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          transform: `scale(${out})`,
          opacity: outOpacity,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 150,
            fontWeight: 900,
            color: "#fff",
            transform: `scale(${pop(4)})`,
            textShadow: "0 10px 40px rgba(0,0,0,0.7)",
          }}
        >
          وقّف الفيديو
        </div>
        <div
          style={{
            fontSize: 190,
            transform: `scale(${pop(14)}) translateY(${Math.sin(frame / 3) * 14}px)`,
          }}
        >
          🫵
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, color: "#fff", transform: `scale(${pop(30)})` }}>
          واللي يطلعلك
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#2A0F08",
            background: GOLD,
            padding: "0 40px 10px",
            whiteSpace: "nowrap",
            borderRadius: 30,
            transform: `scale(${pop(42)}) rotate(-2deg)`,
          }}
        >
          هو نصيبك اليوم 😋
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ---------- 3–15 s: "stop the video" roulette ---------- */

const Roulette: React.FC = () => {
  const frame = useCurrentFrame() + HOOK;
  const idx = rouletteSwitches.findIndex((s) => frame >= s.from && frame < s.from + s.dur);
  const cur = rouletteSwitches[idx === -1 ? rouletteSwitches.length - 1 : idx];
  const since = frame - cur.from;
  const slowing = frame >= 390;
  const flash = interpolate(since, [0, 3], [0.18, 0], clamp);
  const pillScale = 1 + interpolate(since, [0, 4], [0.12, 0], clamp);
  const wide = cur.product.w > cur.product.h;

  return (
    <AbsoluteFill>
      <Poster product={cur.product} width={1080} height={1920} fit={wide ? "contain" : "cover"} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 70 }}>
        <div
          style={{
            fontSize: slowing ? 56 : 70,
            whiteSpace: "nowrap",
            fontWeight: 900,
            color: slowing ? "#2A0F08" : "#fff",
            background: slowing ? GOLD : "rgba(200,16,46,0.92)",
            border: `5px solid ${GOLD}`,
            padding: "0 46px 8px",
            borderRadius: 999,
            transform: `scale(${pillScale})`,
            boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          {slowing ? "ما لحقت؟ شوفهم واحد واحد 👇" : "✋ وقّف الآن!"}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 15–38 s: product showcase by family ---------- */

const Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const shotIdx = Math.min(shots.length - 1, Math.floor(frame / SHOT));
  const famIdx = shots[shotIdx].fi;
  const famStart = shots.findIndex((s) => s.fi === famIdx) * SHOT;

  return (
    <AbsoluteFill>
      {shots.map((s, i) => (
        <Sequence key={`bg-${i}`} from={i * SHOT} durationInFrames={SHOT + 10}>
          <FadeIn frames={10}>
            <BlurredBg product={s.product} brightness={0.5} />
          </FadeIn>
        </Sequence>
      ))}
      {shots.map((s, i) => (
        <Sequence key={`card-${i}`} from={i * SHOT} durationInFrames={SHOT}>
          <Card product={s.product} />
        </Sequence>
      ))}
      <FamilyChip key={famIdx} title={families[famIdx].title} start={famStart} />
      <Dots count={shots.length} active={shotIdx} />
    </AbsoluteFill>
  );
};

const Card: React.FC<{ product: Product }> = ({ product }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const exit = interpolate(frame, [SHOT - 8, SHOT], [0, 1], clamp);
  const x = -(1 - enter) * 1150 + exit * 1150;
  const rot = -(1 - enter) * 8 + exit * 8;
  const zoom = interpolate(frame, [0, SHOT], [1, 1.1]);
  const wide = product.w > product.h;
  const w = wide ? 1000 : 860;
  const h = Math.round((w * product.h) / product.w);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 60 }}>
      <div
        style={{
          transform: `translateX(${x}px) rotate(${rot}deg)`,
          borderRadius: 40,
          border: `4px solid ${GOLD}`,
          boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(242,193,78,0.25)",
          overflow: "hidden",
        }}
      >
        <Poster product={product} width={w} height={h} zoom={zoom} />
      </div>
    </AbsoluteFill>
  );
};

const FamilyChip: React.FC<{ title: string; start: number }> = ({ title, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - start, fps, config: { damping: 11, stiffness: 140 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 70 }}>
      <div
        style={{
          fontSize: 66,
          fontWeight: 900,
          color: "#2A0F08",
          background: "#FFF4D6",
          border: `5px solid ${GOLD}`,
          borderRadius: 999,
          padding: "0 44px 8px",
          transform: `scale(${s}) rotate(${(1 - s) * -10}deg)`,
          boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};

const Dots: React.FC<{ count: number; active: number }> = ({ count, active }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46 }}>
    <div style={{ display: "flex", gap: 14, direction: "ltr" }}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            width: i === active ? 46 : 16,
            height: 16,
            borderRadius: 8,
            background: i === active ? GOLD : "rgba(255,255,255,0.45)",
          }}
        />
      ))}
    </div>
  </AbsoluteFill>
);

/* ---------- 38–45 s: brand outro, loops back to the hook ---------- */

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (start: number, damping = 10) =>
    spring({ frame: frame - start, fps, config: { damping, stiffness: 150 } });
  const rays = frame * 0.6;
  const flash = interpolate(frame, [192, 207], [0, 1], clamp);
  const arrow = Math.abs(Math.sin(frame / 5)) * 22;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #4A1A0C, #1A0805 65%, #0B0503)",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          background: `repeating-conic-gradient(from ${rays}deg at 50% 32%, rgba(242,193,78,0.10) 0deg 8deg, transparent 8deg 20deg)`,
        }}
      />
      <div
        style={{
          marginTop: 230,
          background: "#FFF8EA",
          borderRadius: 48,
          padding: "40px 70px",
          border: `6px solid ${GOLD}`,
          boxShadow: "0 0 90px rgba(242,193,78,0.45)",
          transform: `scale(${pop(0, 8)})`,
        }}
      >
        <Img src={staticFile("ethar/logo-monalisa.png")} style={{ width: 520 }} />
      </div>
      <div
        style={{
          marginTop: 50,
          opacity: interpolate(frame, [25, 35], [0, 1], clamp),
          transform: `translateY(${(1 - pop(25, 14)) * 120}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div style={{ color: "#FFF4D6", fontSize: 48, fontWeight: 700 }}>توزيع</div>
        <Img src={staticFile("ethar/logo-ethar.png")} style={{ width: 760 }} />
      </div>
      <div
        style={{
          marginTop: 110,
          color: "#fff",
          fontSize: 130,
          fontWeight: 900,
          transform: `scale(${pop(55)})`,
          textShadow: "0 10px 40px rgba(0,0,0,0.7)",
        }}
      >
        شن طلعلك؟ 🤔
      </div>
      <div
        style={{
          marginTop: 20,
          fontSize: 76,
          fontWeight: 900,
          color: "#2A0F08",
          background: GOLD,
          borderRadius: 999,
          padding: "0 50px 10px",
          transform: `scale(${pop(75)})`,
        }}
      >
        اكتبها في التعليقات
      </div>
      <div
        style={{
          fontSize: 110,
          marginTop: 10,
          transform: `scale(${pop(80)}) translateY(${arrow}px)`,
        }}
      >
        👇
      </div>
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ---------- helpers ---------- */

const BlurredBg: React.FC<{ product: Product; brightness: number }> = ({ product, brightness }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img
      src={staticFile(product.src)}
      style={{
        position: "absolute",
        inset: -80,
        width: 1240,
        height: 2080,
        objectFit: "cover",
        filter: `blur(40px) brightness(${brightness}) saturate(1.3)`,
      }}
    />
  </AbsoluteFill>
);

const FadeIn: React.FC<{ frames: number; children: React.ReactNode }> = ({ frames, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, frames], [0, 1], clamp) }}>
      {children}
    </AbsoluteFill>
  );
};

