import { useAnimatedTestCounter } from "../hooks/useAnimatedTestCounter";

interface AnimatedTestCounterProps {
  description: string;
}

export function AnimatedTestCounter({ description }: AnimatedTestCounterProps) {
  const { total, counterRef } = useAnimatedTestCounter(description);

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
