# 不破ボタン（React 移植版）

にじさんじ所属ライバー・不破湊くんの非公式ファンサイト「不破ボタン」を  
React + TypeScript で書き直したモック実装です。

## 技術スタック

| 項目 | 採用技術 |
|---|---|
| フレームワーク | React 19 + TypeScript |
| ビルドツール | Vite |
| スタイリング | Tailwind CSS v4 |
| ツールチップ | @tippyjs/react |
| 音声ファイル | 元サイト（fuwaminato.stars.ne.jp）のサーバーを参照 |

## プロジェクト構成

```
src/
├── data/
│   └── sounds.json          # 全音声データ（ここを編集してボタンを追加する）
├── types/
│   └── index.ts             # 型定義
├── hooks/
│   └── useAudioPlayer.ts    # 音声再生ロジック（カスタムフック）
├── components/
│   ├── SoundButton.tsx      # 音声ボタン1つ（クリックで再生・ホバーでツールチップ）
│   ├── AccordionItem.tsx    # アコーディオン1項目（useState で開閉管理）
│   ├── AccordionGroup.tsx   # アコーディオンのリスト
│   └── StopButton.tsx       # 全停止ボタン
└── App.tsx                  # ルートコンポーネント（音声状態を一元管理）
```

## セットアップ

```bash
npm install
npm run dev
```

`http://localhost:5173` をブラウザで開く。

## 音声データの追加方法

`src/data/sounds.json` を編集するだけで、コンポーネントに触らずボタンを追加できます。  
詳しくは [DEVELOPMENT.md](./DEVELOPMENT.md) を参照してください。

## 参考

- 元サイト: https://fuwaminato.stars.ne.jp/
- 不破湊 Twitter: https://twitter.com/minato_fuwa
