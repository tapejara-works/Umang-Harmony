import { useEffect, useState, useRef } from "react";

/**
 * A simple count-up component that animates a numeric value from 0 to target
 * when it becomes visible in the viewport.
 */
export default function CountUp({ value, duration = 2000 }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);
  const elementRef = useRef(null);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    // Parse the value: extract number and suffix
    const match = value.match(/(\d+\.?\d*)(.*)/);
    if (!match) {
      setDisplayValue(value);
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
      }
    };

    countRef.current = requestAnimationFrame(step);

    return () => {
      if (countRef.current) cancelAnimationFrame(countRef.current);
    };
  }, [value, duration, isVisible]);

  return <span ref={elementRef}>{displayValue}</span>;
}
