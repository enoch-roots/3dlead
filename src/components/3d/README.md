# 3D Components Directory

This directory contains all 3D-related code for the application, following best practices for React Three Fiber (R3F) development.

## Directory Structure

```
3d/
├── scenes/          # Complete 3D scenes with camera, lights, controls
├── models/          # Individual 3D object components
├── hooks/           # Custom hooks for 3D interactions
├── utils/           # Utility functions for performance, loading, etc.
└── index.ts         # Central export file
```

## Architecture Philosophy

### 1. Client-Side Only Rendering

All 3D components MUST be imported with `ssr: false` to prevent WebGL errors during server-side rendering:

```typescript
const Scene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false
})
```

### 2. Component Patterns

#### Scenes
Complete environments with camera, lighting, and controls. Use as top-level 3D containers.

```typescript
<BaseScene showPerf={true}>
  <ExampleBox />
  <ModelLoader modelPath="/models/robot.glb" />
</BaseScene>
```

#### Models
Individual 3D objects that can be composed into scenes.

```typescript
<ExampleBox position={[0, 0, 0]} color="#0066ff" />
```

#### Hooks
Reusable logic for animations, scroll effects, and responsive behavior.

```typescript
const ref = useFloatingAnimation(1, 0.5)
const scale = useResponsive3D({ mobile: 0.5, tablet: 1, desktop: 1.5 })
```

## Available Scenes

### BaseScene
General-purpose scene with orbit controls, lighting, and performance monitoring.

**Props:**
- `showPerf?: boolean` - Show FPS counter (dev only)
- `cameraPosition?: [number, number, number]` - Camera position
- `cameraFov?: number` - Field of view

### ScrollScene
Scene optimized for scroll-based animations using `ScrollControls` from Drei.

**Props:**
- `pages?: number` - Number of scroll pages
- `damping?: number` - Scroll smoothness (0-1)

## Available Models

### ExampleBox
Interactive animated box demonstrating R3F patterns.

### ModelLoader
Generic GLB/GLTF loader with caching.

```typescript
<ModelLoader 
  modelPath="/models/my-model.glb" 
  scale={1.5}
  position={[0, 0, 0]}
/>
```

## Available Hooks

### Animation Hooks

- `useModelAnimation()` - GSAP-based animations
- `useFloatingAnimation()` - Hovering/bobbing effect
- `useRotation()` - Continuous rotation

### Scroll Hooks

- `useScrollAnimation()` - Animate based on scroll position
- `useScrollOpacity()` - Fade in/out on scroll

### Responsive Hooks

- `useResponsive3D()` - Adjust values by screen size
- `useViewportSize()` - Get viewport dimensions
- `useIsMobile()` - Check if mobile viewport

## Performance Best Practices

### 1. Optimize Models
- Keep polygon count under 50k for real-time rendering
- Use LOD (Level of Detail) for complex scenes
- Compress textures appropriately

### 2. Use Instancing for Repeated Objects
For multiple copies of the same object, use `<Instances>` from Drei:

```typescript
<Instances limit={1000}>
  <boxGeometry />
  <meshStandardMaterial />
  {positions.map((pos, i) => (
    <Instance key={i} position={pos} />
  ))}
</Instances>
```

### 3. Implement Frustum Culling
Objects outside the camera view are automatically culled, but you can help:

```typescript
<mesh frustumCulled={true}>
```

### 4. Use `useFrame` Wisely
Avoid heavy calculations in `useFrame`. Debounce or throttle when possible.

### 5. Preload Assets
Preload models and textures before scene loads:

```typescript
import { preloadModel } from '@/components/3d'

preloadModel('/models/heavy-model.glb')
```

## Common Patterns

### Pattern 1: Animated Model on Scroll

```typescript
const ref = useScrollAnimation({
  startY: 0,
  endY: -5,
  startRotationY: 0,
  endRotationY: Math.PI * 2
})

return (
  <ScrollScene pages={3}>
    <group ref={ref}>
      <ModelLoader modelPath="/models/product.glb" />
    </group>
  </ScrollScene>
)
```

### Pattern 2: Responsive Scale

```typescript
const scale = useResponsive3D({
  mobile: 0.5,
  tablet: 1,
  desktop: 1.5
})

return <mesh scale={scale}>...</mesh>
```

### Pattern 3: Interactive Object

```typescript
const [hovered, setHovered] = useState(false)

return (
  <mesh
    onPointerOver={() => setHovered(true)}
    onPointerOut={() => setHovered(false)}
    scale={hovered ? 1.2 : 1}
  >
    <boxGeometry />
    <meshStandardMaterial color={hovered ? 'hotpink' : 'orange'} />
  </mesh>
)
```

## Debugging

### Performance Monitor
Enable in development:

```typescript
<BaseScene showPerf={true}>
```

Shows FPS, memory usage, and render calls.

### Leva Controls
For runtime tweaking, add Leva:

```typescript
import { useControls } from 'leva'

const { position, scale } = useControls({
  position: [0, 0, 0],
  scale: { value: 1, min: 0.1, max: 3 }
})
```

## Resources

- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Drei Helpers](https://github.com/pmndrs/drei)
- [Three.js Docs](https://threejs.org/docs/)
- [PMNDRS Examples](https://docs.pmnd.rs/react-three-fiber/getting-started/examples)

