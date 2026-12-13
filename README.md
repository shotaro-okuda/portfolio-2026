# Portfolio 2026

個人のポートフォリオサイトです。Astro による静的サイトで、デザイントークンから UI 部品まで自作しています。

## 技術スタック

| 役割 | 使用技術 |
| :-- | :-- |
| フレームワーク | [Astro](https://astro.build/) + TypeScript |
| スタイリング | [Tailwind CSS](https://tailwindcss.com/) v4 + 自作デザイントークン(CSS 変数) |
| コンテンツ | MDX(Content Collections)で実績を管理 |
| 動きのある部品 | [Mantle UI](https://github.com/Mantle-UI/mantle-ui)(Dialog / Tabs)を React の島として利用 |
| 品質管理 | [Biome](https://biomejs.dev/)(lint・format)、`astro check` |
| パッケージ管理 | pnpm(Node は `.nvmrc` を参照) |

## 開発

```sh
pnpm install
pnpm dev      # トークン生成 → 開発サーバー(localhost:4321)
pnpm build    # トークン生成 → 型チェック → 本番ビルド(./dist/)
pnpm lint     # Biome
```

主なページ: `/`(トップ)、`/works/`(実績)、`/styleguide`(デザインシステムの確認用)

## デザインシステム

トークンは 3 層構造で、すべて CSS 変数(`--ds-*`)として出力します。

```
primitive(生の値) → semantic(役割。ライト/ダークはここで切替) → component(部品ごと)
```

- 定義: `src/tokens/`(`primitive.ts` / `semantic.ts` / `components.ts`)
- 生成: `scripts/build-tokens.ts` → `src/styles/tokens.generated.css`(自動生成。直接編集しない)
- 部品: `src/components/ui/`
- 既定はライトモード。ダークはユーザーが切り替えた場合のみ(OS 設定には追従しない)

## 実績の追加

`src/content/works/` に `.mdx` を置くと、`/works/` に表示されます(`draft: true` の間は非公開)。

```yaml
---
title: タイトル
summary: 一覧に出す要約(140字以内)
date: 2026-12-01
role: 担当した役割
tags: ['Astro']
url: https://...     # 任意(https のみ)
repo: https://...    # 任意(https のみ)
draft: false
---
```

## 出典・クレジット

| 対象 | 用途 | ライセンス |
| :-- | :-- | :-- |
| [Astro](https://astro.build/) | フレームワーク | MIT |
| [Tailwind CSS](https://tailwindcss.com/) | スタイリング。カラーパレットの値も Tailwind のものを使用 | MIT |
| [Mantle UI](https://github.com/Mantle-UI/mantle-ui) | Dialog / Tabs(PrimeReact v10 のコミュニティ派生版) | MIT |
| [React](https://react.dev/) | Mantle UI を動かすために利用 | MIT |
| [IBM Plex Sans JP](https://fonts.google.com/specimen/IBM+Plex+Sans+JP) | Webフォント。[Fontsource](https://fontsource.org/) 経由で自前配信 | SIL OFL 1.1 |
| [Material Symbols](https://fonts.google.com/icons)(Rounded / weight 400) | アイコン(SVG を `@material-symbols/svg-400` から利用) | Apache 2.0 |
| [Simple Icons](https://simpleicons.org/) | ブランドロゴ(GitHub) | CC0 1.0 |

### 設計の参考

デザイントークンの構造(primitive → semantic → component の 3 層)と、部品の作り方は [PrimeReact v10](https://v10.primereact.org/) の設計を参考にしています。コードの流用はなく、仕組みを参考に自作しました。

## ライセンス

未設定です(すべての権利を留保します)。
