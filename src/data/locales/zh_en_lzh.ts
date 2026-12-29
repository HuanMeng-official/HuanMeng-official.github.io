import type { SiteCopy } from './types'

export const zh: SiteCopy = {
  pageTitle: 'LumenFlow — 跨平台本地优先 AI 对话客户端',
  nav: {
    overview: '概览',
    platforms: '平台与协议',
    voice: '本地语音',
    tools: '工具与 MCP',
    ecosystem: '协同与创作',
    download: '下载',
    lightMode: '浅色模式',
    darkMode: '深色模式',
    languageLabel: '选择语言',
  },
  hero: {
    title: '跨平台本地优先 AI 对话客户端',
    subtitle:
      '支持 4 套原生模型协议、本地离线语音识别与合成、多引擎网页检索、受控桌面工具及局域网加密协同。凭据存放于系统安全存储，应用源码基于 MIT 协议开源。',
    ctaDownload: '前往 GitHub 下载',
    ctaGithub: '查看源码仓库',
    metaLine: 'Windows · macOS · Linux · Android · iOS · v4.2.0 · MIT 许可',
    preview: {
      desktopView: '桌面端',
      mobileView: '移动端',
    },
  },
  platformsSection: {
    title: '多平台接入与 4 套原生协议',
    desc: '内置 12 个主流及本地 AI 平台配置，并兼容任意 OpenAI 规范接口。按服务商原生协议直接通信，完整保留推理过程控制、Claude 提示词缓存与 Gemini 长输出能力。',
    allTab: '全部平台',
    proxyTitle: '系统代理自动适配',
    proxyDesc:
      '自动读取 Windows、macOS、Linux、Android 与 iOS 的 HTTP/HTTPS 系统代理配置，无需启用 TUN 模式，同时自动绕过本机与局域网地址。',
    richMediaTitle: 'Markdown 与富媒体渲染',
    richMediaDesc:
      '支持 LaTeX 数学公式、代码语法高亮，以及 Mermaid 流程图/时序图与净化 SVG 矢量图的内联渲染，提供源码视图、画布明暗切换、全屏缩放与 PNG 导出。',
    defaultsNote:
      '支持任意 OpenAI 兼容接口；各平台可独立配置端点地址、API 密钥、默认模型及模型列表刷新。',
    protocolDesc: {
      responses: 'Responses API：原生支持 OpenAI、Grok、OpenRouter 及本地 LM Studio。',
      claude: 'Claude Messages：支持扩展思考控制与 Prompt Caching 提示词缓存。',
      gemini: 'Gemini Interactions：原生多模态交互接口，单次输出上限支持 65,536 Tokens。',
      completions:
        'Chat Completions：覆盖 DeepSeek、Kimi、MiniMax、智谱 AI、硅基流动、小米 MiMo 及任意兼容端点。',
    },
    platformNames: {
      openai: 'OpenAI',
      claude: 'Claude',
      gemini: 'Google Gemini',
      deepseek: 'DeepSeek',
      kimi: 'Kimi',
      minimax: 'MiniMax',
      zhipu: '智谱 AI',
      siliconflow: '硅基流动',
      xiaomimimo: '小米 MiMo',
      grok: 'Grok (SpaceXSI)',
      openrouter: 'OpenRouter',
      lmstudio: 'LM Studio',
      other: '自定义 OpenAI 兼容端点',
    },
    modelFallback: {
      userSelected: '用户自选',
      localModel: '本地模型',
      anyModel: '自定义模型',
    },
  },
  voiceSection: {
    title: '本地离线语音引擎（ASR 与 TTS）',
    desc: '五端原生内嵌 sherpa-onnx 运行时，语音识别与朗读合成均在独立后台 Isolate 中离线执行。严格限定线程配额，音频数据不离开本地设备。',
    asrTitle: '离线语音识别（ASR）流程',
    asrSteps: [
      { label: '16 kHz 单声道 PCM', detail: '直接采集单声道音频并实时转换为 Float32 帧' },
      { label: '常驻 Silero VAD', detail: '固定 1 线程执行语音活动检测，切分自然停顿' },
      { label: 'Whisper Small (INT8)', detail: '限定 2–4 线程执行分段离线转写与结果拼接' },
    ],
    ttsTitle: '按句路由的多语种离线合成（TTS）',
    ttsPrompt: '选择示例文本，查看按语种自动匹配的本地合成引擎：',
    ttsRouteLabel: '路由引擎',
    ttsNotes: {
      'zh-en': '中文及中英混排由 Matcha ZH/EN 合成，结合内置词典处理英文缩写与复合词读音。',
      en: '跨语种切换时先释放前序 ONNX Session，再加载 Supertonic 3 (INT8)，覆盖 31 种外语。',
      ja: '按句末标点切分单句推理，在播放当前句时后台预合成下一句。',
      fr: '全部声学与声码器推理均在本地 ONNX 运行时内完成，无需云端语音服务。',
    },
    ttsGuarantees: [
      '按标点切分单句推理，当前句播放期间后台同步预合成下一句',
      '跨语种切换前显式释放前序会话，避免双模型并发占用内存',
    ],
    managerTitle: '应用内模型管理与完整性校验',
    managerItems: [
      {
        label: 'SHA-256 摘要校验',
        detail: '全部 8 个官方模型文件在启用前均核验上游 SHA-256 摘要，校验失败自动清理重试',
      },
      {
        label: 'If-Range 断点续传保护',
        detail: '结合强 ETag 与 Content-Range 校验，防止跨源拼接及非二进制错误页写入',
      },
      {
        label: '多源镜像与离线导入',
        detail: '支持在加速镜像与官方源之间切换并自动回退，亦支持从本地压缩包或目录导入',
      },
    ],
  },
  toolsSection: {
    title: 'Agent 工具、多引擎检索与权限确认',
    desc: '彼此独立的只读工具支持最多 5 路并发调用；终端命令、桌面控制及外部 MCP 工具均受统一交互式权限机制约束。',
    approvalTitle: '统一权限确认机制',
    approvalNote: '高风险调用均提供「拒绝」「仅本次允许」「本对话允许」三项选择，并明确标注风险级别。',
    tabs: {
      search: '13 引擎网页检索',
      utilities: '内置实用工具',
      desktop: '终端与桌面控制',
      mcpSkills: 'MCP 与技能包',
    },
    searchDirect: '6 种免密钥直连引擎',
    searchApi: '7 种 API 与自建后端',
    searchFootnote: '多引擎并发检索并按相关性融合排序，自动提取网页正文供模型参考。',
    utilitiesList: [
      {
        name: '位置与地理编码',
        detail: '优先调用五端原生系统定位权限，支持强制直连（绕过系统代理）IP 兜底与三源逆地理编码',
      },
      {
        name: 'MET Norway 全球天气',
        detail: '遵循官方接口规范的 4 位经纬度截断与 If-Modified-Since 缓存，提供 1–9 天逐日及 24 小时逐时预报',
      },
      {
        name: '卡组织每日汇率',
        detail: '聚合银联、Visa 与 Mastercard 官方每日汇率，支持多币种换算',
      },
      { name: '时间、日期与农历', detail: '提供当前时间、跨时区日期运算与农历换算' },
      { name: '计算器与单位换算', detail: '支持精确数学表达式求值与常用物理及工程单位换算' },
      { name: '文本比对与附件读取', detail: '提供文本差异统计、用户资料读取与多格式附件解析' },
    ],
    utilitiesNote: '内置只读实用工具默认启用，无需配置第三方 API 密钥。',
    desktopCards: [
      {
        title: '桌面终端 Shell',
        detail: '在用户授权后执行本地命令、检视项目结构与诊断构建，实时回传标准输出及退出码。',
        spec: 'Windows: PowerShell 7+ / Git Bash · macOS & Linux: bash / zsh / sh',
      },
      {
        title: '桌面控制（Computer Use）',
        detail: '支持屏幕画面观察与键鼠自动化操作，对话内展示实时预览卡片，支持步骤回放与即时接管控制权。',
        spec: 'Windows · macOS（支持 CJK 输入）· Linux（X11 & Wayland）',
      },
    ],
    mcpCards: [
      {
        title: 'Streamable HTTP MCP 服务器',
        detail:
          '接入遵循 Model Context Protocol 的外部服务，将外部工具能力开放给对话模型，自定义请求头加密存于系统安全存储。',
        spec: '安全存储请求头 · 细粒度交互式审批',
      },
      {
        title: 'AI 技能包（Skills）',
        detail: '支持导入独立 SKILL.md 文件或 .zip / .skill 技能包，模型按需加载对应指令与参考文档。',
        spec: '标准 SKILL.md 规范 · 按需加载',
      },
    ],
  },
  imageSection: {
    title: '图像生成与 ComfyUI 集成',
    desc: '任意对话模型均可按需调用图像生成与编辑工具。生成结果以内联预览展示，并自动回传至具备视觉能力的对话模型，确保后续描述与画面一致。',
    cloudTitle: '云端与兼容中转模型',
    cloudDesc:
      '支持 OpenAI GPT Image / DALL-E（可选宽松内容过滤）、Google Gemini 原生图像模型、Imagen 及兼容聚合中转端点。',
    cloudModels: ['GPT Image', 'DALL-E', 'Gemini Native Image', 'Imagen', '兼容中转端点'],
    comfyTitle: '本地 / 局域网 ComfyUI 接入',
    comfyDesc: '支持连接本机或局域网 ComfyUI 服务，提供标准模式与自定义工作流两种接入方式。',
    comfyStandardTitle: '标准模式',
    comfyStandardDesc: '自动拉取服务端 Checkpoint 模型列表，直接配置步数、CFG、分辨率与反向提示词。',
    comfyCustomTitle: '自定义工作流模式',
    comfyCustomDesc: '导入 ComfyUI API 格式 JSON，支持节点与占位符自动识别、参考图上传及渲染中断。',
    visionLoopTitle: '视觉审阅回环',
    visionLoopDesc: '图像生成完成后自动回传给视觉模型，使后续修改建议基于实际生成画面。',
  },
  phoneLinkSection: {
    title: '手机连接：局域网端到端加密协同',
    desc: '桌面端与移动端在同一局域网下通过二维码或 6 位一次性配对码直连，通信全程端到端加密，不经由云端中转。',
    desktopLabel: '桌面端 · Windows / macOS / Linux',
    phoneLabel: '移动端 · iOS / Android',
    lanPill: '局域网直连 · 端到端加密',
    pairedBadge: '已配对',
    phoneNote: '支持实时接收并确认桌面端工具授权弹窗，断线重连后自动补齐历史记录。',
    features: [
      {
        title: '跨设备实时续聊',
        desc: '桌面端与移动端在同一对话内保持双向实时同步，重连后自动补齐缺失消息。',
      },
      {
        title: '远程桌面执行',
        desc: '移动端对话可交由已配对桌面端执行，复用桌面端模型、终端、桌面控制与 MCP 能力，权限确认实时转发至移动端处理。',
      },
      {
        title: '局域网全量同步',
        desc: '支持在已配对设备间经由本地 Wi-Fi 直接推送或拉取完整加密数据快照。',
      },
    ],
  },
  memorySection: {
    title: '长对话记忆与角色卡工作室',
    desc: '常规对话记忆与角色扮演数据保持严格隔离，所有记忆摘要、世界书与角色配置均在本地透明管理。',
    cardName: '内置示例角色 · 宁汐',
    cardCaption: '随应用提供多语言角色卡、关键词世界书与多阶段成长配置',
    layers: [
      {
        title: '长对话滚动记忆',
        desc: '自动将超出上下文窗口的历史对话压缩为结构化摘要、情绪状态与约定记录，支持按需检索与状态检视。',
      },
      {
        title: '跨对话全局记忆',
        desc: '在常规对话间维护长期偏好与背景信息（与角色扮演完全隔离），支持自动去重与分类管理。',
      },
      {
        title: '角色卡与世界书工作室',
        desc: '内置结构化表单与原始 XML/TXT 双模式编辑器，提供世界书关键词触发测试、成长阶段管理、草稿自动保存及 .lumenflow / .xml 导出。',
      },
    ],
  },
  privacySection: {
    title: '本地存储、安全机制与桌面交互',
    desc: '对话记录、附件与凭据默认仅存储于本地设备，无需账号登录，不含云端遥测，支持标准格式导出与加密备份。',
    storageTitle: '存储与安全机制',
    storageItems: [
      {
        title: '独立后台 SQLite 与 FTS5 全文检索',
        desc: '采用后台 Isolate 数据库引擎，支持长对话分页加载、跨对话全文检索及历史消息编辑重生成。',
      },
      {
        title: '系统级凭据加密存储',
        desc: 'AI 平台 API 密钥、搜索引擎密钥与 MCP 请求头统一存入 Keychain、DPAPI、Android Keystore 及 libsecret。',
      },
      {
        title: '开放格式导出与加密整库备份',
        desc: '支持将对话导出为 TXT、JSON、PDF 与 .lumenflow 格式，亦支持口令加密的完整本地数据备份与恢复。',
      },
    ],
    ergonomicsTitle: '桌面端快捷交互',
    shortcuts: [
      { keys: 'Enter / Shift+Enter', action: '发送消息 / 插入换行' },
      { keys: 'Ctrl / Cmd + T', action: '新建对话' },
      { keys: 'Ctrl / Cmd + ,', action: '打开设置' },
      { keys: 'Ctrl / Cmd + V', action: '剪贴板粘贴图片或文件' },
      { keys: 'Drag & Drop', action: '拖拽文件至底部输入栏' },
    ],
    languagesTitle: '11 种应用界面语言',
    languagesNote: '内置 Noto Sans SC 字体回退机制，应用提供涵盖简体中文、English、日本語等 11 种界面语言。',
  },
  downloadSection: {
    title: '获取与源码构建',
    desc: '选择目标操作系统，查看对应的发行包形式、运行与构建要求及打包脚本流程。',
    reqLabel: '环境要求',
    noteLabel: '平台说明',
    buildLabel: '源码构建脚本',
    releaseCta: '前往 GitHub Releases',
    sourceCta: '浏览源码仓库',
    copied: '已复制',
    copy: '复制命令',
    osCopy: {
      windows: {
        req: 'Windows 10 / 11 (x64)；源码构建需 Visual Studio 2022（包含 C++ 桌面开发与 C++ ATL）。',
        note: '原生支持 WinRT 系统定位、OLE 文件拖拽、剪贴板图片粘贴、PowerShell 7+ / Git Bash 终端及桌面控制。',
      },
      macos: {
        req: 'Apple Silicon / Intel macOS；源码构建需安装 Xcode。',
        note: '发行包为 ad-hoc 签名未公证 DMG。若受 Gatekeeper 拦截，可执行 xattr -cr /Applications/LumenFlow.app 或在系统设置「隐私与安全性」中允许打开。',
      },
      linux: {
        req: 'GTK 3 及 Secret Service 钥匙环；源码构建需 clang、cmake、ninja 与 libsecret-1-dev。',
        note: '原生支持 GeoClue2 定位、GTK 3 文件拖拽与剪贴板粘贴，桌面控制兼容 X11 与 Wayland。',
      },
      android: {
        req: 'Android 10 及以上（minSdk 29）；源码构建需 Android SDK 37 与 JDK 21。',
        note: '采用系统 Keystore 加密存储、Android Live Updates 通知、系统 SAF 导出备份及多源定位回退。',
      },
      ios: {
        req: 'iOS 15 及以上；真机源码构建需 Xcode 与自备开发者签名团队。',
        note: '仓库不包含分发证书。未签名 .ipa 需通过 TrollStore、Sideloadly 或 AltStore 安装，或使用个人 Apple 开发者账号签名。',
      },
    },
  },
  footer: {
    tagline: '跨平台本地优先 AI 对话客户端',
    repo: 'GitHub 仓库',
    releases: '发行版本',
    formatSpec: '.lumenflow 格式规范',
    issues: '问题反馈',
    licenseLine: '应用源码采用 MIT 许可；内置思源黑体（Noto Sans SC）采用 SIL OFL 1.1。',
    developerLabel: '开发者',
  },
}

export const en: SiteCopy = {
  pageTitle: 'LumenFlow — Cross-Platform Local-First AI Chat Client',
  nav: {
    overview: 'Overview',
    platforms: 'Platforms',
    voice: 'Local Voice',
    tools: 'Tools & MCP',
    ecosystem: 'Sync & Studio',
    download: 'Download',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    languageLabel: 'Select language',
  },
  hero: {
    title: 'Cross-platform local-first AI chat client.',
    subtitle:
      'Supports 4 native provider protocols, offline local speech recognition and synthesis, multi-engine web search, approval-gated desktop tools, and encrypted LAN Phone Link. Credentials remain in OS secure storage under the MIT license.',
    ctaDownload: 'Download on GitHub',
    ctaGithub: 'View Repository',
    metaLine: 'Windows · macOS · Linux · Android · iOS · v4.2.0 · MIT License',
    preview: {
      desktopView: 'Desktop',
      mobileView: 'Mobile',
    },
  },
  platformsSection: {
    title: 'Multi-platform support across 4 native protocols',
    desc: 'Includes 12 preconfigured cloud and local AI providers alongside arbitrary OpenAI-compatible endpoints. Direct protocol integration preserves reasoning controls, Claude prompt caching, and extended Gemini output limits.',
    allTab: 'All Platforms',
    proxyTitle: 'Automatic System Proxy',
    proxyDesc:
      'Automatically inherits HTTP/HTTPS system proxy settings on Windows, macOS, Linux, Android, and iOS without TUN mode, while bypassing localhost and LAN addresses.',
    richMediaTitle: 'Markdown & Rich Media Rendering',
    richMediaDesc:
      'Renders LaTeX equations, syntax-highlighted code blocks, Mermaid diagrams, and sanitized SVG graphics inline with source inspection, theme toggle, fullscreen zoom, and PNG export.',
    defaultsNote:
      'Supports any OpenAI-compatible endpoint. Endpoints, API keys, default models, and model catalogs are configurable independently per provider.',
    protocolDesc: {
      responses: 'Responses API: native protocol support for OpenAI, Grok, OpenRouter, and local LM Studio.',
      claude: 'Claude Messages: supports reasoning controls and built-in Prompt Caching.',
      gemini: 'Gemini Interactions: native multimodal protocol supporting up to 65,536 output tokens.',
      completions:
        'Chat Completions: supports DeepSeek, Kimi, MiniMax, Zhipu AI, SiliconFlow, Xiaomi MiMo, and compatible endpoints.',
    },
    platformNames: {
      openai: 'OpenAI',
      claude: 'Claude',
      gemini: 'Google Gemini',
      deepseek: 'DeepSeek',
      kimi: 'Kimi',
      minimax: 'MiniMax',
      zhipu: 'Zhipu AI',
      siliconflow: 'SiliconFlow',
      xiaomimimo: 'Xiaomi MiMo',
      grok: 'Grok (SpaceXSI)',
      openrouter: 'OpenRouter',
      lmstudio: 'LM Studio',
      other: 'OpenAI-Compatible Endpoint',
    },
    modelFallback: {
      userSelected: 'User-selected',
      localModel: 'Local model',
      anyModel: 'Custom model',
    },
  },
  voiceSection: {
    title: 'Offline Local Voice Engine (ASR & TTS)',
    desc: 'Embeds sherpa-onnx natively across all 5 platforms inside an isolated background Isolate with bounded thread budgets. All speech recognition and synthesis execute locally on device.',
    asrTitle: 'Offline Speech Recognition (ASR) Pipeline',
    asrSteps: [
      { label: '16 kHz Mono PCM', detail: 'Direct microphone capture converted to Float32 audio frames' },
      { label: 'Resident Silero VAD', detail: 'Pinned to 1 thread for voice activity boundary detection' },
      { label: 'Whisper Small (INT8)', detail: 'Bounded to 2–4 threads for chunked offline transcription' },
    ],
    ttsTitle: 'Per-Sentence Multilingual Synthesis (TTS)',
    ttsPrompt: 'Select a sample sentence to inspect automatic local engine routing:',
    ttsRouteLabel: 'Selected Engine',
    ttsNotes: {
      'zh-en': 'Chinese and mixed English text routes to Matcha ZH/EN with lexicon-based acronym pronunciation.',
      en: 'Releases the prior ONNX session before loading Supertonic 3 (INT8), supporting 31 additional languages.',
      ja: 'Segments input by sentence punctuation and prefetches the next sentence during playback.',
      fr: 'Acoustic and vocoder inference run entirely within the local ONNX runtime without external services.',
    },
    ttsGuarantees: [
      'Single-sentence inference split by punctuation, prefetching the next sentence in the background',
      'Explicitly releases the prior session before switching languages to avoid dual-model memory overhead',
    ],
    managerTitle: 'Model Manager & Integrity Verification',
    managerItems: [
      {
        label: 'SHA-256 Digest Verification',
        detail: 'All 8 official model artifacts are verified against upstream SHA-256 digests prior to activation',
      },
      {
        label: 'If-Range Resumable Downloads',
        detail: 'Strong ETag and Content-Range validation prevents cross-mirror splicing and invalid payloads',
      },
      {
        label: 'Mirror Fallback & Offline Import',
        detail: 'Supports switching between official and accelerated mirrors with automatic fallback, plus local archive import',
      },
    ],
  },
  toolsSection: {
    title: 'Agent Tools, Web Search, and Approval Gates',
    desc: 'Independent read-only tools execute concurrently (up to 5 parallel calls). Terminal commands, Computer Use actions, and external MCP tools require explicit user authorization.',
    approvalTitle: 'Unified Authorization Gate',
    approvalNote: 'Sensitive operations prompt for Deny, Allow Once, or Allow for This Conversation with explicit risk indicators.',
    tabs: {
      search: '13-Engine Web Search',
      utilities: 'Built-in Utilities',
      desktop: 'Terminal & Computer Use',
      mcpSkills: 'MCP & Skills',
    },
    searchDirect: '6 Keyless Direct Engines',
    searchApi: '7 API & Self-Hosted Backends',
    searchFootnote: 'Executes concurrent queries, merges results by ranking, and extracts structured page text for model reference.',
    utilitiesList: [
      {
        name: 'Location & Geocoding',
        detail: 'Uses native 5-platform OS location permissions with direct no-proxy IP fallback and 3-source reverse geocoding',
      },
      {
        name: 'MET Norway Weather',
        detail: 'Follows official 4-decimal coordinate and If-Modified-Since caching guidelines for 1–9 day daily and 24-hour forecasts',
      },
      { name: 'Daily Exchange Rates', detail: 'Aggregates official daily rates from UnionPay, Visa, and Mastercard' },
      { name: 'Time, Date & Lunar Calendar', detail: 'Provides current time, cross-timezone date math, and lunar conversion' },
      { name: 'Calculator & Unit Conversion', detail: 'Evaluates mathematical expressions and converts standard physical units' },
      { name: 'Text Diff & Attachment Reader', detail: 'Computes text statistics/diffs, reads user profile fields, and parses attachments' },
    ],
    utilitiesNote: 'Built-in read-only utilities are enabled by default and require no external API keys.',
    desktopCards: [
      {
        title: 'Desktop Terminal Shell',
        detail: 'Executes authorized shell commands for repository inspection and diagnostics, streaming stdout and exit codes.',
        spec: 'Windows: PowerShell 7+ / Git Bash · macOS & Linux: bash / zsh / sh',
      },
      {
        title: 'Computer Use',
        detail: 'Provides screen observation and input automation with an inline preview card, step replay, and immediate user takeover.',
        spec: 'Windows · macOS (CJK input) · Linux (X11 & Wayland)',
      },
    ],
    mcpCards: [
      {
        title: 'Streamable HTTP MCP Servers',
        detail: 'Connects external Model Context Protocol servers and stores custom authentication headers in OS secure storage.',
        spec: 'OS-encrypted headers · Interactive authorization',
      },
      {
        title: 'Importable AI Skills',
        detail: 'Imports standalone SKILL.md files or .zip / .skill packages for on-demand instruction and documentation loading.',
        spec: 'Standard SKILL.md specification · On-demand loading',
      },
    ],
  },
  imageSection: {
    title: 'Image Generation & ComfyUI Integration',
    desc: 'Any chat model can invoke image generation or editing tools on demand. Outputs render inline and are passed back to vision-capable models to keep subsequent responses aligned with the generated image.',
    cloudTitle: 'Cloud & Relay Models',
    cloudDesc: 'Supports OpenAI GPT Image / DALL-E (with optional relaxed filtering), Google Gemini native image models, Imagen, and compatible relays.',
    cloudModels: ['GPT Image', 'DALL-E', 'Gemini Native Image', 'Imagen', 'Compatible Relays'],
    comfyTitle: 'Local / LAN ComfyUI Integration',
    comfyDesc: 'Connects to local or LAN ComfyUI instances via Standard Mode or Custom Workflow Mode.',
    comfyStandardTitle: 'Standard Mode',
    comfyStandardDesc: 'Fetches available checkpoints automatically and configures steps, CFG, resolution, and negative prompts.',
    comfyCustomTitle: 'Custom Workflow Mode',
    comfyCustomDesc: 'Imports ComfyUI API-format JSON with automatic node detection, placeholder binding, reference image upload, and cancellation.',
    visionLoopTitle: 'Vision Feedback Loop',
    visionLoopDesc: 'Passes generated images back to vision-capable models so follow-up revisions correspond to the rendered output.',
  },
  phoneLinkSection: {
    title: 'Phone Link: Encrypted LAN Continuity',
    desc: 'Pairs desktop and mobile devices on the same local Wi-Fi network via QR code or a 6-digit one-time code using end-to-end encryption without cloud relays.',
    desktopLabel: 'Desktop · Windows / macOS / Linux',
    phoneLabel: 'Mobile · iOS / Android',
    lanPill: 'Direct LAN · End-to-End Encrypted',
    pairedBadge: 'Paired',
    phoneNote: 'Receives live desktop tool authorization prompts and synchronizes missed turns upon reconnect.',
    features: [
      {
        title: 'Real-Time Session Continuity',
        desc: 'Maintains bidirectional synchronization for the active conversation across desktop and mobile with automatic catch-up.',
      },
      {
        title: 'Remote Desktop Execution',
        desc: 'Routes mobile sessions through the paired desktop to use its models, terminal, Computer Use, and MCP tools while approving actions on mobile.',
      },
      {
        title: 'Full Encrypted LAN Sync',
        desc: 'Pushes or pulls complete encrypted local data snapshots between paired devices over local Wi-Fi.',
      },
    ],
  },
  memorySection: {
    title: 'Long-Term Memory & Character Card Studio',
    desc: 'Standard assistant memory and role-play contexts remain strictly isolated. Rolling summaries, world info, and character definitions are managed locally.',
    cardName: 'Bundled Preset · NingXi',
    cardCaption: 'Includes localized character cards, keyword-triggered world info, and growth stages',
    layers: [
      {
        title: 'Rolling Conversation Memory',
        desc: 'Compresses older turns beyond the active context window into structured summaries, emotional state, and an agreements ledger.',
      },
      {
        title: 'Isolated Global Memory',
        desc: 'Retains long-term user preferences across standard chats (isolated from role-play) with automated deduplication and categories.',
      },
      {
        title: 'Character Card Studio',
        desc: 'Provides structured form and raw XML/TXT editing modes, world info trigger testing, growth stage configuration, auto-saved drafts, and .lumenflow / .xml export.',
      },
    ],
  },
  privacySection: {
    title: 'Local Storage, Security, and Desktop Ergonomics',
    desc: 'Conversations, attachments, and credentials are stored locally by default without account sign-in or telemetry, with open exports and encrypted backups.',
    storageTitle: 'Storage & Security Architecture',
    storageItems: [
      {
        title: 'Background SQLite & FTS5 Search',
        desc: 'Runs in a dedicated background Isolate with paginated conversation loading, full-text search, and in-place history regeneration.',
      },
      {
        title: 'OS Secure Credential Storage',
        desc: 'Stores API keys, search engine credentials, and MCP headers in Keychain, DPAPI, Android Keystore, and libsecret.',
      },
      {
        title: 'Open Exports & Encrypted Full Backups',
        desc: 'Exports conversations as TXT, JSON, PDF, or .lumenflow, and creates passphrase-encrypted full local backups.',
      },
    ],
    ergonomicsTitle: 'Desktop Keyboard & Transfer Support',
    shortcuts: [
      { keys: 'Enter / Shift+Enter', action: 'Send message / Insert newline' },
      { keys: 'Ctrl / Cmd + T', action: 'New conversation' },
      { keys: 'Ctrl / Cmd + ,', action: 'Open Settings' },
      { keys: 'Ctrl / Cmd + V', action: 'Paste clipboard images or files' },
      { keys: 'Drag & Drop', action: 'Drop files onto the input bar' },
    ],
    languagesTitle: '11 Application Languages',
    languagesNote: 'Includes Noto Sans SC glyph fallback and localized application interfaces across 11 languages.',
  },
  downloadSection: {
    title: 'Download & Build From Source',
    desc: 'Select a target operating system to review release artifacts, environment prerequisites, and build script usage.',
    reqLabel: 'Requirements',
    noteLabel: 'Platform Notes',
    buildLabel: 'Build Script',
    releaseCta: 'Open GitHub Releases',
    sourceCta: 'Browse Repository',
    copied: 'Copied',
    copy: 'Copy',
    osCopy: {
      windows: {
        req: 'Windows 10 / 11 (x64). Source builds require Visual Studio 2022 with Desktop development with C++ and C++ ATL.',
        note: 'Includes native WinRT geolocation, OLE drag-and-drop, clipboard image paste, PowerShell 7+ / Git Bash terminal, and Computer Use.',
      },
      macos: {
        req: 'Apple Silicon or Intel macOS. Source builds require Xcode.',
        note: 'Distributed as an ad-hoc signed, non-notarized DMG. If Gatekeeper blocks launch, run xattr -cr /Applications/LumenFlow.app or allow in Privacy & Security.',
      },
      linux: {
        req: 'GTK 3 with a Secret Service keyring. Source builds require clang, cmake, ninja, and libsecret-1-dev.',
        note: 'Includes native GeoClue2 geolocation, GTK 3 drag-and-drop and clipboard paste, plus Computer Use on X11 and Wayland.',
      },
      android: {
        req: 'Android 10+ (minSdk 29). Source builds require Android SDK 37 and JDK 21.',
        note: 'Uses hardware-backed Keystore storage, Android Live Updates, system SAF export/backup, and multi-provider location fallback.',
      },
      ios: {
        req: 'iOS 15+. Device source builds require Xcode and a personal signing team.',
        note: 'No distribution certificate is bundled. Unsigned .ipa packages require TrollStore, Sideloadly, or AltStore, or signing with an Apple Developer account.',
      },
    },
  },
  footer: {
    tagline: 'Cross-platform local-first AI chat client',
    repo: 'GitHub',
    releases: 'Releases',
    formatSpec: '.lumenflow Specification',
    issues: 'Issues',
    licenseLine: 'Application source: MIT License. Bundled Noto Sans SC fonts: SIL OFL 1.1.',
    developerLabel: 'Developer',
  },
}
