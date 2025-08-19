import React from 'react';
import { useMindMapStore } from '@/lib/store';

const ConnectingLines = () => {
  const nodes = useMindMapStore((state) => state.nodes);
  const nodesArray = Object.values(nodes);
  const lines = [];
  const nodeWidth = 250;
  const offsetX = 5000;
  const offsetY = 5000;

  for (const node of nodesArray) {
    if (node.parentId && nodes[node.parentId]) {
      const parent = nodes[node.parentId];
      
      const x1 = parent.x + nodeWidth / 2 + offsetX;
      const y1 = parent.y + offsetY;
      const x2 = node.x - nodeWidth / 2 + offsetX;
      const y2 = node.y + offsetY;

      const controlPointOffset = Math.abs(x2 - x1) * 0.5;
      const pathData = `M ${x1} ${y1} C ${x1 + controlPointOffset} ${y1}, ${x2 - controlPointOffset} ${y2}, ${x2} ${y2}`;

      lines.push({
        id: `${parent.id}-${node.id}`,
        pathData,
      });
    }
  }

  return (
    <svg 
      className="absolute top-0 left-0 pointer-events-none"
      width="10000"
      height="10000"
      style={{ zIndex: 1 }}
    >
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <g>
        {lines.map((line) => (
          <path
            key={line.id}
            d={line.pathData}
            stroke="url(#line-gradient)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>
    </svg>
  );
};

export default ConnectingLines;
