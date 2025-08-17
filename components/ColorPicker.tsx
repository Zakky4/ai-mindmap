import React from 'react';
import { THEME_COLORS } from '@/lib/types';
import { useMindMapStore } from '@/lib/store';

const ColorPicker = () => {
  const { activeNodeId, updateNodeColor, nodes } = useMindMapStore();
  const activeNode = activeNodeId ? nodes[activeNodeId] : null;

  if (!activeNode) {
    return null;
  }

  return (
    <div className="selector-panel absolute top-full mt-3 left-0 bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl p-4 border border-white/40 z-20">
      <div className="grid grid-cols-4 gap-3">
        {THEME_COLORS.map((color) => (
          <button
            key={color.value}
            onClick={() => updateNodeColor(activeNode.id, color.value)}
            className={`
              w-12 h-12 rounded-2xl ${color.class}
              border-2 transition-all duration-300
              hover:scale-110 hover:shadow-xl cursor-pointer
              ${activeNode.color === color.value ? 'border-gray-700 scale-110 shadow-xl ring-2 ring-offset-2 ring-gray-400' : 'border-white/60 hover:border-gray-400'}
            `}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;
