import type { OsPlatformId, ProtocolId } from '../content'

export interface SiteCopy {
  pageTitle: string
  nav: {
    overview: string
    platforms: string
    voice: string
    tools: string
    ecosystem: string
    download: string
    lightMode: string
    darkMode: string
    languageLabel: string
  }
  hero: {
    title: string
    subtitle: string
    ctaDownload: string
    ctaGithub: string
    metaLine: string
    preview: {
      desktopView: string
      mobileView: string
    }
  }
  platformsSection: {
    title: string
    desc: string
    allTab: string
    proxyTitle: string
    proxyDesc: string
    richMediaTitle: string
    richMediaDesc: string
    defaultsNote: string
    protocolDesc: Record<Exclude<ProtocolId, 'all'>, string>
    platformNames: Record<string, string>
    modelFallback: {
      userSelected: string
      localModel: string
      anyModel: string
    }
  }
  voiceSection: {
    title: string
    desc: string
    asrTitle: string
    asrSteps: readonly { label: string; detail: string }[]
    ttsTitle: string
    ttsPrompt: string
    ttsRouteLabel: string
    ttsNotes: Record<'zh-en' | 'en' | 'ja' | 'fr', string>
    ttsGuarantees: readonly string[]
    managerTitle: string
    managerItems: readonly { label: string; detail: string }[]
  }
  toolsSection: {
    title: string
    desc: string
    approvalTitle: string
    approvalNote: string
    tabs: {
      search: string
      utilities: string
      desktop: string
      mcpSkills: string
    }
    searchDirect: string
    searchApi: string
    searchFootnote: string
    utilitiesList: readonly { name: string; detail: string }[]
    utilitiesNote: string
    desktopCards: readonly { title: string; detail: string; spec: string }[]
    mcpCards: readonly { title: string; detail: string; spec: string }[]
  }
  imageSection: {
    title: string
    desc: string
    cloudTitle: string
    cloudDesc: string
    cloudModels: readonly string[]
    comfyTitle: string
    comfyDesc: string
    comfyStandardTitle: string
    comfyStandardDesc: string
    comfyCustomTitle: string
    comfyCustomDesc: string
    visionLoopTitle: string
    visionLoopDesc: string
  }
  phoneLinkSection: {
    title: string
    desc: string
    desktopLabel: string
    phoneLabel: string
    lanPill: string
    pairedBadge: string
    phoneNote: string
    features: readonly { title: string; desc: string }[]
  }
  memorySection: {
    title: string
    desc: string
    cardName: string
    cardCaption: string
    layers: readonly { title: string; desc: string }[]
  }
  privacySection: {
    title: string
    desc: string
    storageTitle: string
    storageItems: readonly { title: string; desc: string }[]
    ergonomicsTitle: string
    shortcuts: readonly { keys: string; action: string }[]
    languagesTitle: string
    languagesNote: string
  }
  downloadSection: {
    title: string
    desc: string
    reqLabel: string
    noteLabel: string
    buildLabel: string
    releaseCta: string
    sourceCta: string
    copied: string
    copy: string
    osCopy: Record<OsPlatformId, { req: string; note: string }>
  }
  footer: {
    tagline: string
    repo: string
    releases: string
    formatSpec: string
    issues: string
    licenseLine: string
    developerLabel: string
  }
}
