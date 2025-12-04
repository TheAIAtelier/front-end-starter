import { Code2, Package, Shield, Sparkles } from 'lucide-react'

const techStack = [
  { name: 'React 19', icon: Code2, color: 'from-cyan-400 to-blue-500' },
  { name: 'TypeScript', icon: Shield, color: 'from-blue-400 to-indigo-500' },
  { name: 'TailwindCSS', icon: Sparkles, color: 'from-teal-400 to-cyan-500' },
  { name: 'Vite', icon: Package, color: 'from-purple-400 to-pink-500' },
]

export function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-white text-center mb-6">About This Starter Kit</h1>
      <p className="text-xl text-white/60 text-center mb-12 max-w-2xl mx-auto">
        Everything you need to build modern, performant React applications. No bloat, just the
        essentials done right.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {techStack.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
          >
            <div
              className={`w-10 h-10 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-medium text-white">{name}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <h2 className="text-xl font-bold text-white mb-4">Included Features</h2>
        <ul className="space-y-3 text-white/70">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-violet-400 rounded-full" />
            React Router v7 for client-side routing
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-400 rounded-full" />
            Zustand for lightweight state management
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-400 rounded-full" />
            Sonner for beautiful toast notifications
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full" />
            Lucide React for icons
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full" />
            ESLint, Prettier & Husky for code quality
          </li>
        </ul>
      </div>
    </div>
  )
}
