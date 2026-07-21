"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import { ChevronDown, Circle, Square, Plus, Diamond, Zap, Star, Layers, MousePointer2 } from "lucide-react"
import { useLocale } from "@/lib/locale-context"

export type DotShape = "circle" | "square" | "cross" | "diamond"
export type InteractionMode = "repel" | "attract"

export interface Preset {
  name: string
  description: string
  halftoneSize: number
  contrast: number
  accentColor: string
  mouseRadius: number
  repulsionStrength: number
  returnSpeed: number
  accentProbability: number
  sizeVariation: number
  dotShape: DotShape
  interactionMode: InteractionMode
}

// Preset values without locale-dependent name/description
export const PRESET_VALUES = [
  {
    halftoneSize: 4, contrast: 1.5, accentColor: "#00d9ff", mouseRadius: 100,
    repulsionStrength: 1.0, returnSpeed: 0.3, accentProbability: 0.03,
    sizeVariation: 0.3, dotShape: "circle" as DotShape, interactionMode: "repel" as InteractionMode,
  },
  {
    halftoneSize: 5, contrast: 2.0, accentColor: "#00ff41", mouseRadius: 120,
    repulsionStrength: 1.5, returnSpeed: 0.15, accentProbability: 0.08,
    sizeVariation: 0.1, dotShape: "square" as DotShape, interactionMode: "repel" as InteractionMode,
  },
  {
    halftoneSize: 3, contrast: 1.2, accentColor: "#b060ff", mouseRadius: 160,
    repulsionStrength: 0.6, returnSpeed: 0.08, accentProbability: 0.12,
    sizeVariation: 0.5, dotShape: "circle" as DotShape, interactionMode: "attract" as InteractionMode,
  },
  {
    halftoneSize: 6, contrast: 1.8, accentColor: "#ff4400", mouseRadius: 90,
    repulsionStrength: 2.0, returnSpeed: 0.2, accentProbability: 0.05,
    sizeVariation: 0.4, dotShape: "diamond" as DotShape, interactionMode: "repel" as InteractionMode,
  },
  {
    halftoneSize: 3, contrast: 1.1, accentColor: "#ffffff", mouseRadius: 80,
    repulsionStrength: 0.4, returnSpeed: 0.5, accentProbability: 0.01,
    sizeVariation: 0.1, dotShape: "circle" as DotShape, interactionMode: "repel" as InteractionMode,
  },
  {
    halftoneSize: 5, contrast: 1.6, accentColor: "#ffd700", mouseRadius: 130,
    repulsionStrength: 0.8, returnSpeed: 0.25, accentProbability: 0.06,
    sizeVariation: 0.35, dotShape: "cross" as DotShape, interactionMode: "attract" as InteractionMode,
  },
]

// Keep PRESETS export for backward compat (zh names used as default)
export const PRESETS: Preset[] = PRESET_VALUES.map((v, i) => ({
  ...v,
  name: ["默认", "矩阵", "宇宙", "熔岩", "极简", "十字星"][i],
  description: ["经典半色调", "数字雨效果", "星云吸引力", "炽热流动感", "平静细腻", "散射光芒"][i],
}))

interface EffectControlsProps {
  halftoneSize: number
  contrast: number
  accentColor: string
  mouseRadius: number
  repulsionStrength: number
  returnSpeed: number
  accentProbability: number
  sizeVariation: number
  dotShape: DotShape
  interactionMode: InteractionMode
  onHalftoneSizeChange: (value: number) => void
  onContrastChange: (value: number) => void
  onAccentColorChange: (value: string) => void
  onMouseRadiusChange: (value: number) => void
  onRepulsionStrengthChange: (value: number) => void
  onReturnSpeedChange: (value: number) => void
  onAccentProbabilityChange: (value: number) => void
  onSizeVariationChange: (value: number) => void
  onDotShapeChange: (value: DotShape) => void
  onInteractionModeChange: (value: InteractionMode) => void
  onPresetApply: (preset: Preset) => void
}

interface SectionProps {
  title: string
  icon: React.ReactNode
  defaultOpen?: boolean
  children: React.ReactNode
}

function Section({ title, icon, defaultOpen = true, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-[var(--panel-border)] last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/[0.03] transition-colors group"
      >
        <div className="flex items-center gap-2">
          <span className="text-[var(--section-label)] group-hover:text-[var(--neon)] transition-colors">{icon}</span>
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--section-label)] group-hover:text-foreground transition-colors">
            {title}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-[var(--section-label)] transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {open && <div className="px-4 pb-4 space-y-4">{children}</div>}
    </div>
  )
}

function ControlRow({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-xs text-foreground/70 font-medium">{label}</Label>
        <span className="text-xs font-mono text-[var(--neon)]">{value}</span>
      </div>
      {children}
    </div>
  )
}

const DOT_SHAPE_ICONS: { id: DotShape; icon: React.ReactNode }[] = [
  { id: "circle", icon: <Circle className="w-4 h-4" /> },
  { id: "square", icon: <Square className="w-4 h-4" /> },
  { id: "cross", icon: <Plus className="w-4 h-4" /> },
  { id: "diamond", icon: <Diamond className="w-4 h-4" /> },
]

export function EffectControls({
  halftoneSize,
  contrast,
  accentColor,
  mouseRadius,
  repulsionStrength,
  returnSpeed,
  accentProbability,
  sizeVariation,
  dotShape,
  interactionMode,
  onHalftoneSizeChange,
  onContrastChange,
  onAccentColorChange,
  onMouseRadiusChange,
  onRepulsionStrengthChange,
  onReturnSpeedChange,
  onAccentProbabilityChange,
  onSizeVariationChange,
  onDotShapeChange,
  onInteractionModeChange,
  onPresetApply,
}: EffectControlsProps) {
  const { t } = useLocale()

  // Build locale-aware presets on each render
  const localizedPresets: Preset[] = PRESET_VALUES.map((v, i) => ({
    ...v,
    name: t.presets[i].name,
    description: t.presets[i].description,
  }))

  return (
    <div
      className="h-fit sticky top-4 rounded-lg overflow-hidden border border-[var(--panel-border)]"
      style={{ background: "var(--panel-bg)" }}
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--panel-border)]">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--neon)] shadow-[0_0_6px_var(--neon)]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-foreground/50">{t.panelTitle}</span>
        </div>
        <span className="text-xs font-mono text-foreground/30">v2.0</span>
      </div>

      {/* Presets */}
      <Section title={t.secPresets} icon={<Star className="w-3 h-3" />} defaultOpen>
        <div className="grid grid-cols-3 gap-1.5">
          {localizedPresets.map((preset, i) => (
            <button
              key={i}
              onClick={() => onPresetApply(preset)}
              className={cn(
                "flex flex-col items-start p-2 rounded border transition-all duration-150 text-left group",
                "border-[var(--panel-border)] hover:border-[var(--neon)] bg-white/[0.03] hover:bg-[var(--neon-dim)]",
              )}
            >
              <span className="text-[11px] font-semibold text-foreground/80 group-hover:text-[var(--neon)] transition-colors leading-tight">
                {preset.name}
              </span>
              <span className="text-[9px] text-foreground/35 leading-tight mt-0.5">{preset.description}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* Dot Shape */}
      <Section title={t.secShape} icon={<Layers className="w-3 h-3" />} defaultOpen>
        <div className="grid grid-cols-4 gap-1.5">
          {DOT_SHAPE_ICONS.map((shape) => (
            <button
              key={shape.id}
              onClick={() => onDotShapeChange(shape.id)}
              className={cn(
                "flex flex-col items-center justify-center py-2.5 rounded border transition-all duration-150 gap-1",
                dotShape === shape.id
                  ? "border-[var(--neon)] bg-[var(--neon-dim)] text-[var(--neon)]"
                  : "border-[var(--panel-border)] bg-white/[0.03] text-foreground/40 hover:border-foreground/30 hover:text-foreground/70",
              )}
            >
              {shape.icon}
              <span className="text-[9px] font-mono uppercase">{t.shapes[shape.id]}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* Interaction Mode */}
      <Section title={t.secInteraction} icon={<MousePointer2 className="w-3 h-3" />} defaultOpen>
        <div className="grid grid-cols-2 gap-1.5">
          {(["repel", "attract"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => onInteractionModeChange(mode)}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2 rounded border text-xs font-medium transition-all duration-150",
                interactionMode === mode
                  ? "border-[var(--neon)] bg-[var(--neon-dim)] text-[var(--neon)]"
                  : "border-[var(--panel-border)] bg-white/[0.03] text-foreground/40 hover:border-foreground/30 hover:text-foreground/70",
              )}
            >
              {mode === "repel" ? (
                <>
                  <Zap className="w-3 h-3" />
                  {t.modeRepel}
                </>
              ) : (
                <>
                  <Star className="w-3 h-3" />
                  {t.modeAttract}
                </>
              )}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-foreground/30 leading-relaxed">
          {interactionMode === "repel" ? t.modeRepelDesc : t.modeAttractDesc}
        </p>
      </Section>

      {/* Dot Settings */}
      <Section title={t.secParticle} icon={<Circle className="w-3 h-3" />} defaultOpen>
        <ControlRow label={t.dotSpacing} value={`${halftoneSize}px`}>
          <Slider
            min={2}
            max={12}
            step={1}
            value={[halftoneSize]}
            onValueChange={([v]) => onHalftoneSizeChange(v)}
          />
        </ControlRow>
        <ControlRow label={t.contrast} value={`${contrast.toFixed(1)}x`}>
          <Slider min={0.5} max={2} step={0.1} value={[contrast]} onValueChange={([v]) => onContrastChange(v)} />
        </ControlRow>
        <ControlRow label={t.sizeVariation} value={`${(sizeVariation * 100).toFixed(0)}%`}>
          <Slider
            min={0}
            max={0.5}
            step={0.05}
            value={[sizeVariation]}
            onValueChange={([v]) => onSizeVariationChange(v)}
          />
        </ControlRow>
      </Section>

      {/* Interaction */}
      <Section title={t.secDynamics} icon={<Zap className="w-3 h-3" />} defaultOpen={false}>
        <ControlRow label={t.influenceRadius} value={`${mouseRadius}px`}>
          <Slider
            min={50}
            max={300}
            step={10}
            value={[mouseRadius]}
            onValueChange={([v]) => onMouseRadiusChange(v)}
          />
        </ControlRow>
        <ControlRow label={t.forceStrength} value={`${repulsionStrength.toFixed(1)}x`}>
          <Slider
            min={0.1}
            max={2}
            step={0.1}
            value={[repulsionStrength]}
            onValueChange={([v]) => onRepulsionStrengthChange(v)}
          />
        </ControlRow>
        <ControlRow label={t.returnSpeed} value={`${(returnSpeed * 100).toFixed(0)}%`}>
          <Slider
            min={0.05}
            max={0.3}
            step={0.01}
            value={[returnSpeed]}
            onValueChange={([v]) => onReturnSpeedChange(v)}
          />
        </ControlRow>
      </Section>

      {/* Color */}
      <Section title={t.secColor} icon={<Star className="w-3 h-3" />} defaultOpen={false}>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="color"
                value={accentColor}
                onChange={(e) => onAccentColorChange(e.target.value)}
                className="w-10 h-10 rounded cursor-pointer border border-[var(--panel-border)] bg-transparent p-0.5"
              />
              <div
                className="absolute inset-1 rounded-sm pointer-events-none ring-1 ring-inset ring-white/10"
                style={{ background: accentColor }}
              />
            </div>
            <div className="flex-1">
              <p className="text-xs font-mono text-[var(--neon)]">{accentColor.toUpperCase()}</p>
              <p className="text-[10px] text-foreground/30 mt-0.5">{t.accentColor}</p>
            </div>
          </div>
          <ControlRow label={t.accentRatio} value={`${(accentProbability * 100).toFixed(1)}%`}>
            <Slider
              min={0}
              max={0.1}
              step={0.005}
              value={[accentProbability]}
              onValueChange={([v]) => onAccentProbabilityChange(v)}
            />
          </ControlRow>
        </div>
      </Section>
    </div>
  )
}
