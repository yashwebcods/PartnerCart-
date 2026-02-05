import { motion } from "framer-motion";

export default function Blog() {
  const blogs = [
    {
      title: "How B2B Businesses Can Go Online Easily",
      desc: "A practical guide for offline and small B2B businesses to start selling online with minimal technical effort.",
      date: "April 2026",
      tag: "B2B Commerce",
      image:
        "https://images.unsplash.com/photo-1556761175-4b46a572b786",
    },
    {
      title: "Why Meta Marketing Matters for B2B Growth",
      desc: "Learn how Facebook and Instagram ads help B2B brands reach the right audience and generate quality leads.",
      date: "April 2026",
      tag: "Meta Marketing",
      image:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113",
    },
    {
      title: "Commission-Based Platforms Explained",
      desc: "Understand how commission-based B2B platforms work and why they are beneficial for growing businesses.",
      date: "April 2026",
      tag: "Business Model",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    },
    {
      title: "How Meta Ads + Dashboard Analytics Work Together",
      desc: "Combining Meta ads with analytics dashboards helps businesses track performance and improve ROI.",
      date: "April 2026",
      tag: "Marketing & Analytics",
      image:
        "https://images.unsplash.com/photo-1557838923-2985c318be48",
    },
  ];

  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-[#00a1ff]/10 blur-[180px] pointer-events-none" />

      {/* Heading */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-sky-400 text-xs uppercase tracking-[0.35em]">
          Blog
        </p>

        <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
          Insights, Marketing & Growth
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Learn about B2B commerce, digital transformation, and how Meta
          marketing helps businesses grow faster.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="relative max-w-7xl mx-auto px-6 mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden backdrop-blur-xl cursor-pointer"
          >
            {/* Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <span className="text-xs uppercase tracking-wider text-sky-400">
                {blog.tag}
              </span>

              <h3 className="mt-3 text-xl font-semibold leading-snug">
                {blog.title}
              </h3>

              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {blog.desc}
              </p>

              <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
                <span>{blog.date}</span>
                <span className="text-sky-400">
                  Read more →
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Meta Marketing Service Highlight */}
      <div className="relative max-w-5xl mx-auto px-6 mt-32 text-center">
        <h2 className="text-2xl md:text-4xl font-semibold">
          We Also Provide Meta Marketing Services
        </h2>

        <p className="mt-6 text-gray-400 max-w-3xl mx-auto">
          Along with our B2B commerce platform, PartnerCart helps businesses
          grow using <strong>Facebook & Instagram (Meta) marketing</strong>.
          From lead generation to performance tracking, we combine marketing
          strategies with dashboard analytics for better results.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            "Facebook & Instagram Ads",
            "Lead Generation Campaigns",
            "Audience Targeting & Retargeting",
            "Ad Performance Analytics",
            "Marketing + Sales Dashboard Integration",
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
    </section>
  );
}
