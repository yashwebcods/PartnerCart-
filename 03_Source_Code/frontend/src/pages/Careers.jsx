import { motion } from "framer-motion";

export default function Careers() {
  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-[#00a1ff]/10 blur-[180px] pointer-events-none" />

      {/* Heading */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Careers
        </p>

        <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
          Build the Future of B2B Commerce
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          PartnerCart is an early-stage startup focused on building a scalable
          B2B commerce platform. While we are not actively hiring right now,
          we are always excited to connect with passionate people.
        </p>
      </div>

      {/* Message Card */}
      <div className="relative max-w-4xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center"
        >
          <h2 className="text-2xl font-semibold">
            We’re Growing, Step by Step
          </h2>

          <p className="mt-6 text-gray-400 leading-relaxed max-w-2xl mx-auto">
            At the moment, PartnerCart does not have open roles. We are focused
            on building the product, working closely with early users, and
            shaping a strong foundation for the future.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed max-w-2xl mx-auto">
            As the platform grows, we plan to open opportunities across
            technology, marketing, and business operations.
          </p>
        </motion.div>
      </div>

      {/* What We Value */}
      <div className="relative max-w-6xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold">
          What We Value
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Even as a small team, our values guide how we build and grow.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {[
            "Ownership & Responsibility",
            "Learning & Growth",
            "Transparency & Trust",
            "Long-Term Thinking",
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-6 text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Future CTA */}
      <div className="relative max-w-5xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Interested in Working With Us?
        </h2>

        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          If you’re passionate about startups, B2B platforms, or digital
          commerce, feel free to reach out. We’d love to connect for future
          opportunities.
        </p>

        <div className="mt-10">
          <a
            href="mailto:hello@partnercart.com"
            className="inline-block rounded-full bg-white text-black px-8 py-4 font-medium hover:bg-gray-200 transition"
          >
            Say Hello
          </a>
        </div>
      </div>
    </section>
  );
}
