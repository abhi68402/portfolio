// Shared checks for the "alive" effects. Cursor-driven toys only run on a real
// mouse or trackpad, and nothing moves when the OS asks for reduced motion.
export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
