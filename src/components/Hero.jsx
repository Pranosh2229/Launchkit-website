import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const blurVariants = {
    hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(249,115,22,0.10),transparent_40%)]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(251,146,60,0.08),transparent_60%)] blur-3xl pointer-events-none" />

      <div className="container-custom grid lg:grid-cols-2 gap-16 items-center pt-28 pb-16">

        {/* LEFT SIDE */}
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-7 relative z-10"
        >
          {/* premium badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface/80 backdrop-blur-xl">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />

              <span className="text-xs tracking-[0.18em] uppercase text-muted font-medium">
                Early Access • Free Forever Plan
              </span>
            </div>
          </motion.div>

          {/* heading */}
          <motion.div variants={blurVariants}>
            <h1 className="font-heading text-5xl lg:text-7xl font-bold leading-[0.98] tracking-tight text-text">
              Scale before
              <br />
              chaos does.
            </h1>
          </motion.div>

          {/* paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-muted text-lg lg:text-xl leading-relaxed max-w-xl"
          >
            Track MRR, reduce churn, monitor launch progress,
            and understand what actually drives growth —
            before your startup starts leaking revenue.
          </motion.p>

          {/* feature pills */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-2"
          >
            {[
              "MRR Tracking",
              "Churn Analysis",
              "Launch Checklist",
              "Revenue Forecasting",
              "Growth Signals",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="px-3 py-1.5 rounded-full border border-white/8 bg-white/[0.02] text-sm text-white/60"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>

          {/* premium CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2"
          >
            <motion.button
              onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{
                scale: 1.04,
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="group relative px-7 py-4 rounded-2xl bg-primary text-white font-semibold text-sm shadow-2xl shadow-orange-500/20 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Free
                <motion.span
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  className="inline-block"
                >
                  →
                </motion.span>
              </span>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-orange-400 to-orange-500" />
            </motion.button>

            <motion.button
              onClick={() => document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{
                scale: 1.03,
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="px-7 py-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl text-text font-medium text-sm hover:border-white/20 transition-all"
            >
              See Live Demo
            </motion.button>
          </motion.div>

          {/* founder trust */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 pt-3"
          >
            <div className="flex -space-x-2">
              {["A", "B", "C", "D", "E"].map((item, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border border-border bg-surface flex items-center justify-center text-xs font-medium text-text"
                >
                  {item}
                </div>
              ))}
            </div>

            <div>
              <div className="text-sm text-text font-medium">
                2,400+ founders
              </div>

              <div className="text-xs text-muted">
                already scaling with Launchkit
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            delay: 0.25,
            ease: "easeOut",
          }}
          className="relative"
        >
          {/* radial glow behind mockup */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[140px] pointer-events-none" />
          <DashboardMockup />
        </motion.div>

      </div>
    </section>
  );
}