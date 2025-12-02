/**
 * Central export file for all 3D components
 * Import 3D components from this file to ensure proper tree-shaking
 */

// Scenes
export { default as BaseScene } from './scenes/BaseScene'
export { default as ScrollScene } from './scenes/ScrollScene'

// Models
export { default as ExampleBox } from './models/ExampleBox'
export { default as ModelLoader, preloadModel } from './models/ModelLoader'
export { default as ScrollAnimatedModel } from './models/ScrollAnimatedModel'

// Physics
export { default as PhysicsScene } from './physics/PhysicsScene'
export { default as PhysicsBox } from './physics/PhysicsBox'
export { default as PhysicsSphere } from './physics/PhysicsSphere'

// Particles
export { default as ParticleSystem } from './particles/ParticleSystem'
export { default as Confetti } from './particles/Confetti'

// Effects & Materials
export { default as PostProcessing } from './effects/PostProcessing'
export { HolographicMaterial, WaveMaterial, GlitchMaterial } from './materials/CustomShader'

// Showcase
export { default as ProductShowcase } from './showcase/ProductShowcase'
export { default as InteractiveProduct } from './showcase/InteractiveProduct'
export { default as HeroProductDual } from './showcase/HeroProductDual'
export { default as ScrollRevealProduct } from './showcase/ScrollRevealProduct'
export { default as ComparisonShowcase } from './showcase/ComparisonShowcase'
export { default as ScrollMorphProduct } from './showcase/ScrollMorphProduct'
export { default as ScrollZoomProduct } from './showcase/ScrollZoomProduct'
export { default as ScrollParallaxLayers } from './showcase/ScrollParallaxLayers'
export { default as ScrollProgressProduct } from './showcase/ScrollProgressProduct'
export { default as ScrollMorphPuckAssembly } from './showcase/ScrollMorphPuckAssembly'
export { default as ScrollProgressPuckAssembly } from './showcase/ScrollProgressPuckAssembly'
export { default as ScrollParallaxPuckAssembly } from './showcase/ScrollParallaxPuckAssembly'
export { default as ScrollMorphBlanket } from './showcase/ScrollMorphBlanket'
export { default as ScrollRevealBlanket } from './showcase/ScrollRevealBlanket'
export { default as ScrollMorphLiner } from './showcase/ScrollMorphLiner'
export { default as ScrollRevealLiner } from './showcase/ScrollRevealLiner'
export { default as ScrollMorphComforter } from './showcase/ScrollMorphComforter'
export { default as ScrollRevealComforter } from './showcase/ScrollRevealComforter'
export { default as ScrollProgressBlanketStack } from './showcase/ScrollProgressBlanketStack'
export { default as ScrollProgressComboStack } from './showcase/ScrollProgressComboStack'

// Animations
export { default as CinematicCamera } from './animations/CinematicCamera'
export { default as TimelineAnimation } from './animations/TimelineAnimation'

// Hooks
export * from './hooks'
export * from './hooks/useScrollTrigger'

// Utils
export * from './utils/performance'
export * from './utils/loaders'
