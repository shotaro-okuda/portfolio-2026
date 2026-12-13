/**
 * アイコンの読み込み（ビルド時・サーバー側のみ）。
 *
 * - 名前は Google の Material Symbols（Rounded / weight 400）のファイル名と同じ。
 *   例: menu, close, mail, arrow_forward, open_in_new（一覧: https://fonts.google.com/icons?icon.style=Rounded）
 * - Material Symbols にないブランドロゴは Simple Icons（CC0）から。現在は github のみ。
 * - 使ったアイコンの SVG だけが HTML に埋め込まれる（フォントや JS は配信しない）。
 *
 * ライセンス: Material Symbols = Apache-2.0 / Simple Icons = CC0-1.0
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { siGithub } from 'simple-icons';

export interface IconData {
  viewBox: string;
  /** <svg> の中身（path など） */
  body: string;
}

/** Material Symbols にないブランドロゴ。必要になったら追加する。 */
const brandIcons: Record<string, IconData> = {
  github: { viewBox: '0 0 24 24', body: `<path d="${siGithub.path}"/>` },
};

const require = createRequire(`${process.cwd()}/package.json`);
const cache = new Map<string, IconData>();

export function loadIcon(name: string, fill = false): IconData {
  // ファイル名に使うため、許可する文字を絞る（パス操作の防止）
  if (!/^[a-z0-9_]+$/.test(name)) {
    throw new Error(`Icon: 不正なアイコン名です: "${name}"`);
  }
  if (name in brandIcons) return brandIcons[name] as IconData;

  const key = fill ? `${name}-fill` : name;
  const cached = cache.get(key);
  if (cached) return cached;

  let file: string;
  try {
    file = require.resolve(`@material-symbols/svg-400/rounded/${key}.svg`);
  } catch {
    throw new Error(
      `Icon: Material Symbols (Rounded) に "${key}" がありません。名前を確認してください。`,
    );
  }

  const svg = readFileSync(file, 'utf8');
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1] ?? '0 -960 960 960';
  const body = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const data = { viewBox, body };
  cache.set(key, data);
  return data;
}
