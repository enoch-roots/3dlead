import dynamic from 'next/dynamic'

// Import the entire showcase scene as a client component
const ShowcaseScene = dynamic(() => import('@/components/ui/sections/ShowcaseScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">Loading Showcase...</div>,
})

export default function ShowcaseDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center">
        <h1 className="text-5xl font-bold mb-4 text-white">Interactive Product Showcase</h1>
        <p className="text-xl text-white/90">
          Professional presentation with studio lighting
        </p>
      </div>

      {/* 3D Scene */}
      <div className="h-[calc(100vh-300px)]">
        <ShowcaseScene />
      </div>

      {/* Info Section */}
      <div className="relative z-20 bg-black/70 text-white p-6 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🔄</div>
              <strong className="block mb-1">Auto-Rotation</strong>
              <p className="text-gray-300 text-sm">Smooth 360° product views</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💡</div>
              <strong className="block mb-1">Studio Lighting</strong>
              <p className="text-gray-300 text-sm">Professional 3-point lighting</p>
            </div>
            <div>
              <div className="text-3xl mb-2">👆</div>
              <strong className="block mb-1">Click to Select</strong>
              <p className="text-gray-300 text-sm">Interactive product selection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

