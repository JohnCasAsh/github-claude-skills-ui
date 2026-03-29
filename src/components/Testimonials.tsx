const testimonials = [
  {
    quote: "SkillFlow cut our PR review time by 60%. The AI catches things our team would miss after 8 hours of coding.",
    name: "Sarah Chen",
    role: "Staff Engineer @ Stripe",
    avatar: "SC",
    color: "from-violet-500 to-indigo-600",
  },
  {
    quote: "I was skeptical about AI tools, but SkillFlow's context-awareness is genuinely impressive. It feels like pair programming.",
    name: "Marcus Rivera",
    role: "Senior Dev @ Vercel",
    avatar: "MR",
    color: "from-blue-500 to-cyan-500",
  },
  {
    quote: "Our junior devs ramp up 3x faster now. SkillFlow explains code, suggests fixes, and teaches best practices inline.",
    name: "Priya Nair",
    role: "Engineering Manager @ Linear",
    avatar: "PN",
    color: "from-pink-500 to-rose-600",
  },
]

export default function Testimonials() {
  return (
    <section className="bg-black py-28 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold text-sm tracking-widest uppercase mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Loved by developers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/20 transition-all">
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">"{t.quote}"</p>

              <div className="flex items-center gap-3 mt-auto">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
