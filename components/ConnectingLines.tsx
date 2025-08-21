import React from 'react';
import { useMindMapStore } from '@/lib/store';

const ConnectingLines = () => {
  const nodes = useMindMapStore((state) => state.nodes);
  const nodesArray = Object.values(nodes);
  const lines = [];

  // 親子関係の線を描画
  for (const node of nodesArray) {
    if (node.parentId && nodes[node.parentId]) {
      const parent = nodes[node.parentId];
      
      // 親子関係の線を描画
      const x1 = parent.x + 5000;
      const y1 = parent.y + 5000;
      const x2 = node.x + 5000;
      const y2 = node.y + 5000;

      lines.push({
        id: `${parent.id}-${node.id}`,
        x1,
        y1,
        x2,
        y2,
      });
    }
  }

  return (
    <svg 
      className="absolute top-0 left-0 pointer-events-none"
      width="10000"
      height="10000"
      viewBox="0 0 10000 10000"
      style={{ zIndex: 1 }}
    >
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <g>
        {/* 接続線を描画 */}
        {lines.map((line) => (
          <line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#line-gradient)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
        
        {/* 「Central Idea」と最初の「New Idea」間の特別な線（オレンジ色） */}
        {nodesArray.length >= 2 && (() => {
          const rootNode = nodesArray.find(n => !n.parentId);
          const firstChild = nodesArray.find(n => n.parentId === rootNode?.id);
          
          if (rootNode && firstChild) {
            const x1 = rootNode.x + 5000;
            const y1 = rootNode.y + 5000;
            const x2 = firstChild.x + 5000;
            const y2 = firstChild.y + 5000;
            
            return (
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="orange"
                strokeWidth="6"
                strokeLinecap="round"
              />
            );
          }
          return null;
        })()}
      </g>
    </svg>
  );
};

export default ConnectingLines;
