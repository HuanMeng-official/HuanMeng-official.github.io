export const LINKS = {
  repo: 'https://github.com/HuanMeng-official/LumenFlow',
  releases: 'https://github.com/HuanMeng-official/LumenFlow/releases',
  developer: 'https://github.com/HuanMeng-official',
  formatSpecEn:
    'https://github.com/HuanMeng-official/LumenFlow/blob/main/LumenFlowFormatSpecification.md',
  formatSpecZh:
    'https://github.com/HuanMeng-official/LumenFlow/blob/main/README/LumenFlow%E6%A0%BC%E5%BC%8F%E8%A7%A3%E6%9E%90.md',
  license: 'https://github.com/HuanMeng-official/LumenFlow/blob/main/LICENSE',
  issues: 'https://github.com/HuanMeng-official/LumenFlow/issues',
} as const

export const APP_META = {
  name: 'LumenFlow',
  version: '4.2.0',
  flutterMin: 'Flutter 3.50+ / Dart 3.14+',
} as const

export type ProtocolId = 'all' | 'responses' | 'claude' | 'gemini' | 'completions'

export interface PlatformItem {
  readonly id: string
  readonly icon: string
  readonly invertInDark?: boolean
  readonly protocol: Exclude<ProtocolId, 'all'>
  readonly fixedModel?: string
  readonly endpoint: string
}

export const PLATFORMS: readonly PlatformItem[] = [
  {
    id: 'openai',
    icon: '/platforms/openai.svg',
    protocol: 'responses',
    fixedModel: 'gpt-6.1-sol',
    endpoint: 'api.openai.com/v1',
  },
  {
    id: 'claude',
    icon: '/platforms/claude.svg',
    protocol: 'claude',
    fixedModel: 'claude-opus-5-5',
    endpoint: 'api.anthropic.com/v1',
  },
  {
    id: 'gemini',
    icon: '/platforms/gemini.svg',
    protocol: 'gemini',
    fixedModel: 'gemini-3.8-flash',
    endpoint: 'generativelanguage.googleapis.com',
  },
  {
    id: 'deepseek',
    icon: '/platforms/deepseek.svg',
    protocol: 'completions',
    fixedModel: 'deepseek-flash',
    endpoint: 'api.deepseek.com',
  },
  {
    id: 'kimi',
    icon: '/platforms/kimi.svg',
    invertInDark: true,
    protocol: 'completions',
    fixedModel: 'kimi-k3.1-pro',
    endpoint: 'api.moonshot.cn/v1',
  },
  {
    id: 'minimax',
    icon: '/platforms/minimax.svg',
    protocol: 'completions',
    fixedModel: 'MiniMax-M3.1-Flash',
    endpoint: 'api.minimax.cn/v1',
  },
  {
    id: 'zhipu',
    icon: '/platforms/zhipu.svg',
    protocol: 'completions',
    fixedModel: 'glm-5.3',
    endpoint: 'open.bigmodel.cn/api/paas/v4',
  },
  {
    id: 'siliconflow',
    icon: '/platforms/siliconflow.svg',
    protocol: 'completions',
    endpoint: 'api.siliconflow.cn/v1',
  },
  {
    id: 'xiaomimimo',
    icon: '/platforms/xiaomimimo.svg',
    invertInDark: true,
    protocol: 'completions',
    fixedModel: 'mimo-v2.6-pro',
    endpoint: 'api.xiaomimimo.com/v1',
  },
  {
    id: 'grok',
    icon: '/platforms/grok.svg',
    invertInDark: true,
    protocol: 'responses',
    fixedModel: 'grok-4.7',
    endpoint: 'api.x.ai/v1',
  },
  {
    id: 'openrouter',
    icon: '/platforms/openrouter.svg',
    invertInDark: true,
    protocol: 'responses',
    endpoint: 'openrouter.ai/api/v1',
  },
  {
    id: 'lmstudio',
    icon: '/platforms/lmstudio.svg',
    protocol: 'responses',
    endpoint: 'localhost:1234/v1',
  },
  {
    id: 'other',
    icon: '/platforms/other.svg',
    invertInDark: true,
    protocol: 'completions',
    endpoint: 'your-endpoint/v1',
  },
] as const

export const DIRECT_SEARCH_ENGINES = [
  'Bing',
  '百度',
  'DuckDuckGo',
  'Yahoo',
  '搜狗',
  'Wikipedia',
] as const

export const API_SEARCH_ENGINES = [
  'Google Custom Search',
  'Serper',
  'Tavily',
  'Brave Search',
  'Exa',
  '博查',
  'SearXNG',
] as const

export const SUPPORTED_LANGUAGES = [
  '简体中文',
  'English',
  '日本語',
  '한국어',
  'Deutsch',
  'Español',
  'Français',
  'Português',
  'Русский',
  'العربية',
  '文言文',
] as const

export type OsPlatformId = 'windows' | 'macos' | 'linux' | 'android' | 'ios'

export interface OsPlatformMeta {
  readonly id: OsPlatformId
  readonly label: string
  readonly artifact: string
  readonly buildCmd: string
}

export const OS_PLATFORMS: readonly OsPlatformMeta[] = [
  {
    id: 'windows',
    label: 'Windows',
    artifact: 'lumen_flow.exe (Windows Release)',
    buildCmd: '.\\build.ps1',
  },
  {
    id: 'macos',
    label: 'macOS',
    artifact: 'app-universal-release.dmg',
    buildCmd: './build.sh',
  },
  {
    id: 'linux',
    label: 'Linux',
    artifact: 'lumen_flow (Linux Release Bundle)',
    buildCmd: './build.sh',
  },
  {
    id: 'android',
    label: 'Android',
    artifact: 'app-universal-release.apk (+ split ABIs)',
    buildCmd: './build.sh',
  },
  {
    id: 'ios',
    label: 'iOS',
    artifact: 'app-arm64-release.ipa',
    buildCmd: './build.sh',
  },
] as const
