// 책 『신뢰의 설계자들』의 서지 정보와 차례.
// slug가 있으면 웹판이 있는 장, post가 있으면 같은 주제의 블로그 글로 연결한다.
export const book = {
  title: '신뢰의 설계자들',
  author: '배승호',
  edition: '제2판 4차',
  date: '2026-11-25',      // 발행일
  lawDate: '2026-11-25',   // 법령 기준일
  pdf: '/assets/pdfs/신뢰의-설계자들.pdf',
  pages: 220,
};

// 10²⁶ 같은 위첨자 글자는 글꼴에 따라 높이가 어긋나므로 <sup>으로 바꿔 보여 준다
export const withSup = (s: string) =>
  s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, x => `<sup>${[...x].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')}</sup>`);

export interface TocItem {
  label: string;
  title: string;
  desc?: string;
  slug?: string;
  post?: string;
}

// 책 소개 첫 화면의 비교표. [답, 덧붙임]. 부록 A의 값과 같아야 한다.
export const compare: { q: string; href: string; kr: [string, string?]; eu: [string, string?] }[] = [
  { q: '금지한 AI', href: '/e-3-eu는-10개를-금지했고-한국은-0개다/', kr: ['0개'], eu: ['10개'] },
  { q: '무겁게 다루는 AI', href: '/e-2-고영향과-고위험은-같은-말인가/', kr: ['10개 영역', '고영향 인공지능'], eu: ['8개 영역', '여기에 제품 내장형을 더해 고위험 AI'] },
  { q: 'AI 생성물의 기계판독 표시', href: '/e-4-ai가-만든-것임을-밝히는-두-가지-방식/', kr: ['선택'], eu: ['의무'] },
  { q: '큰 모델의 문턱', href: '/e-6-프론티어의-문턱/', kr: ['10²⁶ 이상', '학습 연산량(FLOPs)'], eu: ['10²⁵ 초과', '학습 연산량(FLOPs)'] },
  { q: '제재의 상한', href: '/e-7-3천만원-vs-매출-7-그리고-일정의-역설-feat-e-시리즈를-마치며/', kr: ['3천만원', '과태료'], eu: ['매출 7%', '또는 3,500만 유로'] },
  { q: '본격 적용', href: '/book/b-timeline-2026-2030/', kr: ['2026.07.21', '전면 시행'], eu: ['2027.12.02', '독립형 고위험 AI'] },
];

export const toc: { part: string; items: TocItem[] }[] = [
  {
    part: '0부. 두 법을 읽기 전에',
    items: [
      { label: '0-1', title: "유럽은 왜 AI를 '제품'으로 다루는가", post: '/a-1-why-europe-law-has-no-spec/' },
      { label: '0-2', title: 'CE 마크 뒤의 40년', post: '/a-4-제품이-팔린-뒤가-더-무섭다/' },
      { label: '0-3', title: '같은 법을 읽고 왜 다른 결론이 나오는가', post: '/번외-1-같은-법을-읽고-왜-다른-결론이-나오는가/' },
    ],
  },
  {
    part: '1부. 설계도 대조: 두 법의 뼈대',
    items: [
      { label: '1장', title: '두 법은 다른 질문에서 태어났다', post: '/e-1-두-법은-다른-질문에서-태어났다/' },
      { label: '2장', title: 'AI Act는 새 법인가, 기존 법의 확장인가', post: '/b-1-ai-act는-nlf-위에-ai-챕터를-얹은-것이다/' },
      { label: '3장', title: '무엇을 위험이라 부르는가. 고영향 vs 고위험', post: '/e-2-고영향과-고위험은-같은-말인가/' },
      { label: '4장', title: '아예 금지된 것. 10개와 0개', post: '/e-3-eu는-10개를-금지했고-한국은-0개다/' },
      { label: '5장', title: '살아 움직이는 제품. 업데이트와 재인증', post: '/b-3-ai가-업데이트되면-인증을-다시-받아야-하나/' },
    ],
  },
  {
    part: '2부. 의무의 실제: 무엇을 해야 하는가',
    items: [
      { label: '6장', title: 'AI가 만든 것임을 밝히는 두 방식', post: '/e-4-ai가-만든-것임을-밝히는-두-가지-방식/' },
      { label: '7장', title: '자율의 얼굴을 한 규제. 검·인증과 우선구매', post: '/e-5-자율의-얼굴을-한-규제/' },
      { label: '8장', title: '가장 큰 모델의 문턱. 10²⁶과 10²⁵ 사이', post: '/e-6-프론티어의-문턱/' },
      { label: '9장', title: '어기면 어떻게 되는가. 3천만원 vs 매출 7%', post: '/e-7-3천만원-vs-매출-7-그리고-일정의-역설-feat-e-시리즈를-마치며/' },
    ],
  },
  {
    part: '3부. 사고 이후: 책임과 감시',
    items: [
      { label: '10장', title: 'AI가 잘못 판단했을 때 누가 책임지는가', post: '/c-3-1-ai가-잘못-판단했을-때-누가-책임지는가/' },
      { label: '11장', title: '두 가지 규제 방식', desc: '고위험 AI는 제품처럼 시장에서 붙잡고, 범용 AI 모델은 만든 회사를 직접 지켜본다.', slug: '11-two-ways-to-regulate' },
      { label: '12장', title: '누가 감시하는가. AI Office와 과기정통부', post: '/b-4-ai-office는-왜-별도로-만들었나-feat-b-시리즈를-마치며/' },
    ],
  },
  {
    part: '4부. 기업의 눈: 규제를 사업으로 번역하기',
    items: [
      { label: '13장', title: '우리 서비스는 어느 칸에 들어가는가', desc: 'EU 다섯 관문과 우리나라 네 관문에서 어디에, 어느 등급으로 걸리는지 따라가는 분류 순서도.', slug: '13-which-category-is-my-service' },
      { label: '14장', title: '두 법을 동시에 맞추는 최소 공통 작업', desc: '중복을 줄이는 순서. 무엇을 먼저 하면 나머지가 따라오는가.', slug: '14-minimum-common-compliance' },
      { label: '15장', title: '정책 환경을 읽는 법', desc: '지켜볼 곳의 목록과, 아직 나오지 않은 것들의 대기 목록.', slug: '15-reading-policy-signals' },
      { label: '16장', title: '규제를 사업 기회로', desc: '조달·표준·인증 시장. 비용이 아니라 진입장벽으로 읽을 때 보이는 것들.', slug: '16-regulation-as-opportunity' },
    ],
  },
  {
    part: '부록',
    items: [
      { label: '부록 A', title: '인공지능기본법·EU AI Act 조문 대응표', desc: '두 법의 조문을 주제별로 나란히 놓은 색인.', slug: 'a-article-mapping-table' },
      { label: '부록 B', title: '시행 일정 캘린더 2026~2030', desc: '날짜별로 무엇이 시작되고 끝나는지 정리한 표.', slug: 'b-timeline-2026-2030' },
      { label: '부록 C', title: '용어 사전', desc: '두 법을 읽을 때 나오는 용어 풀이.', slug: 'c-glossary' },
    ],
  },
];
