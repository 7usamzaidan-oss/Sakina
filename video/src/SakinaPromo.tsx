import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Amiri";
import { colors } from "./theme";

const { fontFamily } = loadFont();

export const SakinaPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const titleY = interpolate(titleIn, [0, 1], [60, 0]);

  const ringScale = spring({ frame: frame - 10, fps, config: { damping: 18 } });

  const taglineOpacity = interpolate(frame, [45, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${colors.deepTeal}, ${colors.midnightNavy} 70%)`,
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          borderRadius: "50%",
          border: `4px solid ${colors.royalGold}`,
          boxShadow: `0 0 80px ${colors.royalGold}55`,
          transform: `scale(${ringScale})`,
        }}
      />
      <div
        style={{
          fontFamily,
          direction: "rtl",
          fontSize: 220,
          color: colors.white,
          transform: `translateY(${titleY}px)`,
          opacity: titleIn,
        }}
      >
        سَكِينَة
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 520,
          fontFamily: "sans-serif",
          fontSize: 56,
          letterSpacing: 18,
          color: colors.emerald,
          opacity: taglineOpacity,
        }}
      >
        SAKINA
      </div>
    </AbsoluteFill>
  );
};
