type Props = {
  onStop: () => void;
};

/**
 * 再生中の音声を全て停止するボタン。
 * ロジックは持たず、onStop を呼ぶだけ。
 */
export function StopButton({ onStop }: Props) {
  return (
    <button
      type="button"
      onClick={onStop}
      className="
        px-4 py-2
        bg-red-500 hover:bg-red-600 active:bg-red-700
        text-white font-medium rounded-lg
        transition-colors duration-150
        cursor-pointer
      "
    >
      ■ 停止
    </button>
  );
}
