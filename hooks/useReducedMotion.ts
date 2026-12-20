import { MEDIA_REDUCED_MOTION } from "@/lib/constants";
import { useMediaQuery } from "./useMediaQuery";

/** True when the user asked the OS/browser to minimise motion. */
export function useReducedMotion(): boolean {
  return useMediaQuery(MEDIA_REDUCED_MOTION);
}
