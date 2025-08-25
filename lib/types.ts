export const THEME_COLORS = [
  {
    name: 'サンシャイン',
    class: 'bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-200/40',
    value: 'sunshine',
    accent: '#F59E0B'
  },
  {
    name: 'ブロッサム',
    class: 'bg-gradient-to-br from-rose-50 to-pink-100 border-rose-200/40',
    value: 'blossom',
    accent: '#E11D48'
  },
  {
    name: 'オーシャン',
    class: 'bg-gradient-to-br from-sky-50 to-blue-100 border-sky-200/40',
    value: 'ocean',
    accent: '#0284C7'
  },
  {
    name: 'フォレスト',
    class: 'bg-gradient-to-br from-emerald-50 to-green-100 border-emerald-200/40',
    value: 'forest',
    accent: '#059669'
  },
  {
    name: 'ラベンダー',
    class: 'bg-gradient-to-br from-violet-50 to-purple-100 border-violet-200/40',
    value: 'lavender',
    accent: '#7C3AED'
  },
  {
    name: 'サンセット',
    class: 'bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200/40',
    value: 'sunset',
    accent: '#EA580C'
  },
  {
    name: 'ミスト',
    class: 'bg-gradient-to-br from-slate-50 to-gray-100 border-slate-200/40',
    value: 'mist',
    accent: '#475569'
  },
  {
    name: 'ミント',
    class: 'bg-gradient-to-br from-teal-50 to-cyan-100 border-teal-200/40',
    value: 'mint',
    accent: '#0D9488'
  },
  {
    name: 'AI生成',
    class: 'bg-gradient-to-br from-indigo-50 to-purple-100 border-indigo-200/40',
    value: 'ai-generated',
    accent: '#6366F1'
  },
] as const;

export type ThemeColor = typeof THEME_COLORS[number]['value'];

export interface MindMapNode {
  id: string;
  parentId: string | null;
  content: string;
  color: ThemeColor;
  children: string[];
  isAIGenerated?: boolean;
  // For layout purposes
  x: number;
  y: number;
}
