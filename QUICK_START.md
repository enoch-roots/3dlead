# Quick Start Guide

Get up and running with 3D Lead Capture in 5 minutes!

## 🚀 Installation

```bash
# Install all dependencies
npm install

# Copy environment template
cp env.example .env.local

# Add your GoHighLevel credentials to .env.local
```

## 🔑 Environment Setup

Edit `.env.local`:

```env
GOHIGHLEVEL_API_KEY=your_api_key_here
GOHIGHLEVEL_LOCATION_ID=your_location_id_here
```

Get these from your GoHighLevel account:
- **Settings** → **Integrations** → **API Key**
- **Settings** → **Company** → **Location ID**

## 🏃 Run the App

```bash
npm run dev
```

Visit:
- **Lead Form**: http://localhost:3000
- **3D Demo**: http://localhost:3000/demo

## 📋 What You Get

### 1. Lead Capture System
- Beautiful, responsive form
- Real-time validation with Zod
- GoHighLevel CRM integration
- Automatic duplicate detection

### 2. 3D Graphics (Phase 1 Complete)
- React Three Fiber setup
- 2 ready-to-use scenes (Base, Scroll)
- Example animated models
- Custom hooks for animations
- Performance monitoring tools

## 🎨 Using 3D Components

### Option 1: Use Example Components

```typescript
'use client'

import dynamic from 'next/dynamic'

const BaseScene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false
})

const ExampleBox = dynamic(() => import('@/components/3d/models/ExampleBox'), {
  ssr: false
})

export default function Page() {
  return (
    <div className="h-screen">
      <BaseScene showPerf={process.env.NODE_ENV === 'development'}>
        <ExampleBox position={[0, 0, 0]} />
      </BaseScene>
    </div>
  )
}
```

### Option 2: Load Your Own Models

1. Place GLB file in `public/models/`
2. Import and use:

```typescript
import { ModelLoader } from '@/components/3d'

<ModelLoader modelPath="/models/your-model.glb" scale={1.5} />
```

### Option 3: Create Custom Animations

```typescript
import { useFloatingAnimation } from '@/components/3d/hooks'

function FloatingModel() {
  const ref = useFloatingAnimation(1, 0.5) // speed, intensity

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="orange" />
      </mesh>
    </group>
  )
}
```

## 🛠️ Key Commands

```bash
# Development
npm run dev              # Start dev server
npm run type-check       # Check TypeScript errors
npm run lint             # Run ESLint

# Production
npm run build            # Build for production
npm start                # Start production server
```

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Lead capture form page |
| `src/app/demo/page.tsx` | 3D demo page |
| `src/components/LeadCaptureForm.tsx` | Form component |
| `src/app/api/leads/route.ts` | Lead submission API |
| `src/lib/gohighlevel.ts` | GHL API client |
| `src/components/3d/` | All 3D components |
| `.env.local` | Environment variables |

## 📚 Documentation

- **[README.md](./README.md)** - Full project documentation
- **[3D_SETUP_GUIDE.md](./3D_SETUP_GUIDE.md)** - Complete 3D guide
- **[src/components/3d/README.md](./src/components/3d/README.md)** - 3D component docs

## 🎯 Next Steps

### For Lead Capture:
1. Customize form fields in `src/types/lead.ts`
2. Update form UI in `src/components/LeadCaptureForm.tsx`
3. Modify GHL integration in `src/app/api/leads/route.ts`

### For 3D Graphics:
1. Add your models to `public/models/`
2. Create custom scenes in `src/components/3d/scenes/`
3. Build interactive components using provided hooks
4. See `3D_SETUP_GUIDE.md` for advanced patterns

## 💡 Tips

- **Always** use `dynamic()` with `ssr: false` for 3D components
- Check browser console for errors (F12)
- Enable perf monitor in dev: `<BaseScene showPerf={true} />`
- Keep model file sizes under 5MB
- Use GLB format for models (not separate GLTF + textures)
- Test on mobile devices (performance differs)

## ⚡ Performance

The app is optimized for production:
- Automatic code splitting
- Dynamic imports for 3D (no SSR overhead)
- Device-aware quality settings
- Texture and model caching
- Tree-shaking for unused code

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Black 3D screen | Check console, verify `ssr: false`, check camera position |
| Form not submitting | Check `.env.local` has correct GHL credentials |
| TypeScript errors | Run `npm run type-check`, ensure TypeScript 5+ |
| Poor 3D performance | Reduce model size, enable perf monitor, check polygon count |
| Hydration errors | Ensure 3D components use `dynamic()` with `ssr: false` |

## 🤝 Need Help?

1. Check the comprehensive docs: `README.md` and `3D_SETUP_GUIDE.md`
2. Browse example code in `src/components/3d/`
3. Visit official docs:
   - [Next.js](https://nextjs.org/docs)
   - [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
   - [GoHighLevel API](https://highlevel.stoplight.io/)

---

**You're ready to build!** 🚀

