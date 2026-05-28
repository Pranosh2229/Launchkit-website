import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Founder @ Draftly",
      quote: "Launchkit replaced three spreadsheets and a Notion doc. I finally know exactly where my MRR is coming from.",
      metric: "$8k → $21k MRR in 4 months",
      color: "#F97316",
    },
    {
      name: "Priya Nair",
      role: "Co-founder @ Stackform",
      quote: "The churn signals feature alone saved us two enterprise accounts. That's $3,400/mo saved.",
      metric: "Churn reduced by 38%",
      color: "#FB923C",
    },
    {
      name: "Jordan Lee",
      role: "CEO @ Loopbase",
      quote: "I used to dread Monday metrics. Now I open Launchkit and I know in 30 seconds whether we had a good week.",
      metric: "Saves 4+ hours every week",
      color: "#F97316",
    },
    {
      name: "Sarah Chen",
      role: "Founder @ Capsule",
      quote: "The launch checklist kept our whole team aligned during our Product Hunt launch. We hit #2 product of the day.",
      metric: "#2 Product of the Day",
      color: "#FB923C",
    },
    {
      name: "Marcus Webb",
      role: "Solo founder @ Archtype",
      quote: "Finally a dashboard actually built for early-stage. Not enterprise bloatware.",
      metric: "From 0 to 400 users in 6 weeks",
      color: "#F97316",
    },
    {
      name: "Dani Park",
      role: "CTO @ Flowmatic",
      quote: "We integrated Stripe in 2 minutes. The revenue sync is real-time and the forecasting is scarily accurate.",
      metric: "Revenue forecasting accuracy: 94%",
      color: "#FB923C",
    },
  ];

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.05),transparent_40%)] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Top heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-primary text-sm font-medium mb-4 tracking-wide">Testimonials</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Loved by fast-moving founders.
          </h2>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              whileHover={{ scale: 1.02, borderColor: "rgba(249,115,22,0.3)", y: -4 }}
              className="group relative break-inside-avoid rounded-3xl border border-white/10 bg-[#111111]/80 backdrop-blur-xl p-8 hover:border-orange-500/20 transition-colors duration-300 overflow-hidden"
            >
              {/* Inner radial glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.06),transparent_60%)] pointer-events-none" />

              <div className="relative z-10">
                {/* 5 orange stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#F97316">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="text-white/70 text-lg leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                <div className="h-[1px] w-full bg-white/5 mb-6" />

                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-inner"
                    style={{ background: `linear-gradient(135deg, ${testimonial.color}, #EA580C)` }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-medium">{testimonial.name}</h4>
                    <p className="text-white/40 text-xs">{testimonial.role}</p>
                  </div>
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium">
                  {testimonial.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
