/* 경주 숙소 데이터
 * 수집(2026-11-28): 여기어때(평점 10점 만점·리뷰 수·2026-12-09(수) 1박 2인 최저가), 아고다 경주 도시 페이지,
 *   구글 지도(평점 5점 만점·리뷰 수), 카카오맵(평점·길찾기 랭킹), 에어비앤비 경주시 검색 결과, 삼삼엠투 경주시 검색 결과.
 * 네이버·NOL(구 야놀자)은 조사 환경에서 직접 수집하지 못해 검색 링크만 제공합니다.
 * ref = 여기어때 2026-12-09(수) 1박 2인 최저가(원). 비수기 평일 특가라 주말·성수기에는 2~3배가 됩니다.
 * r = { yg:여기어때, ag:아고다, g:구글, k:카카오맵, ab:에어비앤비 } 각 [평점, 리뷰 수]
 */
window.GJ = window.GJ || {};

GJ.stays = {
  updated: '2026-11-28',
  refNote: '가격은 2026년 12월 9일(수) 1박·2인 기준 여기어때 최저가입니다. 에어비앤비는 12월 초 평일 1박 총액입니다. 주말·벚꽃철·여름 성수기에는 크게 오릅니다.',
  // 아고다 스캐너 버튼이 열 주소. 사용 중인 스캐너(가격 비교·제휴) 링크가 있으면 여기에 넣으세요.
  agodaScannerUrl: 'https://www.agoda.com/ko-kr/city/gyeongju-si-kr.html',
  types: [
    { id: 'hotel', label: '호텔·리조트·콘도', note: '보문관광단지에 5성급·리조트가 모여 있고, 시내 터미널 주변에 비즈니스호텔이 있습니다.' },
    { id: 'hanok', label: '한옥스테이·게스트하우스', note: '황리단길·첨성대 주변 한옥 독채와 게스트하우스. 걸어서 야경을 보기 좋습니다.' },
    { id: 'pension', label: '펜션·풀빌라', note: '보문 북쪽(북군동·천북)과 감포 바닷가에 스파펜션·풀빌라가 많습니다.' },
    { id: 'motel', label: '모텔', note: '시외·고속버스터미널(노서동) 주변에 밀집. 황리단길까지 걸어서 10분 안팎.' },
    { id: 'camp', label: '캠핑·글램핑·카라반', note: '불국사 인근 글램핑·카라반과 감포 오류캠핑장, 토함산자연휴양림.' },
    { id: 'home', label: '독채·한옥 민박(에어비앤비)', note: '시내 주택가의 독채와 한옥. 인원이 많을수록 유리합니다.' },
    { id: 'month', label: '한달살기(단기임대)', note: '삼삼엠투는 1주 단위로 계약하며 최대 12주(이후 연장 신청)입니다.' }
  ],
  groups: [
    { id: 'couple', label: '커플' }, { id: 'friends', label: '친구' }, { id: 'family', label: '가족' }, { id: 'group', label: '단체' }
  ],
  tiers: [
    { id: 'value', label: '가성비', range: '평일 1박 9만 원 이하' },
    { id: 'mid', label: '중간', range: '평일 1박 9~18만 원' },
    { id: 'high', label: '하이엔드', range: '5성급·프리미엄 (주말 25만 원 이상)' }
  ],
  platforms: [
    { id: 'yg', name: '여기어때', scale: 10, url: 'https://www.yeogi.com/domestic-accommodations?keyword=%EA%B2%BD%EC%A3%BC', q: 'https://www.yeogi.com/domestic-accommodations?keyword=' },
    { id: 'ag', name: '아고다', scale: 10, url: 'https://www.agoda.com/ko-kr/city/gyeongju-si-kr.html', q: 'https://www.agoda.com/ko-kr/search?textToSearch=' },
    { id: 'g', name: '구글', scale: 5, url: 'https://www.google.com/travel/search?q=%EA%B2%BD%EC%A3%BC%20%ED%98%B8%ED%85%94', q: 'https://www.google.com/travel/search?q=' },
    { id: 'k', name: '카카오맵', scale: 5, url: 'https://map.kakao.com/?q=%EA%B2%BD%EC%A3%BC%20%EC%88%99%EC%86%8C', q: 'https://map.kakao.com/?q=' },
    { id: 'ab', name: '에어비앤비', scale: 5, url: 'https://www.airbnb.co.kr/s/%EA%B2%BD%EC%A3%BC%EC%8B%9C/homes', q: '' },
    { id: 'nv', name: '네이버', scale: 5, url: 'https://map.naver.com/p/search/%EA%B2%BD%EC%A3%BC%20%EC%88%99%EC%86%8C', q: 'https://map.naver.com/p/search/', linkOnly: true },
    { id: 'nol', name: 'NOL(구 야놀자)', scale: 5, url: 'https://www.yanolja.com/', q: '', linkOnly: true },
    { id: 'm33', name: '삼삼엠투', scale: 5, url: 'https://web.33m2.co.kr/guest/room?keyword=%EA%B2%BD%EC%A3%BC%EC%8B%9C', q: '', listOnly: true }
  ],
  items: [
    /* ── 호텔·리조트 ── */
    { id: 'hilton', name: '힐튼 경주', type: 'hotel', cls: '5성급', area: '보문관광단지', lat: 35.8407, lng: 129.2859, ref: 139500, tier: 'high', groups: ['couple', 'family'], r: { yg: [9.5, 10601], g: [4.3, 4818], k: [3.7, 176] }, feat: '보문호 바로 옆 5성급 호텔. 우양미술관이 붙어 있습니다.', pros: ['여기어때 리뷰 1만 건 이상에 9.5점', '보문호 산책로와 바로 연결', '경주월드 차로 5분'], parking: '호텔 부설 주차장' },
    { id: 'lahan', name: '라한셀렉트 경주', type: 'hotel', cls: '5성급', area: '보문관광단지', lat: 35.8503, lng: 129.2770, ref: 143220, tier: 'high', groups: ['couple', 'family'], r: { yg: [9.4, 3062], g: [4.3, 4259], k: [3.8, 250] }, feat: '보문호 전망 5성급. 키즈 시설과 서점·카페가 있어 호캉스형.', pros: ['카카오맵 경주 숙소 길찾기 2위', '키즈카페(원더랜드) 운영', '호수 전망 객실'], parking: '호텔 부설 주차장' },
    { id: 'sonocalm', name: '소노캄 경주', type: 'hotel', cls: '리조트', area: '보문관광단지', lat: 35.8462, lng: 129.2822, ref: 207000, tier: 'high', groups: ['family', 'couple'], r: { yg: [8.8, 910], g: [4.0, 5869], k: [3.4, 160] }, feat: '리뉴얼을 거쳐 소노캄으로 다시 문을 연 보문호 리조트.', pros: ['카카오맵 경주 숙소 길찾기 1위', '구글 리뷰 5,800건대', '보문호 산책로'], parking: '리조트 부설 주차장' },
    { id: 'denbasta', name: '경주 덴바스타 료칸', type: 'hotel', cls: '료칸형 가족호텔', area: '감포·전촌', lat: 35.7883, lng: 129.4908, ref: 234600, tier: 'high', groups: ['couple', 'family'], r: { yg: [9.5, 485] }, feat: '전촌솔밭해변 앞 료칸 콘셉트 숙소.', pros: ['여기어때 9.5점(485명)', '해변 도보 2분'], parking: '숙소 주차장' },
    { id: 'ije', name: '이제 경주', type: 'hotel', cls: '가족호텔', area: '불국사', lat: 35.7853, lng: 129.3250, ref: 216621, tier: 'high', groups: ['family', 'couple'], r: { yg: [9.5, 790] }, feat: '불국사 아래 가족호텔.', pros: ['여기어때 9.5점(790명)', '불국사·석굴암 동선에 최적'], parking: '숙소 주차장' },
    { id: 'tomonoya', name: '토모노야 호텔&료칸 경주', type: 'hotel', cls: '료칸형 가족호텔', area: '감포·오류', lat: 35.8193, lng: 129.5029, ref: 154230, tier: 'high', groups: ['couple'], r: { yg: [9.2, 944] }, feat: '오류고아라해변 앞 료칸 콘셉트 호텔.', pros: ['해변 차로 1분', '여기어때 9.2점(944명)'], parking: '숙소 주차장' },
    { id: 'commodore', name: '경주 코모도호텔', type: 'hotel', cls: '4성급', area: '보문관광단지', lat: 35.8443, lng: 129.2851, ref: 119000, tier: 'mid', groups: ['couple', 'family'], r: { yg: [9.0, 1494], g: [4.1, 2250] }, feat: '보문호를 내려다보는 4성급. 5성급보다 부담이 적습니다.', pros: ['여기어때 9.0점(1,494명)', '호수 전망', '평일 10만 원대 초반'], parking: '호텔 부설 주차장' },
    { id: 'thek', name: '더케이호텔 경주', type: 'hotel', cls: '4성급', area: '보문관광단지', lat: 35.8380, lng: 129.2915, ref: 152000, tier: 'mid', groups: ['family', 'group'], r: { yg: [8.7, 515], g: [3.9, 2581] }, feat: '경주월드·엑스포공원과 가까운 4성급. 반려견 동반 시설 "케렌시아"가 있습니다.', pros: ['2026 경주 반려견 페스티벌 개최지', '단체 행사 시설', '경주월드 차로 3분'], parking: '호텔 부설 주차장' },
    { id: 'hanwha', name: '한화리조트 경주 에톤', type: 'hotel', cls: '리조트·콘도', area: '보문관광단지', lat: 35.8596, lng: 129.2702, ref: 151000, tier: 'mid', groups: ['family', 'group'], r: { yg: [8.9, 641], g: [4.0, 3848], k: [3.7, 105] }, feat: '실내 워터파크 "뽀로로아쿠아빌리지"가 같은 단지에 있는 리조트.', pros: ['카카오맵 경주 숙소 길찾기 3위', '실내 워터파크', '대가족용 객실'], parking: '리조트 주차장(지하 포함)' },
    { id: 'kensington', name: '켄싱턴리조트 경주', type: 'hotel', cls: '리조트·콘도', area: '보문관광단지', lat: 35.8602, lng: 129.2685, ref: 128708, tier: 'mid', groups: ['family', 'group'], r: { yg: [7.7, 1690], g: [3.5, 4145] }, feat: '콘도형 리조트. 뷔페 식당(애슐리퀸즈)이 입점해 있습니다.', pros: ['구글 리뷰 4,100건대', '콘도형 객실'], parking: '리조트 주차장', caution: '시설이 오래됐다는 평이 있습니다(여기어때 7.7·구글 3.5).' },
    { id: 'gangdong', name: '강동리조트(구 블루원 리조트)', type: 'hotel', cls: '리조트·콘도', area: '보문 남쪽(천군동)', lat: 35.8288, lng: 129.2928, ref: null, tier: 'mid', groups: ['family', 'group'], r: { yg: [8.7, 554], g: [4.3, 1523], k: [3.8, 41] }, feat: '골프장과 여름 워터파크(강동워터파크)를 끼고 있는 콘도.', pros: ['구글 4.3(1,523건)', '여름 워터파크'], parking: '리조트 주차장' },
    { id: 'kolon', name: '경주 코오롱호텔', type: 'hotel', cls: '4성급', area: '불국사', lat: 35.7878, lng: 129.3217, ref: 106820, tier: 'mid', groups: ['family', 'group'], r: { yg: [8.0, 668] }, feat: '불국사까지 걸어서 10분인 4성급.', pros: ['불국사 도보 10분', '평일 10만 원대'], parking: '호텔 부설 주차장' },
    { id: 'hwangnamgwan', name: '경주 황남관 한옥호텔', type: 'hotel', cls: '한옥호텔', area: '황리단길', lat: 35.8334, lng: 129.2099, ref: 121000, tier: 'mid', groups: ['couple', 'family', 'friends'], r: { yg: [8.5, 1168], g: [4.3, 939] }, feat: '황리단길 남쪽 끝의 한옥 호텔 단지.', pros: ['황리단길·대릉원 도보권', '여기어때 리뷰 1,168명', '마당 있는 한옥'], parking: '숙소 주차장(협소할 수 있음)' },
    { id: 'gg', name: '경주 지지호텔', type: 'hotel', cls: '3성급', area: '터미널·시내', lat: 35.8389, lng: 129.2044, ref: 108000, tier: 'mid', groups: ['couple', 'friends'], r: { yg: [9.1, 549], g: [4.1, 599] }, feat: '고속버스터미널에서 걸어서 2분인 3성급.', pros: ['터미널 도보 2분', '황리단길 도보 10분'], parking: '호텔 주차장' },
    { id: 'libertine', name: '경주 리버틴 호텔', type: 'hotel', cls: '비즈니스호텔', area: '터미널·시내', lat: 35.8404, lng: 129.2027, ref: 128000, tier: 'mid', groups: ['couple'], r: { yg: [9.7, 412], g: [4.5, 204] }, feat: '시외버스터미널 바로 옆 신축급 호텔.', pros: ['여기어때 9.7·구글 4.5', '뚜벅이 여행에 편함'], parking: '호텔 주차장' },
    { id: 'sillaboutique', name: '신라부티크호텔 프리미엄', type: 'hotel', cls: '관광호텔', area: '터미널·시내', lat: 35.8417, lng: 129.2019, ref: 100000, tier: 'mid', groups: ['couple'], r: { yg: [9.1, 736], g: [4.3, 197] }, feat: '터미널 뒤편의 부티크 호텔.', pros: ['여기어때 9.1점(736명)', '평일 10만 원'], parking: '호텔 주차장' },
    { id: 'aventa', name: '경주 아벤타 호텔', type: 'hotel', cls: '호텔', area: '시내', lat: null, lng: null, ref: null, tier: 'mid', groups: ['couple'], r: { ag: [9.0, 1752] }, feat: '아고다 경주 추천 목록에 오르는 시내 호텔.', pros: ['아고다 9.0점(1,752건)', '아고다 1박 평균 15만 원대'], parking: '예약 전 확인' },
    { id: 'm141', name: '141 미니호텔', type: 'hotel', cls: '미니호텔', area: '시내', lat: null, lng: null, ref: null, tier: 'mid', groups: ['couple', 'friends'], r: { ag: [9.1, 5442], g: [4.4, 383] }, feat: '아고다에서 리뷰가 가장 많은 경주 시내 미니호텔.', pros: ['아고다 9.1점(5,442건)', '아고다 1박 평균 9만 원대'], parking: '예약 전 확인' },
    { id: 'sonobel', name: '소노벨 경주 감포', type: 'hotel', cls: '호텔', area: '감포·나정', lat: 35.7708, lng: 129.4930, ref: 70500, tier: 'value', groups: ['family', 'friends'], r: { yg: [9.1, 2374] }, feat: '나정고운모래해변 근처 바닷가 호텔.', pros: ['여기어때 9.1점(2,374명)', '평일 7만 원대', '문무대왕릉·주상절리 동선'], parking: '호텔 주차장' },
    { id: 'seongho', name: '성호리조트', type: 'hotel', cls: '리조트', area: '불국사 남쪽', lat: 35.7631, lng: 129.3090, ref: 59000, tier: 'value', groups: ['family', 'group'], r: { yg: [8.1, 2092], g: [3.8, 1041] }, feat: '불국사에서 차로 10분, 저렴한 콘도형 리조트.', pros: ['평일 5만 원대', '여기어때 리뷰 2,092명'], parking: '리조트 주차장', caution: '시설은 오래된 편입니다.' },
    { id: 'chestertons', name: '체스터톤스 경주', type: 'hotel', cls: '3성급', area: '용강동(북쪽)', lat: 35.8795, lng: 129.2249, ref: 70653, tier: 'value', groups: ['family', 'friends'], r: { yg: [9.0, 440] }, feat: '레지던스형 3성급 호텔.', pros: ['평일 7만 원대', '여기어때 9.0점'], parking: '호텔 주차장' },
    { id: 'stayplaido', name: '경주 스테이플레도', type: 'hotel', cls: '비즈니스호텔', area: '불국사', lat: 35.7838, lng: 129.3257, ref: 82155, tier: 'value', groups: ['couple', 'family'], r: { yg: [9.8, 417] }, feat: '불국사 차로 2분, 평점 높은 신축급 호텔.', pros: ['여기어때 9.8점(417명)', '평일 8만 원대'], parking: '호텔 주차장' },
    { id: 'blueboat', name: '블루보트 호스텔 경주', type: 'hanok', cls: '호스텔', area: '시내', lat: null, lng: null, ref: null, tier: 'value', groups: ['friends', 'group'], r: { ag: [9.1, 1260], g: [4.4, 145] }, feat: '시내 중심의 도미토리형 호스텔. 조식이 나옵니다.', pros: ['아고다 9.1점(1,260건)', '아고다 1박 평균 2만 원대', '혼자·친구 여행'], parking: '예약 전 확인' },

    /* ── 한옥스테이·게스트하우스 ── */
    { id: 'bonghwang', name: '경주 봉황맨션', type: 'hanok', cls: '게스트하우스', area: '봉황대·시내', lat: 35.8416, lng: 129.2121, ref: 75000, tier: 'value', groups: ['couple', 'friends'], r: { yg: [9.8, 490] }, feat: '봉황대 고분 옆 감성 게스트하우스.', pros: ['여기어때 9.8점(490명)', '황리단길 도보권'], parking: '예약 전 확인' },
    { id: 'hwarimjeong', name: '경주 화림정 한옥스테이', type: 'hanok', cls: '한옥스테이', area: '첨성대·쪽샘', lat: 35.8362, lng: 129.2201, ref: 99000, tier: 'mid', groups: ['couple', 'family'], r: { yg: [9.8, 443] }, feat: '첨성대 동쪽 한옥마을의 한옥스테이.', pros: ['여기어때 9.8점(443명)', '첨성대·동궁과 월지 도보'], parking: '예약 전 확인' },
    { id: 'dorandoran', name: '도란도란 한옥 게스트하우스', type: 'hanok', cls: '한옥 게스트하우스', area: '첨성대·쪽샘', lat: 35.8363, lng: 129.2191, ref: 90000, tier: 'mid', groups: ['friends', 'couple'], r: { yg: [9.8, 311], g: [4.7, 215] }, feat: '첨성대까지 걸어서 7분인 한옥 게스트하우스.', pros: ['여기어때 9.8·구글 4.7', '야경 산책 동선'], parking: '예약 전 확인' },
    { id: 'nadeul', name: '나들한옥 한옥스테이', type: 'hanok', cls: '한옥스테이', area: '첨성대·쪽샘', lat: 35.8361, lng: 129.2184, ref: 90100, tier: 'mid', groups: ['couple'], r: { yg: [9.8, 245], g: [4.6, 78] }, feat: '첨성대 인근 한옥스테이.', pros: ['여기어때 9.8점', '첨성대 도보 6분'], parking: '예약 전 확인' },
    { id: 'wiyeonjae', name: '위연재 한옥스테이', type: 'hanok', cls: '한옥스테이', area: '첨성대·쪽샘', lat: 35.8361, lng: 129.2180, ref: 110000, tier: 'mid', groups: ['couple'], r: { yg: [9.8, 146] }, feat: '첨성대 인근 한옥스테이.', pros: ['여기어때 9.8점', '첨성대 도보 6분'], parking: '예약 전 확인' },
    { id: 'sillagotaek', name: '경주 신라고택', type: 'hanok', cls: '한옥스테이', area: '황리단길', lat: 35.8358, lng: 129.2119, ref: 120000, tier: 'mid', groups: ['family', 'couple'], r: { yg: [9.3, 167], g: [4.4, 70] }, feat: '황리단길 안쪽의 한옥 숙소.', pros: ['황리단길 한복판', '여기어때 9.3점'], parking: '예약 전 확인' },
    { id: 'rakhuiwon', name: '락희원 한옥 민박', type: 'hanok', cls: '한옥 민박', area: '황남동', lat: 35.8344, lng: 129.2142, ref: 59000, tier: 'value', groups: ['couple', 'friends'], r: { yg: [9.6, 207], g: [4.3, 88] }, feat: '대릉원 남쪽의 저렴한 한옥 민박.', pros: ['평일 5만 원대 한옥', '여기어때 9.6점'], parking: '예약 전 확인' },
    { id: 'maison', name: '경주 메종 미니호텔', type: 'hanok', cls: '미니호텔', area: '터미널·시내', lat: 35.8406, lng: 129.2048, ref: 51040, tier: 'value', groups: ['couple'], r: { yg: [9.8, 299] }, feat: '터미널 근처 소형 숙소.', pros: ['여기어때 9.8점', '평일 5만 원대'], parking: '예약 전 확인' },
    { id: 'friend', name: '경주 게스트하우스 프랜드', type: 'hanok', cls: '게스트하우스', area: '시내', lat: 35.8440, lng: 129.2146, ref: 20000, tier: 'value', groups: ['friends'], r: { yg: [9.7, 178] }, feat: '1박 2만 원대 도미토리 게스트하우스.', pros: ['여기어때 9.7점', '혼자 여행'], parking: '예약 전 확인' },
    { id: 'dotori', name: '경주 도토리하우스', type: 'hanok', cls: '게스트하우스', area: '터미널·시내', lat: 35.8389, lng: 129.2040, ref: 28000, tier: 'value', groups: ['friends'], r: { yg: [9.7, 134] }, feat: '터미널 근처 저렴한 게스트하우스.', pros: ['평일 2만 원대', '여기어때 9.7점'], parking: '예약 전 확인' },
    { id: 'soi', name: '소이한옥', type: 'hanok', cls: '한옥스테이', area: '황리단길', lat: null, lng: null, ref: null, tier: 'mid', groups: ['couple'], r: { g: [4.9, 140] }, feat: '구글 평점이 높은 황리단길 인근 한옥스테이.', pros: ['구글 4.9(140건)'], parking: '예약 전 확인' },

    /* ── 펜션·풀빌라 ── */
    { id: 'artin', name: '경주 아트인티아라 스파펜션', type: 'pension', cls: '스파펜션', area: '보문 북쪽(북군동)', lat: 35.8595, lng: 129.2592, ref: 57375, tier: 'value', groups: ['couple'], r: { yg: [9.4, 1693] }, feat: '객실 스파가 있는 커플 펜션.', pros: ['여기어때 펜션 리뷰 1위(1,693명)', '평일 5만 원대', '보문단지 차로 10분'], parking: '펜션 주차장' },
    { id: 'epilogue', name: '경주 에필로그스파펜션', type: 'pension', cls: '스파펜션', area: '보문 북쪽(북군동)', lat: 35.8580, lng: 129.2581, ref: null, tier: 'value', groups: ['couple'], r: { yg: [9.8, 1575] }, feat: '객실 스파 펜션.', pros: ['여기어때 9.8점(1,575명)'], parking: '펜션 주차장' },
    { id: 'lavien', name: '경주 라비앙로즈 보문단지점', type: 'pension', cls: '감성 펜션', area: '보문 북쪽(북군동)', lat: 35.8596, lng: 129.2602, ref: 96600, tier: 'mid', groups: ['couple'], r: { yg: [10, 772] }, feat: '여기어때 평점 10점 만점의 감성 숙소.', pros: ['여기어때 10점(772명)', '경주월드 차로 9분'], parking: '펜션 주차장' },
    { id: 'finlandia', name: '경주 핀란디아 스파펜션', type: 'pension', cls: '스파펜션', area: '보문 북쪽(북군동)', lat: 35.8583, lng: 129.2576, ref: null, tier: 'value', groups: ['couple'], r: { yg: [9.8, 739] }, feat: '객실 스파 펜션.', pros: ['여기어때 9.8점(739명)'], parking: '펜션 주차장' },
    { id: 'liber', name: '경주 리베르풀빌라', type: 'pension', cls: '풀빌라', area: '불국사', lat: 35.7939, lng: 129.3089, ref: 83660, tier: 'value', groups: ['couple', 'family'], r: { yg: [9.7, 612] }, feat: '불국사 차로 6분, 객실 수영장 풀빌라.', pros: ['여기어때 9.7점(612명)', '평일 8만 원대'], parking: '펜션 주차장' },
    { id: 'naeuibom', name: '경주 나의봄풀빌라', type: 'pension', cls: '풀빌라', area: '천북', lat: 35.8702, lng: 129.2727, ref: 75000, tier: 'value', groups: ['couple', 'family'], r: { yg: [9.9, 513], g: [4.7, 56] }, feat: '보문 북쪽 천북의 풀빌라.', pros: ['여기어때 9.9·구글 4.7', '평일 7만 원대'], parking: '펜션 주차장' },
    { id: 'meomulda', name: '경주 머물다풀빌라', type: 'pension', cls: '풀빌라', area: '천북', lat: 35.8747, lng: 129.2742, ref: 82100, tier: 'value', groups: ['couple', 'family'], r: { yg: [9.6, 526], g: [4.6, 9] }, feat: '보문 북쪽 천북의 풀빌라.', pros: ['여기어때 9.6점(526명)'], parking: '펜션 주차장' },
    { id: 'labe', name: '경주 라베 풀빌라', type: 'pension', cls: '풀빌라', area: '감포·오류', lat: 35.8397, lng: 129.5179, ref: 82770, tier: 'value', groups: ['couple'], r: { yg: [10, 568] }, feat: '감포 바닷가 풀빌라. 여기어때 평점 10점.', pros: ['여기어때 10점(568명)', '오류고아라해변 차로 5분'], parking: '펜션 주차장' },
    { id: 'yes', name: '경주 예스풀빌라', type: 'pension', cls: '풀빌라', area: '감포·오류', lat: 35.8406, lng: 129.5174, ref: 80370, tier: 'value', groups: ['couple', 'family'], r: { yg: [9.7, 557] }, feat: '감포 바닷가 풀빌라.', pros: ['여기어때 9.7점(557명)'], parking: '펜션 주차장' },
    { id: 'pentascape', name: '경주 펜타스케이프 풀빌라', type: 'pension', cls: '풀빌라', area: '감포·오류', lat: 35.8400, lng: 129.5178, ref: 130660, tier: 'mid', groups: ['couple'], r: { yg: [9.8, 467] }, feat: '오션뷰 풀빌라.', pros: ['여기어때 9.8점(467명)', '바다 전망'], parking: '펜션 주차장' },
    { id: 'traje', name: '경주 트라제 오션뷰 풀빌라', type: 'pension', cls: '풀빌라', area: '감포·오류', lat: 35.8384, lng: 129.5195, ref: 159000, tier: 'mid', groups: ['couple', 'family'], r: { yg: [9.6, 391], g: [4.7, 9] }, feat: '오션뷰 풀빌라.', pros: ['여기어때 9.6점', '바다 전망'], parking: '펜션 주차장' },
    { id: 'maybreeze', name: '경주 메이브리즈풀빌라', type: 'pension', cls: '풀빌라', area: '천북', lat: 35.8928, lng: 129.2912, ref: 99000, tier: 'mid', groups: ['couple', 'family'], r: { yg: [9.6, 428], g: [4.4, 27] }, feat: '천북의 풀빌라.', pros: ['여기어때 9.6점(428명)'], parking: '펜션 주차장' },
    { id: 'castillo', name: '키즈풀빌라 까스띠요', type: 'pension', cls: '키즈풀빌라', area: '경주', lat: null, lng: null, ref: null, tier: 'mid', groups: ['family'], r: { g: [4.7, 30] }, feat: '아이 동반 가족용 키즈풀빌라.', pros: ['구글 4.7(30건)', '키즈 전용 시설'], parking: '펜션 주차장' },
    { id: 'eunsol', name: '경주 감포은솔 가족펜션', type: 'pension', cls: '가족펜션', area: '감포·전촌', lat: 35.7860, lng: 129.4897, ref: 45000, tier: 'value', groups: ['family', 'group'], r: { yg: [9.8, 359] }, feat: '전촌해수욕장 도보 5분의 가족 펜션.', pros: ['여기어때 9.8점', '평일 4만 원대', '해변 도보'], parking: '펜션 주차장' },
    { id: 'cabin', name: '경주 캐빈하우스', type: 'pension', cls: '펜션', area: '천북', lat: 35.8745, lng: 129.2708, ref: 45348, tier: 'value', groups: ['friends', 'couple'], r: { yg: [9.8, 566] }, feat: '평일 4만 원대 독립형 펜션.', pros: ['여기어때 9.8점(566명)'], parking: '펜션 주차장' },
    { id: 'seaview', name: '경주 sea뷰펜션', type: 'pension', cls: '펜션', area: '감포·오류', lat: 35.8360, lng: 129.5166, ref: 46060, tier: 'value', groups: ['friends', 'family'], r: { yg: [9.0, 619] }, feat: '오류고아라해변 근처 바다 전망 펜션.', pros: ['평일 4만 원대', '여기어때 리뷰 619명'], parking: '펜션 주차장' },

    /* ── 모텔 ── */
    { id: 'rose', name: '경주 로즈 황리단길점', type: 'motel', cls: '모텔', area: '터미널·시내', lat: 35.8410, lng: 129.2056, ref: 40000, tier: 'value', groups: ['couple', 'friends'], r: { yg: [9.2, 3076] }, feat: '여기어때 경주 모텔 중 리뷰가 가장 많습니다.', pros: ['리뷰 3,076명', '평일 4만 원', '황리단길 도보권'], parking: '모텔 주차장' },
    { id: 'icon', name: '경주 아이콘 터미널점', type: 'motel', cls: '모텔', area: '터미널·시내', lat: 35.8416, lng: 129.2032, ref: 44000, tier: 'value', groups: ['couple'], r: { yg: [9.5, 2560] }, feat: '터미널 옆 모텔.', pros: ['여기어때 9.5점(2,560명)', '평일 4만 원대'], parking: '모텔 주차장' },
    { id: 'series', name: '경주 호텔 시리즈', type: 'motel', cls: '모텔', area: '터미널·시내', lat: 35.8408, lng: 129.2023, ref: 49000, tier: 'value', groups: ['couple'], r: { yg: [9.8, 1163], g: [4.5, 13] }, feat: '터미널 근처, 평점이 가장 높은 축의 모텔.', pros: ['여기어때 9.8점(1,163명)'], parking: '모텔 주차장' },
    { id: 'browndot', name: '브라운도트 경주터미널점', type: 'motel', cls: '모텔', area: '터미널·시내', lat: 35.8421, lng: 129.2033, ref: 59000, tier: 'value', groups: ['couple', 'friends'], r: { yg: [9.6, 992], g: [4.4, 37] }, feat: '황리단길까지 걸어서 10분인 프랜차이즈 호텔형 모텔.', pros: ['여기어때 9.6점', '황리단길 도보 10분'], parking: '모텔 주차장' },
    { id: 'yeogibomun', name: 'HOTEL 여기어때 경주보문', type: 'motel', cls: '모텔', area: '보문관광단지', lat: 35.8409, lng: 129.2908, ref: 50000, tier: 'value', groups: ['couple', 'friends'], r: { yg: [9.1, 2669] }, feat: '보문단지 안에서 가장 저렴한 축.', pros: ['리뷰 2,669명', '경주월드 가까움', '평일 5만 원'], parking: '모텔 주차장' },
    { id: 'gajok', name: '경주 가족 미니호텔', type: 'motel', cls: '모텔', area: '충효동', lat: 35.8435, lng: 129.1816, ref: 45000, tier: 'value', groups: ['family', 'friends'], r: { yg: [9.7, 941] }, feat: '가족실이 있는 저렴한 미니호텔.', pros: ['여기어때 9.7점(941명)', '평일 4만 원대'], parking: '모텔 주차장' },

    /* ── 캠핑·글램핑·공공 ── */
    { id: 'oasis', name: '경주 오아시스 글램핑', type: 'camp', cls: '글램핑', area: '불국사', lat: 35.7909, lng: 129.3055, ref: 89000, tier: 'value', groups: ['family', 'friends'], r: { yg: [8.9, 517] }, feat: '불국사 차로 4분의 글램핑장.', pros: ['여기어때 캠핑 리뷰 1위(517명)', '장비 없이 캠핑'], parking: '사이트 옆 주차' },
    { id: 'yongcheon', name: '용천수카라반(애견 동반)', type: 'camp', cls: '카라반', area: '불국사', lat: 35.7860, lng: 129.3079, ref: 73400, tier: 'value', groups: ['family', 'couple'], r: { yg: [9.2, 249] }, feat: '반려견과 함께 묵는 카라반.', pros: ['애견 동반', '여기어때 9.2점'], parking: '사이트 옆 주차' },
    { id: 'campion', name: '경주 캠피언카라반', type: 'camp', cls: '카라반', area: '불국사', lat: 35.7885, lng: 129.3002, ref: 75294, tier: 'value', groups: ['family', 'friends'], r: { yg: [9.9, 241] }, feat: '평점 9.9의 카라반 캠핑장.', pros: ['여기어때 9.9점(241명)'], parking: '사이트 옆 주차' },
    { id: 'oryu', name: '오류캠핑장(경주시 공공)', type: 'camp', cls: '공공 카라반·야영장', area: '감포·오류', lat: 35.8211167, lng: 129.5086087, ref: 60000, tier: 'value', groups: ['family', 'group'], r: {}, feat: '오류고아라해변 솔밭의 공공 캠핑장. 6인용 카라반 28대.', pros: ['6인용 카라반 비수기 주중 6만 원~성수기 18만 원', '경주시민·장애인·국가유공자 20% 할인', 'TV·냉장고·취사도구·침구 구비'], parking: '캠핑장 주차장', official: true, note: '예약은 매월 1일 15:30에 다음 달 말까지 열립니다. 반려동물 불가. 문의 054-750-8600.' },
    { id: 'toham', name: '토함산자연휴양림(경주시 공공)', type: 'camp', cls: '공공 휴양림', area: '토함산', lat: 35.7619166, lng: 129.3654741, ref: 50000, tier: 'value', groups: ['family', 'group'], r: {}, feat: '토함산 동쪽 숲속의 집과 화랑관. 4인실부터 15인실까지.', pros: ['4인실 5만 원(비수기 주중)~15인실 27만 원(성수기·주말)', '야영 데크 25,000원', '풋살장·족구장'], parking: '휴양림 주차장', official: true, note: '숲나들e에서 매월 1일 09시에 다음 달 예약이 열립니다. 매월 둘째 화요일 휴무. 문의 054-750-8700.' },

    /* ── 에어비앤비 독채·한옥 ── */
    { id: 'ab-momoi', name: '모모이 황촌', type: 'home', cls: '독채(침실 3)', area: '황촌·시내', lat: null, lng: null, ref: 161000, tier: 'mid', groups: ['friends', 'family', 'group'], r: { ab: [4.91, 184] }, feat: '침실 3개 독채. 인원이 많을 때 1인당 부담이 낮습니다.', pros: ['후기 184개 4.91', '슈퍼호스트', '침실 3·욕실 2'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/1298462696133938876' },
    { id: 'ab-oreung', name: '오릉도원 작은채', type: 'home', cls: '한옥 독채(침실 2)', area: '오릉·황리단길 남쪽', lat: null, lng: null, ref: 220000, tier: 'high', groups: ['couple', 'family'], r: { ab: [4.94, 137] }, feat: '황리단길 인근의 고즈넉한 한옥 독채.', pros: ['후기 137개 4.94', '게스트 선호', '침실 2·욕실 2'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/893066869185069666' },
    { id: 'ab-forest', name: '경주 포레스트 펜션', type: 'home', cls: '펜션(야외 자쿠지)', area: '경주', lat: null, lng: null, ref: 110000, tier: 'mid', groups: ['couple', 'friends'], r: { ab: [4.89, 535] }, feat: '야외 자쿠지와 불멍이 되는 펜션.', pros: ['에어비앤비 후기 535개', '슈퍼호스트'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/685332122294739679' },
    { id: 'ab-bokcheung', name: '시내 신축 복층 독채(족욕·루프탑 바비큐)', type: 'home', cls: '복층 독채', area: '시내', lat: null, lng: null, ref: 110000, tier: 'mid', groups: ['couple', 'friends'], r: { ab: [4.97, 134] }, feat: '황리단길 도보권 복층 독채. 조식이 제공됩니다.', pros: ['후기 134개 4.97', '게스트 선호', '루프탑 바비큐'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/917606886051712749' },
    { id: 'ab-mandi', name: '만디stay', type: 'home', cls: '복층 독채 펜션', area: '경주', lat: null, lng: null, ref: 140000, tier: 'mid', groups: ['friends', 'family'], r: { ab: [4.96, 130] }, feat: '복층 독채, 개별 바비큐.', pros: ['후기 130개 4.96', '게스트 선호', '침대 3·욕실 2'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/1644225456225090693' },
    { id: 'ab-gotaek', name: '100년 고택 감성 숙소', type: 'home', cls: '고택 독채', area: '황리단길 인근', lat: null, lng: null, ref: 120000, tier: 'mid', groups: ['couple', 'friends'], r: { ab: [4.94, 107] }, feat: '100년 된 고택을 고친 숙소. 자쿠지 무료.', pros: ['후기 107개 4.94', '황리단길·첨성대 도보 15분', '무료 주차'], parking: '무료 주차(숙소 안내)', url: 'https://www.airbnb.co.kr/rooms/1193366253978795652' },
    { id: 'ab-soyojae', name: '소요재', type: 'home', cls: '독채', area: '경주', lat: null, lng: null, ref: 210000, tier: 'high', groups: ['couple'], r: { ab: [4.92, 78] }, feat: '조용히 쉬는 프리미엄 독채.', pros: ['후기 78개 4.92', '게스트 선호'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/1572975673324997988' },
    { id: 'ab-onsoraemi', name: '온소래미 독채 한옥스테이 B동', type: 'home', cls: '한옥 독채(자쿠지)', area: '경주', lat: null, lng: null, ref: 198000, tier: 'high', groups: ['couple'], r: { ab: [4.95, 40] }, feat: '온수 자쿠지가 있는 한옥 독채.', pros: ['후기 40개 4.95', '게스트 선호'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/1630362188835139581' },
    { id: 'ab-goyo', name: '영감스테이 GOYO', type: 'home', cls: '집(침실 2, 최대 3인)', area: '황리단길 인근', lat: null, lng: null, ref: 78000, tier: 'value', groups: ['friends', 'couple'], r: { ab: [5.0, 28] }, feat: '황리단길·월정교 도보 10분, 무료 주차와 짐 보관.', pros: ['후기 28개 5.0', '게스트 선호', '1박 7만 원대'], parking: '무료 주차(숙소 안내)', url: 'https://www.airbnb.co.kr/rooms/1698507477572327053' },
    { id: 'ab-21', name: '빔프로젝터 방(터미널·중앙시장 인근)', type: 'home', cls: '방', area: '터미널·시내', lat: null, lng: null, ref: 52000, tier: 'value', groups: ['couple', 'friends'], r: { ab: [4.88, 50] }, feat: '황리단길 도보 10분, 빔프로젝터가 있는 저렴한 방.', pros: ['1박 5만 원대', '후기 50개 4.88', '슈퍼호스트'], parking: '예약 전 확인', url: 'https://www.airbnb.co.kr/rooms/1450551784273268570' }
  ],

  // 플랫폼별 랭킹 (2026-11-28 조회 스냅샷)
  ranks: {
    yg: {
      basis: '여기어때 "리뷰 많은 순" (경주, 숙소 유형별)',
      lists: [
        { label: '호텔·리조트', rows: [['힐튼 경주', '9.5', '10,601'], ['라한셀렉트 경주', '9.4', '3,062'], ['소노벨 경주 감포', '9.1', '2,374'], ['성호리조트', '8.1', '2,092'], ['켄싱턴리조트 경주', '7.7', '1,690'], ['경주 코모도호텔', '9.0', '1,494'], ['경주 황남관 한옥호텔', '8.5', '1,168'], ['토모노야 호텔&료칸 경주', '9.2', '944'], ['소노캄 경주', '8.8', '910'], ['이제 경주', '9.5', '790']] },
        { label: '펜션·풀빌라', rows: [['경주 아트인티아라 스파펜션', '9.4', '1,693'], ['경주 에필로그스파펜션', '9.8', '1,575'], ['경주 라비앙로즈 보문단지점', '10', '772'], ['경주 핀란디아 스파펜션', '9.8', '739'], ['경주 늘시원 오션뷰 펜션', '8.8', '632'], ['경주 sea뷰펜션', '9.0', '619'], ['경주 리베르풀빌라', '9.7', '612'], ['경주 라베 풀빌라', '10', '568'], ['경주 캐빈하우스', '9.8', '566'], ['경주 라팡시옹펜션', '9.4', '560']] },
        { label: '모텔', rows: [['경주 로즈 황리단길점', '9.2', '3,076'], ['HOTEL 여기어때 경주보문', '9.1', '2,669'], ['경주 아이콘 터미널점', '9.5', '2,560'], ['경주 마도카', '9.1', '1,170'], ['경주 호텔 시리즈', '9.8', '1,163'], ['브라운도트 경주터미널점', '9.6', '992'], ['경주 아루 미니호텔', '9.2', '976'], ['경주 호텔 아델', '9.6', '957'], ['경주 H Avenue 황리단길점', '9.5', '956'], ['경주 가족 미니호텔', '9.7', '941']] },
        { label: '게스트하우스·한옥', rows: [['경주 봉황맨션', '9.8', '490'], ['경주 화림정 한옥스테이', '9.8', '443'], ['도란도란 한옥 게스트하우스', '9.8', '311'], ['경주 메종 미니호텔', '9.8', '299'], ['경주 행복 한옥마을 셔블', '8.6', '260'], ['나들한옥 한옥스테이', '9.8', '245'], ['경주 한옥 수호정', '9.6', '217'], ['락희원 한옥 민박', '9.6', '207'], ['경주 게스트하우스 프랜드', '9.7', '178'], ['경주 앨리 게스트하우스', '9.8', '173']] },
        { label: '캠핑·글램핑', rows: [['경주 오아시스 글램핑', '8.9', '517'], ['용천수카라반(애견 동반)', '9.2', '249'], ['경주 캠피언카라반', '9.9', '241'], ['경주 뷰델카라반펜션', '9.5', '218'], ['경주힐링캠프 글램핑 펜션', '9.5', '171']] }
      ]
    },
    ag: {
      basis: '아고다 경주 도시 페이지 "아고다 추천" 순',
      lists: [{ label: '아고다 추천', rows: [['브림 스테이 게스트하우스', '9.3', '38'], ['블루보트 호스텔 경주', '9.1', '1,260'], ['경주 아벤타 호텔', '9.0', '1,752'], ['브라운도트 경주보문점', '8.7', '1,171'], ['경주 경주장', '8.2', '352'], ['경주 체크인 불국', '8.2', '139'], ['141 미니호텔', '9.1', '5,442'], ['경주 H 에비뉴 시청점', '8.6', '314'], ['경주 읍성 STAY', '6.8', '224']] }]
    },
    g: {
      basis: '구글 지도 검색 결과 중 리뷰 수 많은 순',
      lists: [
        { label: '호텔·리조트', rows: [['소노캄 경주', '4.0', '5,869'], ['힐튼 경주', '4.3', '4,818'], ['라한셀렉트 경주', '4.3', '4,259'], ['켄싱턴리조트 경주', '3.5', '4,145'], ['한화리조트 경주', '4.0', '3,848'], ['더케이호텔 경주', '3.9', '2,581'], ['코모도호텔 경주', '4.1', '2,250'], ['강동리조트', '4.3', '1,523'], ['성호리조트', '3.8', '1,041'], ['황남관 한옥체험마을', '4.3', '939']] },
        { label: '한옥·게스트하우스', rows: [['한옥인', '4.7', '251'], ['도란도란 게스트하우스', '4.7', '215'], ['소이한옥', '4.9', '140'], ['소설재', '4.3', '128'], ['락희원', '4.3', '88'], ['나들한옥 한옥스테이', '4.6', '78'], ['신달하우스', '4.6', '64'], ['AHASTAY', '4.8', '56']] }
      ]
    },
    k: {
      basis: '카카오맵 경주시 숙소 길찾기 랭킹 (2026-11-28)',
      lists: [{ label: '길찾기 랭킹', rows: [['소노캄 경주', '3.4', '160'], ['라한셀렉트 경주', '3.8', '250'], ['한화리조트 경주 에톤', '3.7', '105'], ['강동리조트', '3.8', '41'], ['경주시티호텔', '4.6', '19'], ['힐튼 경주', '3.7', '176']] }]
    },
    ab: {
      basis: '에어비앤비 "경주시" 기본 검색 첫 화면 중 후기 수 많은 순 (게스트 선호·슈퍼호스트 숙소)',
      lists: [{ label: '후기 많은 순', rows: [['경주 포레스트 펜션', '4.89', '535'], ['모모이 황촌', '4.91', '184'], ['오릉도원 작은채', '4.94', '137'], ['시내 신축 복층 독채', '4.97', '134'], ['만디stay', '4.96', '130'], ['100년 고택 감성 숙소', '4.94', '107'], ['소요재', '4.92', '78'], ['경주 오늘', '4.95', '58'], ['빔프로젝터 방', '4.88', '50'], ['새벽경주풀빌라펜션', '4.98', '43']] }]
    },
    m33: {
      basis: '삼삼엠투 "경주시" 검색 결과 (1주 임대료+관리비)',
      monthly: [
        { area: '황성동', name: '아파트 방 1', week: 208000 }, { area: '황성동', name: '아파트 방 2', week: 248000 },
        { area: '성건동', name: '원룸(경주읍성 인근)', week: 210000 }, { area: '성건동', name: '아파트 방 2 (터미널 5분)', week: 360000 },
        { area: '황오동', name: '상가주택 방 2 (시내 중심)', week: 200000 }, { area: '충효동', name: '아파트 방 1', week: 250000 },
        { area: '충효동', name: '22평 아파트 방 2', week: 390000 }, { area: '동천동', name: '아파트 방 2', week: 330000 },
        { area: '건천읍(KTX 경주역 인근)', name: '신축 아파트 방 3', week: 350000 }, { area: '안강읍', name: '아파트 방 1', week: 212000 }
      ],
      note: '1주 19만~48만 원 선. 4주로 환산하면 약 76만~192만 원이며 보증금·퇴실 청소비가 따로 붙을 수 있습니다. 관광 동선은 황오동·성건동·황성동이 편하고, 건천읍은 KTX역에 가깝지만 시내에서 차로 20분입니다.'
    }
  }
};
