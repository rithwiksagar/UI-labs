"use client";
import useMousePosition from "@/app/utils/useMousePosition";
export default function CursorSpotlight() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="fixed inset-0 opacity-10 blur-sm pointer-events-none"
      style={{
        background: `radial-gradient(
          circle 200px at ${x}px ${y}px,
            rgba(255,255,255,0.9),
          transparent 80%
        )`,
      }}
    />
  );
}
