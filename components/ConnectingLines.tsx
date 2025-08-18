import React from 'react';
import { useMindMapStore } from '@/lib/store';

const ConnectingLines = () => {
  const nodes = useMindMapStore((state) => state.nodes);
  const nodesArray = Object.values(nodes);

  if (nodesArray.length < 2) {
    return null; // No lines to draw if less than 2 nodes
  }

  const lines = [];
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  for (const node of nodesArray) {
    if (node.parentId && nodes[node.parentId]) {
      const parent = nodes[node.parentId];
      const x1 = parent.x;
      const y1 = parent.y;
      const x2 = node.x;
      const y2 = node.y;

      minX = Math.min(minX, x1, x2);
      minY = Math.min(minY, y1, y2);
      maxX = Math.max(maxX, x1, x2);
      maxY = Math.max(maxY, y1, y2);

      const controlPointOffset = Math.abs(x2 - x1) * 0.5;
      const pathData = `M ${x1} ${y1} C ${x1 + controlPointOffset} ${y1}, ${x2 - controlPointOffset} ${y2}, ${x2} ${y2}`;

      lines.push({
        id: `${parent.id}-${node.id}`,
        pathData,
      });
    }
  }

  const padding = 250; // To ensure nodes near the edge are fully visible
  const viewBox = `${minX - padding} ${minY - padding} ${maxX - minX + padding * 2} ${maxY - minY + padding * 2}`;

  return (
    <svg 
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      viewBox={viewBox}
      style={{ zIndex: 1 }}
    >
      <defs>
        <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      {lines.map((line) => (
        <path
          key={line.id}
          d={line.pathData}
          stroke="url(#line-gradient)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

export default ConnectingLines;
