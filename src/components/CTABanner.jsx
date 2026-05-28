import { motion } from "framer-motion";
import { useState } from "react";

export default function CTABanner() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (email.includes("@") && email.includes(".")) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="relative py-24 pb-32">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-[40px] border border-white/10 bg-[#111111]/90 backdrop-blur-xl p-12 lg:p-20 overflow-hidden"
        >
          {/* Inner top glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.15),transparent_70%)] pointer-events-none" />

          {/* Top edge gradient line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

          {/* Background large centered glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12),transparent_70%)] blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Lightning bolt icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-8"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </motion.div>

            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 font-heading">
              Ready to launch without the guesswork?
            </h2>

            <p className="text-lg text-white/60 mb-12 max-w-xl">
              Join 2,400+ founders tracking smarter growth. Free forever plan — no credit card needed.
            </p>

            {/* Email Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="w-full max-w-md"
            >
              {!submitted ? (
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500/50 transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmit}
                    className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all whitespace-nowrap"
                  >
                    Get early access
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 flex items-center justify-center gap-3 text-white font-medium"
                >
                  <span className="text-green-400 text-xl">✓</span> You're on the list — we'll be in touch soon!
                </motion.div>
              )}

              <p className="text-white/30 text-xs mt-4">
                No spam. No credit card. Unsubscribe anytime.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}