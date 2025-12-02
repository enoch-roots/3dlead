# 3D Models Directory

Place your GLB/GLTF model files here.

## File Format Guidelines

- **Use GLB format** (binary GLTF) for better compression and single-file convenience
- Avoid GLTF + separate texture files when possible
- Keep file sizes reasonable (< 5MB per model ideally)

## Model Optimization

Before adding models to this directory, optimize them:

1. **Use Blender** or **glTF Pipeline** to reduce polygon count
2. **Compress textures** to appropriate resolutions (1024x1024 or 2048x2048)
3. **Remove unnecessary materials** and vertex data
4. **Bake lighting** when possible to reduce runtime calculations

## Tools for Optimization

- [glTF Pipeline](https://github.com/CesiumGS/gltf-pipeline) - CLI tool for compression
- [gltfjsx](https://github.com/pmndrs/gltfjsx) - Convert GLTF to JSX components
- [Blender](https://www.blender.org/) - 3D modeling and optimization

## Usage Example

```typescript
import { ModelLoader } from '@/components/3d'

// In your component:
<ModelLoader modelPath="/models/your-model.glb" scale={1.5} />
```

## Naming Convention

Use kebab-case for file names:
- ✅ `character-robot.glb`
- ✅ `product-showcase.glb`
- ❌ `CharacterRobot.glb`
- ❌ `product showcase.glb`

