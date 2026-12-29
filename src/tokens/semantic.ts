/**
 * Semantic tokens（第2層）
 * 「役割」で名前を付け、primitive を `{path}` で参照する。
 * ライト/ダークはこの層だけで切り替える（コンポーネント側は触らない）。
 */
export const semanticCommon = {
  focusRing: {
    width: '2px',
    style: 'solid',
    color: '{primary.color}',
    offset: '2px',
  },
  transition: {
    duration: '150ms',
  },
} as const;

/**
 * プライマリカラーの色相。ユーザーがヘッダーのパレットから選ぶ。
 * どの色相でも使う明度（レベル）は同じ（ライト: color=700 / ダーク: color=300 など）。
 * 既定の色相は semanticLight / semanticDark に直接入れ、それ以外は build-tokens.ts が
 * `[data-primary='red']` などの上書きとして出力する。
 */
export const primaryHues = [
  'red',
  'orange',
  'yellow',
  'green',
  'teal',
  'cyan',
  'blue',
  'indigo',
  'purple',
  'pink',
] as const;
export type PrimaryHue = (typeof primaryHues)[number];
export const defaultPrimaryHue: PrimaryHue = 'green';

const primaryLevels = {
  light: { color: 700, hoverColor: 600, activeColor: 800, subtleBackground: 50, subtleColor: 700 },
  dark: { color: 300, hoverColor: 400, activeColor: 200, subtleBackground: 950, subtleColor: 300 },
} as const;

/** 色相 × モードから、色相に依存する primary トークンを組み立てる（contrastColor は色相に依存しない） */
export function primaryByHue(mode: 'light' | 'dark', hue: PrimaryHue) {
  const l = primaryLevels[mode];
  return {
    color: `{${hue}.${l.color}}`,
    hoverColor: `{${hue}.${l.hoverColor}}`,
    activeColor: `{${hue}.${l.activeColor}}`,
    subtleBackground: `{${hue}.${l.subtleBackground}}`,
    subtleColor: `{${hue}.${l.subtleColor}}`,
  };
}

export const semanticLight = {
  primary: {
    ...primaryByHue('light', defaultPrimaryHue),
    contrastColor: '#ffffff',
  },
  surface: {
    background: '{zinc.50}',
    raised: '#ffffff',
    sunken: '{zinc.100}',
    borderColor: '{zinc.200}',
    hoverBackground: '{zinc.100}',
  },
  text: {
    color: '{zinc.900}',
    mutedColor: '{zinc.600}',
  },
  success: {
    background: '{green.100}',
    color: '{green.800}',
  },
  danger: {
    background: '{red.100}',
    color: '{red.800}',
  },
  shadow: {
    sm: '0 1px 2px rgb(0 0 0 / 0.06)',
    md: '0 4px 12px rgb(0 0 0 / 0.08)',
  },
} as const;

export const semanticDark = {
  primary: {
    ...primaryByHue('dark', defaultPrimaryHue),
    contrastColor: '{zinc.950}',
  },
  surface: {
    background: '{zinc.950}',
    raised: '{zinc.900}',
    sunken: '#000000',
    borderColor: '{zinc.800}',
    hoverBackground: '{zinc.800}',
  },
  text: {
    color: '{zinc.50}',
    mutedColor: '{zinc.400}',
  },
  success: {
    background: '{green.950}',
    color: '{green.300}',
  },
  danger: {
    background: '{red.950}',
    color: '{red.300}',
  },
  shadow: {
    sm: '0 1px 2px rgb(0 0 0 / 0.4)',
    md: '0 4px 12px rgb(0 0 0 / 0.5)',
  },
} as const;
