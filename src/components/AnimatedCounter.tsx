import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface Props {
  end: number;
  suffix?: string;
  duration?: number;
  label: string;
}

const AnimatedCounter = ({ end, suffix = "", duration = 2000, label }: Props) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading font-bold text-4xl md:text-5xl text-primary">
        {count}{suffix}
      </div>
      <p className="text-muted-foreground mt-2 text-sm">{label}</p>
    </div>
  );
};

export default AnimatedCounter;
