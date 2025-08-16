'use client';

import { Info, Sparkles, MousePointer, Move } from 'lucide-react';

export const HowToUse = () => {
  return (
    <div className="fixed bottom-4 left-4 w-full max-w-xs p-4 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/30 shadow-lg z-50">
      <div className="flex items-center gap-3 mb-3">
        <Info className="w-6 h-6 text-gray-700" />
        <h3 className="text-lg font-semibold text-gray-800">使い方</h3>
      </div>
      <ul className="space-y-2 text-sm text-gray-600">
        <li className="flex items-start gap-2">
          <MousePointer className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>ノードを<strong className="font-semibold">ダブルクリック</strong>で編集</span>
        </li>
        <li className="flex items-start gap-2">
          <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span><strong className="font-semibold">AIボタン</strong>で新しいアイデアを提案</span>
        </li>
        <li className="flex items-start gap-2">
          <div className="w-4 h-4 mt-0.5 flex-shrink-0 border-2 border-dashed border-gray-400 rounded-sm" />
          <span><strong className="font-semibold">点線ボーダー</strong>はAIが生成したノード</span>
        </li>
        <li className="flex items-start gap-2">
          <Move className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span><strong className="font-semibold">空白をドラッグ</strong>で画面を移動</span>
        </li>
      </ul>
    </div>
  );
};
