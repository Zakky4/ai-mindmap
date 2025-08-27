import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { MindMapNode, ThemeColor } from './types';
import { nanoid } from 'nanoid';

interface ViewState {
  x: number;
  y: number;
  zoom: number;
}

interface MindMapState {
  nodes: Record<string, MindMapNode>;
  activeNodeId: string | null;
  view: ViewState;
  isGeneratingIdeas: boolean;
  generatingIdeasNodeId: string | null;
}

interface MindMapActions {
  init: () => void;
  addNode: (parentId: string) => void;
  addAINodes: (
    parentId: string,
    ideas: { content: string; isAIGenerated: boolean }[]
  ) => void;
  updateNodeContent: (nodeId: string, content: string) => void;
  updateNodeColor: (nodeId: string, color: ThemeColor) => void;
  deleteNode: (nodeId: string) => void;
  setActiveNodeId: (nodeId: string | null) => void;
  resetMap: () => void;
  calculateLayout: () => void;
  setView: (view: Partial<ViewState>) => void;
  panView: (dx: number, dy: number) => void;
  startGeneratingIdeas: (nodeId: string) => void;
  failGeneratingIdeas: () => void;
}

const initialState: MindMapState = {
  nodes: {},
  activeNodeId: null,
  view: {
    x: 0,
    y: 0,
    zoom: 1,
  },
  isGeneratingIdeas: false,
  generatingIdeasNodeId: null,
};

// 安全なlocalStorageアクセス
const getStorage = () => {
  if (typeof window !== 'undefined') {
    return localStorage;
  }
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
    length: 0,
    key: () => null,
  };
};

export const useMindMapStore = create<MindMapState & MindMapActions>()(
  persist(
    immer((set, get) => ({
      ...initialState,

      init: () => {
        // クライアントサイドでのみ実行
        if (typeof window === 'undefined') return;
        
        if (Object.keys(get().nodes).length === 0) {
          const rootId = nanoid();
          const rootNode: MindMapNode = {
            id: rootId,
            parentId: null,
            content: 'Central Idea',
            color: 'ocean',
            children: [],
            x: 0,
            y: 0,
          };
          set((state) => {
            state.nodes[rootId] = rootNode;
            state.activeNodeId = rootId;
          });
        }
        get().calculateLayout();
      },

      addNode: (parentId) => {
        const parentNode = get().nodes[parentId];
        if (!parentNode) return;

        const newNodeId = nanoid();
        const newNode: MindMapNode = {
          id: newNodeId,
          parentId,
          content: 'New Idea',
          color: parentNode.color,
          children: [],
          x: 0, // Position will be calculated by layout
          y: 0,
        };

        set((state) => {
          state.nodes[newNodeId] = newNode;
          state.nodes[parentId].children.push(newNodeId);
          state.activeNodeId = newNodeId;
        });
        get().calculateLayout();
      },

      updateNodeContent: (nodeId, content) => {
        set((state) => {
          if (state.nodes[nodeId]) {
            state.nodes[nodeId].content = content;
          }
        });
      },

      updateNodeColor: (nodeId, color) => {
        set((state) => {
          if (state.nodes[nodeId]) {
            state.nodes[nodeId].color = color;
          }
        });
      },

      deleteNode: (nodeId) => {
        const nodeToDelete = get().nodes[nodeId];
        if (!nodeToDelete) return;

        // Prevent deletion of the root node
        if (nodeToDelete.parentId === null) {
          console.warn('Attempted to delete the root node. Operation cancelled.');
          return;
        }

        const nodesToDelete = new Set<string>([nodeId]);
        const queue = [...nodeToDelete.children];

        while (queue.length > 0) {
          const currentId = queue.shift()!;
          nodesToDelete.add(currentId);
          const currentNode = get().nodes[currentId];
          if (currentNode) {
            queue.push(...currentNode.children);
          }
        }

        set((state) => {
          // Remove from parent's children array
          if (nodeToDelete.parentId && state.nodes[nodeToDelete.parentId]) {
            state.nodes[nodeToDelete.parentId].children = state.nodes[
              nodeToDelete.parentId
            ].children.filter((childId) => childId !== nodeId);
          }

          // Delete all nodes
          nodesToDelete.forEach((id) => {
            delete state.nodes[id];
          });

          if (state.activeNodeId === nodeId) {
            state.activeNodeId = nodeToDelete.parentId;
          }
        });
        get().calculateLayout();
      },

      setActiveNodeId: (nodeId) => {
        set((state) => {
          state.activeNodeId = nodeId;
        });
      },

      resetMap: () => {
        set((state) => {
          const rootNode = Object.values(state.nodes).find(
            (n) => n.parentId === null
          );

          if (rootNode) {
            // Reset the children of the root node
            rootNode.children = [];
            // Keep only the root node
            state.nodes = {
              [rootNode.id]: rootNode,
            };
            // Set the active node to the root node
            state.activeNodeId = rootNode.id;
          }
          // Reset view
          state.view = initialState.view;
        });
        // Recalculate layout for the single root node
        get().calculateLayout();
      },

      calculateLayout: () => {
        set((state) => {
          const rootNode = Object.values(state.nodes).find((n) => n.parentId === null);
          if (!rootNode) return;

          const HORIZONTAL_SPACING = 350;
          const VERTICAL_SPACING = 150; // 兄弟ノード間の垂直間隔を増加

          const getSubtreeHeight = (nodeId: string): number => {
            const node = state.nodes[nodeId];
            if (!node) return 0;
            if (node.children.length === 0) return VERTICAL_SPACING;

            let totalHeight = 0;
            for (const childId of node.children) {
              totalHeight += getSubtreeHeight(childId);
            }
            return totalHeight;
          };

          const placeNodes = (nodeId: string, x: number, y: number) => {
            state.nodes[nodeId].x = x;
            state.nodes[nodeId].y = y;

            const childrenIds = state.nodes[nodeId].children;
            if (childrenIds.length === 0) return;

            const totalChildrenHeight = getSubtreeHeight(nodeId);

            let startY = y - totalChildrenHeight / 2;

            for (const childId of childrenIds) {
              const childSubtreeHeight = getSubtreeHeight(childId);
              const childY = startY + childSubtreeHeight / 2;
              const childX = x + HORIZONTAL_SPACING;

              placeNodes(childId, childX, childY);

              startY += childSubtreeHeight;
            }
          };

          placeNodes(rootNode.id, 0, 0);
        });
      },

      setView: (viewUpdate) => {
        set((state) => {
          state.view = { ...state.view, ...viewUpdate };
        });
      },

      panView: (dx, dy) => {
        set((state) => {
          state.view.x += dx;
          state.view.y += dy;
        });
      },

      startGeneratingIdeas: (nodeId) => {
        set((state) => {
          state.isGeneratingIdeas = true;
          state.generatingIdeasNodeId = nodeId;
        });
      },

      failGeneratingIdeas: () => {
        set((state) => {
          state.isGeneratingIdeas = false;
          state.generatingIdeasNodeId = null;
        });
      },

      addAINodes: (parentId, ideas) => {
        const parentNode = get().nodes[parentId];
        if (!parentNode) {
          console.error('Parent node not found for AI nodes');
          set((state) => {
            state.isGeneratingIdeas = false;
            state.generatingIdeasNodeId = null;
          });
          return;
        }

        const newNodes: MindMapNode[] = ideas.map((idea) => ({
          id: nanoid(),
          parentId,
          content: idea.content,
          color: 'ai-generated', // AI生成ノード専用色
          children: [],
          x: parentNode.x + 200, // Initial position
          y: parentNode.y,      // Initial position
          isAIGenerated: true,
        }));

        set((state) => {
          newNodes.forEach((newNode) => {
            state.nodes[newNode.id] = newNode;
            state.nodes[parentId].children.push(newNode.id);
          });
          state.isGeneratingIdeas = false;
          state.generatingIdeasNodeId = null;
        });

        get().calculateLayout();
      },
    })),
    {
      name: 'mind-map-storage',
      storage: createJSONStorage(() => getStorage()),
      // ハイドレーション完了後にストアを初期化
      onRehydrateStorage: () => (state) => {
        if (state && typeof window !== 'undefined') {
          // クライアントサイドでのみ初期化を実行
          setTimeout(() => {
            state.init();
          }, 0);
        }
      },
    }
  )
);


// 初期化処理をコンポーネント外で呼び出す
if (typeof window !== 'undefined') {
  useMindMapStore.getState().init();
}
