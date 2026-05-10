import React from 'react';
import { Building2 } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      <header className="bg-slate-800 border-b border-slate-700 p-4 sticky top-0 z-10 shadow-sm shadow-slate-900/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 text-blue-500">
            <Building2 size={26} strokeWidth={2.5} />
            <h1 className="text-xl font-bold tracking-tight text-white">Korea Apt. Presale Insight</h1>
          </div>
          <div className="text-xs font-medium text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-700">
            데이터 기준일: {new Date().getFullYear()}.{String(new Date().getMonth() + 1).padStart(2, '0')}
          </div>
        </div>
      </header>
      
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        <div className="mb-8 relative">
          <div className="absolute -left-4 top-1 bottom-1 w-1 bg-blue-500 rounded-r-md"></div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">아파트 분양 시장 동향 보고서</h2>
          <p className="text-slate-400 text-sm sm:text-base">전국 및 주요 권역 분양 물량 변화, 청약 경쟁률 상위 단지 및 핵심 정책 요약</p>
        </div>
        {children}
      </main>

      <footer className="bg-slate-800 border-t border-slate-700 p-6 mt-12 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Real Estate Data Analytics. Mock Data for Demonstration.</p>
      </footer>
    </div>
  );
};
