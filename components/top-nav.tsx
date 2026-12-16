"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Modal } from "@/components/modal";

type Panel = "about" | "involved";
const LINKS: { id: Panel; label: string }[] = [
  { id: "about", label: "About" },
  { id: "involved", label: "Get involved" },
];

/** About and Get involved open as pop-ups over the page (their own pages still work as direct links). */
export function TopNav({ about, involved }: { about: React.ReactNode; involved: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  // Remember which page the pop-up was opened on: following a link inside it moves to another page, which closes it.
  const [opened, setOpened] = useState<{ id: Panel; at: string } | null>(null);
  const panel = opened && opened.at === path ? opened.id : null;
  const setPanel = (id: Panel | null) => setOpened(id ? { id, at: path } : null);
  const show = (p: Panel) => {
    setOpen(false);
    setPanel(p);
  };
  return (
    <header className="sticky top-0 z-[1500] h-14 border-b bg-background">
      <nav aria-label="Main" className="flex h-full w-full items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="whitespace-nowrap font-heading text-base font-bold tracking-[-0.01em]">Melbourne Pollinator Corridor</span>
        </Link>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button type="button" className="hover:underline" onClick={() => show(l.id)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex size-10 items-center justify-center rounded-md border md:hidden"
        >
          {/* Three bars that turn into a cross and back. */}
          <span aria-hidden="true" className="relative block size-5">
            <span className={`absolute inset-x-0.5 top-1 h-0.5 rounded bg-current transition-transform duration-200 motion-reduce:transition-none ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute inset-x-0.5 top-[9px] h-0.5 rounded bg-current transition-opacity duration-200 motion-reduce:transition-none ${open ? "opacity-0" : ""}`} />
            <span className={`absolute inset-x-0.5 top-[14px] h-0.5 rounded bg-current transition-transform duration-200 motion-reduce:transition-none ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>
      {/* The menu slides down from under the bar and back up. When closed it is invisible (after the slide) so it can't be tabbed to. */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-full overflow-hidden pb-6 md:hidden ${open ? "visible" : "invisible transition-[visibility] delay-200"}`}
      >
        <ul
          id="main-menu"
          className={`pointer-events-auto divide-y border-b bg-background px-4 text-sm shadow-[0_12px_24px_-6px_rgb(0_0_0/0.3)] transition-transform duration-200 ease-out motion-reduce:transition-none ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {LINKS.map((l) => (
            <li key={l.id}>
              <button type="button" className="block w-full py-3 text-left" onClick={() => show(l.id)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {panel && (
        <Modal label={panel === "about" ? "About" : "Get involved"} onClose={() => setPanel(null)}>
          {(close) => (
            <>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="float-right -mr-1 -mt-1 flex size-8 items-center justify-center rounded-full hover:bg-muted"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 4l12 12M16 4L4 16" />
            </svg>
          </button>
          {panel === "about" ? about : involved}
            </>
          )}
        </Modal>
      )}
    </header>
  );
}
