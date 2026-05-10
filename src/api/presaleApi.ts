import axios from 'axios';
import type { VolumeData } from '../data/mockData';

// 공공데이터포털 API 연동용
// 참조: 한국부동산원_청약홈 분양정보 조회 서비스 (APT)
const API_URL = '/api/ApplyhomeInfoDetailSvc/v1/getAPTLttotPblancDetail';
const CMPET_URL = '/api/ApplyhomeInfoCmpetRtSvc/v1/getAPTLttotPblancCmpet';

export interface PresaleAPIResponse {
  currentCount: number;
  data: PresaleDetail[];
  matchCount: number;
  page: number;
  perPage: number;
  totalCount: number;
}

export interface PresaleDetail {
  HOUSE_NM: string;         // 주택명(단지명)
  HSSPLY_ZIP: string;       // 공급지역 우편번호 (또는 지역 정보로 활용 가능)
  SUBSCRPT_AREA_CODE_NM: string; // 공급지역명 (서울, 경기, 인천 등)
  TOT_SUPLY_HSHLDCO: number; // 총공급세대수
  RCRIT_PBLANC_DE: string;   // 모집공고일
  PBLANC_NO: string;         // 공고번호
  PRZWNER_PRESNATN_DE: string; // 당첨자발표일
}

export interface CompetitionAPIResponse {
  data: {
    HOUSE_MANAGE_NO: string;
    PBLANC_NO: string;
    REQ_CNT: string;
    SUPLY_HSHLDCO: number;
    CMPET_RATE: string;
  }[];
}

// ── 1. 기본 분양정보 페칭 ──
export const fetchPresaleInfo = async (page: number = 1, perPage: number = 10) => {
  const serviceKey = import.meta.env.VITE_PUBLIC_API_KEY;

  if (!serviceKey || serviceKey === 'your_decoded_service_key_here') {
    throw new Error('API Key is missing');
  }

  const response = await axios.get<PresaleAPIResponse>(API_URL, {
    params: { page, perPage, serviceKey },
  });

  return response.data.data;
};

// ── 2. 월별 분양 물량 집계 ──
export const fetchMonthlyVolumeData = async (): Promise<VolumeData[]> => {
  const serviceKey = import.meta.env.VITE_PUBLIC_API_KEY;

  if (!serviceKey || serviceKey === 'your_decoded_service_key_here') {
    throw new Error('API Key is missing');
  }

  const response = await axios.get<PresaleAPIResponse>(API_URL, {
    params: { page: 1, perPage: 200, serviceKey },
  });

  const data = response.data.data;
  const monthlyMap: Record<string, VolumeData> = {};

  data.forEach((item) => {
    if (!item.RCRIT_PBLANC_DE) return;
    
    const dateParts = item.RCRIT_PBLANC_DE.split('-');
    if (dateParts.length < 2) return;
    
    const yearStr = dateParts[0].substring(2);
    const monthStr = parseInt(dateParts[1], 10).toString();
    const monthKey = `${yearStr}년 ${monthStr}월`;

    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = { month: monthKey, nationwide: 0, seoul: 0, metro: 0, regional: 0 };
    }

    const supply = Number(item.TOT_SUPLY_HSHLDCO) || 0;
    const region = item.SUBSCRPT_AREA_CODE_NM || item.HSSPLY_ZIP || '';

    monthlyMap[monthKey].nationwide += supply;

    if (region.includes('서울')) {
      monthlyMap[monthKey].seoul += supply;
    } else if (region.includes('경기') || region.includes('인천')) {
      monthlyMap[monthKey].metro += supply;
    } else {
      monthlyMap[monthKey].regional += supply;
    }
  });

  const sortedKeys = Object.keys(monthlyMap).sort((a, b) => {
    const parseKey = (k: string) => {
      const [y, m] = k.split('년 ');
      return parseInt(y) * 100 + parseInt(m.replace('월', ''));
    };
    return parseKey(a) - parseKey(b);
  });

  return sortedKeys.slice(-6).map(key => monthlyMap[key]);
};

// ── 3. 청약 경쟁률 상위 단지 (분양정보 + 경쟁률 API 병합) ──
export const fetchTopCompetitions = async () => {
  const serviceKey = import.meta.env.VITE_PUBLIC_API_KEY;

  if (!serviceKey || serviceKey === 'your_decoded_service_key_here') {
    throw new Error('API Key is missing');
  }

  // 1. 최근 분양 공고 목록 가져오기
  const detailRes = await axios.get<PresaleAPIResponse>(API_URL, {
    params: { page: 1, perPage: 100, serviceKey },
  });

  const houseMap: Record<string, { name: string; region: string; supply: number }> = {};
  detailRes.data.data.forEach(item => {
    houseMap[item.PBLANC_NO] = {
      name: item.HOUSE_NM,
      region: item.SUBSCRPT_AREA_CODE_NM || item.HSSPLY_ZIP,
      supply: item.TOT_SUPLY_HSHLDCO || 100,
    };
  });

  // 2. 경쟁률 데이터 가져오기
  const cmpetRes = await axios.get<CompetitionAPIResponse>(CMPET_URL, {
    params: { page: 1, perPage: 500, serviceKey },
  });

  const statsMap: Record<string, { applicants: number }> = {};
  
  cmpetRes.data.data.forEach(item => {
    const id = item.HOUSE_MANAGE_NO || item.PBLANC_NO;
    if (!id) return;
    if (!statsMap[id]) {
      statsMap[id] = { applicants: 0 };
    }
    statsMap[id].applicants += Number(item.REQ_CNT) || 0;
  });

  // 3. 두 데이터 병합 후 경쟁률 계산
  const mergedList = [];
  for (const id in statsMap) {
    if (houseMap[id]) {
      const applicants = statsMap[id].applicants;
      const supply = houseMap[id].supply;
      const rate = supply > 0 ? Number((applicants / supply).toFixed(1)) : 0;
      
      mergedList.push({
        id,
        name: houseMap[id].name,
        region: houseMap[id].region,
        supply,
        applicants,
        rate,
        isRealData: true,
      });
    }
  }

  // 4. 경쟁률 내림차순 정렬 후 상위 5개 반환
  mergedList.sort((a, b) => b.rate - a.rate);
  return mergedList.slice(0, 5);
};
