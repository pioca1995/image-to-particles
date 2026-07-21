"use client"

import { cn } from "@/lib/utils"
import { Circle, Square, Plus, Diamond, Zap, Star, Download, Upload } from "lucide-react"
import type { DotShape, InteractionMode } from "@/components/effect-controls"
import { useLocale } from "@/lib/locale-context"

interface CanvasToolbarProps {
  dotShape: DotShape
  interactionMode: InteractionMode
  onDotShapeChange: (shape: DotShape) => void
  onInteractionModeChange: (mode: InteractionMode) => void
  onUpload: () => void
  onDownload: () => void
}

const SHAPES: { id: DotShape; icon: React.ReactNode; label: string }[] = [
  { id: "circle",  icon: <Circle  className="w-3.5 h-3.5" />, label: "●" },
  { id: "square",  icon: <Square  className="w-3.5 h-3.5" />, label: "■" },
  { id: "cross",   icon: <Plus    className="w-3.5 h-3.5" />, label: "✚" },
  { id: "diamond", icon: <Diamond className="w-3.5 h-3.5" />, label: "◆" },
]

export function CanvasToolbar({
  dotShape,
  interactionMode,
  onDotShapeChange,
  onInteractionModeChange,
  onUpload,
  onDownload,
}: CanvasToolbarProps) {
  const { t } = useLocale()

  return (
    <div className="flex items-center gap-2 mb-3 flex-wrap">
      {/* Shape group */}
      <div
        className="flex items-center rounded overflow-hidden border border-[var(--panel-border)]"
        style={{ background: "var(--panel-bg)" }}
        role="group"
        aria-label="Dot shape"
      >
        <span className="px-2.5 text-[9px] font-mono tracking-widest text-[var(--section-label)] uppercase border-r border-[var(--panel-border)] select-none">
          {t.secShape}
        </span>
        {SHAPES.map((s) => (
          <button
            key={s.id}
            title={s.id}
            onClick={() => onDotShapeChange(s.id)}
            className={cn(
              "w-8 h-8 flex items-center justify-center transition-all duration-100",
              "border-r border-[var(--panel-border)] last:border-r-0",
              dotShape === s.id
                ? "bg-[var(--neon)] text-[var(--canvas-mat)]"
                : "text-[var(--section-label)] hover:text-foreground hover:bg-white/[0.05]",
            )}
          >
            {s.icon}
          </button>
        ))}
      </div>

      {/* Interaction mode group */}
      <div
        className="flex items-center rounded overflow-hidden border border-[var(--panel-border)]"
        style={{ background: "var(--panel-bg)" }}
        role="group"
        aria-label="Interaction mode"
      >
        <span className="px-2.5 text-[9px] font-mono tracking-widest text-[var(--section-label)] uppercase border-r border-[var(--panel-border)] select-none">
          {t.secInteraction}
        </span>
        <button
          onClick={() => onInteractionModeChange("repel")}
          className={cn(
            "flex items-center gap-1.5 px-3 h-8 text-[11px] font-mono border-r border-[var(--panel-border)] transition-all duration-100",
            interactionMode === "repel"
              ? "bg-[var(--neon)] text-[var(--canvas-mat)]"
              : "text-[var(--section-label)] hover:text-foreground hover:bg-white/[0.05]",
          )}
        >
          <Zap className="w-3 h-3" />
          {t.modeRepel}
        </button>
        <button
          onClick={() => onInteractionModeChange("attract")}
          className={cn(
            "flex items-center gap-1.5 px-3 h-8 text-[11px] font-mono transition-all duration-100",
            interactionMode === "attract"
              ? "bg-[var(--neon)] text-[var(--canvas-mat)]"
              : "text-[var(--section-label)] hover:text-foreground hover:bg-white/[0.05]",
          )}
        >
          <Star className="w-3 h-3" />
          {t.modeAttract}
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* File actions */}
      <div
        className="flex items-center rounded overflow-hidden border border-[var(--panel-border)]"
        style={{ background: "var(--panel-bg)" }}
      >
        <button
          onClick={onUpload}
          className="flex items-center gap-1.5 px-3 h-8 text-[11px] font-mono text-[var(--section-label)] hover:text-foreground hover:bg-white/[0.05] border-r border-[var(--panel-border)] transition-all duration-100"
        >
          <Upload className="w-3 h-3" />
          {t.btnUpload}
        </button>
        <button
          onClick={onDownload}
          className="flex items-center gap-1.5 px-3 h-8 text-[11px] font-mono text-[var(--neon)] hover:brightness-125 transition-all duration-100"
        >
          <Download className="w-3 h-3" />
          {t.btnExport}
        </button>
      </div>
    </div>
  )
}
