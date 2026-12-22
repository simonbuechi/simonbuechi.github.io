import React, { useRef, useState } from "react";

interface TiltFrameProps {
  children: React.ReactNode;
  reverse?: boolean;
  maxTilt?: number;
}

function TiltFrame({ children, reverse = false, maxTilt = 7 }: TiltFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * maxTilt * 2,
      ry: x * maxTilt * 2,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const style: React.CSSProperties | undefined = tilt.active
    ? {
        transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.04)`,
        transition: "transform 0.12s ease-out, box-shadow 0.25s ease",
      }
    : undefined;

  return (
    <div
      ref={frameRef}
      className={`skewed-frame${reverse ? " skewed-frame--reverse" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      {children}
    </div>
  );
}

export default TiltFrame;
