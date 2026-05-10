export interface VolumeData {
  month: string;
  nationwide: number;
  seoul: number;
  metro: number;
  regional: number;
}

export interface CompetitionData {
  id: string;
  name: string;
  region: string;
  supply: number;
  applicants: number;
  rate: number;
  premium: boolean;
}

export interface PolicyData {
  id: string;
  title: string;
  date: string;
  summary: string;
  impact: 'High' | 'Medium' | 'Low';
}

export const monthlyVolume: VolumeData[] = [
  { month: '25년 11월', nationwide: 24500, seoul: 4200, metro: 12000, regional: 8300 },
  { month: '25년 12월', nationwide: 28000, seoul: 5100, metro: 13500, regional: 9400 },
  { month: '26년 1월', nationwide: 15000, seoul: 1800, metro: 8500, regional: 4700 },
  { month: '26년 2월', nationwide: 18500, seoul: 2500, metro: 9200, regional: 6800 },
  { month: '26년 3월', nationwide: 26000, seoul: 5800, metro: 11000, regional: 9200 },
  { month: '26년 4월', nationwide: 31000, seoul: 7200, metro: 14000, regional: 9800 },
];

export const topCompetitions: CompetitionData[] = [
  {
    id: '1',
    name: '메이플자이',
    region: '서울 서초구',
    supply: 162,
    applicants: 35828,
    rate: 221.1,
    premium: true,
  },
  {
    id: '2',
    name: '디에이치 퍼스티어 아이파크 (무순위)',
    region: '서울 강남구',
    supply: 3,
    applicants: 1013456,
    rate: 337818.6,
    premium: true,
  },
  {
    id: '3',
    name: '동탄2신도시 동탄역 디에트르',
    region: '경기 화성시',
    supply: 302,
    applicants: 244343,
    rate: 809.1,
    premium: false,
  },
  {
    id: '4',
    name: '과천 푸르지오 오르투스',
    region: '경기 과천시',
    supply: 192,
    applicants: 102693,
    rate: 534.8,
    premium: false,
  },
  {
    id: '5',
    name: '세종 린 스트라우스',
    region: '세종특별자치시',
    supply: 111,
    applicants: 85732,
    rate: 772.3,
    premium: false,
  },
];

export const policies: PolicyData[] = [
  {
    id: 'p1',
    title: '신생아 특례대출 소득요건 완화',
    date: '2026.01.15',
    summary: '신생아 출산 가구 대상 디딤돌/버팀목 대출 소득요건 대폭 완화. 2026년 주택 분양 시장에 긍정적 영향.',
    impact: 'High',
  },
  {
    id: 'p2',
    title: '공공분양 뉴홈 사전청약 확대',
    date: '2025.11.20',
    summary: '무주택 청년 및 신혼부부를 위한 공공분양 사전청약 물량 30% 추가 배정 확정.',
    impact: 'Medium',
  },
  {
    id: 'p3',
    title: '지방 미분양 주택 세제 혜택 연장',
    date: '2026.03.01',
    summary: '지방 악성 미분양 해소를 위해 취득세 및 양도세 감면 혜택 1년 추가 연장 발표.',
    impact: 'High',
  },
  {
    id: 'p4',
    title: '청약통장 월 납입 인정액 상향',
    date: '2025.09.01',
    summary: '청약통장 월 납입 인정 한도가 기존 10만원에서 25만원으로 상향. 공공분양 경쟁률 변동 예상.',
    impact: 'Medium',
  },
];
