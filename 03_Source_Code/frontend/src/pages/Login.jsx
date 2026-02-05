import { motion } from "framer-motion";
import logo from "../assets/logo.png"; // optional: your logo

export default function Login() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      {/* Background glow */}
      <div className="absolute inset-0 bg-[#00a1ff]/10 blur-[180px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
      >
        {/* Logo */}
        <div className="flex justify-center">
          <img src={logo} alt="PartnerCart Logo" className="h-10" />
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-2xl font-semibold text-center">
          Welcome Back
        </h2>
        <p className="mt-2 text-sm text-gray-400 text-center">
          Login to your PartnerCart dashboard
        </p>

        {/* Form */}
        <form className="mt-8 space-y-5">
          <div>
            <label className="text-sm text-gray-300">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@business.com"
              className="mt-2 w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-sky-400"
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-400">
              <input type="checkbox" className="accent-sky-400" />
              Remember me
            </label>

            <span className="text-sky-400 hover:underline cursor-pointer">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full rounded-full bg-white text-black py-3 font-medium hover:bg-gray-200 transition"
          >
            Login
          </motion.button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Don’t have an account?{" "}
          <span className="text-sky-400 hover:underline cursor-pointer">
            Request Early Access
          </span>
        </p>
      </motion.div>
    </section>
  );
}
