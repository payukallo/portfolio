import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal]";

const MOTION_SELECTOR = "[data-visible-motion]";

/**
 * Obtain the document layout position without
 * including CSS animation transforms.
 *
 * Intended for normal document-flow elements
 * in the portfolio's window-scrolling layout.
 */
function getLayoutBounds(element: HTMLElement) {
  let top = 0;

  let current: HTMLElement | null = element;

  while (current) {
    top += current.offsetTop;

    const parent: HTMLElement | null =
      current.offsetParent instanceof HTMLElement ? current.offsetParent : null;

    if (parent) {
      top += parent.clientTop;
    }

    current = parent;
  }

  let ancestor = element.parentElement;

  while (ancestor) {
    if (
      ancestor !== document.body &&
      ancestor !== document.documentElement &&
      ancestor !== document.scrollingElement
    ) {
      top -= ancestor.scrollTop;
    }

    ancestor = ancestor.parentElement;
  }

  return {
    top,
    bottom: top + element.offsetHeight,
  };
}

export function useScrollReveal(pathname: string) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
    );

    const motionElements = Array.from(
      document.querySelectorAll<HTMLElement>(MOTION_SELECTOR)
    );

    const targets = Array.from(new Set([...elements, ...motionElements]));

    const revealTargets = new Set(elements);

    const motionTargets = new Set(motionElements);

    let frame = 0;

    let resizeObserver: ResizeObserver | undefined;

    function reveal(element: HTMLElement) {
      if (element.classList.contains("reveal-visible")) {
        return;
      }

      element.classList.remove("reveal-pending", "reveal-static");

      element.classList.add("reveal-visible");
    }

    function reset(element: HTMLElement) {
      if (element.classList.contains("reveal-pending")) {
        return;
      }

      element.classList.remove("reveal-visible", "reveal-static");

      element.classList.add("reveal-pending");
    }

    function showImmediately(element: HTMLElement) {
      element.classList.remove("reveal-pending", "reveal-visible");

      element.classList.add("reveal-static");
    }

    function showAll() {
      elements.forEach(showImmediately);

      motionElements.forEach((element) => {
        element.classList.remove("motion-visible");
      });
    }

    function update() {
      frame = 0;

      if (mediaQuery.matches) {
        showAll();
        return;
      }

      const navbarHeight =
        document.querySelector(".portfolio-navbar")?.getBoundingClientRect()
          .height ?? 72;

      const viewportTop = window.scrollY + navbarHeight;

      const viewportBottom = window.scrollY + window.innerHeight;

      const activeElement = document.activeElement;

      // Read layout geometry before changing classes.
      // This avoids alternating layout reads and writes.

      const measurements = targets.map((element) => {
        const bounds = getLayoutBounds(element);

        const visible =
          element.offsetHeight > 0 &&
          bounds.bottom > viewportTop &&
          bounds.top < viewportBottom;

        return {
          element,
          visible,
          focused: element.contains(activeElement),
        };
      });

      // Update animation states after measurements.

      for (const { element, visible, focused } of measurements) {
        if (revealTargets.has(element)) {
          if (focused) {
            showImmediately(element);
          } else if (visible) {
            reveal(element);
          } else if (
            !element.hasAttribute("data-reveal-once") ||
            (!element.classList.contains("reveal-visible") &&
              !element.classList.contains("reveal-static"))
          ) {
            reset(element);
          }
        }

        if (motionTargets.has(element)) {
          element.classList.toggle("motion-visible", visible);
        }
      }
    }

    function scheduleUpdate() {
      if (frame !== 0) return;

      frame = requestAnimationFrame(update);
    }

    function handleFocus(event: FocusEvent) {
      const target = event.target;

      if (!(target instanceof HTMLElement)) {
        return;
      }

      for (const element of elements) {
        if (element.contains(target)) {
          showImmediately(element);
        }
      }

      scheduleUpdate();
    }

    function handleReducedMotion() {
      if (mediaQuery.matches) {
        showAll();
      } else {
        scheduleUpdate();
      }
    }

    // Set the initial state immediately.

    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });

    window.addEventListener("resize", scheduleUpdate);

    document.addEventListener("focusin", handleFocus);

    document.addEventListener("focusout", scheduleUpdate);

    mediaQuery.addEventListener("change", handleReducedMotion);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleUpdate);

      resizeObserver.observe(document.documentElement);

      const main = document.getElementById("main-content");

      const navbar = document.querySelector(".portfolio-navbar");

      if (main) {
        resizeObserver.observe(main);
      }

      if (navbar) {
        resizeObserver.observe(navbar);
      }

      targets.forEach((element) => {
        resizeObserver?.observe(element);
      });
    }

    // Account for image and other resource loading.

    document.addEventListener("load", scheduleUpdate, true);

    return () => {
      cancelAnimationFrame(frame);

      resizeObserver?.disconnect();

      window.removeEventListener("scroll", scheduleUpdate);

      window.removeEventListener("resize", scheduleUpdate);

      document.removeEventListener("focusin", handleFocus);

      document.removeEventListener("focusout", scheduleUpdate);

      document.removeEventListener("load", scheduleUpdate, true);

      mediaQuery.removeEventListener("change", handleReducedMotion);

      elements.forEach((element) => {
        element.classList.remove(
          "reveal-pending",
          "reveal-visible",
          "reveal-static"
        );
      });

      motionElements.forEach((element) => {
        element.classList.remove("motion-visible");
      });
    };
  }, [pathname]);
}
