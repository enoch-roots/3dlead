# 3D Lead Capture Application

A modern, single-page application (SPA) built with Next.js 14 and TypeScript for capturing leads and integrating with the GoHighLevel CRM platform.

## 🏗️ Architecture Overview

### Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form
- **Validation**: Zod
- **HTTP Client**: Axios
- **CRM Integration**: GoHighLevel API
- **3D Graphics**: React Three Fiber + Three.js
- **3D Helpers**: @react-three/drei
- **Animation**: GSAP + Framer Motion
- **Physics**: @react-three/rapier (optional)

### Project Structure

```
3dlead/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   └── leads/         # Lead submission endpoint
│   │   ├── demo/              # 3D demo page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page with lead form
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── 3d/               # 3D components (R3F)
│   │   │   ├── scenes/       # Complete 3D scenes
│   │   │   ├── models/       # 3D object components
│   │   │   ├── hooks/        # Custom 3D hooks
│   │   │   └── utils/        # Performance & loading utils
│   │   ├── ui/               # UI components
│   │   │   └── sections/     # Page sections
│   │   └── LeadCaptureForm.tsx # Main form component
│   ├── lib/                   # Utility libraries
│   │   └── gohighlevel.ts     # GoHighLevel API client
│   └── types/                 # TypeScript type definitions
│       └── lead.ts            # Lead-related types and schemas
├── public/                    # Static assets
│   ├── models/               # 3D models (GLB files)
│   └── textures/             # Texture images
├── 3D_SETUP_GUIDE.md         # Comprehensive 3D documentation
├── .env.example              # Environment variables template
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## 🔄 Data Flow

1. **User Interaction**: User fills out the lead capture form on the home page
2. **Client-side Validation**: React Hook Form + Zod validate inputs in real-time
3. **Form Submission**: Data is sent to `/api/leads` endpoint via POST request
4. **Server Processing**: 
   - API route validates the data again (server-side)
   - GoHighLevel client checks if contact exists by email
   - Creates new contact or updates existing contact
   - Returns success/error response
5. **User Feedback**: Form displays success message or error details

## 🎯 Key Features

### Type Safety
- Full TypeScript coverage with strict mode enabled
- No `any` types allowed
- Shared validation schema between client and server using Zod

### Form Handling
- **React Hook Form**: Efficient form state management with minimal re-renders
- **Real-time Validation**: Instant feedback on field errors
- **Schema-based Validation**: Single source of truth for validation rules

### GoHighLevel Integration
- **Contact Management**: Automatically creates or updates contacts
- **Duplicate Prevention**: Checks for existing contacts by email
- **Custom Fields**: Supports company name and message fields
- **Source Tracking**: Tags leads with source and custom tags
- **Error Handling**: Graceful error handling with user-friendly messages

### Security & Best Practices
- Environment variables for sensitive data (API keys)
- Server-side validation to prevent tampering
- Type-safe API client with error handling
- No secrets in client-side code

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- GoHighLevel account with API access

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your GoHighLevel credentials:
```env
GOHIGHLEVEL_API_KEY=your_actual_api_key
GOHIGHLEVEL_LOCATION_ID=your_actual_location_id
```

### Step 3: Run Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 🔑 GoHighLevel API Setup

### Getting Your API Key

1. Log in to your GoHighLevel account
2. Navigate to **Settings** → **Integrations**
3. Look for **API Key** or **Developer** section
4. Generate a new API key if you don't have one
5. Copy the API key to your `.env` file

### Finding Your Location ID

1. In GoHighLevel, go to **Settings** → **Company**
2. Your Location ID is typically displayed in the URL or account settings
3. Alternatively, check the API documentation or contact support
4. Copy the Location ID to your `.env` file

### API Endpoints Used

This application uses the following GoHighLevel v1 API endpoints:

- `POST /v1/contacts/` - Create new contact
- `GET /v1/contacts/` - Search for contacts by email
- `PUT /v1/contacts/{contactId}` - Update existing contact

### GoHighLevel SDK Note

While there isn't an official npm package called "gohighlevel-sdk", this project includes a custom-built, type-safe client (`src/lib/gohighlevel.ts`) that wraps the GoHighLevel REST API with:

- Axios-based HTTP client
- TypeScript interfaces for all API interactions
- Error handling and retry logic
- Singleton pattern for efficient connection management

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
```

## 🎨 Customization

### Styling
- Tailwind CSS classes can be modified in components
- Global styles: `src/app/globals.css`
- Theme configuration: `tailwind.config.ts`

### Form Fields
- Add/remove fields in: `src/types/lead.ts` (schema)
- Update form UI in: `src/components/LeadCaptureForm.tsx`
- Modify GoHighLevel payload in: `src/app/api/leads/route.ts`

### GoHighLevel Configuration
- Custom fields mapping: `src/lib/gohighlevel.ts`
- Tags and source labels: `src/app/api/leads/route.ts`

## 🔒 Security Considerations

- ✅ API keys stored in environment variables (never committed to Git)
- ✅ Server-side validation prevents client tampering
- ✅ Type-safe code prevents common runtime errors
- ✅ HTTPS required for production deployments
- ✅ Rate limiting recommended for production (add middleware)

## 📊 Production Deployment

### Recommended Platforms
- **Vercel** (optimal for Next.js)
- **Netlify**
- **AWS Amplify**
- **DigitalOcean App Platform**

### Environment Variables
Make sure to set these in your deployment platform:
- `GOHIGHLEVEL_API_KEY`
- `GOHIGHLEVEL_LOCATION_ID`
- `NODE_ENV=production`

### Build Command
```bash
npm run build
```

### Start Command
```bash
npm start
```

## 🎨 3D Capabilities

This project is fully equipped with React Three Fiber (R3F) for advanced 3D graphics and animations. **Phase 1 & 2 Complete!**

### Phase 1 - Foundation ✅
- ✅ **BaseScene & ScrollScene** - Complete scene environments
- ✅ **ModelLoader** - GLB/GLTF loading with caching
- ✅ **Custom Hooks** - Animation, scroll effects, responsive helpers
- ✅ **Performance Tools** - FPS monitoring, quality settings
- ✅ **Asset Pipeline** - Organized model and texture management

### Phase 2 - Advanced Features ✅
- ✅ **GSAP ScrollTrigger** - Advanced scroll animations
- ✅ **Custom Shaders** - Holographic, wave, and glitch materials
- ✅ **Post-Processing** - Bloom, DOF, vignette, chromatic aberration
- ✅ **Physics Simulation** - Rapier physics with collisions
- ✅ **Product Showcases** - Interactive product displays
- ✅ **Cinematic Animations** - Timeline-based camera and object animations
- ✅ **Particle Systems** - High-performance VFX with thousands of particles

### Quick Start with 3D

1. **View the Demos**: Visit `/demo` for feature hub
2. **Specialized Demos**: `/demo/physics`, `/demo/shaders`, `/demo/particles`, etc.
3. **Read Phase 2 Guide**: See `PHASE_2_COMPLETE.md` for all features
4. **Check Examples**: Browse `src/components/3d/` for patterns

### Adding 3D to Your Pages

```typescript
'use client'

import dynamic from 'next/dynamic'

// Import with ssr: false to prevent WebGL errors
const BaseScene = dynamic(() => import('@/components/3d/scenes/BaseScene'), {
  ssr: false
})

const ExampleBox = dynamic(() => import('@/components/3d/models/ExampleBox'), {
  ssr: false
})

export default function MyPage() {
  return (
    <div className="h-screen">
      <BaseScene>
        <ExampleBox position={[0, 0, 0]} color="#0066ff" />
      </BaseScene>
    </div>
  )
}
```

### 3D Libraries Installed

**Core Stack:**
- `@react-three/fiber` ^8.16.8 - React renderer for Three.js
- `@react-three/drei` ^9.105.6 - Helper components
- `three` ^0.164.1 - Core 3D library

**Physics & Animations:**
- `@react-three/rapier` ^1.3.0 - Physics engine
- `gsap` ^3.12.5 - Professional animations
- `maath` ^0.10.8 - Math utilities

**Effects:**
- `@react-three/postprocessing` ^2.16.2 - Post-processing effects
- `postprocessing` ^6.35.3 - Effect composer

**Dev Tools:**
- `r3f-perf` ^7.2.1 - Performance monitoring
- `leva` ^0.9.35 - Debug controls

For detailed 3D documentation:
- **[3D_SETUP_GUIDE.md](./3D_SETUP_GUIDE.md)** - Phase 1 Foundation
- **[PHASE_2_COMPLETE.md](./PHASE_2_COMPLETE.md)** - Phase 2 Advanced Features

## 🐛 Troubleshooting

### Common Issues

**"API key is required" error**
- Ensure `.env` file exists and contains `GOHIGHLEVEL_API_KEY`
- Restart the development server after adding environment variables

**"Failed to create contact" error**
- Verify your API key has the correct permissions
- Check that your Location ID is correct
- Ensure the GoHighLevel API is accessible (not blocked by firewall)

**TypeScript errors**
- Run `npm run type-check` to see all type errors
- Ensure you're using TypeScript 5+

**3D scene not showing / black screen**
- Ensure you're using `dynamic()` import with `ssr: false`
- Check browser console for WebGL errors
- Verify camera position is not inside geometry
- See `3D_SETUP_GUIDE.md` troubleshooting section

## 📝 License

This project is private and proprietary.

## 🤝 Support

For issues or questions:
1. Check the GoHighLevel API documentation
2. Review the code comments in `src/lib/gohighlevel.ts`
3. Contact your development team

