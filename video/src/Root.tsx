import { Composition } from "remotion";
import { SakinaPromo } from "./SakinaPromo";
import { ETHAR_DURATION, EtharPromo } from "./ethar/EtharPromo";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="SakinaPromo"
      component={SakinaPromo}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="EtharMonaLisa"
      component={EtharPromo}
      durationInFrames={ETHAR_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
