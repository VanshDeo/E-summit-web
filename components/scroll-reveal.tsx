"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealVariant = "rise" | "wipe" | "image";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
};

export function ScrollReveal({ children, className = "", variant = "rise", delay = 0, threshold = 0.18 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      setPrepared(true);
      return;
    }

    setPrepared(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold, rootMargin: "0px 0px -6% 0px" });

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  return (
    <div ref={ref} style={style} data-prepared={prepared} data-visible={visible} inert={prepared && !visible} className={`scroll-reveal scroll-reveal--${variant} ${className}`}>
      {children}
    </div>
  );
}
