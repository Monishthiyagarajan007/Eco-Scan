import Link from 'next/link'
import { Camera, MapPin, CheckCircle } from 'lucide-react'

export default function Home() {
  const steps = [
    {
      icon: Camera,
      title: 'Capture',
      description: 'Take a photo of plastic waste on the roadside using your phone camera',
    },
    {
      icon: MapPin,
      title: 'Detect',
      description: 'Our AI instantly analyzes the image and identifies plastic type and severity',
    },
    {
      icon: CheckCircle,
      title: 'Route',
      description: 'Report gets routed to the nearest collection point for proper disposal',
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">♻️</span>
            </div>
            <span className="font-bold text-xl text-foreground">EcoScan</span>
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard" className="text-foreground hover:text-primary transition">Dashboard</Link>
            <Link href="/leaderboard" className="text-foreground hover:text-primary transition">Leaderboard</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Every roadside plastic reported.
            <br />
            <span className="text-primary">Every plastic routed to reuse.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of citizens using AI to detect and report plastic waste on Indian highways. Together, we&apos;re creating cleaner, more sustainable roads.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Camera className="w-5 h-5" />
            Report Plastic Waste
          </Link>
        </div>

        {/* 3-Step Explainer */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-border card-hover group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                <div className="mt-4 text-4xl font-bold text-primary/20">{idx + 1}</div>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">2,847</div>
            <p className="text-muted-foreground">Reports This Month</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">847 kg</div>
            <p className="text-muted-foreground">Plastic Collected</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">1,203</div>
            <p className="text-muted-foreground">Active Contributors</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to make a difference?</h2>
          <p className="text-lg text-white/90 mb-8">Start reporting plastic waste in your area today</p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
          >
            <Camera className="w-5 h-5" />
            Get Started
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2026 EcoScan. Powered by AI for a cleaner tomorrow.</p>
        </div>
      </footer>
    </main>
  )
}
