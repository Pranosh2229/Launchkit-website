import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function MetricCard({ value, label, sub, index, prefix, suffix, isFloat }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();
      
      const animate = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const currentVal = easeProgress * value;
        
        setCount(isFloat ? currentVal : Math.floor(currentVal));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, value, isFloat]);

  const displayValue = isFloat ? count.toFixed(1) : count.toLocaleString();

  return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      whileHover="hover"
      className="group relative flex flex-col items-center justify-center p-12 bg-[#0E0E10] hover:bg-[#111111] transition-colors duration-500"
    >
      {/* orange underline bar on hover */}
      <motion.div
        variants={{
          hover: { width: "4rem" },
          rest: { width: "2rem" },
        }}
        initial="rest"
        className="absolute bottom-0 h-1 bg-primary transition-all duration-300"
      />

      <div className="text-5xl font-bold text-white font-heading mb-3">
        {prefix}{displayValue}{suffix}
      </div>
      
      <div className="text-sm font-medium text-white/70 mb-1 text-center">
        {label}
      </div>
      
      <div className="text-xs text-white/30 text-center">
        {sub}
      </div>
    </motion.div>
  );
}

export default function Metrics() {
  const metrics = [
    { value: 12400, prefix: "$", suffix: "+", label: "Average MRR tracked", sub: "across active startups", isFloat: false },
    { value: 2400, prefix: "", suffix: "+", label: "Founders onboard", sub: "and growing daily", isFloat: false },
    { value: 31, prefix: "", suffix: "%", label: "Churn reduction", sub: "average across customers", isFloat: false },
    { value: 99.9, prefix: "", suffix: "%", label: "Platform uptime", sub: "since day one", isFloat: true },
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.06),transparent_50%)] pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-xs tracking-[0.22em] uppercase text-white/40 text-center mb-16"
        >
          By the numbers
        </motion.p>

        <div className="relative rounded-3xl border border-white/10 overflow-hidden bg-[#0E0E10]">
          {/* Top/bottom gradient dividers */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 relative z-10">
            {metrics.map((metric, index) => (
              <MetricCard
                key={index}
                index={index}
                {...metric}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
