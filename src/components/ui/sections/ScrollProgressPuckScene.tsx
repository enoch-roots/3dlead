'use client'

import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import ScrollProgressPuckAssembly from '@/components/3d/showcase/ScrollProgressPuckAssembly'

const stages = ['Reveal Speaker', 'Lower Base', 'Add Cap', 'Sealed & Pumping']
const stageColors = ['#00ffff', '#4F46E5', '#8B5CF6', '#ff00ff']

export default function ScrollProgressPuckScene() {
  const [progressPercent, setProgressPercent] = useState(0)
  const [currentStage, setCurrentStage] = useState(0)

  const handleProgressChange = (percent: number, stage: number) => {
    setProgressPercent(percent)
    setCurrentStage(stage)
  }

  return (
    <div className="relative w-full h-screen">
      {/* 3D Canvas */}
      <Canvas className="absolute inset-0">
        <ScrollProgressPuckAssembly 
          triggerId="#puck-progress-section"
          onProgressChange={handleProgressChange}
          stages={stages}
        />
      </Canvas>

      {/* Side Panel - Progress Info */}
      <div className="absolute right-0 top-0 h-full w-80 pointer-events-none flex flex-col justify-center px-8">
        <div className="bg-black/60 backdrop-blur-md rounded-2xl p-8 border border-white/10">
          {/* Progress Percentage */}
          <div 
            className="text-8xl font-bold mb-6 transition-all duration-500 text-center"
            style={{ 
              color: stageColors[currentStage],
              textShadow: `0 0 30px ${stageColors[currentStage]}, 0 0 60px ${stageColors[currentStage]}`,
            }}
          >
            {progressPercent}%
          </div>

          {/* Current Stage */}
          <div 
            className="text-2xl font-semibold mb-8 text-center transition-all duration-500"
            style={{ 
              color: '#ffffff',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            {stages[currentStage]}
          </div>

          {/* Stage List */}
          <div className="space-y-3">
            {stages.map((stage, index) => (
              <div 
                key={index}
                className={`flex items-center p-3 rounded-lg transition-all duration-300 ${
                  index === currentStage 
                    ? 'bg-white/20 border-l-4' 
                    : 'bg-white/5 border-l-4 border-transparent'
                }`}
                style={{
                  borderLeftColor: index === currentStage ? stageColors[index] : 'transparent'
                }}
              >
                <div 
                  className={`w-3 h-3 rounded-full mr-3 transition-all ${
                    index <= currentStage ? 'opacity-100' : 'opacity-30'
                  }`}
                  style={{ 
                    backgroundColor: stageColors[index],
                    boxShadow: index === currentStage ? `0 0 10px ${stageColors[index]}` : 'none'
                  }}
                />
                <span className={`text-sm ${index <= currentStage ? 'text-white' : 'text-gray-500'}`}>
                  {stage}
                </span>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full transition-all duration-300"
              style={{ 
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${stageColors[0]}, ${stageColors[3]})`,
                boxShadow: `0 0 10px ${stageColors[currentStage]}`
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
