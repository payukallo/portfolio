import { useEffect, useRef } from "react";

interface AnimatedTestCounterProps {
  description: string;
}

export function AnimatedTestCounter({ description }: AnimatedTestCounterProps) {
  const match = description.match(
    /cumulative total of\s+(\d+)\s+passed checks/i
  );

  const total = match ? Number(match[1]) : 0;

  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = counterRef.current;

    if (!element || total <= 0) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const duration = 1300;

    let frame = 0;
    let elapsed = 0;
    let previousTime: number | null = null;
    let completed = false;
    let visible = false;

    let observer: IntersectionObserver | undefined;

    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = null;
    }

    function finish() {
      pause();
      completed = true;

      if (element) {
        element.textContent = String(total);
      }
    }

    function tick(timestamp: number) {
      if (!visible || completed || !element) {
        return;
      }

      if (previousTime !== null) {
        elapsed += timestamp - previousTime;
      }

      previousTime = timestamp;

      const progress = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 3);

      element.textContent = String(Math.round(total * eased));

      if (progress >= 1) {
        finish();
      } else {
        frame = requestAnimationFrame(tick);
      }
    }

    function handleReducedMotion() {
      if (mediaQuery.matches) {
        finish();
      }
    }

    if (mediaQuery.matches || typeof IntersectionObserver === "undefined") {
      finish();
      return;
    }

    const navbarHeight =
      document.querySelector(".portfolio-navbar")?.getBoundingClientRect()
        .height ?? 72;

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;

          if (!visible) {
            pause();

            elapsed = 0;
            completed = false;

            if (element) {
              element.textContent = mediaQuery.matches ? String(total) : "0";
            }

            continue;
          }

          if (mediaQuery.matches) {
            finish();
            continue;
          }

          if (visible && !completed) {
            if (elapsed === 0 && element) {
              element.textContent = "0";
            }

            pause();

            frame = requestAnimationFrame(tick);
          } else {
            pause();
          }
        }
      },
      {
        root: null,
        rootMargin: `-${navbarHeight}px 0px 0px 0px`,
        threshold: 0,
      }
    );

    observer.observe(element);

    mediaQuery.addEventListener("change", handleReducedMotion);

    return () => {
      pause();

      observer?.disconnect();

      mediaQuery.removeEventListener("change", handleReducedMotion);

      element.textContent = String(total);
    };
  }, [total]);

  if (total <= 0) {
    return null;
  }

  return (
    <div className="portfolio-test-counter">
      <span className="portfolio-test-label">DOCUMENTED TEST RESULTS</span>

      <span
        ref={counterRef}
        className="portfolio-test-number"
        aria-hidden="true"
      >
        {total}
      </span>

      <span className="portfolio-counter-sr-only">
        {total} documented checks passed
      </span>

      <span className="portfolio-test-status">Accumulated PASS</span>
    </div>
  );
}
