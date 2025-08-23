import React, { useState, useEffect, useRef } from 'react';
import { MindMapNode as MindMapNodeData, THEME_COLORS } from '@/lib/types';
import { useMindMapStore } from '@/lib/store';

interface MindMapNodeProps {
  node: MindMapNodeData;
  isActive: boolean;
}

const MindMapNode: React.FC<MindMapNodeProps> = ({ node, isActive }) => {
  const { updateNodeContent, setActiveNodeId } = useMindMapStore();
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

  const containerClasses = `
    mind-map-node-container
    relative w-full max-w-sm p-6 rounded-3xl shadow-xl flex items-center justify-center
    ${theme?.class}
    ${isActive ? 'shadow-2xl scale-[1.02] ring-2 ring-offset-2' : 'shadow-xl hover:shadow-2xl'}
    cursor-pointer hover:scale-[1.01]
    transition-all duration-300 ease-out
    backdrop-blur-sm border border-white/40 hover:border-white/60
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
        <p className="text-gray-800 font-medium">{node.content}</p>
      )}
    </div>
  );
};

export default MindMapNode;
