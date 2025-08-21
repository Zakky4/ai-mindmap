'use client';

import React, { useEffect, useState } from 'react';
import { useMindMapStore } from '@/lib/store';
import MindMapNode from '@/components/MindMapNode';
import ColorPicker from '@/components/ColorPicker';
import ConnectingLines from '@/components/ConnectingLines';

// Icon components
const BrainCircuitIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.993.142"/>
    <path d="M18 5a3 3 0 1 0-5.993.142"/>
    <path d="M12 19a3 3 0 1 0-5.993-.142"/>
    <path d="M18 19a3 3 0 1 0-5.993-.142"/>
    <path d="M12 12a3 3 0 1 0-5.993.142"/>
    <path d="M18 12a3 3 0 1 0-5.993.142"/>
    <path d="M6 12h.01"/>
    <path d="M18 12h.01"/>
    <path d="M6 5h.01"/>
    <path d="M18 5h.01"/>
    <path d="M6 19h.01"/>
    <path d="M18 19h.01"/>
    <path d="M9 12a3 3 0 0 0-3-3"/>
    <path d="M9 5a3 3 0 0 0-3 3"/>
    <path d="M9 19a3 3 0 0 0-3-3"/>
    <path d="M15 12a3 3 0 0 0 3-3"/>
    <path d="M15 5a3 3 0 0 0 3 3"/>
    <path d="M15 19a3 3 0 0 0 3-3"/>
  </svg>
);

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/>
    <path d="M12 5v14"/>
  </svg>
);

const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const PaletteIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a7 7 0 1 0 10 10"/>
    </svg>
);

const ControlPanel = () => {
  const { activeNodeId, deleteNode } = useMindMapStore();
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);

  const handleDeleteNode = () => {
    if (activeNodeId) {
      deleteNode(activeNodeId);
    }
  };

  return (
    <div className="flex items-center gap-3 relative">
      <button 
        onClick={() => setIsColorPickerOpen(!isColorPickerOpen)}
        className="group p-3 rounded-2xl bg-white/60 hover:bg-white/80 backdrop-blur-xl border border-white/40 hover:border-white/60 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
      >
        <PaletteIcon className="w-5 h-5 text-gray-700 group-hover:text-gray-900 transition-colors duration-300" />
      </button>
      {isColorPickerOpen && <ColorPicker />}

      <button 
        onClick={handleDeleteNode} 
        disabled={!activeNodeId}
        className="group p-3 rounded-2xl bg-white/60 hover:bg-white/80 backdrop-blur-xl border border-white/40 hover:border-white/60 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <TrashIcon className="w-5 h-5 text-gray-700 group-hover:text-red-500 transition-colors duration-300" />
      </button>
    </div>
  );
};

const Header = () => {
  const { addNode, activeNodeId } = useMindMapStore();

  const handleAddNode = () => {
    if (activeNodeId) {
      addNode(activeNodeId);
    }
  };

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl bg-white/80 backdrop-blur-2xl border border-white/30 shadow-2xl z-50 rounded-3xl">
      <div className="mx-auto px-8 py-5 flex justify-between items-center">
        {/* ブランドセクション */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl shadow-xl">
            <BrainCircuitIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent tracking-tight">
              AI Mind Map
            </h1>
            <p className="text-sm text-gray-600 font-medium tracking-wide">Create, connect, and visualize your ideas.</p>
          </div>
        </div>
        
        {/* アクションボタン */}
        <div className="flex items-center gap-4">
          <ControlPanel />
          <button 
            onClick={handleAddNode}
            disabled={!activeNodeId}
            className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-blue-400/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <PlusIcon className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
            <span className="tracking-wide">New Node</span>
          </button>
        </div>
      </div>
    </header>
  );
};

const MindMapCanvas = () => {
  const { nodes, activeNodeId, calculateLayout } = useMindMapStore();
  const nodesArray = Object.values(nodes);
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 });
  const canvasRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    calculateLayout();
  }, [nodesArray.length, calculateLayout]);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    const newZoom = e.deltaY > 0 ? view.zoom / zoomFactor : view.zoom * zoomFactor;
    setView({ ...view, zoom: Math.max(0.1, Math.min(newZoom, 5)) });
  };

  // パッシブイベントリスナーの警告を避けるため、useEffectでイベントリスナーを設定
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const wheelHandler = (e: WheelEvent) => {
      e.preventDefault();
      const zoomFactor = 1.1;
      const newZoom = e.deltaY > 0 ? view.zoom / zoomFactor : view.zoom * zoomFactor;
      setView(prev => ({ ...prev, zoom: Math.max(0.1, Math.min(newZoom, 5)) }));
    };

    canvas.addEventListener('wheel', wheelHandler, { passive: false });
    
    return () => {
      canvas.removeEventListener('wheel', wheelHandler);
    };
  }, [view.zoom]);

  return (
    <div 
      ref={canvasRef} 
      className="w-full h-full min-h-[calc(100vh-150px)] relative overflow-hidden cursor-grab active:cursor-grabbing bg-gradient-to-br from-white/20 to-blue-50/20 backdrop-blur-sm rounded-3xl border border-white/30"
    >
      {/* キャンバス背景装飾 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl" />
      
      <div 
        className="absolute top-1/2 left-1/2"
        style={{ 
          width: '10000px',
          height: '10000px',
          marginLeft: '-5000px',
          marginTop: '-5000px',
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` 
        }}
      >
        <ConnectingLines />
        {nodesArray.map((node) => (
          <MindMapNode key={node.id} node={node} isActive={node.id === activeNodeId} />
        ))}
      </div>
      
      {/* ズームインジケーター */}
      <div className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/40 shadow-xl">
        <span className="text-sm font-medium text-gray-700">
          {Math.round(view.zoom * 100)}%
        </span>
      </div>
    </div>
  );
}

const WelcomeScreen = () => (
  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)] relative z-10">
    <div className="text-center max-w-3xl mx-auto px-6">
      {/* 装飾アイコン */}
      <div className="mb-12 relative">
        <div className="w-40 h-40 mx-auto bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/40 shadow-2xl">
          <BrainCircuitIcon className="w-20 h-20 text-blue-600" />
        </div>
        <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse shadow-lg" style={{ animationDuration: '2s' }} />
        <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full animate-pulse shadow-lg" style={{ animationDuration: '3s' }} />
      </div>
      
      {/* グラデーションタイトル */}
      <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6 tracking-tight">
        Welcome to AI Mind Map
      </h2>
      
      {/* サブタイトル */}
      <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
        Create, connect, and visualize your ideas with our intuitive mind mapping tool. 
        Start building your knowledge network today.
      </p>
      
      {/* 機能紹介グリッド */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <PlusIcon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Create Nodes</h3>
          <p className="text-gray-600 text-sm">Add new ideas and concepts to your mind map</p>
        </div>
        
        <div className="p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Connect Ideas</h3>
          <p className="text-gray-600 text-sm">Link related concepts to build relationships</p>
        </div>
        
        <div className="p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Customize Colors</h3>
          <p className="text-gray-600 text-sm">Personalize your mind map with beautiful themes</p>
        </div>
      </div>
    </div>
  </div>
);

const ClientHome = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // クライアントサイドでのみ実行
    setIsClient(true);
    setIsMounted(true);
  }, []);

  // クライアントサイドでのみアニメーションを有効化
  const shouldAnimate = isClient && isMounted;

  return (
    <>
      {/* 多層グラデーション背景 */}
      <div className="fixed inset-0 -z-10">
        {/* ベースグラデーション */}
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" />
        
        {/* 装飾レイヤー1: 微細なグラデーションオーバーレイ */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
        
        {/* 装飾レイヤー2: 大きなblur円（右上） */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
        
        {/* 装飾レイヤー3: 大きなblur円（左下） */}
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-orange-400/10 rounded-full blur-3xl" />
        
        {/* 装飾レイヤー4: 小さなblur円（中央上部） */}
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-br from-emerald-400/8 to-cyan-400/8 rounded-full blur-2xl" />
      </div>

      {/* アニメーション装飾（クライアントサイドのみ） */}
      {shouldAnimate && (
        <>
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-orange-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-br from-emerald-400/8 to-cyan-400/8 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '10s' }} />
        </>
      )}

      <Header />
      <main className="pt-24 px-6 relative z-10">
        {isMounted ? <MindMapCanvas /> : <WelcomeScreen />}
      </main>
    </>
  );
};

export default ClientHome;
