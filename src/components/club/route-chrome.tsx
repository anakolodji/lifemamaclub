"use client";

import { usePathname, useRouter } from "next/navigation";
import { ViewTransition, useEffect, useState } from "react";

const PROGRESS_DURATION_MS = 430;
const LEGACY_HASH_ROUTE = /^#\/(candidatura|confirmacao)\/?$/;

/**
 * Navigation chrome shared by the club pages: the thin progress bar shown on every route change,
 * and redirecting the old `#/candidatura`-style links. Route changes are announced to screen
 * readers by Next.js itself, so focus is left where it is.
 */
export function RouteChrome() {
  const pathname = usePathname();
  const router = useRouter();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const [moving, setMoving] = useState(false);

  // Start the progress bar in the same render as the navigation, so it is part of the transition.
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setMoving(true);
  }

  useEffect(() => {
    if (!moving) return;
    const timer = window.setTimeout(() => setMoving(false), PROGRESS_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [moving, pathname]);

  // Initial load: links from the old single-page router used `/#/candidatura`.
  useEffect(() => {
    const legacy = LEGACY_HASH_ROUTE.exec(window.location.hash);
    if (window.location.pathname === "/" && legacy) router.replace(`/${legacy[1]}`);
  }, [router]);

  return (
    <ViewTransition name="lmc-route-progress" default="none" update="lmc-progress">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-20 h-[3px] w-full origin-left bg-pessego-300 [transition:scale_.38s_var(--ease-lmc),opacity_.2s_ease] motion-reduce:hidden ${
          moving ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        }`}
      />
    </ViewTransition>
  );
}
