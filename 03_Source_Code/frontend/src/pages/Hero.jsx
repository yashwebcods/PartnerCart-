import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Dashboard from "../assets/dashboard.png";
import AboutUs from "./AboutUs";
import Offerings from "./Offerings";
import Testimonials from "./Testimonials";
import Blog from "./Blog";
import Careers from "./Careers";
import Pricing from "./Pricing";

export default function Hero() {
  const ref = useRef(null);

  // Scroll animation for dashboard
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  const features = [
    {
      title: "Centralized Dashboard",
      desc: "Manage partners, products, orders, and analytics from one unified B2B platform.",
    },
    {
      title: "Commission Based Model",
      desc: "Simple and transparent 3.56% commission on every delivered order with no hidden fees.",
    },
    {
      title: "Built for Scale",
      desc: "Designed to support multiple partners, large catalogs, and high order volumes.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-semibold leading-tight"
          >
            Grow Your Business with a Powerful{" "}
            <span className="text-[#00a1ff]">B2B Commerce Platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Your all-in-one stack to manage partners,
            <br className="hidden md:block" />
            pricing, orders and analytics — built for scale and speed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex justify-center"
          >
            <button className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition">
              Book a Free Demo
            </button>
          </motion.div>
        </div>

        {/* DASHBOARD IMAGE */}
        <div ref={ref} className="relative max-w-7xl mx-auto px-6 pb-32">
          <motion.div
            style={{ scale, opacity }}
            className="relative rounded-2xl p-4 border border-white/10 bg-black shadow-2xl"
          >
            <div className="absolute inset-0 bg-[#00a1ff]/15 blur-3xl rounded-2xl" />
            <img
              src={Dashboard}
              alt="Dashboard Preview"
              className="relative rounded-2xl w-full border border-white/10"
            />
          </motion.div>
        </div>
      </section>

      {/* WHY PARTNERCART */}
      <section className="relative bg-black text-white py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00a1ff]/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sky-400 text-xs uppercase tracking-[0.35em]"
          >
            Why PartnerCart
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-4 text-3xl md:text-5xl font-semibold"
          >
            Built for Modern B2B Businesses
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-gray-400 max-w-2xl mx-auto"
          >
            We help businesses go online, manage partners, and scale B2B commerce
            using a single powerful dashboard.
          </motion.p>
        </div>

        {/* FEATURE CARDS */}
        <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-8 md:grid-cols-3">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, scale: 1.05 }}
              className="group relative cursor-pointer rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
            >
              <div className="absolute inset-0 rounded-2xl bg-[#00a1ff]/20 blur-2xl opacity-0 group-hover:opacity-100 transition" />

              <h3 className="relative text-xl font-semibold">
                {item.title}
              </h3>

              <p className="relative mt-4 text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OTHER SECTIONS */}
      <AboutUs />
      <Offerings />
      <Testimonials />
      <Pricing />
      <Blog />
      <Careers />
    </>
  );
}
