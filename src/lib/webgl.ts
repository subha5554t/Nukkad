import { useSyncExternalStore } from "react";

let probed = false;
let cachedAvailability: boolean | null = null;

function probeWebgl(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    if (!gl) return false;
    const lose = gl.getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function getClientSnapshot(): boolean {
  if (!probed) {
    cachedAvailability = probeWebgl();
    probed = true;
  }
  return cachedAvailability === true;
}

function getServerSnapshot(): boolean | null {
  return null;
}

function subscribe(): () => void {
  return () => {};
}

/**
 * Returns null during SSR/hydration, then true or false once the browser can be
 * probed. Keeps server HTML stable while avoiding a state-setting effect.
 */
export function useWebglAvailable(): boolean | null {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
