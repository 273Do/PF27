import type { ComponentProps } from "react";

import { EffectComposer, wrapEffect } from "@react-three/postprocessing";

import { DitheringEffect } from "@/lib/dithering-effect";

const Dithering = wrapEffect(DitheringEffect);

type Props = ComponentProps<typeof Dithering>;

export function PostProcessing(props: Props) {
  return (
    <EffectComposer>
      <Dithering {...props} />
    </EffectComposer>
  );
}
