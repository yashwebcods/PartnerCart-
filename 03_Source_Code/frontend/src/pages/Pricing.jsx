import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-[#00a1ff]/10 blur-[180px] pointer-events-none" />

      {/* Heading */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Pricing
        </p>

        <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
          Simple & Transparent Pricing
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          A single, straightforward pricing model designed for early-stage and
          growing B2B businesses.
        </p>
      </div>

      {/* Pricing Card */}
      <div className="relative max-w-4xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center"
        >
          {/* Glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[#00a1ff]/20 blur-3xl opacity-40" />

          <h2 className="relative text-2xl font-semibold">
            Early Access Deposit
          </h2>

          <div className="relative mt-6">
            <span className="text-5xl font-bold">₹5,000</span>
            <span className="text-gray-400 text-lg ml-2">one-time</span>
          </div>

          <p className="relative mt-6 text-gray-400 max-w-xl mx-auto">
            A one-time deposit to join PartnerCart during its early access phase
            and begin selling through our B2B platform.
          </p>

          {/* Features */}
          <ul className="relative mt-8 space-y-3 text-sm text-gray-300 text-left max-w-md mx-auto">
            <li>✔ Access to B2B commerce dashboard</li>
            <li>✔ Business & product onboarding support</li>
            <li>✔ Order and commission tracking</li>
            <li>✔ 3.56% commission per delivered order</li>
            <li>✔ Early access to upcoming features</li>
          </ul>

          {/* CTA */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative mt-10"
          >
            <button className="rounded-full bg-white text-black px-10 py-4 font-medium hover:bg-gray-200 transition">
              Get Started with ₹5,000 Deposit
            </button>
          </motion.div>

          <p className="relative mt-6 text-xs text-gray-500">
            *This is an early-access pricing model.
          </p>
        </motion.div>
      </div>

      {/* HOW IT WORKS */}
      <div className="relative max-w-6xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold">
          How the Deposit Works
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Pay Deposit",
              desc: "Pay a one-time ₹5,000 deposit to join PartnerCart early access.",
            },
            {
              title: "Get Onboarded",
              desc: "We help you set up your business, products, and dashboard.",
            },
            {
              title: "Start Selling",
              desc: "Begin managing orders and partners using the platform.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* WHO IS THIS FOR */}
      <div className="relative max-w-6xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Who Is This For?
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          PartnerCart is ideal for businesses that want to start or expand B2B
          selling without heavy technical investment.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            "Small & medium businesses",
            "Wholesale sellers",
            "Manufacturers & distributors",
            "Offline businesses going online",
            "Early-stage B2B startups",
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="relative max-w-6xl mx-auto px-6 mt-32">
        <h2 className="text-2xl md:text-4xl font-semibold text-center">
          Pricing FAQs
        </h2>

        <div className="mt-10 space-y-6 max-w-3xl mx-auto">
          {[
            {
              q: "Is ₹5,000 a subscription fee?",
              a: "No. It is a one-time early access deposit, not a monthly subscription.",
            },
            {
              q: "Are there any hidden charges?",
              a: "No. Only a 3.56% commission is applied on successfully delivered orders.",
            },
            {
              q: "Can pricing change later?",
              a: "Pricing may evolve as the platform grows, but early users will be informed in advance.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <p className="font-medium">
                {item.q}
              </p>
              <p className="mt-2 text-sm text-gray-400">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
