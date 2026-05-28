import { motion } from "framer-motion";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);

  const validateEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubscribe = () => {
    if (submitCount >= 3) {
      setError("Too many attempts. Please try again later.");
      return;
    }
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitCount((c) => c + 1);
    // TODO: wire to real backend with CSRF token + server-side validation
    setSubmitted(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <footer id="footer" className="relative bg-[#0A0A0A] pt-20 pb-10">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Left: Logo & Tagline */}
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white text-sm font-bold">
                ✓
              </div>
              <span className="text-white text-xl font-heading font-semibold">Launchkit</span>
            </a>
            <p className="text-white/40 text-sm max-w-xs">
              The command center for your startup launch.
            </p>
          </div>

          {/* Center Columns */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-medium mb-4">Product</h4>
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {["Features", "Dashboard", "Pricing", "Changelog"].map((item) => (
                <motion.li key={item} variants={itemVariants}>
                  <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-medium mb-4">Company</h4>
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {["About", "Blog", "Careers", "Press"].map((item) => (
                <motion.li key={item} variants={itemVariants}>
                  <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-medium mb-4">Legal</h4>
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <motion.li key={item} variants={itemVariants}>
                  <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right: Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-medium mb-4">Stay in the loop</h4>
            {submitted ? (
              <p className="text-green-400 text-sm">Thanks for subscribing!</p>
            ) : (
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  maxLength={254}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500/50 transition-colors"
                />
                {error && (
                  <p className="text-red-400 text-xs">{error}</p>
                )}
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubscribe}
                  className="w-full bg-white/5 hover:bg-white/10 text-white text-sm font-medium px-4 py-2.5 rounded-lg border border-white/10 transition-colors"
                >
                  Subscribe
                </motion.button>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">© 2025 Launchkit. All rights reserved.</p>
          <p className="text-white/20 text-xs">Built for founders, by founders.</p>
        </div>
      </div>
    </footer>
  );
}