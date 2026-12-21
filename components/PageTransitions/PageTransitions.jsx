"use client";

import { useContext, useEffect, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";

import Stairs from "../Stairs";

// Keeps the outgoing page on screen while the stairs cover it. Without this, the App Router swaps
// in the new page the moment the link is clicked, so the new page shows before the stairs arrive.
function FrozenRouter({ children }) {
  const context = useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}

// One coordinator for the route change, so the stairs and the page share a single timeline:
// 1. click: the old page stays (frozen) while the stairs rise and cover it (exit),
// 2. fully covered: the old page unmounts and the new page mounts underneath the stairs,
// 3. the stairs drop away and reveal the new page (enter).
// The new page never renders while it is visible and uncovered.
const PageTransitions = ({ children }) => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  // Next scrolls to the top as soon as the route changes, which would jump the outgoing page while
  // the stairs are still rising. Hold the old scroll position until the swap, then go to the top.
  const lastY = useRef(0);
  const swapping = useRef(false);
  const shownPath = useRef(pathname);
  useEffect(() => {
    const onScroll = () => {
      if (!swapping.current) lastY.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Runs after Next's own scroll in the same commit. Compares paths, not "first render", so the
  // double-run of effects in development Strict Mode doesn't mistake mount for a navigation.
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    swapping.current = true;
    window.scrollTo(0, lastY.current);
  }, [pathname]);
  const onSwap = () => {
    swapping.current = false;
    window.scrollTo(0, 0);
    lastY.current = 0;
    // Start keyboard and screen reader users at the new page's content, not on the link they left.
    // The new page mounts just after this callback, so wait a frame for its <main>.
    requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true }));
  };

  return (
    // initial={false}: the first page load paints its content straight away (the stairs start off screen),
    // instead of waiting under a full-screen cover for JavaScript to drop it. Route changes still play the stairs.
    <AnimatePresence mode="wait" initial={false} onExitComplete={onSwap}>
      {/* plain wrapper: no transform or opacity, so the fixed stairs stay viewport-fixed */}
      <motion.div key={pathname}>
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="stairs h-screen w-screen fixed inset-0 pointer-events-none z-[45] flex"
          >
            <Stairs />
          </div>
        )}
        <FrozenRouter>{children}</FrozenRouter>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransitions;
