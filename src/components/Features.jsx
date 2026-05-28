import { motion } from "framer-motion";

function Feature1Widget() {
  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-end">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.2),transparent_60%)] blur-xl pointer-events-none" />
      <p className="text-4xl lg:text-5xl font-bold text-orange-500 mb-1 relative z-10">
        +24%
      </p>
      <p className="text-white/50 text-sm mb-6 relative z-10">
        YoY Growth
      </p>
      <div className="flex items-end gap-[4px] h-24 w-full relative z-10 border-b border-white/10 pb-1">
        {[20, 35, 25, 45, 40, 60, 75, 90].map((h, i, arr) => (
          <div
            key={i}
            className={`flex-1 rounded-sm ${i >= arr.length - 3 ? 'bg-orange-500' : 'bg-white/5'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function Feature2Widget() {
  const items = [
    { text: "Define MVP scope", checked: true },
    { text: "Set up analytics", checked: true },
    { text: "Launch beta", checked: true },
    { text: "Press outreach", checked: false },
    { text: "Public launch", checked: false }
  ];
  return (
    <div className="relative z-10">
      <div className="flex items-end gap-3 mb-6">
        <span className="text-4xl font-bold text-orange-500">12</span>
        <span className="text-white/50 text-sm mb-1">Active Launches</span>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <div key={i} className="flex flex-row items-center gap-3">
            {item.checked ? (
              <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            ) : (
              <div className="w-4 h-4 rounded-full border border-white/20" />
            )}
            <span className="text-sm text-white/60">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Feature3Widget() {
  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-between">
      <div className="flex justify-end mb-4">
        <div className="bg-orange-500/10 px-2 py-1 rounded-full text-sm font-bold text-orange-500">
          -31%
        </div>
      </div>
      <div className="relative w-full h-24 mb-4">
        <svg viewBox="0 0 200 70" className="w-full h-full overflow-visible">
          <polyline
            points="0,60 40,50 80,35 120,25 160,15 200,10"
            stroke="#F97316"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          {[
            { x: 0, y: 60 },
            { x: 40, y: 50 },
            { x: 80, y: 35 },
            { x: 120, y: 25 },
            { x: 160, y: 15 },
            { x: 200, y: 10 }
          ].map((pt, i) => (
            <circle key={i} cx={pt.x} cy={pt.y} r="3" fill="#F97316" />
          ))}
        </svg>
      </div>
      <div className="flex justify-between w-full mb-4">
        {["Jan", "Mar", "May", "Jul", "Sep"].map(m => (
          <span key={m} className="text-xs text-white/30">{m}</span>
        ))}
      </div>
      <div className="inline-flex w-fit bg-green-500/10 text-green-400 text-xs px-3 py-1 rounded-full">
        ↓ Improving
      </div>
    </div>
  );
}

export default function Features() {
  const features = [
    {
      title: "Revenue Intelligence",
      description:
        "Track MRR, expansion, contraction, and understand where your real growth comes from before problems scale.",
    },
    {
      title: "Launch Control",
      description:
        "Milestones, blockers, execution visibility, and launch readiness — all in one operational view.",
    },
    {
      title: "Churn Signals",
      description:
        "Catch retention risks early and identify customer drop-off patterns before revenue starts leaking.",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-32 overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.08),transparent_35%)] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* top heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl mb-20"
        >
          <p className="text-primary text-sm font-medium mb-4 tracking-wide">
            Features
          </p>

          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Built like an operating system
            <br />
            for startup growth.
          </h2>

          <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
            Not another dashboard. A command center that helps
            founders move faster, make sharper decisions,
            and scale with confidence.
          </p>
        </motion.div>

        {/* modern feature layout */}
        <div className="space-y-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{
                y: -4,
              }}
              className="group relative rounded-[32px] border border-white/10 hover:border-l-primary border-l-2 border-l-transparent bg-[#111111]/80 backdrop-blur-xl p-8 lg:p-10 overflow-hidden transition-colors duration-300"
            >
              {/* hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.08),transparent_35%)]" />

              <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                {/* left */}
                <div className="lg:col-span-8">
                  <h3 className="text-2xl lg:text-4xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
                    {feature.description}
                  </p>
                </div>

                {/* right stat block */}
                <div className="lg:col-span-4">
                  <div className="relative rounded-3xl border border-white/10 bg-black/30 p-6 overflow-hidden min-h-[220px]">
                    {/* scan line animation */}
                    <motion.div
                      animate={{ y: ["-100%", "400%"] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 top-0 w-full h-8 bg-gradient-to-b from-transparent via-white/5 to-transparent z-0 pointer-events-none"
                    />

                    {index === 0 && <Feature1Widget />}
                    {index === 1 && <Feature2Widget />}
                    {index === 2 && <Feature3Widget />}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}