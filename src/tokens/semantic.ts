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

export const semanticLight = {
  primary: {
    color: '{indigo.700}',
    hoverColor: '{indigo.600}',
    activeColor: '{indigo.800}',
    contrastColor: '#ffffff',
    subtleBackground: '{indigo.50}',
    subtleColor: '{indigo.700}',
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
    color: '{indigo.400}',
    hoverColor: '{indigo.300}',
    activeColor: '{indigo.200}',
    contrastColor: '{zinc.950}',
    subtleBackground: '{indigo.950}',
    subtleColor: '{indigo.300}',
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
