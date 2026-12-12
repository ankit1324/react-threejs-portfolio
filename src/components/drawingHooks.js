import { useCallback, useEffect, useRef, useState } from "react";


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

const LONG_PRESS_MS = 380;

// "X-ray" lens: shows the sheet as a blueprint inside a circle that follows the pointer.
// Hold Shift (or toggle it from the header) with a mouse; long-press and drag on touch screens.
export const useXray = () => {
  const [pos, setPos] = useState(null);
  const [held, setHeld] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [touching, setTouching] = useState(false);
  const frame = useRef(0);
  const last = useRef(null);
  const press = useRef(0);

  const place = useCallback((x, y) => {
    last.current = { x, y };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setPos({ x, y }));
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      if (event.pointerType === "mouse") place(event.clientX, event.clientY);
    };
    const typing = (target) =>
      target instanceof Element && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    const onKey = (event) => {
      if (event.key === "Escape") setSticky(false);
      if (event.key !== "Shift") {
        // Shift+letter or Shift+Tab is typing or navigating, not a request for the lens.
        if (event.type === "keydown") setHeld(false);
        return;
      }
      if (event.type === "keyup") setHeld(false);
      else if (!event.repeat && !typing(event.target)) setHeld(true);
    };
    const onBlur = () => setHeld(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKey);
      window.removeEventListener("blur", onBlur);
      cancelAnimationFrame(frame.current);
    };
  }, [place]);

  // Touch: a long press opens the lens; dragging then moves it instead of scrolling the page.
  useEffect(() => {
    let active = false;
    const start = (event) => {
      const touch = event.touches[0];
      if (!touch || event.touches.length > 1) return;
      const { clientX, clientY } = touch;
      clearTimeout(press.current);
      press.current = setTimeout(() => {
        active = true;
        place(clientX, clientY - 70);
        setTouching(true);
      }, LONG_PRESS_MS);
    };
    const move = (event) => {
      const touch = event.touches[0];
      if (!active) {
        clearTimeout(press.current);
        return;
      }
      event.preventDefault();
      if (touch) place(touch.clientX, touch.clientY - 70);
    };
    const end = () => {
      clearTimeout(press.current);
      active = false;
      setTouching(false);
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", end);
    window.addEventListener("touchcancel", end);
    return () => {
      clearTimeout(press.current);
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", end);
      window.removeEventListener("touchcancel", end);
    };
  }, [place]);

  const toggleSticky = useCallback(() => {
    setSticky((value) => !value);
    if (!last.current) place(window.innerWidth / 2, window.innerHeight / 2);
  }, [place]);

  const on = (held || sticky || touching) && !!pos;
  return { lens: on ? pos : null, sticky, toggleSticky };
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
