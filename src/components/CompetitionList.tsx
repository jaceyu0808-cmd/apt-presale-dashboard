import React from 'react';
import { Trophy, Users, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchTopCompetitions } from '../api/presaleApi';
import { topCompetitions } from '../data/mockData';

export const CompetitionList: React.FC = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['topCompetitions'],
    queryFn: fetchTopCompetitions,
    retry: 1, // API 키가 없으면 바로 실패하도록 재시도 축소
  });

  // API 데이터가 있으면 그 데이터를 포맷팅해서 쓰고, 없거나 에러나면 Mock Data 사용
  const displayData = data && data.length > 0 
    ? data.map((item, idx) => ({
        ...item,
        premium: idx < 2, // 상위 2개는 HOT 딱지 임의 부여
      }))
    : topCompetitions.map(item => ({ ...item, isRealData: false }));

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-700 p-6 shadow-xl h-full flex flex-col relative overflow-hidden">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            최근 분양(청약) 단지 정보
            {isLoading && <Loader2 size={16} className="animate-spin text-blue-500" />}
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            {isError || !data || data.length === 0 ? 'Mock Data (API 키 설정 필요)' : '공공데이터포털 실시간 API 데이터'}
          </p>
        </div>
        <div className="p-2 bg-slate-900/50 rounded-lg border border-slate-700/50">
          <Trophy className="text-amber-400" size={20} />
        </div>
      </div>
      
      {isError && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-start gap-2 text-rose-400 text-xs">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <p>API 호출에 실패하여 임시 데이터(Mock)를 표시합니다. .env 파일에 올바른 VITE_PUBLIC_API_KEY를 입력해주세요.</p>
        </div>
      )}

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400">
              <th className="pb-3 font-medium px-2">순위/단지명</th>
              <th className="pb-3 font-medium px-2 text-right">지역</th>
              <th className="pb-3 font-medium px-2 text-right">공급/지원자</th>
              <th className="pb-3 font-medium px-2 text-right">경쟁률</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {displayData.map((item, idx) => (
              <tr key={item.id} className="hover:bg-slate-700/30 transition-colors group">
                <td className="py-4 px-2">
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 mt-0.5
                      ${idx === 0 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 
                        idx === 1 ? 'bg-slate-300/20 text-slate-300 border border-slate-300/30' :
                        idx === 2 ? 'bg-amber-700/20 text-amber-600 border border-amber-700/30' :
                        'bg-slate-700 text-slate-400'}`}>
                      {idx + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200 flex items-center gap-2 mb-1">
                        <span className="truncate max-w-[150px] lg:max-w-[200px]" title={item.name}>{item.name}</span>
                        {item.premium && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">HOT</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        {item.isRealData && <span className="text-blue-400 border border-blue-400/30 px-1 rounded text-[9px]">API</span>}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-right text-slate-400">
                  <div className="flex items-center justify-end gap-1 text-xs">
                    <MapPin size={12} className="text-slate-500"/>
                    {item.region}
                  </div>
                </td>
                <td className="py-4 px-2 text-right">
                  <div className="text-slate-300 font-medium">{item.supply.toLocaleString()}세대</div>
                  <div className="text-xs text-slate-500 flex items-center justify-end gap-1 mt-1">
                    <Users size={12} />
                    {item.applicants.toLocaleString()}명
                  </div>
                </td>
                <td className="py-4 px-2 text-right">
                  <div className={`font-bold text-base 
                    ${item.rate > 1000 ? 'text-rose-400' : item.rate > 500 ? 'text-amber-400' : 'text-blue-400'}`}>
                    {item.rate.toLocaleString()}:1
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
