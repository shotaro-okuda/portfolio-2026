/** サイト共通の設定。個人情報・URL は実際の値に差し替える（現在は仮の値）。 */
export const site = {
  name: 'Portfolio 2026',
  nav: [
    { label: 'About', href: '/#about' },
    { label: 'Works', href: '/#works' },
    { label: 'Contact', href: '/#contact' },
  ],
  /** 例: { label: 'GitHub', href: 'https://github.com/...', icon: 'github' } */
  social: [] as { label: string; href: string; icon: 'github' | 'mail' }[],
} as const;
