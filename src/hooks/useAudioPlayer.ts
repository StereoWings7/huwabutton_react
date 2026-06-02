import { useRef } from 'react';

const BASE_URL = 'https://fuwaminato.stars.ne.jp/sound/';

type UseAudioPlayerReturn = {
  play: (file: string) => void;
  stop: () => void;
};

/**
 * 音声再生を管理するカスタムフック。
 * - 同時に再生できる音声は1つだけ
 * - 別の音声を再生すると、前の音声は自動的に停止・巻き戻しされる
 * - useRef で AudioElement を保持するため、再生中にコンポーネントが再レンダリングされない
 */
export function useAudioPlayer(): UseAudioPlayerReturn {
  // 現在再生中の Audio 要素を保持する ref
  // null = 何も再生していない状態
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);

  // キャッシュ: ファイル名 → Audio 要素のマップ
  // 同じファイルは毎回生成せず使い回す（元サイトの flag 辞書に相当）
  const audioCache = useRef<Map<string, HTMLAudioElement>>(new Map());

  /**
   * 指定したファイルを再生する
   * @param file 音声ファイル名（拡張子なし）
   */
  const play = (file: string): void => {
    // 前の音声を停止・巻き戻し
    stop();

    // キャッシュにあれば使い回す、なければ新規生成
    let audio = audioCache.current.get(file);
    if (!audio) {
      audio = new Audio(`${BASE_URL}${file}.wav`);
      audioCache.current.set(file, audio);
    }

    // 再生
    audio.play();

    // 現在再生中として記録
    currentAudioRef.current = audio;
  };

  /**
   * 現在再生中の音声を停止して先頭に巻き戻す
   */
  const stop = (): void => {
    const current = currentAudioRef.current;
    if (current) {
      current.pause();
      current.currentTime = 0;
      currentAudioRef.current = null;
    }
  };

  return { play, stop };
}
