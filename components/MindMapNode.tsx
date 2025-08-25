import React, { useState, useEffect, useRef } from 'react';
import { MindMapNode as MindMapNodeData, THEME_COLORS } from '@/lib/types';
import { useMindMapStore } from '@/lib/store';
import { Sparkles, Loader2 } from 'lucide-react';

interface MindMapNodeProps {
  node: MindMapNodeData;
  isActive: boolean;
}

const MindMapNode: React.FC<MindMapNodeProps> = ({ node, isActive }) => {
  const {
    nodes,
    updateNodeContent,
    setActiveNodeId,
    isGeneratingIdeas,
    generatingIdeasNodeId,
    startGeneratingIdeas,
    failGeneratingIdeas,
    addAINodes,
  } = useMindMapStore();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(node.content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const theme = THEME_COLORS.find((c) => c.value === node.color);
  const accentColor = theme?.accent || '#000000';

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handleBlur = () => {
    updateNodeContent(node.id, content);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    } else if (e.key === 'Escape') {
      setContent(node.content); // Revert changes
      handleBlur();
    }
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleClick = () => {
    setActiveNodeId(node.id);
  };

  const handleGenerateIdeas = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent node selection
    if (isGeneratingIdeas) return;

    startGeneratingIdeas(node.id);

    try {
      const response = await fetch('/api/generate-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes: Object.values(nodes), targetNodeId: node.id }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const ideas = await response.json();
      addAINodes(node.id, ideas);
    } catch (error) {
      console.error('Failed to generate AI ideas:', error);
      failGeneratingIdeas();
      // Here you might want to show a toast notification to the user
    }
  };

  const containerClasses = `
    mind-map-node-container
    relative w-full max-w-sm p-6 rounded-3xl shadow-xl flex items-center justify-center
    ${theme?.class}
    ${isActive ? 'shadow-2xl scale-[1.02] ring-2 ring-offset-2' : 'shadow-xl hover:shadow-2xl'}
    cursor-pointer hover:scale-[1.01]
    transition-all duration-300 ease-out
    backdrop-blur-sm border border-white/40 hover:border-white/60
    ${node.isAIGenerated ? 'ring-1 ring-indigo-200/60 hover:ring-indigo-300/80' : ''}
  `;

  const containerStyle: React.CSSProperties = {
    boxShadow: isActive
      ? `0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 2px ${accentColor}, 0 0 0 4px ${accentColor}20`
      : `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px ${accentColor}15`,
    position: 'absolute',
    left: `${node.x + 5000}px`,
    top: `${node.y + 5000}px`,
    width: '250px',
    minHeight: '90px',
    transform: 'translate(-50%, -50%)',
    zIndex: 2, // 線の上にノードを描画
  };

  const isCurrentlyGenerating = isGeneratingIdeas && generatingIdeasNodeId === node.id;

  return (
    <div
      className={containerClasses}
      style={containerStyle}
      onDoubleClick={handleDoubleClick}
      onClick={handleClick}
    >
      {isEditing ? (
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full h-full bg-transparent border-none focus:ring-0 resize-none text-gray-800 font-medium p-0 m-0"
        />
      ) : (
        <div className="w-full text-center">
          <p className={`font-medium ${node.isAIGenerated ? 'text-indigo-800' : 'text-gray-800'}`}>
            {node.content}
          </p>
          {node.isAIGenerated && (
            <div className="mt-1 text-xs text-indigo-600 font-medium">
              AI生成アイデア
            </div>
          )}
        </div>
      )}

      {node.isAIGenerated && (
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-indigo-100/80 backdrop-blur-sm px-2 py-1 rounded-full border border-indigo-200/60">
          <Sparkles size={14} className="text-indigo-600" />
          <span className="text-xs font-medium text-indigo-700">AI</span>
        </div>
      )}

      <button
        onClick={handleGenerateIdeas}
        disabled={isGeneratingIdeas}
        className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Generate AI ideas"
      >
        {isCurrentlyGenerating ? (
          <Loader2 size={16} className="animate-spin text-gray-700" />
        ) : (
          <Sparkles size={16} className="text-gray-700" />
        )}
      </button>
    </div>
  );
};

export default MindMapNode;
