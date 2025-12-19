'use client'

/**
 * Brand Kit Showcase
 * Visual reference for all brand components and styles
 */
export default function BrandShowcase() {
  return (
    <div className="min-h-screen bg-brand-gradient">
      {/* Hero Section */}
      <section className="section">
        <div className="container-brand text-center">
          <span className="badge badge-gold mb-6 animate-fade-in">Brand Kit v1.0</span>
          <h1 className="text-fluid-7xl font-display font-bold text-gradient-brand animate-fade-up">
            Blanket Brand Kit
          </h1>
          <p className="text-fluid-xl text-content-secondary mt-6 max-w-2xl mx-auto animate-fade-up delay-200">
            A luxury wellness sleep tech design system built on a refined purple palette.
            All colors are WCAG 2.1 compliant.
          </p>
        </div>
      </section>

      {/* Color Palette */}
      <section className="section bg-surface-secondary">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Color Palette
          </h2>
          
          <h3 className="text-fluid-xl font-semibold text-content-secondary mb-4">
            Brand Purple Scale
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-4 mb-12">
            {[
              { name: '950', color: 'bg-brand-950' },
              { name: '900', color: 'bg-brand-900' },
              { name: '800', color: 'bg-brand-800' },
              { name: '700', color: 'bg-brand-700' },
              { name: '600', color: 'bg-brand-600' },
              { name: '500', color: 'bg-brand-500' },
              { name: '400', color: 'bg-brand-400' },
              { name: '300', color: 'bg-brand-300' },
              { name: '200', color: 'bg-brand-200' },
              { name: '100', color: 'bg-brand-100' },
            ].map((swatch) => (
              <div key={swatch.name} className="text-center">
                <div className={`${swatch.color} h-20 rounded-brand-lg shadow-brand-md mb-2`} />
                <span className="text-content-tertiary text-sm">{swatch.name}</span>
              </div>
            ))}
          </div>

          <h3 className="text-fluid-xl font-semibold text-content-secondary mb-4">
            Accent & Status Colors
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-accent-gold h-20 rounded-brand-lg shadow-brand-md mb-2" />
              <span className="text-content-tertiary text-sm">Gold</span>
            </div>
            <div className="text-center">
              <div className="bg-status-success h-20 rounded-brand-lg shadow-brand-md mb-2" />
              <span className="text-content-tertiary text-sm">Success</span>
            </div>
            <div className="text-center">
              <div className="bg-status-warning h-20 rounded-brand-lg shadow-brand-md mb-2" />
              <span className="text-content-tertiary text-sm">Warning</span>
            </div>
            <div className="text-center">
              <div className="bg-status-error h-20 rounded-brand-lg shadow-brand-md mb-2" />
              <span className="text-content-tertiary text-sm">Error</span>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="section">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Typography
          </h2>
          
          <div className="space-y-6 mb-12">
            <div>
              <span className="text-content-muted text-sm font-mono">text-fluid-7xl</span>
              <p className="text-fluid-7xl font-display font-bold text-content-primary">
                Display Heading
              </p>
            </div>
            <div>
              <span className="text-content-muted text-sm font-mono">text-fluid-5xl</span>
              <p className="text-fluid-5xl font-display font-bold text-content-primary">
                Large Heading
              </p>
            </div>
            <div>
              <span className="text-content-muted text-sm font-mono">text-fluid-3xl</span>
              <p className="text-fluid-3xl font-display font-semibold text-content-primary">
                Section Heading
              </p>
            </div>
            <div>
              <span className="text-content-muted text-sm font-mono">text-fluid-xl</span>
              <p className="text-fluid-xl text-content-secondary">
                Lead paragraph text with secondary styling.
              </p>
            </div>
            <div>
              <span className="text-content-muted text-sm font-mono">text-fluid-base</span>
              <p className="text-fluid-base text-content-secondary">
                Body text for general content. This is the default size for most text on the page.
              </p>
            </div>
          </div>

          <h3 className="text-fluid-xl font-semibold text-content-secondary mb-4">
            Text Gradients
          </h3>
          <div className="space-y-4 mb-12">
            <p className="text-fluid-3xl font-bold text-gradient-brand">Brand Gradient Text</p>
            <p className="text-fluid-3xl font-bold text-gradient-highlight">Highlight Gradient Text</p>
            <p className="text-fluid-3xl font-bold text-gradient-gold">Gold Gradient Text</p>
          </div>

          <h3 className="text-fluid-xl font-semibold text-content-secondary mb-4">
            Headline Gradient Swatches
          </h3>
          <p className="text-content-tertiary text-sm mb-6">
            Custom gradients used throughout headlines on the landing page
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Your Sleep, Elevated */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-brand-400 to-brand-300 mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent mb-2">
                Your Sleep, Elevated
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-brand-400 to-brand-300
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #6363d8 → #8b7bb8
              </code>
            </div>

            {/* Sound/Feel emphasis */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-[#5ab88a] to-[#a8e6cf] mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-[#5ab88a] to-[#a8e6cf] bg-clip-text text-transparent mb-2">
                sound you can feel
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-[#5ab88a] to-[#a8e6cf]
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #5ab88a → #a8e6cf
              </code>
            </div>

            {/* Three Technologies / Better Sleep */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-brand-400 via-brand-300 to-[#7dd3a8] bg-clip-text text-transparent mb-2">
                Better Sleep
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-brand-400 via-brand-300 to-[#7dd3a8]
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #6363d8 → #8b7bb8 → #7dd3a8
              </code>
            </div>

            {/* Optimized? */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-emerald-500 via-emerald-300 to-white mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-emerald-500 via-emerald-300 to-white bg-clip-text text-transparent mb-2">
                Optimized?
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-emerald-500 via-emerald-300 to-white
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #10b981 → #6ee7b7 → #ffffff
              </code>
            </div>

            {/* Maximal Recovery */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-[#7dd3a8] via-brand-300 to-brand-400 mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-[#7dd3a8] via-brand-300 to-brand-400 bg-clip-text text-transparent mb-2">
                Maximal Recovery
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-[#7dd3a8] via-brand-300 to-brand-400
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #7dd3a8 → #8b7bb8 → #6363d8
              </code>
            </div>

            {/* Price Gradient */}
            <div className="card p-6">
              <div className="h-16 rounded-lg bg-gradient-to-r from-[#7dd3a8] to-[#4ade80] mb-4" />
              <p className="text-fluid-xl font-bold bg-gradient-to-r from-[#7dd3a8] to-[#4ade80] bg-clip-text text-transparent mb-2">
                ONLY $699
              </p>
              <code className="text-[10px] text-content-muted font-mono block">
                from-[#7dd3a8] to-[#4ade80]
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #7dd3a8 → #4ade80
              </code>
            </div>
          </div>

          <h3 className="text-fluid-xl font-semibold text-content-secondary mt-12 mb-4">
            Purple + Green Accent
          </h3>
          <p className="text-content-tertiary text-sm mb-6">
            Primary purple with a splash of the primary green
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Purple to Green Corner Splash */}
            <div className="card p-6">
              <div 
                className="aspect-square rounded-xl mb-4"
                style={{
                  background: `
                    radial-gradient(circle at 85% 85%, #7dd3a8 0%, transparent 40%),
                    linear-gradient(135deg, #532c97 0%, #6363d8 100%)
                  `
                }}
              />
              <p className="text-sm font-semibold text-content-primary mb-2">Corner Splash</p>
              <code className="text-[10px] text-content-muted font-mono block">
                radial-gradient + linear-gradient
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #532c97 → #6363d8 + #7dd3a8
              </code>
            </div>

            {/* Purple with Green Glow */}
            <div className="card p-6">
              <div 
                className="aspect-square rounded-xl mb-4"
                style={{
                  background: `
                    radial-gradient(ellipse at 70% 30%, rgba(125, 211, 168, 0.5) 0%, transparent 50%),
                    linear-gradient(180deg, #532c97 0%, #290e56 100%)
                  `
                }}
              />
              <p className="text-sm font-semibold text-content-primary mb-2">Green Glow</p>
              <code className="text-[10px] text-content-muted font-mono block">
                radial-gradient (glow) + linear
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #532c97 → #290e56 + #7dd3a8 glow
              </code>
            </div>

            {/* Diagonal Split */}
            <div className="card p-6">
              <div 
                className="aspect-square rounded-xl mb-4"
                style={{
                  background: `linear-gradient(135deg, #532c97 0%, #6363d8 60%, #7dd3a8 100%)`
                }}
              />
              <p className="text-sm font-semibold text-content-primary mb-2">Diagonal Blend</p>
              <code className="text-[10px] text-content-muted font-mono block">
                linear-gradient 135deg
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #532c97 → #6363d8 → #7dd3a8
              </code>
            </div>

            {/* Mesh Style */}
            <div className="card p-6">
              <div 
                className="aspect-square rounded-xl mb-4"
                style={{
                  background: `
                    radial-gradient(at 20% 80%, rgba(125, 211, 168, 0.6) 0%, transparent 50%),
                    radial-gradient(at 80% 20%, rgba(99, 99, 216, 0.6) 0%, transparent 50%),
                    linear-gradient(135deg, #290e56 0%, #532c97 100%)
                  `
                }}
              />
              <p className="text-sm font-semibold text-content-primary mb-2">Mesh Blend</p>
              <code className="text-[10px] text-content-muted font-mono block">
                dual radial + linear base
              </code>
              <code className="text-[10px] text-content-muted font-mono block mt-1">
                #290e56 → #532c97 + orbs
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="section bg-surface-secondary">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Buttons
          </h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-content-secondary mb-4">Default Size</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary">Primary</button>
                <button className="btn btn-highlight">Highlight</button>
                <button className="btn btn-gold">Gold Premium</button>
                <button className="btn btn-ghost">Ghost</button>
              </div>
            </div>
            
            <div>
              <h3 className="text-content-secondary mb-4">Small Size</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary btn-sm">Primary</button>
                <button className="btn btn-highlight btn-sm">Highlight</button>
                <button className="btn btn-gold btn-sm">Gold</button>
                <button className="btn btn-ghost btn-sm">Ghost</button>
              </div>
            </div>
            
            <div>
              <h3 className="text-content-secondary mb-4">Large Size</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary btn-lg">Primary</button>
                <button className="btn btn-highlight btn-lg">Highlight</button>
                <button className="btn btn-gold btn-lg">Gold</button>
                <button className="btn btn-ghost btn-lg">Ghost</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="section">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Cards
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6">
              <h3 className="text-fluid-lg font-semibold text-content-primary mb-2">
                Basic Card
              </h3>
              <p className="text-content-secondary text-sm">
                Standard card for content sections.
              </p>
            </div>
            
            <div className="card-elevated p-6">
              <h3 className="text-fluid-lg font-semibold text-content-primary mb-2">
                Elevated Card
              </h3>
              <p className="text-content-secondary text-sm">
                For modals, dropdowns, popovers.
              </p>
            </div>
            
            <div className="card-interactive p-6">
              <h3 className="text-fluid-lg font-semibold text-content-primary mb-2">
                Interactive Card
              </h3>
              <p className="text-content-secondary text-sm">
                Hover me for glow effect!
              </p>
            </div>
            
            <div className="card-glass p-6">
              <h3 className="text-fluid-lg font-semibold text-content-primary mb-2">
                Glass Card
              </h3>
              <p className="text-content-secondary text-sm">
                Frosted glass morphism effect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Elements */}
      <section className="section bg-surface-secondary">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Form Elements
          </h2>
          
          <div className="max-w-md space-y-6">
            <div>
              <label className="label">Email Address</label>
              <input className="input" type="email" placeholder="john@example.com" />
            </div>
            
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" placeholder="••••••••" />
            </div>
            
            <div>
              <label className="label">With Error</label>
              <input className="input input-error" defaultValue="invalid@" />
              <p className="text-status-error text-sm mt-1">Please enter a valid email</p>
            </div>
            
            <div>
              <label className="label">Message</label>
              <textarea className="input min-h-[120px]" placeholder="Tell us about yourself..." />
            </div>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="section">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Badges
          </h2>
          
          <div className="flex flex-wrap gap-4">
            <span className="badge badge-primary">Primary</span>
            <span className="badge badge-highlight">Highlight</span>
            <span className="badge badge-gold">Premium</span>
            <span className="badge badge-success">Success</span>
            <span className="badge badge-warning">Warning</span>
            <span className="badge badge-error">Error</span>
          </div>
        </div>
      </section>

      {/* Alerts */}
      <section className="section bg-surface-secondary">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Alerts
          </h2>
          
          <div className="max-w-xl space-y-4">
            <div className="alert alert-success">
              ✓ Your order has been confirmed successfully!
            </div>
            <div className="alert alert-warning">
              ⚠ Your session will expire in 5 minutes.
            </div>
            <div className="alert alert-error">
              ✕ Payment failed. Please try again.
            </div>
            <div className="alert alert-info">
              ℹ New features are available. Check them out!
            </div>
          </div>
        </div>
      </section>

      {/* Effects */}
      <section className="section">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Effects & Utilities
          </h2>
          
          <h3 className="text-content-secondary mb-4">Glass Morphism</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="glass-subtle rounded-brand-xl p-6">
              <p className="text-content-primary">glass-subtle</p>
            </div>
            <div className="glass rounded-brand-xl p-6">
              <p className="text-content-primary">glass</p>
            </div>
            <div className="glass-strong rounded-brand-xl p-6">
              <p className="text-content-primary">glass-strong</p>
            </div>
          </div>

          <h3 className="text-content-secondary mb-4">Shadows & Glows</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-brand-800 rounded-brand-xl p-6 shadow-glow-primary">
              <p className="text-content-primary text-center">glow-primary</p>
            </div>
            <div className="bg-brand-800 rounded-brand-xl p-6 shadow-glow-highlight">
              <p className="text-content-primary text-center">glow-highlight</p>
            </div>
            <div className="bg-brand-800 rounded-brand-xl p-6 shadow-glow-gold">
              <p className="text-content-primary text-center">glow-gold</p>
            </div>
          </div>

          <h3 className="text-content-secondary mb-4">Interactive Effects (Hover)</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="interactive-lift bg-brand-700 rounded-brand-xl p-6 cursor-pointer">
              <p className="text-content-primary text-center">interactive-lift</p>
            </div>
            <div className="interactive-glow bg-brand-700 rounded-brand-xl p-6 cursor-pointer">
              <p className="text-content-primary text-center">interactive-glow</p>
            </div>
            <div className="interactive-highlight-glow bg-brand-700 rounded-brand-xl p-6 cursor-pointer">
              <p className="text-content-primary text-center">interactive-highlight-glow</p>
            </div>
          </div>
        </div>
      </section>

      {/* Animations */}
      <section className="section bg-surface-secondary">
        <div className="container-brand">
          <h2 className="text-fluid-4xl font-display font-bold text-content-primary mb-8">
            Animations
          </h2>
          
          <p className="text-content-secondary mb-6">
            Scroll down and back up to see entrance animations replay.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="card p-6 animate-fade-in">
              <p className="text-content-primary font-semibold">fade-in</p>
            </div>
            <div className="card p-6 animate-fade-up delay-100">
              <p className="text-content-primary font-semibold">fade-up</p>
            </div>
            <div className="card p-6 animate-fade-down delay-200">
              <p className="text-content-primary font-semibold">fade-down</p>
            </div>
            <div className="card p-6 animate-scale-in delay-300">
              <p className="text-content-primary font-semibold">scale-in</p>
            </div>
          </div>
          
          <div className="mt-8">
            <button className="btn btn-primary animate-glow-pulse">
              Pulsing Glow Effect
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section bg-brand-950">
        <div className="container-brand text-center">
          <p className="text-content-tertiary">
            Blanket Brand Kit • Built for luxury wellness tech
          </p>
          <p className="text-content-muted text-sm mt-2">
            All colors WCAG 2.1 AA/AAA compliant
          </p>
        </div>
      </footer>
    </div>
  )
}

