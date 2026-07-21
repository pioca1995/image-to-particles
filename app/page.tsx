"use client"

import { useState, useRef, useCallback } from "react"
import { ImageUploader } from "@/components/image-uploader"
import { EffectControls, PRESET_VALUES } from "@/components/effect-controls"
import type { DotShape, InteractionMode, Preset } from "@/components/effect-controls"
import { ImageCanvas } from "@/components/image-canvas"
import { Download, Upload, Maximize2, Minimize2, RefreshCw } from "lucide-react"
import { useLocale } from "@/lib/locale-context"
import type { Locale } from "@/lib/i18n"

export default function Home() {
  const { t, locale, setLocale } = useLocale()
  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null)
  const [halftoneSize, setHalftoneSize] = useState(4)
  const [contrast, setContrast] = useState(1.5)
  const [accentColor, setAccentColor] = useState("#00d9ff")
  const [mouseRadius, setMouseRadius] = useState(100)
  const [repulsionStrength, setRepulsionStrength] = useState(1.0)
  const [returnSpeed, setReturnSpeed] = useState(0.3)
  const [accentProbability, setAccentProbability] = useState(0.03)
  const [sizeVariation, setSizeVariation] = useState(0.3)
  const [dotShape, setDotShape] = useState<DotShape>("circle")
  const [interactionMode, setInteractionMode] = useState<InteractionMode>("repel")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadDefaultImage = useCallback(() => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => setUploadedImage(img)
    img.src = "https://avatars.githubusercontent.com/u/51397083?v=4"
  }, [])

  // Load default image on first render
  useState(() => {
    loadDefaultImage()
  })

  const handleImageUpload = (image: HTMLImageElement) => setUploadedImage(image)

  const handleDownload = () => {
    if (!canvasRef.current) return
    const link = document.createElement("a")
    link.download = "shader-effect.png"
    link.href = canvasRef.current.toDataURL()
    link.click()
  }

  const handlePresetApply = (preset: Preset) => {
    setHalftoneSize(preset.halftoneSize)
    setContrast(preset.contrast)
    setAccentColor(preset.accentColor)
    setMouseRadius(preset.mouseRadius)
    setRepulsionStrength(preset.repulsionStrength)
    setReturnSpeed(preset.returnSpeed)
    setAccentProbability(preset.accentProbability)
    setSizeVariation(preset.sizeVariation)
    setDotShape(preset.dotShape)
    setInteractionMode(preset.interactionMode)
  }

  const handleReset = () => handlePresetApply({ ...PRESET_VALUES[0], name: "", description: "" })

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Bar */}
      <header className="border-b border-[var(--panel-border)] sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between h-12 px-5">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-1 h-4 bg-[var(--neon)] shadow-[0_0_8px_var(--neon)]" />
              <div className="w-1 h-3 bg-[var(--neon)]/60" />
              <div className="w-1 h-2 bg-[var(--neon)]/30" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-foreground">{t.brand}</span>
            <span className="hidden sm:block text-xs text-[var(--section-label)] tracking-widest">{t.brandSub}</span>
          </div>

          {/* Status indicators */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_4px_theme(colors.emerald.500)]" />
              <span className="text-xs text-[var(--section-label)] font-mono">{t.sysOnline}</span>
            </div>
            <div className="h-3 w-px bg-[var(--panel-border)]" />
            <span className="text-xs font-mono text-[var(--section-label)]">
              {uploadedImage ? `${uploadedImage.width} × ${uploadedImage.height}px` : t.noImage}
            </span>
          </div>

          {/* Right side: locale switcher + actions */}
          <div className="flex items-center gap-1.5">
            {/* Language switcher */}
            <div className="flex items-center border border-[var(--panel-border)] rounded overflow-hidden mr-1">
              {(["zh", "en"] as Locale[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLocale(lang)}
                  className={`px-2.5 py-1 text-[11px] font-mono font-semibold transition-all ${
                    locale === lang
                      ? "bg-[var(--neon)] text-[var(--primary-foreground)]"
                      : "text-[var(--section-label)] hover:text-foreground"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {uploadedImage && (
              <>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[var(--section-label)] hover:text-foreground border border-[var(--panel-border)] hover:border-foreground/20 rounded transition-all"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span className="hidden sm:block">{t.btnReset}</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[var(--section-label)] hover:text-foreground border border-[var(--panel-border)] hover:border-foreground/20 rounded transition-all"
                >
                  <Upload className="w-3 h-3" />
                  <span className="hidden sm:block">{t.btnUpload}</span>
                </button>
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[var(--section-label)] hover:text-foreground border border-[var(--panel-border)] hover:border-foreground/20 rounded transition-all"
                >
                  {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  <span className="hidden sm:block">{isFullscreen ? t.btnExit : t.btnFullscreen}</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--primary-foreground)] bg-[var(--neon)] hover:brightness-110 rounded transition-all shadow-[0_0_12px_var(--neon-dim)]"
                >
                  <Download className="w-3 h-3" />
                  <span className="hidden sm:block">{t.btnExport}</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = (ev) => {
                      const img = new Image()
                      img.crossOrigin = "anonymous"
                      img.onload = () => handleImageUpload(img)
                      img.src = ev.target?.result as string
                    }
                    reader.readAsDataURL(file)
                  }}
                />
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {!uploadedImage ? (
          /* Upload State */
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="mb-8 text-center">
              <h1 className="text-5xl font-bold tracking-tight text-balance mb-3">
                {t.heroTitle}
                <span
                  className="block text-[var(--neon)]"
                  style={{ textShadow: "0 0 30px var(--neon)" }}
                >
                  {t.heroSubtitle}
                </span>
              </h1>
              <p className="text-sm text-[var(--section-label)] max-w-sm mx-auto leading-relaxed">
                {t.heroDesc}
              </p>
            </div>
            <div className="w-full max-w-xl">
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>
            <button
              onClick={loadDefaultImage}
              className="mt-4 text-xs text-[var(--section-label)] hover:text-[var(--neon)] transition-colors underline underline-offset-4"
            >
              {t.useSampleImage}
            </button>
          </div>
        ) : isFullscreen ? (
          /* Fullscreen Mode */
          <div className="flex-1 flex items-center justify-center bg-[#060608] p-4">
            <ImageCanvas
              ref={canvasRef}
              image={uploadedImage}
              halftoneSize={halftoneSize}
              contrast={contrast}
              accentColor={accentColor}
              mouseRadius={mouseRadius}
              repulsionStrength={repulsionStrength}
              returnSpeed={returnSpeed}
              accentProbability={accentProbability}
              sizeVariation={sizeVariation}
              dotShape={dotShape}
              interactionMode={interactionMode}
            />
          </div>
        ) : (
          /* Editor Mode */
          <div className="flex-1 grid lg:grid-cols-[1fr_320px] overflow-hidden">
            {/* Canvas area */}
            <div className="flex items-start justify-center p-5 overflow-auto">
              <div className="w-full max-w-3xl">
                <ImageCanvas
                  ref={canvasRef}
                  image={uploadedImage}
                  halftoneSize={halftoneSize}
                  contrast={contrast}
                  accentColor={accentColor}
                  mouseRadius={mouseRadius}
                  repulsionStrength={repulsionStrength}
                  returnSpeed={returnSpeed}
                  accentProbability={accentProbability}
                  sizeVariation={sizeVariation}
                  dotShape={dotShape}
                  interactionMode={interactionMode}
                />
                {/* Canvas footer hint */}
                <p className="text-center text-[10px] text-[var(--section-label)] mt-3 tracking-widest uppercase">
                  {t.canvasHint}
                </p>
              </div>
            </div>

            {/* Controls Panel */}
            <aside className="border-l border-[var(--panel-border)] overflow-y-auto p-3 bg-background">
              <EffectControls
                halftoneSize={halftoneSize}
                contrast={contrast}
                accentColor={accentColor}
                mouseRadius={mouseRadius}
                repulsionStrength={repulsionStrength}
                returnSpeed={returnSpeed}
                accentProbability={accentProbability}
                sizeVariation={sizeVariation}
                dotShape={dotShape}
                interactionMode={interactionMode}
                onHalftoneSizeChange={setHalftoneSize}
                onContrastChange={setContrast}
                onAccentColorChange={setAccentColor}
                onMouseRadiusChange={setMouseRadius}
                onRepulsionStrengthChange={setRepulsionStrength}
                onReturnSpeedChange={setReturnSpeed}
                onAccentProbabilityChange={setAccentProbability}
                onSizeVariationChange={setSizeVariation}
                onDotShapeChange={setDotShape}
                onInteractionModeChange={setInteractionMode}
                onPresetApply={handlePresetApply}
              />
            </aside>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--panel-border)] py-3 px-5 flex items-center justify-center">
        <p className="text-[11px] text-[var(--section-label)] font-mono">
          {t.footerCredit}{" "}
          <a
            href="https://v0.app/t/RHqnpZaVCZD"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--neon)] hover:brightness-125 transition-all underline underline-offset-2 decoration-[var(--neon-dim)] hover:decoration-[var(--neon)]"
          >
            {t.footerTemplate}
          </a>
          {" "}{t.footerBy}
        </p>
      </footer>
    </div>
  )
}
