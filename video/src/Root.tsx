import { Composition } from "remotion";
import { SakinaPromo } from "./SakinaPromo";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="SakinaPromo"
    component={SakinaPromo}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
  />
);
