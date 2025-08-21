import { renderHook, act } from '@testing-library/react';
import { useMindMapStore } from '../store';

describe('useMindMapStore layout', () => {
  beforeEach(() => {
    // Reset the store before each test by re-initializing it.
    act(() => {
      useMindMapStore.getState().init();
    });
  });

  it('should arrange children in a non-overlapping way', () => {
    const { result } = renderHook(() => useMindMapStore());

    const rootId = result.current.activeNodeId;
    expect(rootId).not.toBeNull();

    // Add first child
    act(() => {
      result.current.addNode(rootId!);
    });
    const nodes1 = result.current.nodes;
    const child1Id = Object.values(nodes1).find(n => n.parentId === rootId)?.id;
    expect(child1Id).toBeDefined();
    const pos1 = { x: nodes1[child1Id!].x, y: nodes1[child1Id!].y };

    // Add second child
    act(() => {
      result.current.addNode(rootId!);
    });
    const nodes2 = result.current.nodes;
    const child2Id = Object.values(nodes2).find(n => n.parentId === rootId && n.id !== child1Id)?.id;
    expect(child2Id).toBeDefined();
    const pos2 = { x: nodes2[child2Id!].x, y: nodes2[child2Id!].y };

    // Add third child
    act(() => {
      result.current.addNode(rootId!);
    });
    const nodes3 = result.current.nodes;
    const child3Id = Object.values(nodes3).find(n => n.parentId === rootId && n.id !== child1Id && n.id !== child2Id)?.id;
    expect(child3Id).toBeDefined();
    const pos3 = { x: nodes3[child3Id!].x, y: nodes3[child3Id!].y };

    // Check that positions are arranged vertically
    expect(pos1.x).toBe(pos2.x);
    expect(pos2.x).toBe(pos3.x);
    expect(pos1.y).not.toBe(pos2.y);
    expect(pos2.y).not.toBe(pos3.y);
  });
});

describe('useMindMapStore node management', () => {
  beforeEach(() => {
    // Reset the store before each test
    act(() => {
      useMindMapStore.setState({ nodes: {}, activeNodeId: null });
      useMindMapStore.getState().init();
    });
  });

  it('should add and delete a child node', () => {
    const { result } = renderHook(() => useMindMapStore());
    
    const rootId = Object.values(result.current.nodes).find(n => n.parentId === null)!.id;

    // Add a child node
    act(() => {
      result.current.addNode(rootId);
    });

    let childNodeId: string | undefined;
    act(() => {
      childNodeId = Object.values(result.current.nodes).find(n => n.parentId === rootId)?.id;
    });
    
    expect(childNodeId).toBeDefined();
    expect(Object.keys(result.current.nodes).length).toBe(2);

    // Delete the child node
    act(() => {
      result.current.deleteNode(childNodeId!);
    });

    expect(Object.keys(result.current.nodes).length).toBe(1);
    expect(result.current.nodes[childNodeId!]).toBeUndefined();
  });

  it('should not delete the root node', () => {
    const { result } = renderHook(() => useMindMapStore());
    
    const rootId = Object.values(result.current.nodes).find(n => n.parentId === null)!.id;
    const initialNodeCount = Object.keys(result.current.nodes).length;

    // Attempt to delete the root node
    act(() => {
      result.current.deleteNode(rootId);
    });

    // Check that the root node was not deleted
    expect(Object.keys(result.current.nodes).length).toBe(initialNodeCount);
    expect(result.current.nodes[rootId]).toBeDefined();
  });

  it('should reset the map to a single root node', () => {
    const { result } = renderHook(() => useMindMapStore());
    
    const rootId = Object.values(result.current.nodes).find(n => n.parentId === null)!.id;

    // Add a child and a grandchild
    act(() => {
      result.current.addNode(rootId);
    });
    const childId = Object.values(result.current.nodes).find(n => n.parentId === rootId)!.id;
    act(() => {
      result.current.addNode(childId);
    });

    expect(Object.keys(result.current.nodes).length).toBe(3);

    // Reset the map
    act(() => {
      result.current.resetMap();
    });

    // Check that only the root node remains
    expect(Object.keys(result.current.nodes).length).toBe(1);
    const remainingNode = Object.values(result.current.nodes)[0];
    expect(remainingNode.id).toBe(rootId);
    expect(remainingNode.parentId).toBeNull();
    expect(remainingNode.children.length).toBe(0);
    expect(result.current.activeNodeId).toBe(rootId);
  });
});