import type { AccordionSection } from '../types';
import { AccordionItem } from './AccordionItem';

type Props = {
  sections: AccordionSection[];
  onPlay: (file: string) => void;
};

/**
 * アコーディオン全体のリストコンポーネント。
 * sections 配列を map で AccordionItem に展開するだけのシンプルな構造。
 */
export function AccordionGroup({ sections, onPlay }: Props) {
  return (
    <div className="w-full">
      {sections.map((section) => (
        <AccordionItem
          key={section.id}
          section={section}
          onPlay={onPlay}
        />
      ))}
    </div>
  );
}
