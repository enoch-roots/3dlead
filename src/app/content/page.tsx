"use client";

import { useState, useEffect, useCallback } from "react";
import creativesData from "@/data/creatives.json";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Sankey,
  Layer,
  Rectangle,
  BarChart,
  Bar,
  ComposedChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from "recharts";

// Database creative type
interface DbCreative {
  id: string;
  utmContent: string;
  name: string | null;
  platform: string[];
  format: string[];
  lengthSeconds: number | null;
  hookType: string[];
  hookText: string | null;
  hookTimestampSeconds: number | null;
  tone: string[];
  angle: string[];
  visualStylePrimary: string[];
  visualStyleSecondary: string[];
  voiceType: string[];
  voiceSpeaker: string | null;
  ctaType: string[];
  ctaText: string | null;
  editingPacing: string[];
  editingTextOverlays: boolean;
  editingCaptions: boolean;
  productionShotType: string[];
  productionLocation: string[];
  productionLighting: string[];
  spend: number;
  leads: number;
  vips: number;
  vipRate: number | null;
  cpl: number | null;
  cpv: number | null;
  status: string[];
  score: number | null;
  notes: string | null;
  tags: string[];
  version: number;
  assetUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

// Wizard form state
interface WizardFormData {
  utmContent: string;
  name: string;
  platform: string[];
  format: string[];
  lengthSeconds: string;
  hookType: string[];
  hookText: string;
  hookTimestampSeconds: string;
  tone: string[];
  angle: string[];
  visualStylePrimary: string[];
  visualStyleSecondary: string[];
  voiceType: string[];
  voiceSpeaker: string;
  ctaType: string[];
  ctaText: string;
  editingPacing: string[];
  editingTextOverlays: boolean;
  editingCaptions: boolean;
  productionShotType: string[];
  productionLocation: string[];
  productionLighting: string[];
  notes: string;
  status: string[];
  tags: string;
  assetUrl: string;
}

const initialFormData: WizardFormData = {
  utmContent: "",
  name: "",
  platform: [],
  format: [],
  lengthSeconds: "",
  hookType: [],
  hookText: "",
  hookTimestampSeconds: "",
  tone: [],
  angle: [],
  visualStylePrimary: [],
  visualStyleSecondary: [],
  voiceType: [],
  voiceSpeaker: "",
  ctaType: [],
  ctaText: "",
  editingPacing: [],
  editingTextOverlays: false,
  editingCaptions: false,
  productionShotType: [],
  productionLocation: [],
  productionLighting: [],
  notes: "",
  status: [],
  tags: "",
  assetUrl: "",
};

// Platform colors
const platformColors: Record<string, string> = {
  Meta: "bg-blue-500",
  TikTok: "bg-black",
  Google: "bg-red-500",
  YouTube: "bg-red-600",
  Pinterest: "bg-red-700",
};

// Format icons
const formatIcons: Record<string, string> = {
  video: "🎬",
  image: "🖼️",
  carousel: "📑",
  collection: "📦",
  stories: "📱",
};

// Tone colors
const toneColors: Record<string, string> = {
  empathetic: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  excited: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  educational: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  urgent: "bg-red-500/20 text-red-400 border-red-500/30",
  calm: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  humorous: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  aspirational: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

// Wizard steps
const WIZARD_STEPS = [
  { id: 1, name: "Basic Info", description: "UTM content, name, platform, format" },
  { id: 2, name: "Hook & Style", description: "Hook, tone, angle, visual style" },
  { id: 3, name: "Voice & CTA", description: "Voice type, speaker, call to action" },
  { id: 4, name: "Production", description: "Editing and production settings" },
  { id: 5, name: "Review", description: "Review and save" },
];

export default function ContentPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Wizard state
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [formData, setFormData] = useState<WizardFormData>(initialFormData);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Database creatives
  const [dbCreatives, setDbCreatives] = useState<DbCreative[]>([]);
  const [dbLoading, setDbLoading] = useState(false);

  // Lifecycle chart state
  const [showLifecycleChart, setShowLifecycleChart] = useState(false);
  const [selectedCreativeForChart, setSelectedCreativeForChart] = useState<DbCreative | null>(null);
  
  // Sankey diagram state
  const [showSankeyDiagram, setShowSankeyDiagram] = useState(false);
  
  // Pareto chart state
  const [showParetoChart, setShowParetoChart] = useState(false);
  
  // Clusters chart state
  const [showClustersChart, setShowClustersChart] = useState(false);

  // ============================================================================
  // MOCK MODE - Toggle to show demo data for chart visualization
  // Defaults to true in development, false in production
  // Can be overridden with NEXT_PUBLIC_MOCK_CREATIVES=true
  // ============================================================================
  const [mockMode, setMockMode] = useState(
    process.env.NEXT_PUBLIC_MOCK_CREATIVES === "true" || 
    (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_MOCK_CREATIVES !== "false")
  );

  // Sorting state
  type SortField = "leads" | "vips" | "spend" | "decision";
  type SortDirection = "asc" | "desc";
  const [sortField, setSortField] = useState<SortField>("decision");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  // Toggle sort function
  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  // Mock creative data for demonstration - designed to show ALL tier variations
  // Quality Score = 50 (base) + CPL bonus + VIP bonus + velocity bonus
  // Tiers: SCALE (75+), HOLD (50-74), TEST (25-49), KILL (<25), PENDING (no signal)
  const MOCK_CREATIVES: DbCreative[] = [
    // ========== SCALE TIER (75+) - Best performers ==========
    {
      id: "mock-1",
      utmContent: "sleep-testimonial-v1",
      name: "Sleep Testimonial - Sarah",
      platform: ["Meta"],
      format: ["video"],
      lengthSeconds: 45,
      hookType: ["testimonial"],
      hookText: "I used to lie awake for hours...",
      hookTimestampSeconds: 3,
      tone: ["empathetic"],
      angle: ["sleep-improvement"],
      visualStylePrimary: ["lifestyle"],
      visualStyleSecondary: ["cozy"],
      voiceType: ["on-camera"],
      voiceSpeaker: "Sarah M.",
      ctaType: ["soft-ask"],
      ctaText: "Try it yourself",
      editingPacing: ["slow"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["talking-head"],
      productionLocation: ["bedroom"],
      productionLighting: ["natural"],
      spend: 850,
      leads: 85,          // High volume
      vips: 51,           // 60% VIP rate - way above avg
      vipRate: 60.0,
      cpl: 10.00,         // Very low CPL - way below avg
      cpv: 16.67,
      status: ["active"],
      score: 85,
      notes: "Top performer - SCALE immediately",
      tags: ["winner", "scale"],
      version: 2,
      assetUrl: null,
      createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(), // 21 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },
    {
      id: "mock-2",
      utmContent: "anxiety-empathy-v1",
      name: "Anxiety Relief - Emma Story",
      platform: ["Meta", "TikTok"],
      format: ["video"],
      lengthSeconds: 52,
      hookType: ["testimonial"],
      hookText: "My anxiety kept me up every night...",
      hookTimestampSeconds: 3,
      tone: ["empathetic"],
      angle: ["anxiety-relief"],
      visualStylePrimary: ["lifestyle"],
      visualStyleSecondary: ["warm"],
      voiceType: ["on-camera"],
      voiceSpeaker: "Emma L.",
      ctaType: ["soft-ask"],
      ctaText: "Learn more",
      editingPacing: ["slow"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["talking-head"],
      productionLocation: ["bedroom"],
      productionLighting: ["warm"],
      spend: 720,
      leads: 60,          // Good volume
      vips: 33,           // 55% VIP rate
      vipRate: 55.0,
      cpl: 12.00,         // Low CPL
      cpv: 21.82,
      status: ["active"],
      score: 78,
      notes: "Strong performer - ready to scale",
      tags: ["winner", "scale"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },

    // ========== HOLD TIER (50-74) - Average performers ==========
    {
      id: "mock-3",
      utmContent: "recovery-question-v1",
      name: "Recovery Question Hook",
      platform: ["TikTok"],
      format: ["video"],
      lengthSeconds: 30,
      hookType: ["question"],
      hookText: "What if you could fall asleep in under 10 minutes?",
      hookTimestampSeconds: 2,
      tone: ["excited"],
      angle: ["recovery-performance"],
      visualStylePrimary: ["product-focus"],
      visualStyleSecondary: ["minimal"],
      voiceType: ["voiceover"],
      voiceSpeaker: null,
      ctaType: ["urgency"],
      ctaText: "Limited spots available",
      editingPacing: ["fast"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["product-shot"],
      productionLocation: ["studio"],
      productionLighting: ["studio"],
      spend: 500,
      leads: 25,          // Moderate volume
      vips: 10,           // 40% VIP rate - close to avg
      vipRate: 40.0,
      cpl: 20.00,         // Average CPL
      cpv: 50.00,
      status: ["active"],
      score: 58,
      notes: "Decent performer - monitor and optimize",
      tags: ["hold"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },
    {
      id: "mock-4",
      utmContent: "focus-educational-v1",
      name: "Focus Educational Static",
      platform: ["Meta"],
      format: ["image"],
      lengthSeconds: null,
      hookType: ["statement"],
      hookText: "The science of better sleep is simpler than you think",
      hookTimestampSeconds: null,
      tone: ["educational"],
      angle: ["focus-productivity"],
      visualStylePrimary: ["graphic"],
      visualStyleSecondary: ["bold-text"],
      voiceType: ["text-only"],
      voiceSpeaker: null,
      ctaType: ["learn-more"],
      ctaText: "See the research",
      editingPacing: ["moderate"],
      editingTextOverlays: true,
      editingCaptions: false,
      productionShotType: ["graphic"],
      productionLocation: ["n/a"],
      productionLighting: ["n/a"],
      spend: 320,
      leads: 16,          // Lower volume
      vips: 6,            // 37.5% VIP rate
      vipRate: 37.5,
      cpl: 20.00,         // Average CPL
      cpv: 53.33,
      status: ["active"],
      score: 52,
      notes: "Average - needs creative refresh",
      tags: ["hold"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // 8 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },

    // ========== TEST TIER (25-49) - Underperformers worth watching ==========
    {
      id: "mock-5",
      utmContent: "sleep-controversy-v1",
      name: "Sleep Controversy Hook",
      platform: ["TikTok"],
      format: ["video"],
      lengthSeconds: 22,
      hookType: ["controversy"],
      hookText: "Your pillow is ruining your sleep (here's why)",
      hookTimestampSeconds: 1,
      tone: ["urgent"],
      angle: ["sleep-improvement"],
      visualStylePrimary: ["ugc"],
      visualStyleSecondary: ["raw"],
      voiceType: ["on-camera"],
      voiceSpeaker: "Mike T.",
      ctaType: ["direct"],
      ctaText: "Get yours now",
      editingPacing: ["fast"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["selfie"],
      productionLocation: ["home"],
      productionLighting: ["natural"],
      spend: 400,
      leads: 10,          // Low volume
      vips: 2,            // 20% VIP rate - below avg
      vipRate: 20.0,
      cpl: 40.00,         // High CPL - above avg
      cpv: 200.00,
      status: ["active"],
      score: 35,
      notes: "Underperforming - test new angle or kill",
      tags: ["test", "underperformer"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },
    {
      id: "mock-6",
      utmContent: "recovery-direct-v1",
      name: "Recovery Direct CTA",
      platform: ["Meta"],
      format: ["video"],
      lengthSeconds: 18,
      hookType: ["direct"],
      hookText: "Get the best sleep of your life tonight",
      hookTimestampSeconds: 2,
      tone: ["confident"],
      angle: ["recovery-performance"],
      visualStylePrimary: ["product-focus"],
      visualStyleSecondary: ["clean"],
      voiceType: ["voiceover"],
      voiceSpeaker: null,
      ctaType: ["direct"],
      ctaText: "Buy now",
      editingPacing: ["fast"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["product-shot"],
      productionLocation: ["studio"],
      productionLighting: ["studio"],
      spend: 280,
      leads: 7,           // Low volume  
      vips: 2,            // 28.5% VIP rate
      vipRate: 28.5,
      cpl: 40.00,         // High CPL
      cpv: 140.00,
      status: ["active"],
      score: 32,
      notes: "Below average - consider iteration",
      tags: ["test"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days - DIRECTIONAL
      updatedAt: new Date().toISOString(),
    },

    // ========== KILL TIER (<25) - Poor performers ==========
    {
      id: "mock-7",
      utmContent: "anxiety-hard-sell-v1",
      name: "Anxiety Hard Sell Fail",
      platform: ["TikTok"],
      format: ["video"],
      lengthSeconds: 15,
      hookType: ["direct"],
      hookText: "BUY THIS NOW for better sleep!",
      hookTimestampSeconds: 1,
      tone: ["urgent"],
      angle: ["anxiety-relief"],
      visualStylePrimary: ["product-focus"],
      visualStyleSecondary: ["flashy"],
      voiceType: ["voiceover"],
      voiceSpeaker: null,
      ctaType: ["urgency"],
      ctaText: "Limited time only!",
      editingPacing: ["fast"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["product-shot"],
      productionLocation: ["studio"],
      productionLighting: ["studio"],
      spend: 600,
      leads: 8,           // Very low for spend
      vips: 1,            // 12.5% VIP rate - way below avg
      vipRate: 12.5,
      cpl: 75.00,         // Very high CPL - way above avg
      cpv: 600.00,
      status: ["paused"],
      score: 15,
      notes: "KILL - terrible CPL and VIP rate",
      tags: ["kill", "failed"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },
    {
      id: "mock-8",
      utmContent: "focus-clickbait-v1",
      name: "Focus Clickbait Disaster",
      platform: ["Meta"],
      format: ["video"],
      lengthSeconds: 20,
      hookType: ["controversy"],
      hookText: "Doctors don't want you to know this sleep hack",
      hookTimestampSeconds: 2,
      tone: ["sensational"],
      angle: ["focus-productivity"],
      visualStylePrimary: ["ugc"],
      visualStyleSecondary: ["raw"],
      voiceType: ["on-camera"],
      voiceSpeaker: "Random Guy",
      ctaType: ["direct"],
      ctaText: "Click here now",
      editingPacing: ["fast"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["selfie"],
      productionLocation: ["car"],
      productionLighting: ["natural"],
      spend: 450,
      leads: 5,           // Very low
      vips: 0,            // 0% VIP rate
      vipRate: 0,
      cpl: 90.00,         // Terrible CPL
      cpv: null,
      status: ["paused"],
      score: 8,
      notes: "KILL immediately - waste of budget",
      tags: ["kill", "disaster"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days - ACTIONABLE
      updatedAt: new Date().toISOString(),
    },

    // ========== PENDING TIER - Not enough signal yet ==========
    {
      id: "mock-9",
      utmContent: "sleep-new-angle-v1",
      name: "Sleep New Angle - Testing",
      platform: ["Meta"],
      format: ["video"],
      lengthSeconds: 35,
      hookType: ["testimonial"],
      hookText: "As a night shift nurse, sleep was impossible...",
      hookTimestampSeconds: 4,
      tone: ["empathetic"],
      angle: ["sleep-improvement"],
      visualStylePrimary: ["lifestyle"],
      visualStyleSecondary: ["professional"],
      voiceType: ["on-camera"],
      voiceSpeaker: "David R.",
      ctaType: ["soft-ask"],
      ctaText: "See how it works",
      editingPacing: ["slow"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["talking-head"],
      productionLocation: ["living-room"],
      productionLighting: ["natural"],
      spend: 15,          // Below $20 threshold
      leads: 1,           // Below 2 leads threshold
      vips: 1,
      vipRate: 100.0,
      cpl: 15.00,
      cpv: 15.00,
      status: ["active"],
      score: null,
      notes: "Just started - waiting for signal",
      tags: ["new", "pending"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days - EARLY
      updatedAt: new Date().toISOString(),
    },
    {
      id: "mock-10",
      utmContent: "recovery-fresh-v1",
      name: "Recovery Fresh Launch",
      platform: ["TikTok"],
      format: ["video"],
      lengthSeconds: 28,
      hookType: ["question"],
      hookText: "Why do you always wake up tired?",
      hookTimestampSeconds: 2,
      tone: ["curious"],
      angle: ["recovery-performance"],
      visualStylePrimary: ["ugc"],
      visualStyleSecondary: ["authentic"],
      voiceType: ["on-camera"],
      voiceSpeaker: "Alex K.",
      ctaType: ["soft-ask"],
      ctaText: "Find out why",
      editingPacing: ["moderate"],
      editingTextOverlays: true,
      editingCaptions: true,
      productionShotType: ["selfie"],
      productionLocation: ["home"],
      productionLighting: ["natural"],
      spend: 8,           // Way below threshold
      leads: 0,           // No leads yet
      vips: 0,
      vipRate: 0,
      cpl: null,
      cpv: null,
      status: ["active"],
      score: null,
      notes: "Brand new - no data yet",
      tags: ["new"],
      version: 1,
      assetUrl: null,
      createdAt: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(), // 12 hours - EARLY
      updatedAt: new Date().toISOString(),
    },
  ];

  // Use mock data or real data based on mockMode
  const activeCreatives = mockMode ? MOCK_CREATIVES : dbCreatives;

  // Get options from JSON for wizard dropdowns
  const options = (creativesData as Record<string, unknown>)._options as Record<string, string[]>;

  // ============================================================================
  // DERIVED METRICS CALCULATIONS
  // ============================================================================

  // Calculate average CPL across all creatives (for CPL Index)
  const avgCpl = activeCreatives.length > 0
    ? activeCreatives.reduce((sum, c) => sum + (c.cpl || 0), 0) / activeCreatives.filter(c => c.cpl).length || 0
    : 0;

  // Calculate average VIP rate across all creatives
  const avgVipRate = activeCreatives.length > 0
    ? activeCreatives.reduce((sum, c) => sum + (c.vipRate || 0), 0) / activeCreatives.filter(c => c.vipRate).length || 0
    : 0;

  // Derived metrics for a creative
  const getMetrics = (creative: DbCreative) => {
    const daysSinceCreated = Math.max(1, Math.floor(
      (Date.now() - new Date(creative.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    ));

    // Signal phase based on runtime
    // < 3 days (72h) = early, 3-7d = directional, 7d+ = actionable
    const signalPhase: "early" | "directional" | "actionable" = 
      daysSinceCreated < 3 ? "early" : 
      daysSinceCreated < 7 ? "directional" : "actionable";

    // Velocity: leads per day
    const velocity = creative.leads / daysSinceCreated;

    // CPL Index: creative CPL vs average (< 1 = better than avg, > 1 = worse)
    const cplIndex = creative.cpl && avgCpl > 0 ? creative.cpl / avgCpl : null;

    // Confidence Score: spend-adjusted signal strength
    // Higher leads + higher spend = more confidence the result is real
    const confidence = creative.leads * Math.log(creative.spend + 1);

    // Confidence level for visual cues
    // 0-2 = noise, 2-10 = weak, 10-30 = strong, 30+ = scale-ready
    const confidenceLevel: "noise" | "weak" | "strong" | "scale-ready" =
      confidence < 2 ? "noise" :
      confidence < 10 ? "weak" :
      confidence < 30 ? "strong" : "scale-ready";

    // VIP Rate Index: creative VIP rate vs average
    const vipRateIndex = creative.vipRate && avgVipRate > 0 ? creative.vipRate / avgVipRate : null;

    // Check if we have minimum signal threshold for quality score
    // Requires: leads >= 2 OR spend >= $20
    const hasMinimumSignal = creative.leads >= 2 || creative.spend >= 20;

    // Quality Score: Composite (0-100) - only computed with sufficient signal
    let qualityScore: number | null = null;
    if (hasMinimumSignal) {
      let score = 50; // baseline
      if (cplIndex !== null) {
        score += (1 - Math.min(cplIndex, 2)) * 20; // Better CPL = higher score
      }
      if (vipRateIndex !== null) {
        score += (vipRateIndex - 1) * 15; // Better VIP rate = higher score
      }
      score += Math.min(velocity * 5, 15); // Velocity bonus (capped)
      qualityScore = Math.max(0, Math.min(100, score)); // Clamp 0-100
    }

    return {
      daysSinceCreated,
      signalPhase,
      velocity,
      cplIndex,
      confidence,
      confidenceLevel,
      vipRateIndex,
      qualityScore,
      hasMinimumSignal,
    };
  };

  // Get performance tier based on quality score
  const getTier = (score: number | null): { label: string; color: string } => {
    if (score === null) return { label: "PENDING", color: "text-brand-400 bg-brand-700/50" };
    if (score >= 75) return { label: "SCALE", color: "text-emerald-400 bg-emerald-500/20" };
    if (score >= 50) return { label: "HOLD", color: "text-amber-400 bg-amber-500/20" };
    if (score >= 25) return { label: "TEST", color: "text-blue-400 bg-blue-500/20" };
    return { label: "KILL", color: "text-red-400 bg-red-500/20" };
  };

  // Get tier sort value (for decision sorting)
  const getTierSortValue = (score: number | null): number => {
    if (score === null) return 0; // PENDING
    if (score >= 75) return 4; // SCALE
    if (score >= 50) return 3; // HOLD
    if (score >= 25) return 2; // TEST
    return 1; // KILL
  };

  // Sorted creatives based on current sort field and direction
  const sortedCreatives = [...activeCreatives].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case "leads":
        comparison = a.leads - b.leads;
        break;
      case "vips":
        comparison = a.vips - b.vips;
        break;
      case "spend":
        comparison = a.spend - b.spend;
        break;
      case "decision":
        const aScore = getMetrics(a).qualityScore;
        const bScore = getMetrics(b).qualityScore;
        comparison = getTierSortValue(aScore) - getTierSortValue(bScore);
        break;
    }
    
    return sortDirection === "desc" ? -comparison : comparison;
  });

  // Get decision reason in plain language
  const getDecisionReason = (
    metrics: ReturnType<typeof getMetrics>,
    creative: DbCreative
  ): string => {
    if (!metrics.hasMinimumSignal) {
      return `Needs ≥2 leads or ≥$20 spend`;
    }
    if (metrics.signalPhase === "early") {
      return `Early signal (${metrics.daysSinceCreated}d runtime)`;
    }
    if (metrics.qualityScore !== null) {
      if (metrics.qualityScore >= 75) {
        return `High efficiency, ready to scale`;
      }
      if (metrics.qualityScore >= 50) {
        return `Performing at average, monitor`;
      }
      if (metrics.qualityScore >= 25) {
        return `Below average, iterate or test`;
      }
      return `Underperforming, consider pausing`;
    }
    return `Collecting data (${creative.leads} leads, $${creative.spend})`;
  };

  // ============================================================================
  // LIFECYCLE CURVE GENERATION
  // ============================================================================

  // Generate lifecycle curve data for a creative
  // This projects performance over time using a fatigue decay model
  const generateLifecycleCurve = (creative: DbCreative) => {
    const daysSinceCreated = Math.max(1, Math.floor(
      (Date.now() - new Date(creative.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    ));
    
    // Current velocity (leads per day)
    const currentVelocity = creative.leads / daysSinceCreated;
    
    // Project curve for 60 days
    const projectionDays = 60;
    
    // Creative fatigue model parameters
    // Peak performance typically occurs between day 3-7
    // Fatigue starts around day 14-21
    // 50% drop by day 30-45 (depending on audience size)
    const peakDay = 5;
    const fatigueStartDay = 14;
    const halfLifeDay = 35;
    
    // Build curve data
    const curveData = [];
    
    for (let day = 1; day <= projectionDays; day++) {
      // Performance curve model:
      // 1. Ramp up phase (day 1-5): algorithm learning
      // 2. Peak phase (day 5-14): optimal delivery
      // 3. Fatigue phase (day 14+): diminishing returns
      
      let performanceMultiplier = 1;
      
      if (day < peakDay) {
        // Ramp up: starts at 60%, reaches 100% at peak
        performanceMultiplier = 0.6 + (0.4 * (day / peakDay));
      } else if (day < fatigueStartDay) {
        // Peak: stable at 100%
        performanceMultiplier = 1;
      } else {
        // Fatigue: exponential decay
        const daysIntoFatigue = day - fatigueStartDay;
        const decayRate = 0.693 / (halfLifeDay - fatigueStartDay); // ln(2) / half-life
        performanceMultiplier = Math.exp(-decayRate * daysIntoFatigue);
      }
      
      // Projected velocity for this day
      const projectedVelocity = currentVelocity * performanceMultiplier;
      
      // CPL projection (inverse relationship with performance)
      const baseCpl = creative.cpl || avgCpl || 25;
      const projectedCpl = baseCpl / Math.max(0.3, performanceMultiplier);
      
      curveData.push({
        day,
        velocity: Math.max(0, projectedVelocity),
        cpl: projectedCpl,
        // Mark actual vs projected
        isActual: day <= daysSinceCreated,
        // Thresholds
        isCurrentDay: day === daysSinceCreated,
        isFatigueStart: day === fatigueStartDay,
        isRefreshNeeded: performanceMultiplier < 0.5,
      });
    }
    
    return {
      curveData,
      daysSinceCreated,
      currentVelocity,
      peakDay,
      fatigueStartDay,
      halfLifeDay,
      // Calculate key insights
      daysUntilFatigue: Math.max(0, fatigueStartDay - daysSinceCreated),
      daysUntilRefresh: Math.max(0, halfLifeDay - daysSinceCreated),
      fatiguePhase: daysSinceCreated >= fatigueStartDay ? "fatiguing" : 
                    daysSinceCreated >= peakDay ? "peak" : "ramping",
    };
  };

  // Open lifecycle chart for a creative
  const openLifecycleChart = (creative: DbCreative) => {
    setSelectedCreativeForChart(creative);
    setShowLifecycleChart(true);
  };

  // ============================================================================
  // SANKEY DIAGRAM - Hook → Outcome Flow
  // ============================================================================

  // Generate Sankey diagram data from creatives
  // Flow: Hook Type → Angle → CTA Type → CPL Tier
  const generateSankeyData = () => {
    if (activeCreatives.length === 0) return null;

    // Define CPL tiers
    const getCplTier = (cpl: number | null): string => {
      if (cpl === null) return "No CPL";
      if (cpl < 15) return "🟢 Low CPL (<$15)";
      if (cpl < 30) return "🟡 Mid CPL ($15-30)";
      return "🔴 High CPL (>$30)";
    };

    // Collect all unique values for each layer
    const hooks = new Set<string>();
    const angles = new Set<string>();
    const ctas = new Set<string>();
    const cplTiers = new Set<string>();

    // First pass: collect all unique values
    activeCreatives.forEach((creative) => {
      const hook = creative.hookType[0] || "unknown";
      const angle = creative.angle[0] || creative.tone[0] || "unknown";
      const cta = creative.ctaType[0] || "unknown";
      const tier = getCplTier(creative.cpl);

      hooks.add(hook);
      angles.add(angle);
      ctas.add(cta);
      cplTiers.add(tier);
    });

    // Build nodes array
    const nodes: { name: string }[] = [];
    const nodeIndex: Record<string, number> = {};
    let idx = 0;

    // Layer 1: Hooks
    hooks.forEach((h) => {
      nodeIndex[`hook:${h}`] = idx++;
      nodes.push({ name: h });
    });

    // Layer 2: Angles
    angles.forEach((a) => {
      nodeIndex[`angle:${a}`] = idx++;
      nodes.push({ name: a });
    });

    // Layer 3: CTAs
    ctas.forEach((c) => {
      nodeIndex[`cta:${c}`] = idx++;
      nodes.push({ name: c });
    });

    // Layer 4: CPL Tiers
    cplTiers.forEach((t) => {
      nodeIndex[`tier:${t}`] = idx++;
      nodes.push({ name: t });
    });

    // Build links with aggregated values
    const linkCounts: Record<string, number> = {};

    activeCreatives.forEach((creative) => {
      const hook = creative.hookType[0] || "unknown";
      const angle = creative.angle[0] || creative.tone[0] || "unknown";
      const cta = creative.ctaType[0] || "unknown";
      const tier = getCplTier(creative.cpl);

      // Weight by leads (or 1 if no leads)
      const weight = Math.max(creative.leads, 1);

      // Hook → Angle
      const key1 = `hook:${hook}|angle:${angle}`;
      linkCounts[key1] = (linkCounts[key1] || 0) + weight;

      // Angle → CTA
      const key2 = `angle:${angle}|cta:${cta}`;
      linkCounts[key2] = (linkCounts[key2] || 0) + weight;

      // CTA → CPL Tier
      const key3 = `cta:${cta}|tier:${tier}`;
      linkCounts[key3] = (linkCounts[key3] || 0) + weight;
    });

    // Convert to links array
    const links: { source: number; target: number; value: number }[] = [];

    Object.entries(linkCounts).forEach(([key, value]) => {
      const [sourceKey, targetKey] = key.split("|");
      const source = nodeIndex[sourceKey];
      const target = nodeIndex[targetKey];

      if (source !== undefined && target !== undefined) {
        links.push({ source, target, value });
      }
    });

    return { nodes, links };
  };

  // Custom node component for Sankey
  const SankeyNode = ({
    x,
    y,
    width,
    height,
    index,
    payload,
  }: {
    x: number;
    y: number;
    width: number;
    height: number;
    index: number;
    payload: { name: string; value: number };
  }) => {
    // Color based on node type/position
    const getNodeColor = (name: string, idx: number) => {
      if (name.includes("🟢")) return "#10B981";
      if (name.includes("🟡")) return "#F59E0B";
      if (name.includes("🔴")) return "#EF4444";
      if (name === "No CPL") return "#6B7280";
      
      // Color by layer
      const sankeyData = generateSankeyData();
      if (!sankeyData) return "#8B5CF6";
      
      const hooksCount = activeCreatives.reduce((set, c) => set.add(c.hookType[0] || "unknown"), new Set()).size;
      const anglesCount = activeCreatives.reduce((set, c) => set.add(c.angle[0] || c.tone[0] || "unknown"), new Set()).size;
      const ctasCount = activeCreatives.reduce((set, c) => set.add(c.ctaType[0] || "unknown"), new Set()).size;
      
      if (idx < hooksCount) return "#8B5CF6"; // Purple for hooks
      if (idx < hooksCount + anglesCount) return "#EC4899"; // Pink for angles
      if (idx < hooksCount + anglesCount + ctasCount) return "#3B82F6"; // Blue for CTAs
      return "#10B981"; // Green for tiers
    };

    return (
      <Layer key={`sankey-node-${index}`}>
        <Rectangle
          x={x}
          y={y}
          width={width}
          height={height}
          fill={getNodeColor(payload.name, index)}
          fillOpacity={0.9}
        />
        <text
          x={x + width + 6}
          y={y + height / 2}
          textAnchor="start"
          dominantBaseline="middle"
          fontSize={11}
          fill="#E5E7EB"
        >
          {payload.name}
        </text>
      </Layer>
    );
  };

  // ============================================================================
  // PARETO CHART - 80/20 Analysis
  // ============================================================================

  // Generate Pareto chart data
  const generateParetoData = () => {
    if (activeCreatives.length === 0) return null;

    // Sort creatives by leads descending
    const sorted = [...activeCreatives].sort((a, b) => b.leads - a.leads);
    const totalLeads = sorted.reduce((sum, c) => sum + c.leads, 0);
    
    if (totalLeads === 0) return null;

    // Calculate cumulative percentage
    let cumulative = 0;
    const chartData = sorted.map((creative, index) => {
      cumulative += creative.leads;
      return {
        name: creative.name || creative.utmContent,
        leads: creative.leads,
        percentage: (creative.leads / totalLeads) * 100,
        cumulative: (cumulative / totalLeads) * 100,
        rank: index + 1,
        creative,
      };
    });

    // Find where 80% of leads come from
    const top80Index = chartData.findIndex(d => d.cumulative >= 80);
    const top20Count = Math.ceil(sorted.length * 0.2);
    const top20Leads = sorted.slice(0, top20Count).reduce((sum, c) => sum + c.leads, 0);
    const top20Percentage = (top20Leads / totalLeads) * 100;

    // Analyze attribute commonality among top performers
    const topPerformers = sorted.slice(0, Math.max(top80Index + 1, top20Count));
    
    const attributeCount: Record<string, Record<string, number>> = {
      hookType: {},
      tone: {},
      angle: {},
      ctaType: {},
      format: {},
      platform: {},
    };

    topPerformers.forEach((creative) => {
      creative.hookType.forEach(h => {
        attributeCount.hookType[h] = (attributeCount.hookType[h] || 0) + 1;
      });
      creative.tone.forEach(t => {
        attributeCount.tone[t] = (attributeCount.tone[t] || 0) + 1;
      });
      creative.angle.forEach(a => {
        attributeCount.angle[a] = (attributeCount.angle[a] || 0) + 1;
      });
      creative.ctaType.forEach(c => {
        attributeCount.ctaType[c] = (attributeCount.ctaType[c] || 0) + 1;
      });
      creative.format.forEach(f => {
        attributeCount.format[f] = (attributeCount.format[f] || 0) + 1;
      });
      creative.platform.forEach(p => {
        attributeCount.platform[p] = (attributeCount.platform[p] || 0) + 1;
      });
    });

    // Find most common attributes
    const getTopAttribute = (counts: Record<string, number>) => {
      const entries = Object.entries(counts);
      if (entries.length === 0) return null;
      entries.sort((a, b) => b[1] - a[1]);
      const total = entries.reduce((sum, [, count]) => sum + count, 0);
      return {
        value: entries[0][0],
        count: entries[0][1],
        percentage: (entries[0][1] / total) * 100,
      };
    };

    const commonAttributes = {
      hookType: getTopAttribute(attributeCount.hookType),
      tone: getTopAttribute(attributeCount.tone),
      angle: getTopAttribute(attributeCount.angle),
      ctaType: getTopAttribute(attributeCount.ctaType),
      format: getTopAttribute(attributeCount.format),
      platform: getTopAttribute(attributeCount.platform),
    };

    return {
      chartData,
      totalLeads,
      totalCreatives: sorted.length,
      top80Index: top80Index + 1,
      top20Count,
      top20Percentage,
      topPerformers,
      commonAttributes,
    };
  };

  // ============================================================================
  // CREATIVE SIMILARITY CLUSTERS
  // ============================================================================

  // Calculate Jaccard similarity between two creatives based on attributes
  const calculateSimilarity = (a: DbCreative, b: DbCreative): number => {
    const getFeatureSet = (c: DbCreative): Set<string> => {
      const features = new Set<string>();
      c.hookType.forEach(h => features.add(`hook:${h}`));
      c.tone.forEach(t => features.add(`tone:${t}`));
      c.angle.forEach(a => features.add(`angle:${a}`));
      c.ctaType.forEach(ct => features.add(`cta:${ct}`));
      c.format.forEach(f => features.add(`format:${f}`));
      c.platform.forEach(p => features.add(`platform:${p}`));
      c.visualStylePrimary.forEach(v => features.add(`visual:${v}`));
      c.voiceType.forEach(v => features.add(`voice:${v}`));
      c.editingPacing.forEach(e => features.add(`pacing:${e}`));
      return features;
    };

    const setA = getFeatureSet(a);
    const setB = getFeatureSet(b);
    
    const intersection = new Set(Array.from(setA).filter(x => setB.has(x)));
    const union = new Set(Array.from(setA).concat(Array.from(setB)));
    
    return union.size > 0 ? intersection.size / union.size : 0;
  };

  // Generate cluster data
  const generateClusterData = () => {
    if (activeCreatives.length < 2) return null;

    // Create clusters based on primary attributes (hookType + tone)
    const clusterMap: Record<string, DbCreative[]> = {};
    
    activeCreatives.forEach((creative) => {
      const hook = creative.hookType[0] || "unknown";
      const tone = creative.tone[0] || creative.angle[0] || "unknown";
      const clusterKey = `${hook} × ${tone}`;
      
      if (!clusterMap[clusterKey]) {
        clusterMap[clusterKey] = [];
      }
      clusterMap[clusterKey].push(creative);
    });

    // Calculate cluster statistics
    const clusters = Object.entries(clusterMap).map(([name, creatives]) => {
      const leads = creatives.reduce((sum, c) => sum + c.leads, 0);
      const vips = creatives.reduce((sum, c) => sum + c.vips, 0);
      const spend = creatives.reduce((sum, c) => sum + c.spend, 0);
      const avgCpl = creatives.filter(c => c.cpl).length > 0
        ? creatives.reduce((sum, c) => sum + (c.cpl || 0), 0) / creatives.filter(c => c.cpl).length
        : null;
      const avgVipRate = creatives.filter(c => c.vipRate).length > 0
        ? creatives.reduce((sum, c) => sum + (c.vipRate || 0), 0) / creatives.filter(c => c.vipRate).length
        : null;

      // Calculate standard deviation for outlier detection
      const leadValues = creatives.map(c => c.leads);
      const meanLeads = leads / creatives.length;
      const stdDev = Math.sqrt(
        leadValues.reduce((sum, l) => sum + Math.pow(l - meanLeads, 2), 0) / creatives.length
      );

      // Identify outliers (>1 std dev from mean)
      const outliers = creatives.filter(c => 
        Math.abs(c.leads - meanLeads) > stdDev
      ).map(c => ({
        ...c,
        deviation: c.leads - meanLeads,
        isPositive: c.leads > meanLeads,
      }));

      return {
        name,
        creatives,
        count: creatives.length,
        leads,
        vips,
        spend,
        avgCpl,
        avgVipRate,
        avgLeads: meanLeads,
        stdDev,
        outliers,
      };
    });

    // Sort clusters by total leads
    clusters.sort((a, b) => b.leads - a.leads);

    // Generate scatter plot data
    // X: Cluster avg CPL (or index if no CPL), Y: Cluster avg VIP rate, Size: total leads
    const scatterData = clusters.map((cluster, index) => ({
      name: cluster.name,
      x: cluster.avgCpl ?? index * 10, // Use CPL or spread by index
      y: cluster.avgVipRate ?? 50,
      z: cluster.leads,
      count: cluster.count,
      cluster,
    }));

    // Generate individual creative scatter (for detailed view)
    const creativeScatterData = activeCreatives.map((creative) => {
      const hook = creative.hookType[0] || "unknown";
      const tone = creative.tone[0] || creative.angle[0] || "unknown";
      const clusterName = `${hook} × ${tone}`;
      const cluster = clusters.find(c => c.name === clusterName);
      
      return {
        name: creative.name || creative.utmContent,
        x: creative.cpl ?? 0,
        y: creative.vipRate ?? 0,
        z: creative.leads,
        clusterName,
        creative,
        isOutlier: cluster?.outliers.some(o => o.id === creative.id) ?? false,
        clusterAvgLeads: cluster?.avgLeads ?? 0,
      };
    });

    // Cluster colors
    const clusterColors = [
      "#8B5CF6", "#EC4899", "#3B82F6", "#10B981", "#F59E0B",
      "#EF4444", "#06B6D4", "#84CC16", "#F97316", "#6366F1",
    ];

    return {
      clusters,
      scatterData,
      creativeScatterData,
      clusterColors,
      totalClusters: clusters.length,
      avgClusterSize: activeCreatives.length / clusters.length,
    };
  };

  // Fetch database creatives
  const fetchDbCreatives = useCallback(async () => {
    setDbLoading(true);
    try {
      const res = await fetch("/api/creatives");
      const data = await res.json();
      if (res.ok) {
        setDbCreatives(data.creatives || []);
      }
    } catch {
      console.error("Failed to fetch database creatives");
    } finally {
      setDbLoading(false);
    }
  }, []);

  // Multi-select toggle helper
  const toggleArrayValue = (field: keyof WizardFormData, value: string) => {
    setFormData((prev) => {
      const current = prev[field] as string[];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((v) => v !== value) };
      }
      return { ...prev, [field]: [...current, value] };
    });
  };

  // Save creative to database
  const handleSaveCreative = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const payload = {
        utmContent: formData.utmContent,
        name: formData.name || null,
        platform: formData.platform,
        format: formData.format,
        lengthSeconds: formData.lengthSeconds ? parseInt(formData.lengthSeconds) : null,
        hookType: formData.hookType,
        hookText: formData.hookText || null,
        hookTimestampSeconds: formData.hookTimestampSeconds ? parseInt(formData.hookTimestampSeconds) : null,
        tone: formData.tone,
        angle: formData.angle,
        visualStylePrimary: formData.visualStylePrimary,
        visualStyleSecondary: formData.visualStyleSecondary,
        voiceType: formData.voiceType,
        voiceSpeaker: formData.voiceSpeaker || null,
        ctaType: formData.ctaType,
        ctaText: formData.ctaText || null,
        editingPacing: formData.editingPacing,
        editingTextOverlays: formData.editingTextOverlays,
        editingCaptions: formData.editingCaptions,
        productionShotType: formData.productionShotType,
        productionLocation: formData.productionLocation,
        productionLighting: formData.productionLighting,
        notes: formData.notes || null,
        status: formData.status,
        tags: formData.tags ? formData.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
        assetUrl: formData.assetUrl || null,
      };

      const res = await fetch("/api/creatives", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSaveSuccess(true);
        setFormData(initialFormData);
        setWizardStep(1);
        fetchDbCreatives();
        setTimeout(() => {
          setShowWizard(false);
          setSaveSuccess(false);
        }, 2000);
      } else {
        setSaveError(data.error || "Failed to save creative");
      }
    } catch {
      setSaveError("Network error");
    } finally {
      setSaving(false);
    }
  };

  // Open wizard
  const openWizard = () => {
    setFormData(initialFormData);
    setWizardStep(1);
    setSaveError("");
    setSaveSuccess(false);
    setShowWizard(true);
  };

  // Check auth and fetch db creatives
  useEffect(() => {
    const stored = localStorage.getItem("sb_analytics_auth");
    if (stored === "true") {
      setIsAuthenticated(true);
      fetchDbCreatives();
    }
    setChecking(false);
  }, [fetchDbCreatives]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/analytics-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      setIsAuthenticated(true);
      localStorage.setItem("sb_analytics_auth", "true");
    } else {
      setError("Invalid password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("sb_analytics_auth");
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-brand-900/50 border border-brand-800 rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-white mb-2">Content Library</h1>
            <p className="text-brand-400 mb-6">Enter password to view creative assets</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-brand-500"
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors"
              >
                Access Library
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Wizard step render
  const renderWizardStep = () => {
    switch (wizardStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">
                UTM Content ID <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={formData.utmContent}
                onChange={(e) => setFormData({ ...formData, utmContent: e.target.value })}
                placeholder="e.g., meta-video-testimonial-v1"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
              <p className="text-xs text-brand-500 mt-1">This must match your utm_content parameter</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Creative Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Testimonial - Sleep Quality"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Platform</label>
              <div className="flex flex-wrap gap-2">
                {options.platform_intent?.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => toggleArrayValue("platform", p)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.platform.includes(p)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Format</label>
              <div className="flex flex-wrap gap-2">
                {options.format?.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleArrayValue("format", f)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.format.includes(f)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {formatIcons[f] || "📄"} {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Length (seconds)</label>
              <input
                type="number"
                value={formData.lengthSeconds}
                onChange={(e) => setFormData({ ...formData, lengthSeconds: e.target.value })}
                placeholder="e.g., 30"
                className="w-32 px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Hook Type</label>
              <div className="flex flex-wrap gap-2">
                {options.hook_type?.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => toggleArrayValue("hookType", h)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.hookType.includes(h)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Hook Text</label>
              <input
                type="text"
                value={formData.hookText}
                onChange={(e) => setFormData({ ...formData, hookText: e.target.value })}
                placeholder="e.g., Still waking up exhausted?"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Tone</label>
              <div className="flex flex-wrap gap-2">
                {options.tone?.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleArrayValue("tone", t)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.tone.includes(t)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Angle</label>
              <div className="flex flex-wrap gap-2">
                {options.angle?.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleArrayValue("angle", a)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.angle.includes(a)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Visual Style (Primary)</label>
              <div className="flex flex-wrap gap-2">
                {options.visual_style_primary?.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => toggleArrayValue("visualStylePrimary", v)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.visualStylePrimary.includes(v)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Voice Type</label>
              <div className="flex flex-wrap gap-2">
                {options.voice_type?.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => toggleArrayValue("voiceType", v)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.voiceType.includes(v)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Voice Speaker</label>
              <input
                type="text"
                value={formData.voiceSpeaker}
                onChange={(e) => setFormData({ ...formData, voiceSpeaker: e.target.value })}
                placeholder="e.g., female-calm, creator"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">CTA Type</label>
              <div className="flex flex-wrap gap-2">
                {options.cta_type?.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleArrayValue("ctaType", c)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.ctaType.includes(c)
                        ? "bg-emerald-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">CTA Text</label>
              <input
                type="text"
                value={formData.ctaText}
                onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                placeholder="e.g., Learn more, Shop now"
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Editing Pacing</label>
              <div className="flex flex-wrap gap-2">
                {options.pacing?.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => toggleArrayValue("editingPacing", p)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.editingPacing.includes(p)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.editingTextOverlays}
                  onChange={(e) => setFormData({ ...formData, editingTextOverlays: e.target.checked })}
                  className="w-5 h-5 rounded bg-brand-800 border-brand-600 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-brand-300">Text Overlays</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.editingCaptions}
                  onChange={(e) => setFormData({ ...formData, editingCaptions: e.target.checked })}
                  className="w-5 h-5 rounded bg-brand-800 border-brand-600 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-brand-300">Captions</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Shot Type</label>
              <div className="flex flex-wrap gap-2">
                {options.shot_type?.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleArrayValue("productionShotType", s)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.productionShotType.includes(s)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Lighting</label>
              <div className="flex flex-wrap gap-2">
                {options.lighting?.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => toggleArrayValue("productionLighting", l)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.productionLighting.includes(l)
                        ? "bg-indigo-600 text-white"
                        : "bg-brand-800 text-brand-300 hover:bg-brand-700"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-300 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any notes about this creative..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-brand-950 border border-brand-700 text-white placeholder-brand-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-brand-800/50 rounded-xl p-4">
              <h4 className="text-lg font-semibold text-white mb-4">Review Creative</h4>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-brand-500">UTM Content:</span>
                  <span className="text-white ml-2 font-mono">{formData.utmContent || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Name:</span>
                  <span className="text-white ml-2">{formData.name || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Platform:</span>
                  <span className="text-white ml-2">{formData.platform.join(", ") || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Format:</span>
                  <span className="text-white ml-2">{formData.format.join(", ") || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Hook Type:</span>
                  <span className="text-white ml-2">{formData.hookType.join(", ") || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Tone:</span>
                  <span className="text-white ml-2">{formData.tone.join(", ") || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">Angle:</span>
                  <span className="text-white ml-2">{formData.angle.join(", ") || "-"}</span>
                </div>
                <div>
                  <span className="text-brand-500">CTA:</span>
                  <span className="text-white ml-2">{formData.ctaType.join(", ") || "-"}</span>
                </div>
              </div>

              {formData.hookText && (
                <div className="mt-4 p-3 bg-brand-900 rounded-lg">
                  <span className="text-brand-500 text-xs">Hook Text:</span>
                  <p className="text-white italic">&ldquo;{formData.hookText}&rdquo;</p>
                </div>
              )}
            </div>

            {saveError && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400">
                {saveError}
              </div>
            )}

            {saveSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
                Creative saved successfully!
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-950 text-white">
      {/* Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Wizard Header */}
            <div className="p-6 border-b border-brand-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">New Creative</h2>
                <button
                  onClick={() => setShowWizard(false)}
                  className="text-brand-400 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Step indicators */}
              <div className="flex items-center gap-2">
                {WIZARD_STEPS.map((step) => (
                  <div
                    key={step.id}
                    className={`flex-1 h-2 rounded-full transition-colors ${
                      step.id <= wizardStep ? "bg-indigo-600" : "bg-brand-700"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2 text-sm">
                <span className="text-white font-medium">{WIZARD_STEPS[wizardStep - 1].name}</span>
                <span className="text-brand-500 ml-2">{WIZARD_STEPS[wizardStep - 1].description}</span>
              </div>
            </div>

            {/* Wizard Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {renderWizardStep()}
            </div>

            {/* Wizard Footer */}
            <div className="p-6 border-t border-brand-700 flex items-center justify-between">
              <button
                onClick={() => setWizardStep((s) => Math.max(1, s - 1))}
                disabled={wizardStep === 1}
                className="px-4 py-2 rounded-lg text-brand-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>

              <div className="flex items-center gap-3">
                <span className="text-brand-500 text-sm">Step {wizardStep} of {WIZARD_STEPS.length}</span>
                
                {wizardStep < WIZARD_STEPS.length ? (
                  <button
                    onClick={() => setWizardStep((s) => Math.min(WIZARD_STEPS.length, s + 1))}
                    disabled={wizardStep === 1 && !formData.utmContent}
                    className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleSaveCreative}
                    disabled={saving || !formData.utmContent}
                    className="px-6 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? "Saving..." : "Save Creative"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lifecycle Chart Modal */}
      {showLifecycleChart && selectedCreativeForChart && (() => {
        const lifecycle = generateLifecycleCurve(selectedCreativeForChart);
        return (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-brand-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Creative Lifecycle Curve</h2>
                    <p className="text-brand-400 text-sm mt-1">
                      {selectedCreativeForChart.name || selectedCreativeForChart.utmContent}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowLifecycleChart(false)}
                    className="text-brand-400 hover:text-white"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Chart Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {/* Status Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                    <div className={`text-2xl font-bold ${
                      lifecycle.fatiguePhase === "ramping" ? "text-blue-400" :
                      lifecycle.fatiguePhase === "peak" ? "text-emerald-400" : "text-amber-400"
                    }`}>
                      {lifecycle.fatiguePhase === "ramping" ? "📈 Ramping" :
                       lifecycle.fatiguePhase === "peak" ? "🚀 Peak" : "📉 Fatiguing"}
                    </div>
                    <div className="text-xs text-brand-500 mt-1">Current Phase</div>
                  </div>
                  <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white">{lifecycle.daysSinceCreated}d</div>
                    <div className="text-xs text-brand-500 mt-1">Days Live</div>
                  </div>
                  <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                    <div className={`text-2xl font-bold ${lifecycle.daysUntilFatigue > 7 ? "text-emerald-400" : lifecycle.daysUntilFatigue > 0 ? "text-amber-400" : "text-red-400"}`}>
                      {lifecycle.daysUntilFatigue > 0 ? `${lifecycle.daysUntilFatigue}d` : "Now"}
                    </div>
                    <div className="text-xs text-brand-500 mt-1">Until Fatigue</div>
                  </div>
                  <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                    <div className={`text-2xl font-bold ${lifecycle.daysUntilRefresh > 14 ? "text-emerald-400" : lifecycle.daysUntilRefresh > 0 ? "text-amber-400" : "text-red-400"}`}>
                      {lifecycle.daysUntilRefresh > 0 ? `${lifecycle.daysUntilRefresh}d` : "Now"}
                    </div>
                    <div className="text-xs text-brand-500 mt-1">Until Refresh</div>
                  </div>
                </div>

                {/* Velocity Chart */}
                <div className="bg-brand-800/30 rounded-lg p-4 mb-6">
                  <h3 className="text-sm font-semibold text-brand-300 mb-4">Leads/Day Over Time</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lifecycle.curveData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="day" 
                          stroke="#6B7280"
                          tick={{ fill: '#9CA3AF', fontSize: 11 }}
                          label={{ value: 'Days Since Launch', position: 'insideBottom', offset: -5, fill: '#6B7280' }}
                        />
                        <YAxis 
                          stroke="#6B7280"
                          tick={{ fill: '#9CA3AF', fontSize: 11 }}
                          label={{ value: 'Leads/Day', angle: -90, position: 'insideLeft', fill: '#6B7280' }}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                          labelStyle={{ color: '#9CA3AF' }}
                          formatter={(value, name) => {
                            const numValue = typeof value === 'number' ? value : 0;
                            return [
                              name === 'velocity' ? numValue.toFixed(2) : `$${numValue.toFixed(0)}`,
                              name === 'velocity' ? 'Leads/Day' : 'CPL'
                            ];
                          }}
                          labelFormatter={(day) => `Day ${day}${day === lifecycle.daysSinceCreated ? ' (Today)' : ''}`}
                        />
                        <Legend />
                        {/* Reference lines for thresholds */}
                        <ReferenceLine 
                          x={lifecycle.daysSinceCreated} 
                          stroke="#10B981" 
                          strokeDasharray="5 5"
                          label={{ value: 'Today', fill: '#10B981', fontSize: 10 }}
                        />
                        <ReferenceLine 
                          x={lifecycle.fatigueStartDay} 
                          stroke="#F59E0B" 
                          strokeDasharray="5 5"
                          label={{ value: 'Fatigue Starts', fill: '#F59E0B', fontSize: 10 }}
                        />
                        <ReferenceLine 
                          x={lifecycle.halfLifeDay} 
                          stroke="#EF4444" 
                          strokeDasharray="5 5"
                          label={{ value: 'Refresh Needed', fill: '#EF4444', fontSize: 10 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="velocity" 
                          stroke="#8B5CF6" 
                          strokeWidth={2}
                          dot={false}
                          name="Projected"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* CPL Chart */}
                <div className="bg-brand-800/30 rounded-lg p-4 mb-6">
                  <h3 className="text-sm font-semibold text-brand-300 mb-4">CPL Over Time (Projected)</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lifecycle.curveData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis 
                          dataKey="day" 
                          stroke="#6B7280"
                          tick={{ fill: '#9CA3AF', fontSize: 11 }}
                          label={{ value: 'Days Since Launch', position: 'insideBottom', offset: -5, fill: '#6B7280' }}
                        />
                        <YAxis 
                          stroke="#6B7280"
                          tick={{ fill: '#9CA3AF', fontSize: 11 }}
                          label={{ value: 'CPL ($)', angle: -90, position: 'insideLeft', fill: '#6B7280' }}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                          labelStyle={{ color: '#9CA3AF' }}
                          formatter={(value) => {
                            const numValue = typeof value === 'number' ? value : 0;
                            return [`$${numValue.toFixed(2)}`, 'CPL'];
                          }}
                          labelFormatter={(day) => `Day ${day}${day === lifecycle.daysSinceCreated ? ' (Today)' : ''}`}
                        />
                        {/* Reference lines */}
                        <ReferenceLine 
                          x={lifecycle.daysSinceCreated} 
                          stroke="#10B981" 
                          strokeDasharray="5 5"
                        />
                        <ReferenceLine 
                          x={lifecycle.fatigueStartDay} 
                          stroke="#F59E0B" 
                          strokeDasharray="5 5"
                        />
                        <ReferenceLine 
                          x={lifecycle.halfLifeDay} 
                          stroke="#EF4444" 
                          strokeDasharray="5 5"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="cpl" 
                          stroke="#F59E0B" 
                          strokeWidth={2}
                          dot={false}
                          name="CPL"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Insights */}
                <div className="bg-brand-800/30 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-brand-300 mb-3">Lifecycle Insights</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-400">📈</span>
                      <div>
                        <span className="text-brand-300 font-medium">Ramp Up (Day 1-{lifecycle.peakDay}):</span>
                        <span className="text-brand-400 ml-2">Algorithm learning period. Performance building.</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-400">🚀</span>
                      <div>
                        <span className="text-brand-300 font-medium">Peak (Day {lifecycle.peakDay}-{lifecycle.fatigueStartDay}):</span>
                        <span className="text-brand-400 ml-2">Optimal delivery. Best time to scale if performance is good.</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400">📉</span>
                      <div>
                        <span className="text-brand-300 font-medium">Fatigue (Day {lifecycle.fatigueStartDay}+):</span>
                        <span className="text-brand-400 ml-2">Diminishing returns. CPL rises. Consider refresh or rotation.</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-400">🔄</span>
                      <div>
                        <span className="text-brand-300 font-medium">Refresh Needed (Day {lifecycle.halfLifeDay}+):</span>
                        <span className="text-brand-400 ml-2">Performance drops 50%+. Time to rotate creative or iterate.</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-brand-900/50 rounded-lg border border-brand-700">
                    <p className="text-xs text-brand-400">
                      <strong className="text-brand-300">Note:</strong> This curve is a projection based on typical creative fatigue patterns. 
                      Actual performance varies by audience size, targeting, and creative quality. 
                      With real time-series data, this chart will show actual historical performance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-brand-700 flex justify-end">
                <button
                  onClick={() => setShowLifecycleChart(false)}
                  className="px-4 py-2 rounded-lg bg-brand-700 text-white hover:bg-brand-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Sankey Diagram Modal - Hook → Outcome Flow */}
      {showSankeyDiagram && (() => {
        const sankeyData = generateSankeyData();
        return (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-brand-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Hook → Outcome Flow</h2>
                    <p className="text-brand-400 text-sm mt-1">
                      Visualize which creative attributes lead to better CPL
                    </p>
                  </div>
                  <button
                    onClick={() => setShowSankeyDiagram(false)}
                    className="text-brand-400 hover:text-white"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Chart Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {sankeyData && sankeyData.nodes.length > 0 ? (
                  <>
                    {/* Legend */}
                    <div className="flex items-center gap-6 mb-6 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-purple-500"></div>
                        <span className="text-brand-300">Hook Type</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-pink-500"></div>
                        <span className="text-brand-300">Angle/Tone</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-blue-500"></div>
                        <span className="text-brand-300">CTA Type</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-emerald-500"></div>
                        <span className="text-brand-300">CPL Tier</span>
                      </div>
                    </div>

                    {/* Sankey Chart */}
                    <div className="h-[500px] bg-brand-800/30 rounded-lg p-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <Sankey
                          data={sankeyData}
                          node={<SankeyNode x={0} y={0} width={0} height={0} index={0} payload={{ name: "", value: 0 }} />}
                          nodePadding={30}
                          nodeWidth={10}
                          linkCurvature={0.5}
                          margin={{ top: 20, right: 200, bottom: 20, left: 20 }}
                          link={{ stroke: "#4B5563", strokeOpacity: 0.5 }}
                        >
                          <Tooltip
                            contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                            formatter={(value) => [`${value} leads`, 'Flow']}
                          />
                        </Sankey>
                      </ResponsiveContainer>
                    </div>

                    {/* Insights */}
                    <div className="mt-6 grid grid-cols-3 gap-4">
                      <div className="bg-brand-800/30 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-brand-300 mb-2">🎯 How to Read</h4>
                        <p className="text-xs text-brand-400">
                          Thicker bands = more leads flowing through that path. 
                          Follow the flow from left to right to see which combinations 
                          lead to low vs high CPL.
                        </p>
                      </div>
                      <div className="bg-brand-800/30 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-brand-300 mb-2">🟢 Find Winners</h4>
                        <p className="text-xs text-brand-400">
                          Look for thick bands flowing into &quot;Low CPL&quot;. 
                          These hook → angle → CTA combinations are your best performers.
                        </p>
                      </div>
                      <div className="bg-brand-800/30 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-brand-300 mb-2">🔴 Spot Leaks</h4>
                        <p className="text-xs text-brand-400">
                          Watch for paths flowing into &quot;High CPL&quot;. 
                          These combinations may need creative refresh or new angles.
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64 text-brand-400">
                    <div className="text-center">
                      <p className="text-lg">Not enough data yet</p>
                      <p className="text-sm mt-2">Add more creatives with hook types, angles, and CTAs to visualize the flow.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-brand-700 flex justify-end">
                <button
                  onClick={() => setShowSankeyDiagram(false)}
                  className="px-4 py-2 rounded-lg bg-brand-700 text-white hover:bg-brand-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Pareto Chart Modal - 80/20 Analysis */}
      {showParetoChart && (() => {
        const paretoData = generateParetoData();
        return (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-brand-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">80/20 Analysis</h2>
                    <p className="text-brand-400 text-sm mt-1">
                      Which creatives drive the majority of your results?
                    </p>
                  </div>
                  <button
                    onClick={() => setShowParetoChart(false)}
                    className="text-brand-400 hover:text-white"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Chart Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {paretoData ? (
                  <>
                    {/* Key Stats */}
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-white">{paretoData.totalCreatives}</div>
                        <div className="text-xs text-brand-500 mt-1">Total Creatives</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-emerald-400">{paretoData.totalLeads}</div>
                        <div className="text-xs text-brand-500 mt-1">Total Leads</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-amber-400">{paretoData.top80Index}</div>
                        <div className="text-xs text-brand-500 mt-1">Creatives = 80% of Leads</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-purple-400">{paretoData.top20Percentage.toFixed(0)}%</div>
                        <div className="text-xs text-brand-500 mt-1">Leads from Top 20%</div>
                      </div>
                    </div>

                    {/* Pareto Chart */}
                    <div className="bg-brand-800/30 rounded-lg p-4 mb-6">
                      <h3 className="text-sm font-semibold text-brand-300 mb-4">Lead Distribution (Cumulative)</h3>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={paretoData.chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis 
                              dataKey="rank" 
                              stroke="#6B7280"
                              tick={{ fill: '#9CA3AF', fontSize: 10 }}
                              label={{ value: 'Creative Rank', position: 'insideBottom', offset: -5, fill: '#6B7280' }}
                            />
                            <YAxis 
                              yAxisId="left"
                              stroke="#6B7280"
                              tick={{ fill: '#9CA3AF', fontSize: 10 }}
                              label={{ value: 'Leads', angle: -90, position: 'insideLeft', fill: '#6B7280' }}
                            />
                            <YAxis 
                              yAxisId="right"
                              orientation="right"
                              stroke="#6B7280"
                              tick={{ fill: '#9CA3AF', fontSize: 10 }}
                              domain={[0, 100]}
                              label={{ value: 'Cumulative %', angle: 90, position: 'insideRight', fill: '#6B7280' }}
                            />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                              labelStyle={{ color: '#9CA3AF' }}
                              formatter={(value, name) => {
                                if (name === 'leads') return [value, 'Leads'];
                                if (name === 'cumulative') return [`${Number(value).toFixed(1)}%`, 'Cumulative'];
                                return [value, name];
                              }}
                              labelFormatter={(rank) => {
                                const item = paretoData.chartData.find(d => d.rank === rank);
                                return item ? item.name : `Rank ${rank}`;
                              }}
                            />
                            <Legend />
                            {/* 80% reference line */}
                            <ReferenceLine 
                              yAxisId="right"
                              y={80} 
                              stroke="#F59E0B" 
                              strokeDasharray="5 5"
                              label={{ value: '80%', fill: '#F59E0B', fontSize: 10 }}
                            />
                            <Bar 
                              yAxisId="left"
                              dataKey="leads" 
                              fill="#8B5CF6" 
                              name="leads"
                              radius={[4, 4, 0, 0]}
                            />
                            <Area
                              yAxisId="right"
                              type="monotone"
                              dataKey="cumulative"
                              fill="#10B981"
                              fillOpacity={0.2}
                              stroke="#10B981"
                              strokeWidth={2}
                              name="cumulative"
                            />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Attribute Commonality */}
                    <div className="bg-brand-800/30 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-brand-300 mb-4">
                        🏆 What Top Performers Have in Common
                      </h3>
                      <p className="text-xs text-brand-500 mb-4">
                        Based on {paretoData.topPerformers.length} creatives driving 80%+ of leads
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        {paretoData.commonAttributes.hookType && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">Hook Type</div>
                            <div className="text-lg font-semibold text-purple-400">
                              {paretoData.commonAttributes.hookType.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.hookType.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                        {paretoData.commonAttributes.tone && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">Tone</div>
                            <div className="text-lg font-semibold text-pink-400">
                              {paretoData.commonAttributes.tone.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.tone.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                        {paretoData.commonAttributes.angle && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">Angle</div>
                            <div className="text-lg font-semibold text-blue-400">
                              {paretoData.commonAttributes.angle.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.angle.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                        {paretoData.commonAttributes.ctaType && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">CTA Type</div>
                            <div className="text-lg font-semibold text-emerald-400">
                              {paretoData.commonAttributes.ctaType.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.ctaType.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                        {paretoData.commonAttributes.format && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">Format</div>
                            <div className="text-lg font-semibold text-amber-400">
                              {paretoData.commonAttributes.format.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.format.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                        {paretoData.commonAttributes.platform && (
                          <div className="bg-brand-900/50 rounded-lg p-3">
                            <div className="text-xs text-brand-500 uppercase tracking-wider mb-1">Platform</div>
                            <div className="text-lg font-semibold text-red-400">
                              {paretoData.commonAttributes.platform.value}
                            </div>
                            <div className="text-xs text-brand-400">
                              {paretoData.commonAttributes.platform.percentage.toFixed(0)}% of top performers
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Actionable Insight */}
                      <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                        <p className="text-sm text-emerald-400">
                          <strong>💡 Repeatable Pattern:</strong> Your winning formula appears to be{' '}
                          <span className="font-semibold">
                            {paretoData.commonAttributes.hookType?.value || 'any'} hook
                          </span>
                          {' + '}
                          <span className="font-semibold">
                            {paretoData.commonAttributes.tone?.value || 'any'} tone
                          </span>
                          {' + '}
                          <span className="font-semibold">
                            {paretoData.commonAttributes.ctaType?.value || 'any'} CTA
                          </span>
                          {'. '}
                          Double down on this combination.
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64 text-brand-400">
                    <div className="text-center">
                      <p className="text-lg">Not enough data yet</p>
                      <p className="text-sm mt-2">Add creatives with leads to see the 80/20 distribution.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-brand-700 flex justify-end">
                <button
                  onClick={() => setShowParetoChart(false)}
                  className="px-4 py-2 rounded-lg bg-brand-700 text-white hover:bg-brand-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Clusters Chart Modal - Similarity Analysis */}
      {showClustersChart && (() => {
        const clusterData = generateClusterData();
        return (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-brand-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Creative Similarity Clusters</h2>
                    <p className="text-brand-400 text-sm mt-1">
                      Is this creative good, or is the category good?
                    </p>
                  </div>
                  <button
                    onClick={() => setShowClustersChart(false)}
                    className="text-brand-400 hover:text-white"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Chart Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {clusterData ? (
                  <>
                    {/* Key Stats */}
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-white">{clusterData.totalClusters}</div>
                        <div className="text-xs text-brand-500 mt-1">Clusters Found</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-emerald-400">{clusterData.avgClusterSize.toFixed(1)}</div>
                        <div className="text-xs text-brand-500 mt-1">Avg Cluster Size</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-purple-400">
                          {clusterData.clusters[0]?.name.split(' × ')[0] || '-'}
                        </div>
                        <div className="text-xs text-brand-500 mt-1">Top Hook</div>
                      </div>
                      <div className="bg-brand-800/50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-amber-400">
                          {clusterData.clusters.reduce((sum, c) => sum + c.outliers.length, 0)}
                        </div>
                        <div className="text-xs text-brand-500 mt-1">Outliers Detected</div>
                      </div>
                    </div>

                    {/* Scatter Plot - Creatives by CPL vs VIP Rate */}
                    <div className="bg-brand-800/30 rounded-lg p-4 mb-6">
                      <h3 className="text-sm font-semibold text-brand-300 mb-2">Creative Performance Map</h3>
                      <p className="text-xs text-brand-500 mb-4">
                        Each dot = 1 creative. Size = leads. Color = cluster. Position = CPL (x) vs VIP Rate (y).
                      </p>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis 
                              type="number" 
                              dataKey="x" 
                              name="CPL" 
                              stroke="#6B7280"
                              tick={{ fill: '#9CA3AF', fontSize: 10 }}
                              label={{ value: 'CPL ($) →', position: 'insideBottom', offset: -10, fill: '#6B7280' }}
                            />
                            <YAxis 
                              type="number" 
                              dataKey="y" 
                              name="VIP Rate" 
                              stroke="#6B7280"
                              tick={{ fill: '#9CA3AF', fontSize: 10 }}
                              label={{ value: '← VIP Rate (%)', angle: -90, position: 'insideLeft', fill: '#6B7280' }}
                            />
                            <ZAxis type="number" dataKey="z" range={[50, 400]} name="Leads" />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                              cursor={{ strokeDasharray: '3 3' }}
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  const data = payload[0].payload;
                                  return (
                                    <div className="bg-brand-800 border border-brand-700 rounded-lg p-3 text-sm">
                                      <p className="font-semibold text-white mb-1">{data.name}</p>
                                      <p className="text-brand-400">Cluster: <span className="text-brand-300">{data.clusterName}</span></p>
                                      <p className="text-brand-400">CPL: <span className="text-amber-400">${data.x?.toFixed(2) || 'N/A'}</span></p>
                                      <p className="text-brand-400">VIP Rate: <span className="text-emerald-400">{data.y?.toFixed(0) || 'N/A'}%</span></p>
                                      <p className="text-brand-400">Leads: <span className="text-white">{data.z}</span></p>
                                      {data.isOutlier && (
                                        <p className="text-amber-400 mt-1">⚡ Outlier in cluster</p>
                                      )}
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Legend />
                            {clusterData.clusters.map((cluster, idx) => (
                              <Scatter
                                key={cluster.name}
                                name={cluster.name}
                                data={clusterData.creativeScatterData.filter(d => d.clusterName === cluster.name)}
                                fill={clusterData.clusterColors[idx % clusterData.clusterColors.length]}
                              >
                                {clusterData.creativeScatterData
                                  .filter(d => d.clusterName === cluster.name)
                                  .map((entry, index) => (
                                    <Cell
                                      key={`cell-${index}`}
                                      fill={clusterData.clusterColors[idx % clusterData.clusterColors.length]}
                                      fillOpacity={entry.isOutlier ? 1 : 0.6}
                                      stroke={entry.isOutlier ? "#FCD34D" : "none"}
                                      strokeWidth={entry.isOutlier ? 2 : 0}
                                    />
                                  ))}
                              </Scatter>
                            ))}
                          </ScatterChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-2 text-xs text-brand-500 text-center">
                        💡 Bottom-left = efficient (low CPL, high VIP). Top-right = expensive. Yellow ring = outlier.
                      </div>
                    </div>

                    {/* Cluster Performance Table */}
                    <div className="bg-brand-800/30 rounded-lg p-4 mb-6">
                      <h3 className="text-sm font-semibold text-brand-300 mb-4">Cluster Performance</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-brand-400 text-xs uppercase border-b border-brand-700">
                              <th className="text-left py-2 px-3">Cluster</th>
                              <th className="text-center py-2 px-3">Creatives</th>
                              <th className="text-center py-2 px-3">Total Leads</th>
                              <th className="text-center py-2 px-3">Avg CPL</th>
                              <th className="text-center py-2 px-3">Avg VIP Rate</th>
                              <th className="text-center py-2 px-3">Outliers</th>
                              <th className="text-left py-2 px-3">Verdict</th>
                            </tr>
                          </thead>
                          <tbody>
                            {clusterData.clusters.slice(0, 10).map((cluster, idx) => {
                              const isGoodCluster = (cluster.avgCpl ?? 999) < (avgCpl || 30) && 
                                                    (cluster.avgVipRate ?? 0) > (avgVipRate || 40);
                              return (
                                <tr key={cluster.name} className="border-b border-brand-800 hover:bg-brand-800/30">
                                  <td className="py-2 px-3">
                                    <div className="flex items-center gap-2">
                                      <div 
                                        className="w-3 h-3 rounded-full" 
                                        style={{ backgroundColor: clusterData.clusterColors[idx % clusterData.clusterColors.length] }}
                                      />
                                      <span className="text-white">{cluster.name}</span>
                                    </div>
                                  </td>
                                  <td className="text-center py-2 px-3 text-brand-300">{cluster.count}</td>
                                  <td className="text-center py-2 px-3 text-white font-semibold">{cluster.leads}</td>
                                  <td className="text-center py-2 px-3">
                                    <span className={cluster.avgCpl && cluster.avgCpl < (avgCpl || 30) ? "text-emerald-400" : "text-amber-400"}>
                                      {cluster.avgCpl ? `$${cluster.avgCpl.toFixed(0)}` : '-'}
                                    </span>
                                  </td>
                                  <td className="text-center py-2 px-3">
                                    <span className={cluster.avgVipRate && cluster.avgVipRate > (avgVipRate || 40) ? "text-emerald-400" : "text-amber-400"}>
                                      {cluster.avgVipRate ? `${cluster.avgVipRate.toFixed(0)}%` : '-'}
                                    </span>
                                  </td>
                                  <td className="text-center py-2 px-3">
                                    {cluster.outliers.length > 0 ? (
                                      <span className="text-amber-400">{cluster.outliers.length} ⚡</span>
                                    ) : (
                                      <span className="text-brand-500">-</span>
                                    )}
                                  </td>
                                  <td className="py-2 px-3">
                                    {isGoodCluster ? (
                                      <span className="text-emerald-400 text-xs">✓ Category works</span>
                                    ) : cluster.outliers.filter(o => o.isPositive).length > 0 ? (
                                      <span className="text-amber-400 text-xs">⚡ Has unicorn</span>
                                    ) : (
                                      <span className="text-brand-500 text-xs">Needs work</span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Outliers Deep Dive */}
                    {clusterData.clusters.some(c => c.outliers.length > 0) && (
                      <div className="bg-brand-800/30 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-brand-300 mb-4">⚡ Outlier Analysis</h3>
                        <p className="text-xs text-brand-500 mb-4">
                          These creatives perform significantly different from their cluster average.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                          {/* Positive Outliers */}
                          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                            <h4 className="text-sm font-semibold text-emerald-400 mb-3">🚀 Over-performers</h4>
                            <div className="space-y-2">
                              {clusterData.clusters.flatMap(c => 
                                c.outliers.filter(o => o.isPositive).map(o => ({
                                  ...o,
                                  clusterName: c.name,
                                  clusterAvg: c.avgLeads,
                                }))
                              ).slice(0, 5).map((outlier) => (
                                <div key={outlier.id} className="text-sm bg-brand-900/50 rounded p-2">
                                  <div className="text-white font-medium truncate">
                                    {outlier.name || outlier.utmContent}
                                  </div>
                                  <div className="text-xs text-brand-400">
                                    {outlier.leads} leads vs {outlier.clusterAvg.toFixed(0)} cluster avg 
                                    <span className="text-emerald-400 ml-1">(+{outlier.deviation.toFixed(0)})</span>
                                  </div>
                                  <div className="text-xs text-brand-500">Cluster: {outlier.clusterName}</div>
                                </div>
                              ))}
                              {clusterData.clusters.flatMap(c => c.outliers.filter(o => o.isPositive)).length === 0 && (
                                <p className="text-brand-500 text-sm">No over-performers found</p>
                              )}
                            </div>
                          </div>
                          
                          {/* Negative Outliers */}
                          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                            <h4 className="text-sm font-semibold text-red-400 mb-3">📉 Under-performers</h4>
                            <div className="space-y-2">
                              {clusterData.clusters.flatMap(c => 
                                c.outliers.filter(o => !o.isPositive).map(o => ({
                                  ...o,
                                  clusterName: c.name,
                                  clusterAvg: c.avgLeads,
                                }))
                              ).slice(0, 5).map((outlier) => (
                                <div key={outlier.id} className="text-sm bg-brand-900/50 rounded p-2">
                                  <div className="text-white font-medium truncate">
                                    {outlier.name || outlier.utmContent}
                                  </div>
                                  <div className="text-xs text-brand-400">
                                    {outlier.leads} leads vs {outlier.clusterAvg.toFixed(0)} cluster avg 
                                    <span className="text-red-400 ml-1">({outlier.deviation.toFixed(0)})</span>
                                  </div>
                                  <div className="text-xs text-brand-500">Cluster: {outlier.clusterName}</div>
                                </div>
                              ))}
                              {clusterData.clusters.flatMap(c => c.outliers.filter(o => !o.isPositive)).length === 0 && (
                                <p className="text-brand-500 text-sm">No under-performers found</p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {/* Insight */}
                        <div className="mt-4 p-3 bg-brand-900/50 rounded-lg border border-brand-700">
                          <p className="text-xs text-brand-400">
                            <strong className="text-brand-300">💡 Interpretation:</strong>{' '}
                            Over-performers in weak clusters = <span className="text-amber-400">unicorns</span> (hard to replicate).{' '}
                            Consistent performers in strong clusters = <span className="text-emerald-400">repeatable formula</span> (scale this).
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64 text-brand-400">
                    <div className="text-center">
                      <p className="text-lg">Not enough data yet</p>
                      <p className="text-sm mt-2">Add at least 2 creatives with attributes to see clusters.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-brand-700 flex justify-end">
                <button
                  onClick={() => setShowClustersChart(false)}
                  className="px-4 py-2 rounded-lg bg-brand-700 text-white hover:bg-brand-600"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Content Library</h1>
            <p className="text-brand-400 mt-1">
              {activeCreatives.length} creative{activeCreatives.length !== 1 ? "s" : ""} {mockMode ? "(mock data)" : "in database"}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Clusters Button */}
            <button
              onClick={() => setShowClustersChart(true)}
              disabled={activeCreatives.length < 2}
              className="px-4 py-2 rounded-lg bg-cyan-600/20 text-cyan-400 font-medium hover:bg-cyan-600/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-cyan-500/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Clusters
            </button>
            {/* 80/20 Pareto Button */}
            <button
              onClick={() => setShowParetoChart(true)}
              disabled={activeCreatives.length === 0}
              className="px-4 py-2 rounded-lg bg-amber-600/20 text-amber-400 font-medium hover:bg-amber-600/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-amber-500/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              80/20
            </button>
            {/* Hook Flow Diagram Button */}
            <button
              onClick={() => setShowSankeyDiagram(true)}
              disabled={activeCreatives.length === 0}
              className="px-4 py-2 rounded-lg bg-purple-600/20 text-purple-400 font-medium hover:bg-purple-600/30 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-purple-500/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Hook → Outcome
            </button>
            {/* New Creative Button */}
            <button
              onClick={openWizard}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Creative
            </button>
            {/* Mock Mode Toggle */}
            <button
              onClick={() => setMockMode(!mockMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                mockMode 
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" 
                  : "bg-brand-700 text-brand-400 border border-brand-600"
              }`}
            >
              {mockMode ? "🧪 Mock Mode ON" : "Mock Mode OFF"}
            </button>
            <button
              onClick={handleLogout}
              className="text-brand-400 hover:text-white text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          {/* Count Stats */}
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">{activeCreatives.length}</div>
            <div className="text-brand-400 text-xs">Creatives</div>
          </div>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">
              {activeCreatives.reduce((sum, c) => sum + c.leads, 0)}
            </div>
            <div className="text-brand-400 text-xs">Total Leads</div>
          </div>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-emerald-400">
              {activeCreatives.reduce((sum, c) => sum + c.vips, 0)}
            </div>
            <div className="text-brand-400 text-xs">Total VIPs</div>
          </div>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-amber-400">
              ${activeCreatives.reduce((sum, c) => sum + c.spend, 0).toFixed(0)}
            </div>
            <div className="text-brand-400 text-xs">Total Spend</div>
          </div>
          
          {/* Benchmark Stats */}
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">
              {avgCpl > 0 ? `$${avgCpl.toFixed(2)}` : "-"}
            </div>
            <div className="text-brand-400 text-xs">Avg CPL</div>
          </div>
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">
              {avgVipRate > 0 ? `${avgVipRate.toFixed(0)}%` : "-"}
            </div>
            <div className="text-brand-400 text-xs">Avg VIP Rate</div>
          </div>
          
          {/* Tier Counts */}
          <div className="bg-brand-900/50 border border-emerald-800/50 rounded-xl p-4">
            <div className="text-2xl font-bold text-emerald-400">
              {activeCreatives.filter(c => getTier(getMetrics(c).qualityScore).label === "SCALE").length}
            </div>
            <div className="text-brand-400 text-xs">Scale Ready</div>
          </div>
          <div className="bg-brand-900/50 border border-brand-700 rounded-xl p-4">
            <div className="text-2xl font-bold text-brand-400">
              {activeCreatives.filter(c => getTier(getMetrics(c).qualityScore).label === "PENDING").length}
            </div>
            <div className="text-brand-400 text-xs">Pending Signal</div>
          </div>
        </div>

        {/* Creatives Section */}
        {activeCreatives.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${mockMode ? "bg-amber-500" : "bg-emerald-500"}`}></span>
                {mockMode ? "Mock Creatives" : "Database Creatives"}
              </h2>
              <button
                onClick={fetchDbCreatives}
                disabled={dbLoading}
                className="text-sm text-brand-400 hover:text-white disabled:opacity-50"
              >
                {dbLoading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {/* 3-Layer List View: Facts → Interpretation → Decision */}
            <div className="space-y-2">
              {/* Header Row with Sortable Columns */}
              <div className="grid grid-cols-12 gap-4 px-4 py-3 text-xs font-semibold text-brand-400 uppercase tracking-wider border-b border-brand-700">
                <div className="col-span-4">Creative</div>
                {/* Sortable Performance Columns */}
                <button 
                  onClick={() => toggleSort("leads")}
                  className="col-span-1 text-center flex items-center justify-center gap-1 hover:text-white transition-colors"
                >
                  Leads
                  <span className={sortField === "leads" ? "text-white" : "text-brand-600"}>
                    {sortField === "leads" && sortDirection === "asc" ? "↑" : "↓"}
                  </span>
                </button>
                <button 
                  onClick={() => toggleSort("vips")}
                  className="col-span-1 text-center flex items-center justify-center gap-1 hover:text-white transition-colors"
                >
                  VIPs
                  <span className={sortField === "vips" ? "text-white" : "text-brand-600"}>
                    {sortField === "vips" && sortDirection === "asc" ? "↑" : "↓"}
                  </span>
                </button>
                <button 
                  onClick={() => toggleSort("spend")}
                  className="col-span-1 text-center flex items-center justify-center gap-1 hover:text-white transition-colors"
                >
                  Spend
                  <span className={sortField === "spend" ? "text-white" : "text-brand-600"}>
                    {sortField === "spend" && sortDirection === "asc" ? "↑" : "↓"}
                  </span>
                </button>
                {/* Sortable Decision Column - Right Aligned */}
                <button 
                  onClick={() => toggleSort("decision")}
                  className="col-span-5 text-right flex items-center justify-end gap-1 hover:text-white transition-colors"
                >
                  Decision
                  <span className={sortField === "decision" ? "text-white" : "text-brand-600"}>
                    {sortField === "decision" && sortDirection === "asc" ? "↑" : "↓"}
                  </span>
                </button>
              </div>

              {sortedCreatives.map((creative) => {
                const metrics = getMetrics(creative);
                const tier = getTier(metrics.qualityScore);
                const reason = getDecisionReason(metrics, creative);
                
                return (
                <div key={creative.id} className="border border-brand-800 rounded-lg overflow-hidden">
                  {/* Main Row - 3 Columns Only */}
                  <div
                    className="grid grid-cols-12 gap-4 px-4 py-4 bg-brand-900/40 hover:bg-brand-900/60 cursor-pointer transition-colors items-center"
                    onClick={() => setExpandedId(expandedId === `db-${creative.id}` ? null : `db-${creative.id}`)}
                  >
                    {/* COLUMN A: Creative Identity */}
                    <div className="col-span-4">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{formatIcons[creative.format[0]] || "📄"}</span>
                        <div className="min-w-0 flex-1">
                          {/* Platform + Age */}
                          <div className="flex items-center gap-2 mb-1">
                            {creative.platform.map((p) => (
                              <span key={p} className={`px-1.5 py-0.5 rounded text-[10px] text-white ${platformColors[p] || "bg-gray-600"}`}>
                                {p}
                              </span>
                            ))}
                            <span className="text-[10px] text-brand-500">{metrics.daysSinceCreated}d</span>
                          </div>
                          {/* Name */}
                          <div className="text-white font-semibold text-base leading-tight truncate mb-1.5">
                            {creative.name || creative.utmContent}
                          </div>
                          {/* Style chips */}
                          <div className="flex flex-wrap gap-1">
                            {creative.tone.slice(0, 1).map((t) => (
                              <span key={t} className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${toneColors[t] || "bg-brand-700 text-brand-300"}`}>
                                {t}
                              </span>
                            ))}
                            {creative.hookType.slice(0, 1).map((h) => (
                              <span key={h} className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-500/20 text-indigo-300">
                                {h}
                              </span>
                            ))}
                            {creative.angle.slice(0, 1).map((a) => (
                              <span key={a} className="px-1.5 py-0.5 rounded text-[10px] bg-brand-700 text-brand-300">
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* COLUMN B: Leads */}
                    <div className="col-span-1 text-center">
                      <div className="text-xl font-bold text-white">{creative.leads}</div>
                    </div>

                    {/* COLUMN C: VIPs */}
                    <div className="col-span-1 text-center">
                      <div className="text-xl font-bold text-emerald-400">{creative.vips}</div>
                    </div>

                    {/* COLUMN D: Spend */}
                    <div className="col-span-1 text-center">
                      <div className="text-xl font-bold text-amber-400">${creative.spend.toFixed(0)}</div>
                    </div>

                    {/* COLUMN E: Decision (Reason + Badge) - Right Aligned */}
                    <div className="col-span-5">
                      <div className="flex items-center gap-3 justify-end">
                        {/* Expand Arrow */}
                        <svg
                          className={`w-4 h-4 text-brand-500 transform transition-transform flex-shrink-0 ${
                            expandedId === `db-${creative.id}` ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        {/* Reason - Plain Language */}
                        <div className="flex-1 min-w-0 text-right">
                          <div className="text-sm text-brand-300 truncate">{reason}</div>
                        </div>
                        {/* Tier Badge - The Decision */}
                        <span className={`px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap ${tier.color}`}>
                          {tier.label === "PENDING" ? "🟡" : tier.label === "SCALE" ? "🟢" : tier.label === "KILL" ? "🔴" : tier.label === "TEST" ? "🧪" : "🟠"} {tier.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details - Intelligence Layer + Creative Details */}
                  {expandedId === `db-${creative.id}` && (
                    <div className="px-4 py-4 bg-brand-950/50 border-t border-brand-800">
                      {/* LAYER 2: Intelligence (Interpretation) - Words First */}
                      <div className="mb-6 p-4 bg-brand-900/30 rounded-lg border border-brand-800">
                        <div className="text-brand-400 text-xs uppercase tracking-wider mb-3 font-semibold">Intelligence</div>
                        <div className="grid grid-cols-4 gap-4">
                          {/* Signal Maturity */}
                          <div className="text-center p-3 bg-brand-800/30 rounded-lg">
                            <div className={`text-lg font-semibold mb-1 ${
                              metrics.signalPhase === "actionable" ? "text-emerald-400" :
                              metrics.signalPhase === "directional" ? "text-amber-400" : "text-brand-400"
                            }`}>
                              {metrics.signalPhase === "early" ? "⏳ Early" : 
                               metrics.signalPhase === "directional" ? "🧪 Directional" : "✓ Actionable"}
                            </div>
                            <div className="text-xs text-brand-500">Signal ({metrics.daysSinceCreated}d runtime)</div>
                          </div>
                          {/* CPL vs Benchmark */}
                          <div className="text-center p-3 bg-brand-800/30 rounded-lg">
                            <div className={`text-lg font-semibold mb-1 ${
                              metrics.cplIndex === null ? "text-brand-500" :
                              metrics.cplIndex < 0.8 ? "text-emerald-400" : 
                              metrics.cplIndex < 1.2 ? "text-amber-400" : "text-red-400"
                            }`}>
                              {metrics.cplIndex === null ? "No data" :
                               metrics.cplIndex < 0.8 ? "Efficient" :
                               metrics.cplIndex < 1.0 ? "Above avg" :
                               metrics.cplIndex < 1.2 ? "Average" : "Expensive"}
                            </div>
                            <div className="text-xs text-brand-500">
                              CPL {metrics.cplIndex !== null ? `(${metrics.cplIndex.toFixed(1)}x avg)` : ""}
                            </div>
                          </div>
                          {/* VIP Quality */}
                          <div className="text-center p-3 bg-brand-800/30 rounded-lg">
                            <div className={`text-lg font-semibold mb-1 ${
                              metrics.vipRateIndex === null ? "text-brand-500" :
                              metrics.vipRateIndex > 1.2 ? "text-emerald-400" : 
                              metrics.vipRateIndex > 0.8 ? "text-amber-400" : "text-red-400"
                            }`}>
                              {metrics.vipRateIndex === null ? "No data" :
                               metrics.vipRateIndex > 1.2 ? "High intent" :
                               metrics.vipRateIndex > 1.0 ? "Above avg" :
                               metrics.vipRateIndex > 0.8 ? "Average" : "Low intent"}
                            </div>
                            <div className="text-xs text-brand-500">
                              VIP Rate {metrics.vipRateIndex !== null ? `(${metrics.vipRateIndex.toFixed(1)}x avg)` : ""}
                            </div>
                          </div>
                          {/* Confidence */}
                          <div className="text-center p-3 bg-brand-800/30 rounded-lg">
                            <div className={`text-lg font-semibold mb-1 ${
                              metrics.confidenceLevel === "scale-ready" ? "text-emerald-400" :
                              metrics.confidenceLevel === "strong" ? "text-emerald-400" :
                              metrics.confidenceLevel === "weak" ? "text-amber-400" : "text-brand-500"
                            }`}>
                              {metrics.confidenceLevel === "noise" ? "Noise" :
                               metrics.confidenceLevel === "weak" ? "Weak" :
                               metrics.confidenceLevel === "strong" ? "Strong" : "Scale-ready"}
                            </div>
                            <div className="text-xs text-brand-500">Confidence</div>
                          </div>
                        </div>
                        {/* Quality Score - Only show number when mature */}
                        {metrics.qualityScore !== null && (
                          <div className="mt-4 pt-4 border-t border-brand-700">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-brand-400">Quality Score</span>
                              <div className="flex items-center gap-3">
                                <div className="w-32 h-2 bg-brand-800 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full ${
                                      metrics.qualityScore >= 75 ? "bg-emerald-500" :
                                      metrics.qualityScore >= 50 ? "bg-amber-500" :
                                      metrics.qualityScore >= 25 ? "bg-blue-500" : "bg-red-500"
                                    }`}
                                    style={{ width: `${metrics.qualityScore}%` }}
                                  />
                                </div>
                                <span className="text-white font-semibold">{metrics.qualityScore.toFixed(0)}/100</span>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Lifecycle Chart Button */}
                        <div className="mt-4 pt-4 border-t border-brand-700">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openLifecycleChart(creative);
                            }}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors text-sm"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                            </svg>
                            View Lifecycle Curve
                          </button>
                        </div>
                      </div>

                      {/* Creative & Production Details */}
                      <div className="grid grid-cols-4 gap-6">
                        {/* Creative Details */}
                        <div className="text-sm">
                          <div className="text-brand-500 text-xs uppercase tracking-wider mb-2">Creative</div>
                          <div className="space-y-1 text-brand-300">
                            <div>Format: {creative.format.join(", ")}</div>
                            <div>Visual: {creative.visualStylePrimary.join(", ") || "-"}</div>
                            <div>Voice: {creative.voiceType.join(", ") || "-"} {creative.voiceSpeaker && `(${creative.voiceSpeaker})`}</div>
                            <div>Hook: {creative.hookType.join(", ") || "-"}</div>
                            {creative.hookText && <div className="italic text-brand-400">&ldquo;{creative.hookText}&rdquo;</div>}
                          </div>
                        </div>

                        {/* Production */}
                        <div className="text-sm">
                          <div className="text-brand-500 text-xs uppercase tracking-wider mb-2">Production</div>
                          <div className="space-y-1 text-brand-300">
                            <div>Shot: {creative.productionShotType.join(", ") || "-"}</div>
                            <div>Location: {creative.productionLocation.join(", ") || "-"}</div>
                            <div>Lighting: {creative.productionLighting.join(", ") || "-"}</div>
                            <div>Pacing: {creative.editingPacing.join(", ") || "-"}</div>
                            {(creative.editingTextOverlays || creative.editingCaptions) && (
                              <div className="flex gap-2">
                                {creative.editingTextOverlays && <span className="text-emerald-400">✓ Text</span>}
                                {creative.editingCaptions && <span className="text-emerald-400">✓ Captions</span>}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Raw Numbers (for reference) */}
                        <div className="text-sm">
                          <div className="text-brand-500 text-xs uppercase tracking-wider mb-2">Raw Numbers</div>
                          <div className="space-y-1 text-xs text-brand-400">
                            <div>Velocity: {metrics.velocity.toFixed(2)} leads/day</div>
                            {creative.cpl && <div>CPL: ${creative.cpl.toFixed(2)} (avg: ${avgCpl.toFixed(2)})</div>}
                            {creative.vipRate && <div>VIP Rate: {creative.vipRate.toFixed(0)}% (avg: {avgVipRate.toFixed(0)}%)</div>}
                            <div>Confidence score: {metrics.confidence.toFixed(1)}</div>
                          </div>
                        </div>

                        {/* Notes & Meta */}
                        <div className="text-sm">
                          <div className="text-brand-500 text-xs uppercase tracking-wider mb-2">Meta</div>
                          <div className="space-y-1 text-brand-300 text-xs">
                            <div>v{creative.version} · {new Date(creative.createdAt).toLocaleDateString()}</div>
                            {creative.notes && (
                              <div className="mt-2 p-2 bg-brand-900/50 rounded text-brand-400 italic">
                                {creative.notes}
                              </div>
                            )}
                            {creative.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {creative.tags.map((tag) => (
                                  <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-brand-800 text-brand-400">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            <code className="text-[10px] text-brand-600 font-mono block mt-2">{creative.id}</code>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {activeCreatives.length === 0 && (
          <div className="bg-brand-900/50 border border-brand-800 rounded-xl p-8 text-center">
            <p className="text-brand-400">No creatives in database yet.</p>
            <p className="text-brand-500 text-sm mt-2">
              Click <strong className="text-indigo-400">New Creative</strong> to add your first one.
            </p>
          </div>
        )}

        {/* Options Reference */}
        <details className="mt-12 bg-brand-900/50 border border-brand-800 rounded-xl">
          <summary className="p-4 cursor-pointer text-brand-400 hover:text-white transition-colors font-medium">
            📚 Field Options Reference
          </summary>
          <div className="p-4 border-t border-brand-800">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {options && Object.entries(options).map(([field, values]) => (
                <div key={field} className="bg-brand-800/50 rounded-lg p-3">
                  <h4 className="text-sm font-semibold text-white mb-2 capitalize">
                    {field.replace(/_/g, " ")}
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {values.map((value) => (
                      <span
                        key={value}
                        className="px-2 py-0.5 rounded text-xs bg-brand-700 text-brand-300"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </details>

      </div>
    </div>
  );
}
