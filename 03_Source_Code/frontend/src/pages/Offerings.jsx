import { motion } from "framer-motion";

export default function Offerings() {
  const offerings = [
    {
      title: "B2B Commerce Dashboard",
      desc: "A centralized dashboard to manage partners, products, orders, and performance from one place.",
    },
    {
      title: "Partner Onboarding",
      desc: "Simple onboarding flow for businesses to list products and start selling online.",
    },
    {
      title: "Product & Catalog Management",
      desc: "Create, update, and manage product catalogs with pricing and stock control.",
    },
    {
      title: "Order & Commission Tracking",
      desc: "Track orders and automatically calculate a transparent 3.56% commission on delivered orders.",
    },
    {
      title: "Business Analytics",
      desc: "View sales insights, order trends, and performance metrics to make better decisions.",
    },
    {
      title: "Scalable Platform",
      desc: "Built with scalability in mind to support business growth as operations expand.",
    },
  ];
const details = [
    {
      title: "Unified Business Control",
      desc: "PartnerCart provides a single control center where businesses can manage products, partners, pricing, and orders without juggling multiple tools.",
      points: [
        "Centralized admin dashboard",
        "Partner & product control",
        "Order lifecycle tracking",
      ],
    },
    {
      title: "Transparent Commission System",
      desc: "Our commission-based model is simple, predictable, and fair for growing businesses.",
      points: [
        "Flat 3.56% commission",
        "Charged only on delivered orders",
        "Clear revenue breakdown",
      ],
    },
    {
      title: "Insights for Better Decisions",
      desc: "Built-in analytics help businesses understand performance and identify growth opportunities.",
      points: [
        "Sales & order insights",
        "Performance metrics",
        "Growth-ready reporting",
      ],
    },
  ];
  return (
    <>
    <section className="relative bg-black text-white py-28 overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00a1ff]/10 blur-[160px] rounded-full pointer-events-none" />

      {/* Heading */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Offerings
        </p>

        <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
          What PartnerCart Offers
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Our offerings are designed to help early-stage and growing businesses
          launch, manage, and scale their B2B commerce operations efficiently.
        </p>
      </div>

      {/* Offerings Grid */}
      <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {offerings.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.04 }}
            className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-left cursor-pointer"
          >
            {/* Hover Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#00a1ff]/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

            <h3 className="relative text-xl font-semibold">
              {item.title}
            </h3>

            <p className="relative mt-4 text-sm text-gray-400 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>

     <section className="relative bg-black text-white py-28 overflow-hidden">

      {/* Subtle background glow */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-[#00a1ff]/10 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 space-y-24">

        {details.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className={`grid gap-12 items-center md:grid-cols-2 ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* TEXT */}
            <div>
              <h2 className="text-2xl md:text-4xl font-semibold">
                {item.title}
              </h2>

              <p className="mt-4 text-gray-400 max-w-xl">
                {item.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {item.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* VISUAL CARD */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10"
            >
              {/* Glow */}
              <div className="pointer-events-none absolute inset-0 bg-[#00a1ff]/20 blur-3xl rounded-3xl opacity-40" />

              <p className="relative text-sm text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
    </>
  );
}
