import { motion } from "framer-motion";

export default function AboutUs() {
    return (
        <>
            <section className="relative bg-black text-white py-28 overflow-hidden">

                {/* Soft background glow */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00a1ff]/10 blur-[140px] rounded-full pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">

                    {/* LEFT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
                            About Us
                        </p>

                        <h2 className="mt-4 text-3xl md:text-5xl font-semibold leading-tight">
                            Building the Future of <br />
                            B2B Commerce
                        </h2>

                        <p className="mt-6 text-gray-400 leading-relaxed">
                            PartnerCart is an early-stage B2B commerce platform focused on helping
                            small and growing businesses take their first step into online
                            selling. We are currently building a powerful, easy-to-use system
                            that simplifies digital commerce.
                        </p>

                        <p className="mt-4 text-gray-400 leading-relaxed">
                            Our goal is to provide a single dashboard where businesses can manage
                            products, orders, partners, and performance — without needing deep
                            technical knowledge.
                        </p>
                    </motion.div>

                    {/* RIGHT STATS / CARDS */}
                    <div className="grid gap-6 sm:grid-cols-2">

                        {[
                            { title: "Early Stage", desc: "Startup in Active Development" },
                            { title: "Founder-Led", desc: "Built & Managed by the Founder" },
                            { title: "B2B Focus", desc: "Designed for Business-to-Business Use" },
                            { title: "Scalable Vision", desc: "Built to Grow with Businesses" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8, scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                                className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-center cursor-pointer"
                            >
                                {/* Hover Glow */}
                                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#00a1ff]/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

                                <h3 className="relative text-xl font-semibold text-white">
                                    {item.title}
                                </h3>

                                <p className="relative mt-2 text-sm text-gray-400">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>
            <section className="relative bg-black text-white py-28 overflow-hidden">

                {/* Background Glow */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#00a1ff]/10 blur-[140px] rounded-full pointer-events-none" />

                <div className="relative max-w-6xl mx-auto px-6 text-center">
                    <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
                        Our Vision
                    </p>

                    <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
                        A Clear Roadmap to Build <br /> a Scalable B2B Platform
                    </h2>

                    <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
                        PartnerCart is being built step-by-step with a long-term vision to
                        simplify B2B commerce for growing businesses.
                    </p>
                </div>

                {/* Roadmap Steps */}
                <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-8 md:grid-cols-3">

                    {[
                        {
                            phase: "Phase 1",
                            title: "Platform Foundation",
                            desc: "Core dashboard, partner onboarding, product and order management.",
                        },
                        {
                            phase: "Phase 2",
                            title: "Business Growth Tools",
                            desc: "Commission tracking, analytics, marketing insights, and reports.",
                        },
                        {
                            phase: "Phase 3",
                            title: "Scale & Automation",
                            desc: "Payments, shipping integrations, automation, and advanced analytics.",
                        },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.04 }}
                            className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-left cursor-pointer"
                        >
                            {/* Hover Glow */}
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#00a1ff]/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

                            <span className="relative inline-block text-xs uppercase tracking-widest text-sky-400">
                                {item.phase}
                            </span>

                            <h3 className="relative mt-3 text-xl font-semibold">
                                {item.title}
                            </h3>

                            <p className="relative mt-4 text-sm text-gray-400 leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </>
    );
}
