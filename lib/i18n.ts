export type Locale = "zh" | "en"

export const translations = {
  zh: {
    // Header
    brand: "RETRO SHADER",
    brandSub: "STUDIO",
    sysOnline: "SYS.ONLINE",
    noImage: "未加载图像",
    btnReset: "重置",
    btnUpload: "换图",
    btnFullscreen: "全屏",
    btnExit: "退出",
    btnExport: "导出",
    // Hero
    heroTitle: "图像粒子化",
    heroSubtitle: "Shader Studio",
    heroDesc: "上传任意图像，实时转化为可互动的半色调粒子效果",
    useSampleImage: "或使用示例图像",
    // Canvas hint
    canvasHint: "在画布上移动鼠标以激活粒子交互",
    // Controls panel
    panelTitle: "参数面板",
    // Sections
    secPresets: "预设风格",
    secShape: "点形状",
    secInteraction: "交互模式",
    secParticle: "粒子参数",
    secDynamics: "动力学",
    secColor: "色彩",
    // Presets
    presets: [
      { name: "默认", description: "经典半色调" },
      { name: "矩阵", description: "数字雨效果" },
      { name: "宇宙", description: "星云吸引力" },
      { name: "熔岩", description: "炽热流动感" },
      { name: "极简", description: "平静细腻" },
      { name: "十字星", description: "散射光芒" },
    ],
    // Shapes
    shapes: { circle: "圆", square: "方", cross: "十", diamond: "菱" },
    // Interaction modes
    modeRepel: "排斥",
    modeAttract: "吸引",
    modeRepelDesc: "光标推开附近的粒子",
    modeAttractDesc: "光标将粒子吸引聚拢",
    // Slider labels
    dotSpacing: "点间距",
    contrast: "对比度",
    sizeVariation: "尺寸随机",
    influenceRadius: "影响半径",
    forceStrength: "力度强度",
    returnSpeed: "复位速度",
    accentColor: "强调色",
    accentRatio: "强调点比例",
    // Footer
    footerCredit: "基于",
    footerBy: "by railly 构建",
    footerTemplate: "Image to Particles",
  },
  en: {
    // Header
    brand: "RETRO SHADER",
    brandSub: "STUDIO",
    sysOnline: "SYS.ONLINE",
    noImage: "NO IMAGE",
    btnReset: "Reset",
    btnUpload: "New Image",
    btnFullscreen: "Fullscreen",
    btnExit: "Exit",
    btnExport: "Export",
    // Hero
    heroTitle: "Image to",
    heroSubtitle: "Particles",
    heroDesc: "Upload any image and transform it into an interactive halftone particle effect in real time.",
    useSampleImage: "Or use a sample image",
    // Canvas hint
    canvasHint: "Move your cursor over the canvas to activate particle interaction",
    // Controls panel
    panelTitle: "CONTROLS",
    // Sections
    secPresets: "Presets",
    secShape: "Dot Shape",
    secInteraction: "Interaction Mode",
    secParticle: "Particles",
    secDynamics: "Dynamics",
    secColor: "Color",
    // Presets
    presets: [
      { name: "Default", description: "Classic halftone" },
      { name: "Matrix", description: "Digital rain" },
      { name: "Cosmos", description: "Nebula attract" },
      { name: "Lava", description: "Hot & fluid" },
      { name: "Minimal", description: "Calm & precise" },
      { name: "Starburst", description: "Radiant rays" },
    ],
    // Shapes
    shapes: { circle: "Circle", square: "Square", cross: "Cross", diamond: "Diamond" },
    // Interaction modes
    modeRepel: "Repel",
    modeAttract: "Attract",
    modeRepelDesc: "Cursor pushes nearby particles away",
    modeAttractDesc: "Cursor pulls particles toward it",
    // Slider labels
    dotSpacing: "Dot Spacing",
    contrast: "Contrast",
    sizeVariation: "Size Variation",
    influenceRadius: "Influence Radius",
    forceStrength: "Force Strength",
    returnSpeed: "Return Speed",
    accentColor: "Accent Color",
    accentRatio: "Accent Ratio",
    // Footer
    footerCredit: "Based on",
    footerBy: "by railly",
    footerTemplate: "Image to Particles",
  },
} satisfies Record<Locale, object>

export type Translation = (typeof translations)[Locale]
