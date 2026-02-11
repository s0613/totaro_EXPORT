// data/brands.ts
export type Brand = {
  id: string;
  name: string;
  description: string;
  url: string;
  thumbnail?: string; // optional, 미지정 시 자동 SVG 썸네일 생성
  tags?: string[];
};

// 공개 엔드포인트: WordPress mShots 스크린샷 이미지
function mshot(url: string, width = 1200) {
  const encoded = encodeURIComponent(url);
  return `https://s.wordpress.com/mshots/v1/${encoded}?w=${width}`;
}

/**
 * TOTARO 제작 레퍼런스 (실제 URL 기반)
 * 필요 시 name/description은 원하는 문구로 바꾸세요.
 */
export const BRANDS: Brand[] = [
  {
    id: "trynicai-studio",
    name: "Trynic AI Studio",
    description: "AI 스튜디오 · 공식 홈페이지",
    url: "https://trynicai.com/",
    thumbnail: mshot("https://trynicai.com/"),
    tags: ["AI", "Studio"]
  },
  {
    id: "meali",
    name: "Meali",
    description: "온라인 펜팔 서비스 · 공식 홈페이지",
    url: "https://meali.kr/",
    thumbnail: mshot("https://meali.kr/"),
    tags: ["Penpal", "Communication", "Service"]
  },
  {
    id: "koreanacorn",
    name: "Korean Acorn",
    description: "브랜드 사이트 · 공식 홈페이지",
    url: "https://koreanacorn.com/",
    thumbnail: mshot("https://koreanacorn.com/"),
    tags: ["Brand", "Website"]
  },
  {
    id: "chungwonfood",
    name: "Chungwon Food",
    description: "식품 제조/유통 · 공식 홈페이지",
    url: "https://chungwonfood.com/",
    thumbnail: mshot("https://chungwonfood.com/"),
    tags: ["Food", "Manufacturing"]
  },
  {
    id: "ivc-inha",
    name: "IVC INHA",
    description: "공식 홈페이지",
    url: "https://www.ivc-inha.co.kr/",
    thumbnail: mshot("https://www.ivc-inha.co.kr/"),
    tags: ["Corporate", "Official"]
  }
];
