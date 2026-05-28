import { motion } from "framer-motion";

const logos = [
  "Stripe",
  "Notion",
  "Linear",
  "Framer",
  "Vercel",
  "Slack",
  "Webflow",
  "Figma",
];

export default function LogoStrip() {
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section className="relative py-20 overflow-hidden border-y border-white/5">
      {/* soft background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent_60%)] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* heading */}
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.22em] uppercase text-muted">
            Trusted by fast-moving startup teams
          </p>
        </div>

        {/* fade masks */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 z-20 bg-gradient-to-r from-bg to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-20 bg-gradient-to-l from-bg to-transparent pointer-events-none" />

          {/* marquee */}
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex w-max gap-16"
          >
            {duplicatedLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center justify-center min-w-[160px]"
              >
                <span className="text-xl font-medium text-white/40 hover:text-orange-400 transition-colors duration-300">
                  {logo}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}