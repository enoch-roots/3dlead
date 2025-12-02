import dynamic from 'next/dynamic'

const CinematicScene = dynamic(() => import('@/components/ui/sections/CinematicScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-black text-white">Loading Cinematic...</div>,
})

export default function CinematicDemo() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center bg-gradient-to-b from-black/80 to-transparent">
        <h1 className="text-5xl font-bold mb-4 text-white">Cinematic Animations</h1>
        <p className="text-xl text-white/90">
          Timeline-based camera movements and storytelling
        </p>
      </div>

      {/* 3D Scene */}
      <div className="h-[calc(100vh-300px)]">
        <CinematicScene />
      </div>

      {/* Info Section */}
      <div className="relative z-20 bg-black/70 text-white p-6 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🎥</div>
              <strong className="block mb-1">Camera Keyframes</strong>
              <p className="text-gray-300 text-sm">Smooth camera paths</p>
            </div>
            <div>
              <div className="text-3xl mb-2">⏱️</div>
              <strong className="block mb-1">Timeline Control</strong>
              <p className="text-gray-300 text-sm">Orchestrated animations</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎬</div>
              <strong className="block mb-1">GSAP Integration</strong>
              <p className="text-gray-300 text-sm">Professional easing curves</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

