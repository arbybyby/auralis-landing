import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/**
 * Compiles every shader in the scene up front, so no layer stalls a frame the first time it
 * appears (on Windows a shader compile can drop several frames).
 */
export function useShaderWarmUp(): void {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    void gl.compileAsync(scene, camera);
  }, [gl, scene, camera]);
}
