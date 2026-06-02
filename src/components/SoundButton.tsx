import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import 'tippy.js/animations/scale.css';
import type { Sound } from '../types';

type Props = {
  sound: Sound;
  onPlay: (file: string) => void;
};

/**
 * 音声ボタン1つ分のコンポーネント。
 * - クリックで onPlay を呼び出す
 * - ホバーで出典動画タイトルをツールチップ表示する（Tippy.js）
 */
export function SoundButton({ sound, onPlay }: Props) {
  return (
    <Tippy
      content={sound.source}
      placement="top"
      animation="scale"
      duration={200}
      hideOnClick={false}
    >
      <button
        type="button"
        onClick={() => onPlay(sound.file)}
        className="
          m-1 px-3 py-1.5
          bg-white border border-gray-300 rounded-md
          text-sm text-gray-800
          hover:bg-blue-50 hover:border-blue-400
          active:bg-blue-100
          transition-colors duration-150
          cursor-pointer
        "
      >
        {sound.label}
      </button>
    </Tippy>
  );
}
