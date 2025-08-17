import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// クライアントサイド専用コンポーネントを動的インポート
const ClientHome = dynamic(() => import('@/components/ClientHome'), {
  loading: () => <ServerHome />
});

// サーバーサイドレンダリング用のシンプルなコンポーネント
const ServerHome = () => (
  <>
    {/* 静的背景 */}
    <div className="fixed inset-0 -z-10">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-orange-400/10 rounded-full blur-3xl" />
      <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-br from-emerald-400/8 to-cyan-400/8 rounded-full blur-2xl" />
    </div>

    {/* シンプルなヘッダー */}
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl bg-white/80 backdrop-blur-2xl border border-white/30 shadow-2xl z-50 rounded-3xl">
      <div className="mx-auto px-8 py-5 flex justify-center items-center">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl shadow-xl">
            <svg className="w-7 h-7 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent tracking-tight">
              AI Mind Map
            </h1>
            <p className="text-sm text-gray-600 font-medium tracking-wide">Create, connect, and visualize your ideas.</p>
          </div>
        </div>
      </div>
    </header>

    {/* ウェルカムスクリーン */}
    <main className="pt-32 px-6 relative z-10">
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)]">
        <div className="text-center max-w-3xl mx-auto">
          <div className="mb-12 relative">
            <div className="w-40 h-40 mx-auto bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/40 shadow-2xl">
              <svg className="w-20 h-20 text-blue-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            </div>
          </div>
          
          <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6 tracking-tight">
            Welcome to AI Mind Map
          </h2>
          
          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
            Create, connect, and visualize your ideas with our intuitive mind mapping tool. 
            Start building your knowledge network today.
          </p>
          
          <div className="text-lg text-gray-500">
            Loading...
          </div>
        </div>
      </div>
    </main>
  </>
);

export default function Home() {
  return (
    <Suspense fallback={<ServerHome />}>
      <ClientHome />
    </Suspense>
  );
}