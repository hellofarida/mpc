"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

const FADE_MS = 150;

/**
 * A dialog over the whole screen. It is drawn on the page body, not inside the slide-out panel: the panel moves with a
 * transform, which would otherwise trap a "fixed" dialog inside the panel. Escape or a tap outside closes it.
 * It fades in and out. Children can be a function that receives `close`, so their own buttons fade it out too.
 * Only render it after a tap (it needs the browser).
 */
export function Modal({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
}) {
  const [closing, setClosing] = useState(false);
  const close = useCallback(() => setClosing(true), []);

  // Once closing starts, remove the dialog after the fade.
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(onClose, FADE_MS);
    return () => clearTimeout(t);
  }, [closing, onClose]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`fixed inset-0 z-[2000] flex items-end justify-center bg-black/50 duration-150 motion-reduce:animate-none sm:items-center sm:p-4 ${
        closing ? "animate-out fade-out fill-mode-forwards" : "animate-in fade-in"
      }`}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className={`max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-background p-5 shadow-lg duration-150 motion-reduce:animate-none sm:rounded-2xl ${
          closing
            ? "animate-out fade-out slide-out-to-bottom-4 fill-mode-forwards"
            : "animate-in fade-in slide-in-from-bottom-4"
        }`}
      >
        {typeof children === "function" ? children(close) : children}
      </div>
    </div>,
    document.body,
  );
}
