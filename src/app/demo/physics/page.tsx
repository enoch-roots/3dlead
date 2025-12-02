import dynamic from 'next/dynamic'

const PhysicsScene = dynamic(() => import('@/components/3d/physics/PhysicsScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">Loading Physics...</div>,
})

const PhysicsBox = dynamic(() => import('@/components/3d/physics/PhysicsBox'), {
  ssr: false,
})

const PhysicsSphere = dynamic(() => import('@/components/3d/physics/PhysicsSphere'), {
  ssr: false,
})

export default function PhysicsDemo() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header Section */}
      <div className="relative z-20 pt-12 pb-6 text-center bg-gradient-to-b from-black/50 to-transparent">
        <h1 className="text-5xl font-bold mb-4 text-white">Physics Simulation</h1>
        <p className="text-xl text-white/90">
          Click on any object to apply force
        </p>
      </div>

      {/* 3D Scene */}
      <div className="h-[calc(100vh-300px)]">
        <PhysicsScene debug={false} gravity={[0, -9.81, 0]}>
          {/* Stack of boxes */}
          <PhysicsBox position={[0, 8, 0]} color="#ff6600" />
          <PhysicsBox position={[0, 6, 0]} color="#0066ff" />
          <PhysicsBox position={[0, 4, 0]} color="#00ff66" />
          
          {/* Spheres */}
          <PhysicsSphere position={[-2, 10, 0]} radius={0.5} color="#ff00ff" />
          <PhysicsSphere position={[2, 12, 0]} radius={0.7} color="#ffff00" />
          <PhysicsSphere position={[0, 15, 0]} radius={0.6} color="#00ffff" />
        </PhysicsScene>
      </div>

      {/* Info Section */}
      <div className="relative z-20 bg-black/70 text-white p-6 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">⚛️</div>
              <strong className="block mb-1">Rigid Body Physics</strong>
              <p className="text-gray-300 text-sm">Boxes and spheres with mass</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💥</div>
              <strong className="block mb-1">Collision Detection</strong>
              <p className="text-gray-300 text-sm">Objects bounce and interact</p>
            </div>
            <div>
              <div className="text-3xl mb-2">👆</div>
              <strong className="block mb-1">Interactive Forces</strong>
              <p className="text-gray-300 text-sm">Click to apply impulse</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

