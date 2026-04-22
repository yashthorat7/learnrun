import { useState, useCallback } from "react";

export type SubmitState = "idle" | "anticipating" | "smashing";

export function useSubmitAnimation(config = { anticipationMs: 150, smashMs: 200 }) {
  const { anticipationMs, smashMs } = config;
  const [state, setState] = useState<SubmitState>("idle");
  const [rippleKey, setRippleKey] = useState(0);

  const trigger = useCallback(
    (onComplete: () => void) => {
      if (state !== "idle") return false;
      setState("anticipating");
      setTimeout(() => {
        setState("smashing");
        setTimeout(() => {
          setRippleKey((prev) => prev + 1);
          onComplete();
          setState("idle");
        }, smashMs);
      }, anticipationMs);
      return true;
    },
    [state, anticipationMs, smashMs],
  );

  return { state, rippleKey, trigger, isAnimating: state !== "idle" };
}
