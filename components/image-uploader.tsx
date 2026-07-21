"use client"

import type React from "react"
import { useCallback, useState } from "react"
import { Upload, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploaderProps {
  onImageUpload: (image: HTMLImageElement) => void
}

export function ImageUploader({ onImageUpload }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)

  const processFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return
      const reader = new FileReader()
      reader.onload = (event) => {
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.onload = () => onImageUpload(img)
        img.src = event.target?.result as string
      }
      reader.readAsDataURL(file)
    },
    [onImageUpload],
  )

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) processFile(file)
    },
    [processFile],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files?.[0]
      if (file) processFile(file)
    },
    [processFile],
  )

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }
  const handleDragLeave = () => setIsDragging(false)

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={cn(
        "relative rounded-lg transition-all duration-200 cursor-pointer group",
        "border border-dashed",
        isDragging
          ? "border-[var(--neon)] bg-[var(--neon-dim)] scale-[1.01]"
          : "border-[var(--panel-border)] hover:border-[var(--neon)]/50 bg-[var(--panel-bg)] hover:bg-[var(--neon-dim)]/50",
      )}
    >
      {/* Corner marks */}
      <div className={cn(
        "absolute top-3 left-3 w-5 h-5 border-t border-l transition-colors duration-200",
        isDragging ? "border-[var(--neon)]" : "border-[var(--panel-border)] group-hover:border-[var(--neon)]/60"
      )} />
      <div className={cn(
        "absolute top-3 right-3 w-5 h-5 border-t border-r transition-colors duration-200",
        isDragging ? "border-[var(--neon)]" : "border-[var(--panel-border)] group-hover:border-[var(--neon)]/60"
      )} />
      <div className={cn(
        "absolute bottom-3 left-3 w-5 h-5 border-b border-l transition-colors duration-200",
        isDragging ? "border-[var(--neon)]" : "border-[var(--panel-border)] group-hover:border-[var(--neon)]/60"
      )} />
      <div className={cn(
        "absolute bottom-3 right-3 w-5 h-5 border-b border-r transition-colors duration-200",
        isDragging ? "border-[var(--neon)]" : "border-[var(--panel-border)] group-hover:border-[var(--neon)]/60"
      )} />

      <label className="flex flex-col items-center justify-center min-h-[260px] cursor-pointer p-10 select-none">
        <div
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center mb-5 transition-all duration-200",
            isDragging
              ? "bg-[var(--neon)] text-[#060608] shadow-[0_0_24px_var(--neon)]"
              : "bg-[var(--panel-border)] text-foreground/30 group-hover:bg-[var(--neon-dim)] group-hover:text-[var(--neon)]",
          )}
        >
          {isDragging ? <ImageIcon className="w-7 h-7" /> : <Upload className="w-7 h-7" />}
        </div>

        <p className={cn(
          "text-base font-semibold mb-1.5 transition-colors duration-200",
          isDragging ? "text-[var(--neon)]" : "text-foreground/70 group-hover:text-foreground"
        )}>
          {isDragging ? "释放以加载图像" : "拖放图像至此"}
        </p>
        <p className="text-xs text-[var(--section-label)] mb-6">
          或点击选择文件 &mdash; PNG、JPG、WEBP、GIF
        </p>

        {/* Supported formats */}
        <div className="flex gap-2">
          {["PNG", "JPG", "WEBP", "GIF"].map((fmt) => (
            <span
              key={fmt}
              className="px-2 py-0.5 rounded border border-[var(--panel-border)] text-[10px] font-mono text-[var(--section-label)] tracking-wider"
            >
              {fmt}
            </span>
          ))}
        </div>

        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      </label>
    </div>
  )
}
