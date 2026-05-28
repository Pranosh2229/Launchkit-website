import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

function MiniLineChart({ color = "#F97316" }) {
  return (
    <svg width="72" height="28" viewBox="0 0 72 28" fill="none">
      <path
        d="M2 22C8 20 12 16 18 17C24 18 27 10 34 11C42 12 45 7 52 8C58 9 63 4 70 3"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevenueBars() {
  const bars = [32, 46, 40, 58, 52, 68, 60, 76, 71, 84, 78, 92];

  return (
    <div className="flex items-end gap-2 h-44 w-full">
      {bars.map((height, i) => (
        <div
          key={i}
          className="flex-1 rounded-md"
          style={{
            height: `${height}%`,
            background:
              i >= 8
                ? "linear-gradient(to top, #F97316, #FB923C)"
                : "rgba(255,255,255,0.07)",
          }}
        />
      ))}
    </div>
  );
}

function DonutChart() {
  return (
    <svg width="130" height="130" viewBox="0 0 120 120">
      <circle
        cx="60"
        cy="60"
        r="42"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="12"
        fill="none"
      />

      <circle
        cx="60"
        cy="60"
        r="42"
        stroke="#F97316"
        strokeWidth="12"
        fill="none"
        strokeDasharray="180 264"
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
      />

      <text
        x="60"
        y="58"
        textAnchor="middle"
        fill="white"
        fontSize="18"
        fontWeight="700"
      >
        62%
      </text>

      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="10"
      >
        retention
      </text>
    </svg>
  );
}

function FloatingCard({
  title,
  subtitle,
  className,
  duration = 4,
  yMove = 8,
}) {
  return (
    <motion.div
      animate={{ y: [0, -yMove, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute z-20 px-4 py-3 rounded-2xl border border-white/10 bg-[#111111]/90 backdrop-blur-xl shadow-2xl ${className}`}
    >
      <p className="text-sm text-white font-medium">{title}</p>
      <p className="text-xs text-white/50 mt-1">{subtitle}</p>
    </motion.div>
  );
}

export default function DashboardMockup() {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 80,
    damping: 20,
  });

  const springY = useSpring(y, {
    stiffness: 80,
    damping: 20,
  });

  const rotateY = useTransform(springX, [-0.5, 0.5], [8, -8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();

    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      id="dashboard"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      className="relative w-full flex justify-center"
      style={{ perspective: "1600px" }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full max-w-[760px]"
      >
        {/* background glow */}
        <div className="absolute inset-0 -z-10 rounded-[40px] blur-[140px] opacity-30 bg-gradient-to-r from-orange-500 via-orange-400 to-transparent" />

        {/* floating premium cards */}
        <FloatingCard
          title="+$4,280 MRR"
          subtitle="Growth increased by 18% this month"
          className="-top-8 right-0"
          duration={4}
          yMove={10}
        />

        <FloatingCard
          title="Launch checklist 92%"
          subtitle="2 tasks left before public launch"
          className="-bottom-8 -left-8"
          duration={5}
          yMove={12}
        />

        <FloatingCard
          title="Stripe connected"
          subtitle="Revenue syncing live"
          className="top-[42%] -left-14"
          duration={4.5}
          yMove={9}
        />

        <FloatingCard
          title="Churn alert ↓"
          subtitle="Retention improved this week"
          className="top-10 -left-6"
          duration={3.8}
          yMove={7}
        />

        <FloatingCard
          title="12 users upgraded"
          subtitle="Pro plan in last 24h"
          className="top-[34%] -right-10"
          duration={4.2}
          yMove={8}
        />

        {/* main dashboard */}
        <div className="relative">
          <div className="absolute -inset-1 rounded-[32px] border border-primary/40 bg-primary/10 blur-sm animate-pulse -z-10" />
          <div className="rounded-[28px] border border-white/10 bg-[#111111]/95 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* browser top */}
          <div className="h-14 border-b border-white/5 flex items-center px-5 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />

            <div className="mx-auto px-6 py-1 rounded-lg bg-white/5 text-xs text-white/30">
              app.launchkit.io/dashboard
            </div>
          </div>

          <div className="p-6">
            {/* top stats */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {[
                {
                  label: "MRR",
                  value: "$12,480",
                  change: "+18%",
                },
                {
                  label: "Active Users",
                  value: "3,241",
                  change: "+9%",
                },
                {
                  label: "Churn Rate",
                  value: "1.2%",
                  change: "-0.3%",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"
                >
                  <p className="text-xs text-white/40 uppercase tracking-wider">
                    {item.label}
                  </p>

                  <p className="text-2xl font-bold text-white mt-2">
                    {item.value}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-orange-400">
                      {item.change}
                    </span>

                    <MiniLineChart />
                  </div>
                </div>
              ))}
            </div>

            {/* middle section */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {/* revenue */}
              <div className="col-span-2 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-white font-medium">
                    Revenue Growth
                  </h3>

                  <span className="text-xs px-3 py-1 rounded-full bg-orange-500/10 text-orange-300">
                    +24% YoY
                  </span>
                </div>

                <RevenueBars />
              </div>

              {/* retention */}
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 flex flex-col items-center justify-center">
                <h3 className="text-white font-medium mb-4">
                  Customer Retention
                </h3>

                <DonutChart />

                <div className="mt-4 text-sm text-white/50">
                  Strong monthly retention
                </div>
              </div>
            </div>

            {/* activity */}
            <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">
                  Recent Activity
                </h3>

                <span className="text-sm text-white/40">
                  View all →
                </span>
              </div>

              <div className="space-y-3">
                {[
                  "New signup — sarah@acme.com",
                  "Startup upgraded to Pro plan",
                  "Milestone: 3,000 users reached",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-white/70">
                      {item}
                    </span>

                    <span className="text-white/30">
                      2h ago
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </motion.div>
    </motion.div>
  );
}