/**
 * Component tokens（第3層）
 * 部品ごとのトークン。semantic（と一部 primitive）を参照する。
 * 部品単体の見た目を変えたいときは、ここだけ変更する。
 */
export const components = {
  button: {
    gap: '{space.2}',
    radius: '{radius.md}',
    fontWeight: '{fontWeight.medium}',
    borderWidth: '1px',
    paddingX: '{space.4}',
    paddingY: '{space.2}',
    fontSize: '{fontSize.sm}',
    sm: { paddingX: '{space.3}', paddingY: '{space.1}', fontSize: '{fontSize.xs}' },
    lg: { paddingX: '{space.6}', paddingY: '{space.3}', fontSize: '{fontSize.base}' },
    primary: {
      background: '{primary.color}',
      hoverBackground: '{primary.hoverColor}',
      activeBackground: '{primary.activeColor}',
      borderColor: '{primary.color}',
      hoverBorderColor: '{primary.hoverColor}',
      activeBorderColor: '{primary.activeColor}',
      color: '{primary.contrastColor}',
    },
    secondary: {
      background: 'transparent',
      hoverBackground: '{surface.hoverBackground}',
      activeBackground: '{surface.sunken}',
      borderColor: '{surface.borderColor}',
      hoverBorderColor: '{surface.borderColor}',
      activeBorderColor: '{surface.borderColor}',
      color: '{text.color}',
    },
    text: {
      background: 'transparent',
      hoverBackground: '{primary.subtleBackground}',
      activeBackground: '{primary.subtleBackground}',
      borderColor: 'transparent',
      hoverBorderColor: 'transparent',
      activeBorderColor: 'transparent',
      color: '{primary.color}',
    },
  },
  card: {
    background: '{surface.raised}',
    borderColor: '{surface.borderColor}',
    radius: '{radius.lg}',
    padding: '{space.6}',
    gap: '{space.3}',
    shadow: '{shadow.sm}',
    hoverShadow: '{shadow.md}',
    titleColor: '{text.color}',
    titleFontSize: '{fontSize.xl}',
    bodyColor: '{text.mutedColor}',
  },
  tag: {
    radius: '{radius.full}',
    paddingX: '{space.3}',
    paddingY: '{space.1}',
    fontSize: '{fontSize.xs}',
    fontWeight: '{fontWeight.medium}',
    neutral: { background: '{surface.sunken}', color: '{text.mutedColor}' },
    primary: { background: '{primary.subtleBackground}', color: '{primary.subtleColor}' },
    success: { background: '{success.background}', color: '{success.color}' },
    danger: { background: '{danger.background}', color: '{danger.color}' },
  },
} as const;
