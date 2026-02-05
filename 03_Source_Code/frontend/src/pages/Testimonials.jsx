import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Early Access Partner",
      role: "Small Business Owner",
      feedback:
        "PartnerCart’s concept feels very promising. The centralized dashboard idea can really simplify how businesses manage B2B orders and partners.",
    },
    {
      name: "Beta User",
      role: "Wholesale Seller",
      feedback:
        "The commission-based model is clear and transparent. Having everything in one place makes the platform easy to understand and use.",
    },
    {
      name: "Startup Reviewer",
      role: "Product Enthusiast",
      feedback:
        "PartnerCart is building something useful for growing businesses. The roadmap and vision show strong potential for future scalability.",
    },
  ];
const reasons = [
    {
      title: "Founder-Led Development",
      desc: "PartnerCart is being built hands-on with a clear focus on real B2B problems faced by small and growing businesses.",
    },
    {
      title: "Transparent Business Model",
      desc: "A simple 3.56% commission on delivered orders ensures clarity and trust from day one.",
    },
    {
      title: "Early Feedback Driven",
      desc: "Product decisions are guided by early reviewers, beta users, and real business conversations.",
    },
    {
      title: "Scalable Vision",
      desc: "The platform is designed with long-term scalability and automation in mind.",
    },
  ];
  return (
    <>
    <section className="relative bg-black text-white py-28 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-[#00a1ff]/10 to-transparent pointer-events-none" />

      {/* Heading */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Testimonials
        </p>

        <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
          What People Say About PartnerCart
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Feedback from early reviewers and beta users who have explored
          PartnerCart during its development phase.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-8 md:grid-cols-3">
        {testimonials.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.04 }}
            className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-left cursor-pointer"
          >
            {/* Hover glow */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#00a1ff]/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

            {/* Quote icon */}
            <div className="relative text-4xl text-sky-400 leading-none">
              “
            </div>

            <p className="relative mt-4 text-gray-300 text-sm leading-relaxed">
              {item.feedback}
            </p>

            <div className="relative mt-6 border-t border-white/10 pt-4">
              <p className="text-sm font-semibold text-white">
                {item.name}
              </p>
              <p className="text-xs text-gray-400">
                {item.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    <section className="relative bg-black text-white py-28 overflow-hidden">

      {/* Subtle divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Why Trust Us
        </p>

        <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
          Built on Transparency & Vision
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Even at an early stage, PartnerCart is built with clear values that
          prioritize trust, simplicity, and long-term growth.
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-left"
          >
            <h3 className="text-lg font-semibold">
              {item.title}
            </h3>

            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
    </>
  );
}
