import { useState } from 'react';
import type { AccordionSection } from '../types';
import { SoundButton } from './SoundButton';

type Props = {
  section: AccordionSection;
  onPlay: (file: string) => void;
};

/**
 * アコーディオンの1項目コンポーネント。
 *
 * 状態:
 *   isOpen (boolean) ... ヘッダークリックで開閉をトグルする
 *
 * 対応するデータ構造:
 *   - sounds あり → 音声ボタンをフラットに並べる（五十音セクション）
 *   - children あり → 子アコーディオン（日付グループ）を再帰的にレンダリングする（ニューセクション）
 */
export function AccordionItem({ section, onPlay }: Props) {
  // このアコーディオン項目が開いているかどうかを管理するローカルstate
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg mb-2 overflow-hidden">
      {/* ヘッダー: クリックで isOpen をトグル */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          w-full flex justify-between items-center
          px-4 py-3
          bg-gray-50 hover:bg-gray-100
          text-left text-gray-800 font-medium
          transition-colors duration-150
          cursor-pointer
        "
      >
        <span>{section.label}</span>
        {/* 矢印アイコン: 開閉状態に応じて回転 */}
        <span
          className={`
            transform transition-transform duration-200
            ${isOpen ? 'rotate-180' : 'rotate-0'}
          `}
        >
          ▼
        </span>
      </button>

      {/* ボディ: isOpen が true のときのみ表示 */}
      {isOpen && (
        <div className="p-3 bg-white">

          {/* パターン1: children あり（ニューのような日付ネスト構造） */}
          {section.children && section.children.map((child) => (
            <div key={child.id} className="mb-4">
              {/* 子グループのラベル（日付など） */}
              <p className="text-xs text-gray-400 mb-1 ml-1">{child.label}</p>
              <div className="flex flex-wrap">
                {child.sounds.map((sound) => (
                  <SoundButton
                    key={sound.file}
                    sound={sound}
                    onPlay={onPlay}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* パターン2: sounds あり（五十音のようなフラット構造） */}
          {section.sounds && (
            <div className="flex flex-wrap">
              {section.sounds.map((sound) => (
                <SoundButton
                  key={sound.file}
                  sound={sound}
                  onPlay={onPlay}
                />
              ))}
            </div>
          )}

        </div>
      )}
    </div>
  );
}
