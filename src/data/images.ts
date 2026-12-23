/// <reference types="node" />
// 사진 자리. public/img/ 에 같은 이름의 jpg를 덮어쓰면 코드 수정 없이 바뀝니다.
export type Slot = { w: number; h: number; alt: string; what: string; pos?: string };
const doc = { w: 900, h: 900 };
const wide = { w: 1056, h: 516, alt: '성과 확인 자료', what: '가로 캡처 (방문 통계, 검색 결과 등)' };
const flow = { w: 900, h: 900, alt: '고객 후기 캡처', what: '후기 캡처 (문자, 카톡 등)' };
const step = { w: 1360, h: 1020 };

export const images: Record<string, Slot> = {
  'a-1': { w: 1920, h: 1080, alt: '', what: '첫 화면 배경' },
  'c-1': { ...doc, alt: '주제 기획표 예시 양식', what: '주제 기획표' },
  'c-2': { ...doc, alt: '원고 검수표 예시 양식', what: '원고 검수표' },
  'c-3': { ...doc, alt: '월간 보고서 예시 양식', what: '월간 보고서' },
  'd-1': { w: 1000, h: 1450, alt: '세로 성과 문서', what: '세로 문서 (보고서, 전체 화면)', pos: 'top' },
  'e-1': wide, 'e-2': wide, 'e-3': wide, 'e-4': wide,
  'f-1': { w: 1116, h: 836, alt: '고객 후기', what: '대표 후기 캡처', pos: 'top' },
  'f-2': { w: 1116, h: 836, alt: '고객 후기', what: '대표 후기 캡처', pos: 'top' },
  'g-1': flow, 'g-2': flow, 'g-3': flow, 'g-4': flow,
  'j-1': { w: 900, h: 1125, alt: '오늘웍스 대표', what: '대표 인물 사진', pos: '50% 18%' },
  'o-1': { ...step, alt: '상담 신청서 그림', what: '상담 신청' },
  'o-2': { ...step, alt: '검색 결과를 살펴보는 그림', what: '가게와 블로그 살펴보기' },
  'o-3': { ...step, alt: '주제를 고르는 그림', what: '방향과 주제 정하기' },
  'o-4': { ...step, alt: '블로그 글을 쓰는 그림', what: '글 쓰고 발행하기' },
  'o-5': { ...step, alt: '보고서 그림', what: '보고하고 다시 고치기' },
};
