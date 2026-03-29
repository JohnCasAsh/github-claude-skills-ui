const plans = [
  {
    name: 'Starter',
    price: '0',
    period: 'forever',
    desc: 'Perfect for solo developers exploring AI-assisted coding.',
    cta: 'Get started free',
    ctaStyle: 'bg-white/10 hover:bg-white/20 text-white border border-white/10',
    highlight: false,
    features: [
      '50 generations / month',
      'Basic code review',
      'VS Code extension',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '29',
    period: '/month',
    desc: 'For professional developers who want the full AI experience.',
    cta: 'Start 14-day free trial',
    ctaStyle: 'bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_30px_rgba(124,58,237,0.4)]',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Unlimited generations',
      'Advanced code review',
      'All IDE extensions',
      'Docs auto-generation',
      'Priority support',
      'API access',
    ],
  },
  {
    name: 'Team',
    price: '79',
    period: '/month per seat',
    desc: 'For teams that want to ship together faster.',
    cta: 'Contact sales',
    ctaStyle: 'bg-white/10 hover:bg-white/20 text-white border border-white/10',
    highlight: false,
    features: [
      'Everything in Pro',
      'Team dashboard',
      'CI/CD integration',
      'Custom model fine-tuning',
      'SSO / SAML',
      'Dedicated support',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-black py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold text-sm tracking-widest uppercase mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            No hidden fees. Cancel anytime. Start free, scale as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 ${
                plan.highlight
                  ? 'bg-gradient-to-b from-violet-600/20 to-violet-900/10 border-2 border-violet-500/50'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm">{plan.desc}</p>
              </div>

              <div className="flex items-end gap-1">
                <span className="text-gray-400 text-xl font-medium">$</span>
                <span className="text-5xl font-black text-white">{plan.price}</span>
                <span className="text-gray-400 text-sm mb-1">{plan.period}</span>
              </div>

              <a href="#" className={`w-full text-center font-semibold py-3 rounded-xl transition-all text-sm ${plan.ctaStyle}`}>
                {plan.cta}
              </a>

              <ul className="flex flex-col gap-3">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-violet-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
