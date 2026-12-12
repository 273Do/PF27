import { Suspense, useEffect, useLayoutEffect, useState } from "react";

import { useTexture } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { PostProcessing } from "@/components/animations/3d/post-processing";

export type DitherImageDetail = {
  src: string;
  width: number;
  height: number;
};

export const DITHER_SHOW_EVENT = "dither:show";

function ImagePlane({ src }: { src: string }) {
  const texture = useTexture(src);
  const { width, height } = useThree((s) => s.viewport);

  useLayoutEffect(() => {
    texture.colorSpace = THREE.NoColorSpace;
    texture.needsUpdate = true;
  }, [texture]);

  return (
    <mesh scale={[width, height, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}

type Props = { className?: string };

export function DitherImage({ className }: Props) {
  const [image, setImage] = useState<DitherImageDetail | null>(null);

  useEffect(() => {
    const onShow = (e: Event) => setImage((e as CustomEvent<DitherImageDetail>).detail);
    window.addEventListener(DITHER_SHOW_EVENT, onShow);
    return () => window.removeEventListener(DITHER_SHOW_EVENT, onShow);
  }, []);

  if (!image) return null;

  return (
    <div
      data-webgl-root
      className={className}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <Canvas
        orthographic
        frameloop="demand"
        flat
        gl={{ antialias: false, alpha: true, preserveDrawingBuffer: true }}
        onCreated={({ gl }) => {
          gl.domElement.dataset.glReady = "true";
        }}
      >
        <Suspense>
          <ImagePlane src={image.src} />
        </Suspense>
        <PostProcessing luminanceMethod={1} coverageThreshold={0} />
      </Canvas>
    </div>
  );
}
