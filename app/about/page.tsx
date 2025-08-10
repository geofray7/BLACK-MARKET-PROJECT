export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="cyber-grid"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold cyber-glow-text mb-6 glitch-subtle">About the Bazaar</h1>
          <p className="text-xl cyber-accent-text">Welcome to the underground</p>
        </div>

        <div className="space-y-8">
          <section className="cyber-card p-8 scan-lines">
            <h2 className="text-2xl font-bold cyber-accent-text mb-4">Our Mission</h2>
            <p className="cyber-text leading-relaxed">
              In the year 2087, the corporate overlords control everything. But in the shadows, the Black Market Bazaar
              thrives as the last bastion of freedom. We provide access to the technologies they don't want you to have
              - neural enhancements, memory modifications, and emotional augmentations that can change your life
              forever.
            </p>
          </section>

          <section className="cyber-card p-8">
            <h2 className="text-2xl font-bold cyber-accent-text mb-6">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="cyber-card p-6 subtle-glow">
                <h3 className="text-lg font-semibold cyber-blue-text mb-2">1. Browse</h3>
                <p className="cyber-text">Explore our carefully curated selection of illegal futuristic goods.</p>
              </div>
              <div className="cyber-card p-6 subtle-glow">
                <h3 className="text-lg font-semibold cyber-blue-text mb-2">2. Purchase</h3>
                <p className="cyber-text">Pay with untraceable Bitcoin for complete anonymity.</p>
              </div>
              <div className="cyber-card p-6 subtle-glow">
                <h3 className="text-lg font-semibold cyber-blue-text mb-2">3. Receive</h3>
                <p className="cyber-text">Discrete delivery to your location within 24 hours.</p>
              </div>
            </div>
          </section>

          <section className="cyber-card p-8">
            <h2 className="text-2xl font-bold cyber-accent-text mb-4">Security & Privacy</h2>
            <ul className="space-y-3">
              <li className="flex items-center cyber-text">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                All communications are encrypted with quantum-level security
              </li>
              <li className="flex items-center cyber-text">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                Bitcoin-only payments ensure complete anonymity
              </li>
              <li className="flex items-center cyber-text">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                No personal data is stored on our servers
              </li>
              <li className="flex items-center cyber-text">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                Discrete packaging with no identifying marks
              </li>
            </ul>
          </section>

          <section className="cyber-card p-8 border-red-500/30 bg-gradient-to-br from-red-900/10 to-red-800/5">
            <h2 className="text-2xl font-bold text-red-400 mb-4">⚠️ Legal Disclaimer</h2>
            <p className="text-red-300">
              This is a fictional cyberpunk-themed e-commerce demo created for educational and entertainment purposes.
              All products are imaginary and no actual illegal goods are sold. This project is designed for hackathons
              and portfolio demonstrations.
            </p>
          </section>

          <section className="cyber-card p-8">
            <h2 className="text-2xl font-bold cyber-accent-text mb-4">Technology Stack</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="cyber-card p-4 text-center">
                <div className="cyber-blue-text font-bold">Next.js 15</div>
                <div className="text-sm text-slate-400">Framework</div>
              </div>
              <div className="cyber-card p-4 text-center">
                <div className="cyber-blue-text font-bold">TypeScript</div>
                <div className="text-sm text-slate-400">Language</div>
              </div>
              <div className="cyber-card p-4 text-center">
                <div className="cyber-blue-text font-bold">Tailwind CSS</div>
                <div className="text-sm text-slate-400">Styling</div>
              </div>
              <div className="cyber-card p-4 text-center">
                <div className="cyber-blue-text font-bold">Shadcn/ui</div>
                <div className="text-sm text-slate-400">Components</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
