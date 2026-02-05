import { motion } from "framer-motion";
import logo from "../assets/logo.png"; // <-- your logo image

export default function Footer() {
  return (
    <footer className="relative bg-black text-white pt-24 pb-10 overflow-hidden">

      {/* Top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-white/10" />

      {/* Background glow */}
      <div className="absolute inset-0 bg-[#00a1ff]/5 blur-[160px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Main Footer */}
        <div className="grid gap-14 md:grid-cols-4">

          {/* BRAND */}
          <div>
            <img
              src={logo}
              alt="PartnerCart Logo"
              className="h-10 w-auto"
            />

            <p className="mt-5 text-sm text-gray-400 leading-relaxed max-w-sm">
              PartnerCart is an early-stage B2B commerce platform helping
              businesses go online, manage partners, and scale efficiently
              through a single dashboard.
            </p>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Company
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              {["About Us", "Offerings", "Careers", "Blog"].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Resources
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              {["Testimonials", "Pricing", "How It Works", "FAQs"].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              Contact
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              <li>
                Email:{" "}
                <a
                  href="mailto:hello@partnercart.com"
                  className="hover:text-white transition"
                >
                  hello@partnercart.com
                </a>
              </li>

              <li>Location: India</li>

              <li className="text-sky-400 font-medium">
                Early Access Available
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} PartnerCart. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs text-gray-500">
            {["Privacy Policy", "Terms & Conditions", "Refund Policy"].map(
              (item, i) => (
                <span
                  key={i}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
