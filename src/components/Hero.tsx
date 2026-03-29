export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[80px]" />
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-16">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-violet-300 text-sm font-medium">Now with Claude AI integration</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
          Build faster with{' '}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            AI-powered
          </span>
          <br />developer skills
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          SkillFlow supercharges your workflow with intelligent code generation, automated reviews, and context-aware assistance — all inside your IDE.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a href="#pricing" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] text-base">
            Start for free
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a href="#features" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-3.5 rounded-xl transition-all text-base">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            See how it works
          </a>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {[
            { value: '50k+', label: 'Developers' },
            { value: '10M+', label: 'Lines generated' },
            { value: '4.9★', label: 'Avg. rating' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Code preview */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-2 text-xs text-gray-500 font-mono">skillflow.ts</span>
          </div>
          <pre className="p-6 text-sm font-mono text-left overflow-x-auto">
            <code>
              <span className="text-gray-500">// Ask SkillFlow to generate a full API handler</span>{'\n'}
              <span className="text-violet-400">const</span>{' '}
              <span className="text-white">handler</span>{' '}
              <span className="text-gray-400">=</span>{' '}
              <span className="text-blue-400">await</span>{' '}
              <span className="text-green-400">skillflow</span>
              <span className="text-gray-400">.</span>
              <span className="text-yellow-300">generate</span>
              <span className="text-gray-400">{'({'}</span>{'\n'}
              {'  '}
              <span className="text-blue-300">prompt</span>
              <span className="text-gray-400">:</span>{' '}
              <span className="text-orange-300">"REST endpoint for user authentication with JWT"</span>
              <span className="text-gray-400">,</span>{'\n'}
              {'  '}
              <span className="text-blue-300">context</span>
              <span className="text-gray-400">:</span>{' '}
              <span className="text-green-400">currentFile</span>
              <span className="text-gray-400">,</span>{'\n'}
              {'  '}
              <span className="text-blue-300">lang</span>
              <span className="text-gray-400">:</span>{' '}
              <span className="text-orange-300">"typescript"</span>{'\n'}
              <span className="text-gray-400">{'});'}</span>{'\n\n'}
              <span className="text-gray-500">// SkillFlow returns production-ready code ✓</span>{'\n'}
              <span className="text-violet-400">export</span>{' '}
              <span className="text-blue-400">default</span>{' '}
              <span className="text-green-400">handler</span>
              <span className="text-gray-400">;</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
