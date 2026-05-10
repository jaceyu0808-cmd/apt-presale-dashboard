import React from 'react';
import { AlertTriangle, Lightbulb, Info, FileText } from 'lucide-react';
import { policies } from '../data/mockData';

export const PolicySummary: React.FC = () => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-700 p-6 shadow-xl w-full">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <FileText size={20} className="text-blue-500" />
            주요 부동산 및 청약 정책 요약
          </h3>
          <p className="text-sm text-slate-400 mt-1">최근 발표된 정책 변화가 분양 시장에 미치는 영향</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {policies.map((policy) => (
          <div key={policy.id} className="bg-slate-900/60 rounded-xl p-5 border border-slate-700/50 hover:border-slate-600 hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-4">
              <span className="text-xs font-semibold text-slate-300 bg-slate-800/80 border border-slate-600/50 px-2.5 py-1 rounded-md">
                {policy.date}
              </span>
              <div className={`p-1.5 rounded-md 
                ${policy.impact === 'High' ? 'bg-rose-500/10 text-rose-400' : 
                  policy.impact === 'Medium' ? 'bg-amber-500/10 text-amber-400' : 
                  'bg-blue-500/10 text-blue-400'}`}>
                {policy.impact === 'High' ? (
                  <AlertTriangle size={18} />
                ) : policy.impact === 'Medium' ? (
                  <Lightbulb size={18} />
                ) : (
                  <Info size={18} />
                )}
              </div>
            </div>
            <h4 className="font-bold text-slate-200 mb-2 leading-snug group-hover:text-white transition-colors">{policy.title}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{policy.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
