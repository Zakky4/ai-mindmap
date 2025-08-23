import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ClientHome from '@/components/ClientHome';
import { useMindMapStore } from '@/lib/store';
import { MindMapNode } from '@/lib/types';

// Mock the entire store module
jest.mock('@/lib/store');

const mockUseMindMapStore = useMindMapStore as jest.Mock;

describe('ClientHome', () => {
  it('renders the root node', () => {
    // Arrange: Set up the complete mock state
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
      view: { x: 0, y: 0, zoom: 1 },
      calculateLayout: jest.fn(),
      addNode: jest.fn(),
      deleteNode: jest.fn(),
      updateNodeContent: jest.fn(),
      setActiveNodeId: jest.fn(),
      setView: jest.fn(),
      panView: jest.fn(),
      init: jest.fn(),
      resetMap: jest.fn(),
    });

    // Act: Render the component
    render(<ClientHome />);

    // Assert: Check if the root node is rendered
    const rootNodeText = screen.getByText('Root Node');
    expect(rootNodeText).toBeInTheDocument();

    const mindMapNodeContainer = rootNodeText.closest('div[style*="position: absolute"]');
    expect(mindMapNodeContainer).toBeInTheDocument();
  });
});
