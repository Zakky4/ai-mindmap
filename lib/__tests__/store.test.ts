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

    // Check that positions are not the same
    expect(pos1.x).not.toBe(pos2.x);
    expect(pos1.y).not.toBe(pos2.y);
    expect(pos1.x).not.toBe(pos3.x);
    // Y-coordinates can be the same in a triangular layout, so we check X
    expect(pos2.x).not.toBe(pos3.x);
  });
});