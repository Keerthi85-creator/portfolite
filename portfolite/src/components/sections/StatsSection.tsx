import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOut * value));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-24 border-t border-white/5 bg-black/50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="py-6 md:py-0"
          >
            <div className="text-5xl md:text-6xl font-black font-['Plus_Jakarta_Sans'] mb-2">
              <AnimatedCounter value={180} suffix="+" />
            </div>
            <div className="text-white/50 font-medium uppercase tracking-widest text-sm">Projects Completed</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="py-6 md:py-0"
          >
            <div className="text-5xl md:text-6xl font-black font-['Plus_Jakarta_Sans'] mb-2">
              <AnimatedCounter value={96} suffix="%" />
            </div>
            <div className="text-white/50 font-medium uppercase tracking-widest text-sm">Satisfaction Rate</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="py-6 md:py-0"
          >
            <div className="text-5xl md:text-6xl font-black font-['Plus_Jakarta_Sans'] mb-2">
              <AnimatedCounter value={15} suffix="+" />
            </div>
            <div className="text-white/50 font-medium uppercase tracking-widest text-sm">Years Experience</div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
