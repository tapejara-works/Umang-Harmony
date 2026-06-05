import { useEffect, useState, useRef } from "react";

// Global cache to persist animation status across route navigation
const completedAnimations = new Set();

/**
 * A simple count-up component that animates a numeric value from 0 to target
 * when it becomes visible in the viewport. Prevents repeating animation on remount.
 */
export default function CountUp({ id, value, duration = 2000 }) {
  const key = id || value;
  const hasAnimatedBefore = completedAnimations.has(key);

  const [displayValue, setDisplayValue] = useState(() => {
    return hasAnimatedBefore ? value : "0";
  });
  const [isVisible, setIsVisible] = useState(hasAnimatedBefore);
  const countRef = useRef(null);
  const elementRef = useRef(null);

  useEffect(() => {
    if (hasAnimatedBefore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimatedBefore]);

  useEffect(() => {
    if (!isVisible || hasAnimatedBefore) return;

    // Parse the value: extract number and suffix
    const match = value.match(/(\d+\.?\d*)(.*)/);
    if (!match) {
      setDisplayValue(value);
      completedAnimations.add(key);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2] || "";
    const isFloat = match[1].includes(".");

    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const current = progress * target;
      
      const formatted = isFloat 
        ? current.toFixed(1) 
        : Math.floor(current).toString();

      setDisplayValue(formatted + suffix);

      if (progress < 1) {
        countRef.current = requestAnimationFrame(step);
      } else {
        completedAnimations.add(key);
      }
    };

    countRef.current = requestAnimationFrame(step);

    return () => {
      if (countRef.current) cancelAnimationFrame(countRef.current);
    };
  }, [value, duration, isVisible, hasAnimatedBefore, key]);

  return <span ref={elementRef}>{displayValue}</span>;
}
