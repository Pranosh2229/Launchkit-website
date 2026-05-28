import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  const plans = [
    {
      name: "Free",
      priceMonthly: 0,
      priceYearly: 0,
      description: "Perfect for exploring.",
      features: [
        "Up to $10k MRR tracked",
        "1 active launch checklist",
        "Basic churn signals",
        "7-day data history",
        "Email support",
      ],
      cta: "Start for free",
      isHighlighted: false,
    },
    {
      name: "Pro",
      priceMonthly: 49,
      priceYearly: 39,
      description: "For scaling startups.",
      features: [
        "Unlimited MRR tracking",
        "Unlimited launch checklists",
        "Advanced churn analysis",
        "90-day data history",
        "Revenue forecasting",
        "Slack & Stripe integrations",
        "Priority support",
      ],
      cta: "Start Pro",
      isHighlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Scale",
      priceMonthly: 99,
      priceYearly: 79,
      description: "For power users.",
      features: [
        "Everything in Pro",
        "Multi-product tracking",
        "Custom dashboards",
        "Unlimited data history",
        "API access",
        "Dedicated onboarding",
        "SLA guarantee",
      ],
      cta: "Start Scale",
      isHighlighted: false,
    },
  ];

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.08),transparent_50%)] pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-primary text-sm font-medium mb-4 tracking-wide">Pricing</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Simple pricing, no surprises.
          </h2>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-sm font-medium ${!isYearly ? "text-white" : "text-white/40"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-8 rounded-full bg-white/10 border border-white/5 p-1 transition-colors hover:bg-white/15"
            >
              <motion.div
                className={`w-6 h-6 rounded-full ${isYearly ? "bg-primary" : "bg-white/50"}`}
                animate={{ x: isYearly ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${isYearly ? "text-white" : "text-white/40"}`}>
                Yearly
              </span>
              <span className="text-[10px] uppercase tracking-wider text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16 pt-4">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              animate={plan.isHighlighted ? { scale: [1, 1.02, 1] } : undefined}
              transition={
                plan.isHighlighted 
                  ? { 
                      opacity: { duration: 0.6, ease: "easeOut", delay: index * 0.1 },
                      y: { duration: 0.6, ease: "easeOut", delay: index * 0.1 },
                      scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }
                  : { duration: 0.6, ease: "easeOut", delay: index * 0.1 }
              }
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl p-8 flex flex-col h-full ${
                plan.isHighlighted
                  ? "bg-[#111111] border border-orange-500/50 shadow-2xl shadow-orange-500/10"
                  : "bg-[#111111]/50 border border-white/10"
              }`}
            >
              {plan.isHighlighted && (
                <>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-primary/20 blur-[32px] rounded-full" />
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg whitespace-nowrap">
                    {plan.badge}
                  </div>
                </>
              )}

              <div className="mb-8 mt-2">
                <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-white/50">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white font-heading">
                  $
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={isYearly ? plan.priceYearly : plan.priceMonthly}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      {isYearly ? plan.priceYearly : plan.priceMonthly}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-white/40">/mo</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3.5 rounded-xl text-sm font-semibold mb-8 transition-all duration-300 ${
                  plan.isHighlighted
                    ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {plan.cta}
              </motion.button>

              <div className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-sm text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
