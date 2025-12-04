import { toast } from 'sonner'
import { Bell, Rocket, Zap, Palette } from 'lucide-react'
import { Button, Counter } from '@/components'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Powered by Vite for instant HMR and blazing fast builds.',
  },
  {
    icon: Palette,
    title: 'Beautiful Design',
    description: 'TailwindCSS with custom utilities for stunning UIs.',
  },
  {
    icon: Rocket,
    title: 'Production Ready',
    description: 'TypeScript, ESLint, Prettier & Husky pre-configured.',
  },
]

export function Home() {
  const showNotification = () => {
    toast.success('🎉 Sonner is working!', {
      description: 'Your notifications are ready to go.',
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Modern{' '}
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            React
          </span>{' '}
          Starter
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
          A beautifully crafted starter kit with React 19, TypeScript, TailwindCSS, Zustand, React
          Router, and more. Ready for your next project.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={showNotification}>
            <Bell className="w-5 h-5" />
            Test Notification
          </Button>
          <Button variant="secondary" size="lg">
            Get Started
          </Button>
        </div>
      </section>

      {/* Counter Demo */}
      <section className="mb-20">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Zustand State Demo</h2>
          <p className="text-white/60">Global state management that just works.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">
          <Counter />
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-10">What's Included</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-white/60">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
