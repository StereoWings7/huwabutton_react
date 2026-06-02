// 音声ボタン1つ分のデータ
export type Sound = {
  label: string;   // ボタンに表示するテキスト（例: "あっ、ありがとうございます"）
  file: string;    // 音声ファイル名（拡張子なし、例: "arigatougozaimasu3"）
  source: string;  // 出典動画タイトル（ツールチップに表示）
};

// アコーディオンの子項目（日付グループなど）
export type AccordionChild = {
  id: string;
  label: string;
  sounds: Sound[];
};

// アコーディオンのトップレベルセクション（五十音・ニューなど）
export type AccordionSection = {
  id: string;
  label: string;
  // ニューのように日付ごとにネストされる場合
  children?: AccordionChild[];
  // 五十音のようにフラットに音声が並ぶ場合
  sounds?: Sound[];
};
