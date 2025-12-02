'use client'

import { useState, useCallback, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import ScrollProgressBlanketStack from '@/components/3d/showcase/ScrollProgressBlanketStack'

const stages = ['Liner Layer', 'Add Comforter', 'Add Cover', 'Complete Stack']
const stageColors = ['#14b8a6', '#f97316', '#8B5CF6', '#ec4899']
const stageIcons = ['🛏️', '🧶', '✨', '🎉']
const stageDescriptions = [
  'Base layer for breathability',
  'Insulation layer descends',
  'Top cover completes the set',
  'Perfect blanket stack ready!'
]

interface ConfettiPiece {
  id: number
  x: number
  y: number
  color: string
  rotation: number
  scale: number
  velocityX: number
  velocityY: number
}

export default function ScrollProgressBlanketStackScene() {
  const [progressPercent, setProgressPercent] = useState(0)
  const [currentStage, setCurrentStage] = useState(0)
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const [showConfetti, setShowConfetti] = useState(false)

  const handleProgressChange = useCallback((percent: number, stage: number) => {
    setProgressPercent(percent)
    setCurrentStage(stage)
  }, [])

  const handleLayerConnect = useCallback(() => {
    // Layer connected - could add sound or other feedback here
  }, [])

  const handleComplete = useCallback(() => {
    // Trigger confetti
    setShowConfetti(true)
    const newConfetti: ConfettiPiece[] = []
    const colors = ['#14b8a6', '#f97316', '#8B5CF6', '#ec4899', '#fbbf24', '#34d399', '#f472b6']
    
    for (let i = 0; i < 100; i++) {
      newConfetti.push({
        id: i,
        x: Math.random() * 100,
        y: -10 - Math.random() * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1,
        velocityX: (Math.random() - 0.5) * 4,
        velocityY: 2 + Math.random() * 4,
      })
    }
    setConfetti(newConfetti)

    // Clear confetti after animation
    setTimeout(() => {
      setShowConfetti(false)
      setConfetti([])
    }, 5000)
  }, [])

  // Animate confetti
  useEffect(() => {
    if (!showConfetti || confetti.length === 0) return

    const interval = setInterval(() => {
      setConfetti(prev => prev.map(piece => ({
        ...piece,
        y: piece.y + piece.velocityY,
        x: piece.x + piece.velocityX,
        rotation: piece.rotation + 5,
        velocityY: piece.velocityY + 0.1, // gravity
      })))
    }, 30)

    return () => clearInterval(interval)
  }, [showConfetti, confetti.length])

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
          {confetti.map(piece => (
            <div
              key={piece.id}
              className="absolute w-3 h-3 rounded-sm"
              style={{
                left: `${piece.x}%`,
                top: `${piece.y}%`,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg) scale(${piece.scale})`,
                boxShadow: `0 0 10px ${piece.color}`,
              }}
            />
          ))}
        </div>
      )}

      {/* 3D Canvas - centered product presentation */}
      <Canvas className="absolute inset-0" camera={{ position: [0, 2, 10], fov: 45 }}>
        <ScrollProgressBlanketStack 
          triggerId="#blanket-stack-section"
          onProgressChange={handleProgressChange}
          onLayerConnect={handleLayerConnect}
          onComplete={handleComplete}
          stages={stages}
        />
      </Canvas>

      {/* Compact Side Panel - Progress Info */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-72 pointer-events-none z-10">
        <div className="bg-black/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl">
          {/* Progress Percentage */}
          <div 
            className="text-6xl font-black mb-2 transition-all duration-300 text-center"
            style={{ 
              color: stageColors[currentStage],
              textShadow: `0 0 40px ${stageColors[currentStage]}, 0 0 80px ${stageColors[currentStage]}`,
            }}
          >
            {progressPercent}%
          </div>

          {/* Current Stage Icon */}
          <div className="text-4xl text-center mb-2">
            {stageIcons[currentStage]}
          </div>

          {/* Current Stage Name */}
          <div 
            className="text-xl font-bold mb-1 text-center transition-all duration-300"
            style={{ color: stageColors[currentStage] }}
          >
            {stages[currentStage]}
          </div>

          {/* Stage Description */}
          <div className="text-gray-400 text-center mb-4 text-xs">
            {stageDescriptions[currentStage]}
          </div>

          {/* Compact Stage List */}
          <div className="space-y-2">
            {stages.map((stage, index) => (
              <div 
                key={index}
                className={`flex items-center p-2 rounded-lg transition-all duration-300 ${
                  index === currentStage 
                    ? 'bg-white/20 scale-105' 
                    : index < currentStage
                    ? 'bg-white/10'
                    : 'bg-white/5'
                }`}
              >
                <div 
                  className={`w-6 h-6 rounded-full mr-2 flex items-center justify-center text-xs transition-all ${
                    index <= currentStage ? 'opacity-100' : 'opacity-30'
                  }`}
                  style={{ 
                    backgroundColor: index <= currentStage ? stageColors[index] : '#333',
                    boxShadow: index === currentStage ? `0 0 20px ${stageColors[index]}` : 'none'
                  }}
                >
                  {index < currentStage ? '✓' : stageIcons[index]}
                </div>
                <span className={`text-xs font-medium ${index <= currentStage ? 'text-white' : 'text-gray-600'}`}>
                  {stage}
                </span>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full transition-all duration-300 rounded-full"
              style={{ 
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${stageColors[0]}, ${stageColors[1]}, ${stageColors[2]}, ${stageColors[3]})`,
                boxShadow: `0 0 20px ${stageColors[currentStage]}`
              }}
            />
          </div>

          {/* Layer Dots */}
          <div className="mt-3 flex justify-center gap-3">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  currentStage > i ? 'scale-110' : 'scale-100'
                }`}
                style={{ 
                  backgroundColor: currentStage >= i ? stageColors[i] : '#333',
                  boxShadow: currentStage >= i ? `0 0 15px ${stageColors[i]}` : 'none'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Completion celebration text */}
      {progressPercent >= 98 && (
        <div className="absolute left-1/2 top-8 -translate-x-1/2 z-20 pointer-events-none">
          <div 
            className="text-4xl font-black text-center animate-pulse"
            style={{
              color: '#ec4899',
              textShadow: '0 0 30px #ec4899, 0 0 60px #ec4899',
            }}
          >
            🎉 STACK COMPLETE! 🎉
          </div>
        </div>
      )}
    </div>
  )
}
