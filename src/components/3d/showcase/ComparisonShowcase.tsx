'use client'

import { useState, useMemo } from 'react'
import { ThreeEvent } from '@react-three/fiber'
import { Float, Environment, Text, ContactShadows } from '@react-three/drei'
import { Group } from 'three'
import gsap from 'gsap'

interface Product {
  name: string
  color: string
  position: [number, number, number]
}

interface ComparisonShowcaseProps {
  products?: Product[]
  onProductSelect?: (productName: string) => void
}

/**
 * ComparisonShowcase - Side-by-side product comparison
 * Perfect for "before/after" or "compare models" sections
 * 
 * Usage:
 * <ComparisonShowcase
 *   products={[
 *     { name: 'Basic', color: '#0066ff', position: [-2, 0, 0] },
 *     { name: 'Pro', color: '#ff6600', position: [2, 0, 0] }
 *   ]}
 *   onProductSelect={(name) => console.log(name)}
 * />
 */
export default function ComparisonShowcase({
  products = [
    { name: 'Standard', color: '#0066ff', position: [-2.5, 0, 0] as [number, number, number] },
    { name: 'Premium', color: '#ff6600', position: [2.5, 0, 0] as [number, number, number] },
  ],
  onProductSelect,
}: ComparisonShowcaseProps) {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  
  // Create refs for all products upfront (hooks must be called at top level)
  const productRefs = useMemo(() => products.map(() => ({ current: null as Group | null })), [products])

  const handleProductClick = (productName: string, groupRef: React.RefObject<Group>) => {
    setSelectedProduct(productName)
    onProductSelect?.(productName)

    if (groupRef.current) {
      // Pulse animation
      gsap.to(groupRef.current.scale, {
        x: 1.3,
        y: 1.3,
        z: 1.3,
        duration: 0.3,
        ease: 'back.out(3)',
        yoyo: true,
        repeat: 1,
      })
    }
  }

  return (
    <>
      <Environment preset="warehouse" />

      {products.map((product, index) => {
        const groupRef = productRefs[index]
        const isSelected = selectedProduct === product.name
        
        return (
          <group key={product.name} position={product.position}>
            <Float speed={2 + index} rotationIntensity={0.3} floatIntensity={0.5}>
              <group
                ref={groupRef}
                onClick={(e: ThreeEvent<MouseEvent>) => {
                  e.stopPropagation()
                  handleProductClick(product.name, groupRef)
                }}
                onPointerOver={() => {
                  document.body.style.cursor = 'pointer'
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'default'
                }}
              >
                {/* Product Box */}
                <mesh castShadow>
                  <boxGeometry args={[1.5, 2, 1.5]} />
                  <meshStandardMaterial
                    color={product.color}
                    metalness={0.8}
                    roughness={0.2}
                    emissive={product.color}
                    emissiveIntensity={isSelected ? 0.5 : 0.1}
                  />
                </mesh>

                {/* Product Name Label */}
                <Text
                  position={[0, 1.5, 0]}
                  fontSize={0.3}
                  color="#ffffff"
                  anchorX="center"
                  anchorY="middle"
                >
                  {product.name}
                </Text>

                {/* Selection Indicator */}
                {isSelected && (
                  <>
                    <mesh position={[0, -1.3, 0]}>
                      <cylinderGeometry args={[0.8, 0.8, 0.05, 32]} />
                      <meshStandardMaterial
                        color="#00ff00"
                        emissive="#00ff00"
                        emissiveIntensity={0.8}
                        transparent
                        opacity={0.6}
                      />
                    </mesh>
                    
                    {/* Checkmark */}
                    <mesh position={[0, 2.5, 0]}>
                      <sphereGeometry args={[0.15, 16, 16]} />
                      <meshStandardMaterial
                        color="#00ff00"
                        emissive="#00ff00"
                        emissiveIntensity={1}
                      />
                    </mesh>
                  </>
                )}

                {/* Feature Indicators */}
                {[0, 1, 2].map((i) => (
                  <mesh key={i} position={[0, 0.5 - i * 0.5, 0.8]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial
                      color="#ffffff"
                      emissive="#ffffff"
                      emissiveIntensity={0.5}
                    />
                  </mesh>
                ))}
              </group>
            </Float>

            {/* Podium */}
            <mesh position={[0, -1.5, 0]} receiveShadow>
              <cylinderGeometry args={[0.9, 1, 0.3, 32]} />
              <meshStandardMaterial
                color="#333333"
                metalness={0.6}
                roughness={0.4}
              />
            </mesh>
          </group>
        )
      })}

      {/* Divider Line */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.02, 4, 0.02]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* VS Text */}
      <Text
        position={[0, 0, 0.5]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        VS
      </Text>

      {/* Contact Shadows */}
      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.5}
        scale={20}
        blur={2}
        far={4}
      />

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <spotLight position={[-5, 8, 5]} angle={0.3} intensity={1.5} castShadow />
      <spotLight position={[5, 8, 5]} angle={0.3} intensity={1.5} castShadow />
    </>
  )
}

