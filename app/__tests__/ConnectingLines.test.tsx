import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import ConnectingLines from '@/components/ConnectingLines';
import { useMindMapStore } from '@/lib/store';
import { MindMapNode } from '@/lib/types';

// Zustand ストアのモック
jest.mock('@/lib/store', () => ({
  useMindMapStore: jest.fn(),
}));

const mockUseMindMapStore = useMindMapStore as jest.Mock;

describe('ConnectingLines', () => {
  it('renders lines between parent and child nodes', () => {
    // モックデータを設定
    const mockNodes: { [key: string]: MindMapNode } = {
      '1': {
        id: '1',
        content: 'Root Node',
        children: ['2'],
        parentId: null,
        x: 0,
        y: 0,
        color: 'sunshine',
      },
      '2': {
        id: '2',
        content: 'Child Node',
        children: [],
        parentId: '1',
        x: 100,
        y: 150,
        color: 'sunshine',
      },
    };

    mockUseMindMapStore.mockImplementation((selector) => {
      if (selector) {
        return selector({ nodes: mockNodes });
      }
      return { nodes: mockNodes };
    });

    const { container } = render(<ConnectingLines />);

    const line = container.querySelector('line');
    expect(line).toBeInTheDocument();
    expect(line).toHaveAttribute('x1', '5000');
    expect(line).toHaveAttribute('y1', '5000');
    expect(line).toHaveAttribute('x2', '5100');
    expect(line).toHaveAttribute('y2', '5150');
  });
});
