import React from 'react';
import { useMindMapStore } from '@/lib/store';

const ConnectingLines = () => {
  const nodes = useMindMapStore((state) => state.nodes);
  const lines = [];

  for (const node of Object.values(nodes)) {
    if (node.parentId && nodes[node.parentId]) {
      const parent = nodes[node.parentId];
      const x1 = parent.x;
      const y1 = parent.y;
      const x2 = node.x;
      const y2 = node.y;

      const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
      const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
      const cx = (x1 + x2) / 2 - length / 2;
      const cy = (y1 + y2) / 2;

      lines.push({
        id: `${parent.id}-${node.id}`,
        length,
        angle,
        cx,
        cy,
      });
    }
  }

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
      {lines.map((line) => (
        <div
          key={line.id}
          style={{
            position: 'absolute',
            left: `${line.cx}px`,
            top: `${line.cy}px`,
            width: `${line.length}px`,
            height: '2px',
            background: 'linear-gradient(to right, #60A5FA, #A78BFA)',
            transform: `rotate(${line.angle}deg)`,
            transformOrigin: 'left center',
            zIndex: 1,
          }}
        />
      ))}
    </div>
  );
};

export default ConnectingLines;
