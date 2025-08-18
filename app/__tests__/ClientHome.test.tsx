import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ClientHome from '@/components/ClientHome';
import { useMindMapStore } from '@/lib/store';
import { MindMapNode } from '@/lib/types';

// Zustand ストアのモック
jest.mock('@/lib/store');

const mockUseMindMapStore = useMindMapStore as jest.Mock;

describe('ClientHome', () => {
  beforeEach(() => {
    // 各テストの前にモックをリセット
    mockUseMindMapStore.mockClear();
  });

  it('renders the root node', () => {
    // モックデータを設定
    const mockNodes: { [key: string]: MindMapNode } = {
      '1': {
        id: '1',
        content: 'Root Node',
        children: [],
        parentId: null,
        x: 0,
        y: 0,
        color: 'sunshine',
      },
    };

    mockUseMindMapStore.mockReturnValue({
      nodes: mockNodes,
      activeNodeId: '1',
      calculateLayout: jest.fn(),
      addNode: jest.fn(),
      deleteNode: jest.fn(),
      updateNodeContent: jest.fn(),
      setActiveNodeId: jest.fn(),
    });

    render(<ClientHome />);

    // "Root Node" というテキストを持つ要素を探す
    const rootNodeText = screen.getByText('Root Node');
    expect(rootNodeText).toBeInTheDocument();

    // その親要素（MindMapNodeのコンテナ）のスタイルを確認する
    const mindMapNodeContainer = rootNodeText.closest('div[style*="position: absolute"]');
    expect(mindMapNodeContainer).toBeInTheDocument();
  });
});