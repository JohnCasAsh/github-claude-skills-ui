export default function CTA() {
  return (
    <section className="bg-black py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="relative rounded-3xl overflow-hidden border border-violet-500/30 bg-gradient-to-b from-violet-600/20 to-transparent p-16">
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-violet-600/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Ready to 10x your<br />developer productivity?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join 50,000+ developers shipping smarter with SkillFlow.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] text-base">
                Start for free — no card needed
              </a>
            </div>
            <p className="text-gray-600 text-sm mt-4">14-day Pro trial included</p>
          </div>
        </div>
      </div>
    </section>
  )
}
