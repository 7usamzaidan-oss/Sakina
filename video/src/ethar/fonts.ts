import { loadFont } from "@remotion/google-fonts/Cairo";

const cairo = loadFont("normal", { weights: ["700", "900"], subsets: ["arabic", "latin"] });

export const fontFamily = `${cairo.fontFamily}, "Noto Color Emoji"`;
