import { useEffect, useRef } from "react";
import p5 from "p5";

export interface P5SketchProps {
  setup: (p5: p5, canvasParentRef: Element) => void;
  draw?: (p5: p5) => void;
  preload?: (p5: p5) => void;
  keyPressed?: (p5: p5, event?: KeyboardEvent) => void;
  className?: string;
}

export default function P5Sketch({ setup, draw, preload, keyPressed, className }: P5SketchProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const callbacksRef = useRef({ setup, draw, preload, keyPressed });

  useEffect(() => {
    callbacksRef.current = { setup, draw, preload, keyPressed };
  });

  useEffect(() => {
    const parent = containerRef.current;
    if (!parent) return;

    const instance = new p5((p: p5) => {
      if (callbacksRef.current.preload) {
        p.preload = () => callbacksRef.current.preload?.(p);
      }
      p.setup = () => callbacksRef.current.setup(p, parent);
      if (callbacksRef.current.draw) {
        p.draw = () => callbacksRef.current.draw?.(p);
      }
      if (callbacksRef.current.keyPressed) {
        p.keyPressed = (event?: object) => callbacksRef.current.keyPressed?.(p, event as KeyboardEvent | undefined);
      }
    }, parent);

    return () => {
      instance.remove();
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}
