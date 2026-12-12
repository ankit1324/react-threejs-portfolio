import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "ac-blueprint";
const SWEEP_MS = 850;

const mediaMatches = (query) =>
  typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches;

export const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(() => mediaMatches("(prefers-reduced-motion: reduce)"));

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
};

const readSavedMode = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

// Paper / blueprint theme. The choice is kept in localStorage; switching plays a short light sweep.
export const useBlueprintMode = (reducedMotion) => {
  const [blueprint, setBlueprint] = useState(readSavedMode);
  const [sweeping, setSweeping] = useState(false);
  const timer = useRef(null);
  const toggled = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", blueprint ? "#0A2552" : "#E4E9EF");
    if (!toggled.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, blueprint ? "1" : "0");
    } catch {
      // Storage can be blocked (private mode); the toggle still works for this visit.
    }
  }, [blueprint]);

  const toggle = useCallback(() => {
    toggled.current = true;
    setBlueprint((current) => !current);
    if (reducedMotion) return;
    clearTimeout(timer.current);
    setSweeping(true);
    timer.current = setTimeout(() => setSweeping(false), SWEEP_MS);
  }, [reducedMotion]);

  return { blueprint, sweeping, toggle };
};

const istTime = () => {
  try {
    return new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "--:--";
  }
};

export const useIstClock = () => {
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const id = setInterval(() => setTime(istTime()), 15000);
    return () => clearInterval(id);
  }, []);

  return time;
};

// Types each phrase into the placeholder, holds it, then moves to the next one.
export const useTypewriter = (phrases, { enabled, fallback }) => {
  const [text, setText] = useState(fallback);

  useEffect(() => {
    if (!enabled || !phrases.length) {
      setText(fallback);
      return undefined;
    }
    let phrase = 0;
    let chars = 0;
    let hold = 0;
    const id = setInterval(() => {
      const current = phrases[phrase];
      if (chars < current.length) {
        chars += 1;
        setText(current.slice(0, chars));
        return;
      }
      hold += 1;
      if (hold > 28) {
        hold = 0;
        chars = 0;
        phrase = (phrase + 1) % phrases.length;
      }
    }, 70);
    return () => clearInterval(id);
  }, [phrases, enabled, fallback]);

  return text;
};

// Drafting crosshair that follows a fine pointer over the sheet.
export const useCrosshair = (enabled) => {
  const [cross, setCross] = useState(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerMove = useCallback(
    (event) => {
      if (!enabled || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => setCross({ x, y, w: rect.width }));
    },
    [enabled],
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    setCross(null);
  }, []);

  return { cross: enabled ? cross : null, onPointerMove, onPointerLeave };
};
