import dynamic from 'next/dynamic'

const ComparisonScene = dynamic(() => import('@/components/ui/sections/ComparisonScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-indigo-900 text-white">Loading Comparison...</div>,
})

export default function ComparisonDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center">
        <h1 className="text-5xl font-bold mb-4 text-white">Compare Models</h1>
        <p className="text-xl text-white/90">
          Click on a product to select it
        </p>
      </div>

      {/* Hero Section */}
      <section className="h-[calc(100vh-180px)] relative">
        <ComparisonScene />
      </section>

      {/* Feature Comparison */}
      <section className="py-20 px-4 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Side-by-Side Comparison
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-white">
            {/* Standard */}
            <div className="bg-blue-500/20 p-8 rounded-lg backdrop-blur-sm border-2 border-blue-500/50">
              <h3 className="text-3xl font-bold mb-6 text-blue-300">Standard</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">✓</span>
                  <span>Core features included</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">✓</span>
                  <span>Standard support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">✓</span>
                  <span>Monthly updates</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <span className="mr-3">✗</span>
                  <span>Priority support</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <span className="mr-3">✗</span>
                  <span>Advanced analytics</span>
                </li>
              </ul>
              <div className="mt-8 pt-8 border-t border-blue-500/50">
                <div className="text-4xl font-bold text-blue-300">$49<span className="text-lg text-gray-400">/mo</span></div>
              </div>
            </div>

            {/* Premium */}
            <div className="bg-orange-500/20 p-8 rounded-lg backdrop-blur-sm border-2 border-orange-500/50 relative">
              <div className="absolute -top-4 right-4 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                POPULAR
              </div>
              <h3 className="text-3xl font-bold mb-6 text-orange-300">Premium</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">✓</span>
                  <span>All core features</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">✓</span>
                  <span>Priority 24/7 support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">✓</span>
                  <span>Weekly updates</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">✓</span>
                  <span>Advanced analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-400 mr-3">✓</span>
                  <span>Custom integrations</span>
                </li>
              </ul>
              <div className="mt-8 pt-8 border-t border-orange-500/50">
                <div className="text-4xl font-bold text-orange-300">$99<span className="text-lg text-gray-400">/mo</span></div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button className="px-12 py-4 bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-lg font-semibold text-xl hover:shadow-2xl transition">
              Get Started Now
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

