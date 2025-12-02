import dynamic from 'next/dynamic'

const HeroDualScene = dynamic(() => import('@/components/ui/sections/HeroDualScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-orange-900 text-white">Loading Hero...</div>,
})

export default function HeroDualDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-orange-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center">
        <h1 className="text-6xl font-bold mb-4 text-white drop-shadow-lg">
          Dual Product Hero
        </h1>
        <p className="text-2xl text-white/90 drop-shadow-lg">
          Two products. One perfect solution.
        </p>
      </div>

      {/* Hero Section with 3D */}
      <section className="h-[calc(100vh-200px)] relative">
        <HeroDualScene />
      </section>

      {/* CTA Section */}
      <div className="relative z-20 pb-12 text-center">
        <button className="px-8 py-4 bg-white text-purple-900 rounded-lg font-semibold hover:bg-gray-100 transition text-lg shadow-2xl">
          Learn More
        </button>
      </div>

      {/* Info Section */}
      <section className="py-20 px-4 bg-black/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-white">
          <h2 className="text-4xl font-bold mb-8 text-center">Dual Product Showcase</h2>
          <p className="text-xl mb-6 text-center text-gray-300">
            Perfect for showcasing complementary products or product pairs
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">✨ Interactive Connection</h3>
              <p className="text-gray-300">
                Visual energy line connects the products, showing they work together
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">🎨 Colored Lighting</h3>
              <p className="text-gray-300">
                Each product has its own colored light, creating brand identity
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">🌟 Orbiting Particles</h3>
              <p className="text-gray-300">
                Ambient particles create movement and draw attention
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

