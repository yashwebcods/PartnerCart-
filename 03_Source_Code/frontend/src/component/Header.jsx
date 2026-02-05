import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Offerings", path: "/offerings" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blog", path: "/blog" },
    { name: "Careers", path: "/careers" },
  ];

  return (
    <>
      {/* HEADER */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
          ${scrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="PartnerCart" className="h-10 w-auto" />
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white">
              {navItems.map(item => {
                const active = location.pathname === item.path;
                return (
                  <Link key={item.name} to={item.path} className="relative group">
                    <span className={active ? "text-sky-400" : "group-hover:text-sky-400"}>
                      {item.name}
                    </span>
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0
                      bg-gradient-to-r from-sky-400 to-indigo-500 transition-transform
                      ${active ? "scale-x-100" : "group-hover:scale-x-100"}`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT */}
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="hidden md:block text-sm font-medium text-white hover:text-sky-400"
              >
                Log in
              </Link>

              {/* HAMBURGER */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden text-white focus:outline-none"
              >
                <span className="text-2xl">
                  {open ? "✕" : "☰"}
                </span>
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed top-16 left-0 w-full bg-black/95 backdrop-blur-md z-40 md:hidden"
          >
            <div className="px-6 py-6 space-y-5">
              {navItems.map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`block text-base font-medium ${
                    location.pathname === item.path
                      ? "text-sky-400"
                      : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block mt-4 rounded-full bg-white text-black text-center py-3 font-medium"
              >
                Log in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
