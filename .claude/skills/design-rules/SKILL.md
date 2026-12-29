---
name: design-rules
description: このポートフォリオの UI・デザイン実装ルール。コンポーネント、ページ、スタイル、アイコン、ボタン、トークンを追加・変更するときは、実装前に必ず読む。
---

# デザイン実装ルール

UI を実装・変更する前にこのファイルを読み、最後にチェックリストで確認する。
新しいルールが決まったら、このファイルに追記する。

## 1. トークン（値のハードコード禁止）

- 色・余白・角丸・フォントサイズ・影・z-index などは `--ds-*` の CSS 変数を使う。生の値（`#fff`、`16px` など）は書かない。
- トークンは 3 層: `primitive`（生の値）→ `semantic`（役割。ライト/ダークはここで切替）→ `component`（部品ごと）。定義は `src/tokens/`。
- 部品固有の値は `src/tokens/components.ts` に追加し、`pnpm tokens` で `src/styles/tokens.generated.css` を再生成する。`tokens.generated.css` は直接編集しない。
- ライト/ダークで色を変えたいときは semantic 層だけを変える。コンポーネント側に `[data-theme='dark']` の分岐を書かない。

## 1.5 プライマリカラー（色相はユーザーが変更できる）

- プライマリは既定が green。ヘッダーのパレットボタンで色相を変えられる（`data-primary` 属性 + localStorage）。
- どの色相でも明度（レベル）は同じ: ライトは `color=700 / hover=600 / active=800 / subtle背景=50`、ダークは `300 / 400 / 200 / 950`。定義は `src/tokens/semantic.ts` の `primaryLevels`。
- 部品では `--ds-primary-*`（または `bg-primary` など）だけを使う。`green` や `indigo` などの色相をコンポーネントに直接書かない。
- 色相を足す・減らすときは `semantic.ts` の `primaryHues` を変え、`PrimaryColorPicker.astro` の `labels` も合わせる。

## 2. テーマ

- 既定はライト。OS のダーク設定には追従しない。ダークはユーザーが切り替えたときだけ（`data-theme='dark'`）。

## 3. 部品

- 共通部品は `src/components/ui/`。新しい見た目を作る前に既存の部品（Button / Card / Tag / Link / Icon など）で足りないか確認する。
- 部品を追加・変更したら `/styleguide`（`src/pages/styleguide.astro`）にも反映する。

## 4. アイコン

- アイコンは `Icon` コンポーネントを使い、Material Symbols (Rounded, 400) の名前で呼び出す（例: `<Icon name="menu" />`）。ブランドロゴは Simple Icons（現在は `github` のみ）。
- 装飾のアイコンは `label` を付けない（`aria-hidden`）。意味を持つ単独のアイコンだけ `label` を付ける。
- 絵文字をアイコン代わりに使わない。

## 5. アイコンのみのボタン（必須）

テキストがなくアイコンだけのボタン・リンクは、次の 3 つを必ず付ける。

1. `aria-label` … 何のボタンかを示す文言
2. `data-tooltip` … `aria-label` と同じ文言。hover とキーボードフォーカスでツールチップが出る（`src/styles/tooltip.css`）
3. 状態で意味が変わるなら、状態変更時に `aria-label` と `data-tooltip` の両方を更新する（例: テーマ切替、メニューの開閉）

```astro
<Button aria-label="ダークモードに切り替え" data-tooltip="ダークモードに切り替え">
  <Icon name="dark_mode" />
</Button>
```

- 既定は要素の下・中央に出る。画面右端など見切れる位置では `data-tooltip-align="end"`（右端を揃える）を付ける。
- 文言は「何をするか」を短く書く（例: `メニューを開く`、`ライトモードに切り替え`）。アイコン名ではなく動作を書く。
- ツールチップのトークンは `--ds-tooltip-*`。見た目を変えるときは `components.ts` の `tooltip` を直す。

## 6. タイポグラフィ

- メインフォントは Noto Sans JP（400 / 600）。`--ds-font-sans` 経由で指定し、フォント名を直接書かない。
- 半角約物（`halt`）は `html` で有効にしてある。部品側で `font-feature-settings` を上書きしない。
- ボタンは `text-box: trim-both cap alphabetic` で文字を高さの中央に置いている。ボタン風の部品を新しく作るときも同様にする。

## 7. アクセシビリティ

- フォーカス表示（`:focus-visible` のリング）を消さない。`outline: none` 禁止。
- アニメーションは `--ds-transition-duration` を使う。`prefers-reduced-motion` は global.css で一括して抑制している。
- 操作できる要素は、キーボードだけで到達・操作できるようにする。

## チェックリスト（実装後）

- [ ] 色・余白などをトークンで指定した（ハードコードなし）
- [ ] ライト・ダーク両方で見た目を確認した
- [ ] アイコンのみのボタンに `aria-label` と `data-tooltip` がある
- [ ] 新規・変更した部品を `/styleguide` に反映した
- [ ] `pnpm tokens`（トークンを変えた場合）と `pnpm astro check` が通る
