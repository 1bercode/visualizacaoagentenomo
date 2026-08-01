"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  text: string;
  className?: string;
  /** ms por caractere */
  speed?: number;
};

export function Typewriter({ text, className, speed = 24 }: TypewriterProps) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setShown("");
    setDone(false);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <p
      className={cn(
        "min-h-[3.5rem] text-lg leading-relaxed text-white/90 sm:text-xl",
        className
      )}
    >
      {shown}
      <span
        className={cn(
          "ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-white align-middle",
          done ? "opacity-0" : "animate-pulse"
        )}
        aria-hidden
      />
    </p>
  );
}
