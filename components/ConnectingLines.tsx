import React from 'react';
import { useMindMapStore } from '@/lib/store';

const ConnectingLines = () => {
  const nodes = useMindMapStore((state) => state.nodes);
  const lines = [];

  for (const node of Object.values(nodes)) {
    if (node.parentId && nodes[node.parentId]) {
      const parent = nodes[node.parentId];
      lines.push({
        id: `${parent.id}-${node.id}`,
        x1: parent.x,
        y1: parent.y,
        x2: node.x,
        y2: node.y,
      });
    }
  }

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <g transform="translate(50%, 50%)">
        {lines.map((line) => (
          <line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="url(#line-gradient)"
            strokeWidth="2"
          />
        ))}
      </g>
    </svg>
  );
};

export default ConnectingLines;
