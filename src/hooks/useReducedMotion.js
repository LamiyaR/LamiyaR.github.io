import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [prefers, setPrefers] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefers(mq.matches);
    const h = (e) => setPrefers(e.matches);
    mq.addEventListener ? mq.addEventListener("change", h) : mq.addListener(h);
    return () =>
      mq.removeEventListener ? mq.removeEventListener("change", h) : mq.removeListener(h);
  }, []);
  return prefers;
}
