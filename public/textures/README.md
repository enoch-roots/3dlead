# Textures Directory

Place your texture files (images) here.

## Supported Formats

- **PNG** - For textures with alpha channel (transparency)
- **JPG/JPEG** - For opaque textures (smaller file size)
- **WebP** - Modern format with great compression (recommended)
- **HDR/EXR** - For environment maps and lighting

## Texture Types

Common texture maps used in 3D:

- **Diffuse/Color Map** - Base color of the material
- **Normal Map** - Adds surface detail without geometry
- **Roughness Map** - Controls how rough/smooth the surface is
- **Metallic Map** - Defines metallic vs non-metallic areas
- **AO (Ambient Occlusion)** - Adds shadow detail
- **Environment Map** - For reflections and lighting

## Optimization Guidelines

1. **Resolution**: 
   - Mobile: 512x512 or 1024x1024
   - Desktop: 1024x1024 or 2048x2048
   - Avoid 4K textures unless absolutely necessary

2. **Compression**:
   - Use WebP when browser support allows
   - Compress JPG to 80-90% quality
   - Use PNG only when transparency is needed

3. **Mipmaps**:
   - Three.js automatically generates mipmaps
   - Ensure texture dimensions are power of 2 (512, 1024, 2048, etc.)

## Usage Example

```typescript
import { TextureLoader } from 'three'

const texture = new TextureLoader().load('/textures/wood-grain.jpg')
```

Or with the utility:

```typescript
import { AssetPaths } from '@/components/3d'

const texturePath = AssetPaths.texture('wood-grain.jpg')
```

## Naming Convention

Use descriptive kebab-case names:
- ✅ `brick-wall-diffuse.jpg`
- ✅ `metal-rough.png`
- ✅ `character-normal-map.png`

