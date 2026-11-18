import { Img, staticFile, useCurrentFrame } from "remotion";
import type { Product } from "./data";
import { fontFamily } from "./fonts";

type Props = {
  product: Product;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  zoom?: number;
  radius?: number;
};

/** Poster image with its price circle covered by an "order now" badge. */
export const Poster: React.FC<Props> = ({
  product,
  width,
  height,
  fit = "cover",
  zoom = 1,
  radius = 0,
}) => {
  const s =
    fit === "cover"
      ? Math.max(width / product.w, height / product.h)
      : Math.min(width / product.w, height / product.h);
  const iw = product.w * s;
  const ih = product.h * s;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        borderRadius: radius,
      }}
    >
      {fit === "contain" && (
        <Img
          src={staticFile(product.src)}
          style={{
            position: "absolute",
            inset: -60,
            width: width + 120,
            height: height + 120,
            objectFit: "cover",
            filter: "blur(30px) brightness(0.55)",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: (width - iw) / 2,
          top: (height - ih) / 2,
          width: iw,
          height: ih,
          transform: `scale(${zoom})`,
        }}
      >
        <Img src={staticFile(product.src)} style={{ width: iw, height: ih }} />
        {product.badge && (
          <PriceCover
            x={(product.badge.cx / 100) * iw}
            y={(product.badge.cy / 100) * ih}
            d={(product.badge.r / 100) * iw * 2 * 1.2}
          />
        )}
      </div>
    </div>
  );
};

const PriceCover: React.FC<{ x: number; y: number; d: number }> = ({ x, y, d }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin(frame / 4);
  return (
    <div
      style={{
        position: "absolute",
        left: x - d / 2,
        top: y - d / 2,
        width: d,
        height: d,
        borderRadius: "50%",
        background: "radial-gradient(circle at 35% 30%, #F0383E, #A10F1A 70%, #6E0710)",
        border: `${d * 0.055}px solid #F2C14E`,
        boxShadow: `0 0 ${d * 0.25}px rgba(242,193,78,0.7)`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${pulse}) rotate(-8deg)`,
        fontFamily,
        fontWeight: 900,
        lineHeight: 1.05,
        direction: "rtl",
      }}
    >
      <div style={{ color: "#FFFFFF", fontSize: d * 0.22 }}>اطلبه</div>
      <div style={{ color: "#F2C14E", fontSize: d * 0.26 }}>الآن</div>
    </div>
  );
};
