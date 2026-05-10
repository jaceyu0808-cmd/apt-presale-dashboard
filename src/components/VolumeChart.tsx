import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { Loader2, AlertCircle } from 'lucide-react';
import { monthlyVolume } from '../data/mockData';
import { fetchMonthlyVolumeData } from '../api/presaleApi';

export const VolumeChart: React.FC = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['monthlyVolume'],
    queryFn: fetchMonthlyVolumeData,
    retry: 1, // API 키가 없으면 바로 실패하도록 재시도 축소
  });

  // API 데이터가 있으면 그 데이터를 쓰고, 없거나 에러나면 Mock Data 사용
  const displayData = data && data.length > 0 ? data : monthlyVolume;

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-700 p-6 shadow-xl h-full flex flex-col relative overflow-hidden">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          월별 분양 물량 추이
          {isLoading && <Loader2 size={16} className="animate-spin text-blue-500" />}
        </h3>
        <p className="text-sm text-slate-400 mt-1">
          {isError || !data ? '전국 및 주요 권역별 분양 세대수 변화 (Mock Data)' : '전국 및 주요 권역별 분양 세대수 합산 (최근 공고 기준)'}
        </p>
      </div>

      {isError && (
        <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-start gap-2 text-rose-400 text-xs">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <p>API 호출에 실패하여 임시 데이터를 표시합니다. .env 파일에 올바른 VITE_PUBLIC_API_KEY를 입력해주세요.</p>
        </div>
      )}

      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={displayData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorNationwide" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorSeoul" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${Math.round(val/1000)}k`} tickMargin={10} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
              itemStyle={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 500 }}
              labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
            <Area type="monotone" dataKey="nationwide" name="전국" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorNationwide)" activeDot={{ r: 6, strokeWidth: 0 }} />
            <Area type="monotone" dataKey="seoul" name="서울" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSeoul)" />
            <Area type="monotone" dataKey="metro" name="수도권(서울제외)" stroke="#8b5cf6" strokeWidth={2} fillOpacity={0} strokeDasharray="4 4" />
            <Area type="monotone" dataKey="regional" name="지방" stroke="#f59e0b" strokeWidth={2} fillOpacity={0} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
