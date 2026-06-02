import { useAudioPlayer } from './hooks/useAudioPlayer';
import { AccordionGroup } from './components/AccordionGroup';
import { StopButton } from './components/StopButton';
import soundsData from './data/sounds.json';
import type { AccordionSection } from './types';

// JSON を型付きデータとして読み込む
const sections = soundsData as AccordionSection[];

/**
 * アプリのルートコンポーネント。
 *
 * - useAudioPlayer フックで音声再生ロジックを一元管理
 * - play / stop を子コンポーネントに props として渡す
 * - データは sounds.json から読み込む
 */
function App() {
  const { play, stop } = useAudioPlayer();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ヘッダー */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">不破ボタン</h1>
          <StopButton onStop={stop} />
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        <AccordionGroup sections={sections} onPlay={play} />
      </main>
    </div>
  );
}

export default App;
