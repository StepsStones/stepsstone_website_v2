"use client";

import { useEffect, useRef } from "react";

/**
 * Smooth-sliding custom green triangular cursor for mouse/trackpad devices.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let scale = 1;
    let targetScale = 1;
    let isVisible = false;
    let rafId = 0;

    const ease = prefersReducedMotion ? 1 : 0.28;

    const render = () => {
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      scale += (targetScale - scale) * 0.22;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      rafId = requestAnimationFrame(render);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        currentX = targetX;
        currentY = targetY;
        isVisible = true;
        el.style.opacity = "1";
        document.documentElement.classList.add("has-custom-cursor");
      }

      const target = e.target as HTMLElement | null;
      const isNativeField = Boolean(
        target?.closest(
          "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']):not([type='range']), textarea, select, [contenteditable='true']"
        )
      );

      if (isNativeField) {
        el.style.opacity = "0";
        return;
      }

      el.style.opacity = "1";
      const interactive = target?.closest(
        "a, button, [role='button'], label, [tabindex]:not([tabindex='-1'])"
      );
      targetScale = interactive ? 1.12 : 1;
    };

    const handleDown = () => {
      targetScale = 0.86;
    };

    const handleUp = () => {
      targetScale = 1;
    };

    const handleLeave = () => {
      isVisible = false;
      el.style.opacity = "0";
      document.documentElement.classList.remove("has-custom-cursor");
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-green-cursor"
      style={{ opacity: 0 }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="ss-cursor-fill"
            x1="4"
            y1="4"
            x2="20"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8ba944" />
            <stop offset="100%" stopColor="#657e2d" />
          </linearGradient>
        </defs>
        <path
          d="M3.5 3.5L23.5 11.2L10.4 23.2L3.5 3.5Z"
          fill="url(#ss-cursor-fill)"
          stroke="#1f201e"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M5.2 5.4L19.6 11L11.2 13.8L5.2 5.4Z"
          fill="rgba(255,255,255,0.18)"
        />
      </svg>
    </div>
  );
}
