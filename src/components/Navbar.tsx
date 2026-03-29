import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">SkillFlow</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Pricing', 'Docs', 'Blog'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2">
            Sign in
          </a>
          <a href="#" className="text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-lg transition-colors">
            Get started free
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 py-4 border-t border-white/10 flex flex-col gap-4">
          {['Features', 'Pricing', 'Docs', 'Blog'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">
              {link}
            </a>
          ))}
          <a href="#" className="text-sm font-medium bg-violet-600 text-white px-4 py-2 rounded-lg text-center">
            Get started free
          </a>
        </div>
      )}
    </nav>
  )
}
