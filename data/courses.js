/* 경주 여행 코스
 * 이 사이트의 장소 데이터(운영시간·요금·주차)를 바탕으로 동선을 짰습니다. 이동 시간은 승용차 기준 어림값입니다.
 * stop.ref = 다른 데이터의 id/kid (있으면 카드에서 해당 페이지로 연결)
 */
window.GJ = window.GJ || {};

GJ.courses = {
  updated: '2026-11-28',
  // 권역과 시내에서 차로 걸리는 시간(분). basics 첫 문장과 같은 값입니다. 이름은 번역 이름표에 있는 표기를 그대로 씁니다.
  zones: [
    { name: '시내', min: 0, spots: ['대릉원', '황리단길', '동궁과 월지'] },
    { name: '보문관광단지', min: 15, spots: ['경주월드', '경주 버드파크'] },
    { name: '불국사', min: 25, spots: ['석굴암', '신라역사과학관'] },
    { name: '동해안', min: 40, spots: ['문무대왕릉', '주상절리 전망대'] }
  ],
  basics: [
    '경주는 시내(대릉원·황리단길·동궁과 월지) → 보문단지(차로 15분) → 불국사(차로 25분) → 동해안(차로 40분)으로 권역이 나뉩니다. 하루에 한두 권역만 잡으세요.',
    '시내 권역은 걸어서 다닙니다. 차는 황리단길 공영주차장이나 쪽샘지구 임시공영주차장에 두세요.',
    '야경(동궁과 월지·월정교·첨성대)은 한 번에 묶어 해 질 무렵 시작합니다.',
    '식당 대부분이 15~17시에 쉽니다. 점심은 13시 30분 전에, 저녁은 17시 이후에.'
  ],
  plans: [
    {
      id: 'c1', nights: 1, label: '1박 2일', title: '처음 가는 경주의 핵심', who: '첫 방문 · 뚜벅이도 가능', budget: '2인 약 25~40만 원 (숙박 포함)',
      stay: '황리단길·터미널 주변 (한옥스테이 또는 모텔)',
      days: [
        { title: '1일차 · 시내 걷기와 야경', stops: [
          { t: '11:30', name: '황리단길 점심', ref: 'hw:meal', note: '13시 30분 전에 들어가야 대기가 짧습니다.' },
          { t: '13:30', name: '대릉원·천마총', ref: 'daereungwon', note: '목련나무 포토존 → 천마총 내부(3,000원).' },
          { t: '15:00', name: '황리단길 카페·소품샵', ref: 'hw:cafe', note: '식당 브레이크타임에 카페로.' },
          { t: '16:30', name: '첨성대·계림', ref: 'cheomseongdae', note: '걸어서 10분. 비단벌레전동차는 17:10이 마지막.' },
          { t: '17:30', name: '교촌마을 → 월정교', ref: 'woljeonggyo', note: '해 질 무렵 징검다리에서 반영 사진.' },
          { t: '18:30', name: '저녁', ref: 'hw:meal', note: '교촌·황리단길 남쪽.' },
          { t: '20:00', name: '동궁과 월지 야경', ref: 'donggung', note: '입장 마감 21:30. 월정교에서 걸어서 15분.' }
        ] },
        { title: '2일차 · 불국사와 박물관', stops: [
          { t: '08:30', name: '경주원조콩국 아침', ref: 9959009, note: '9시 오픈. 따뜻한 콩국.' },
          { t: '09:30', name: '불국사', ref: 'bulguksa', note: '시내에서 차로 25분. 입장 무료, 주차 1,000원.' },
          { t: '11:30', name: '석굴암', ref: 'seokguram', note: '불국사에서 차로 15분. 주차 2,000원.' },
          { t: '13:00', name: '불국사 인근 점심', ref: 1593013454, note: '송정원순두부(점심 영업만).' },
          { t: '14:30', name: '국립경주박물관', ref: 'museum', note: '무료. 금관과 성덕대왕신종.' },
          { t: '16:30', name: '황남빵·찰보리빵 사서 귀가', ref: 26519092, note: '황남빵 본점 전용 주차장.' }
        ] }
      ]
    },
    {
      id: 'c2', nights: 2, label: '2박 3일', title: '시내 + 불국사 + 보문', who: '커플·가족에게 가장 무난', budget: '2인 약 45~80만 원',
      stay: '1박은 황리단길 한옥, 1박은 보문단지 호텔',
      days: [
        { title: '1일차 · 대릉원과 황리단길', stops: [
          { t: '12:00', name: '황리단길 점심', ref: 'hw:meal', note: '' },
          { t: '13:30', name: '대릉원·천마총', ref: 'daereungwon', note: '' },
          { t: '15:00', name: '한복 대여 후 첨성대·교촌마을', ref: 'hw:hanbok', note: '2시간권이면 충분합니다.' },
          { t: '17:30', name: '월정교', ref: 'woljeonggyo', note: '' },
          { t: '18:30', name: '저녁 → 동궁과 월지 야경', ref: 'donggung', note: '' },
          { t: '21:00', name: '황리단길 이자카야·바', ref: 'hw:bar', note: '숙소가 걸어갈 거리일 때.' }
        ] },
        { title: '2일차 · 불국사와 남산 자락', stops: [
          { t: '09:00', name: '불국사 → 석굴암', ref: 'bulguksa', note: '오전에 끝내야 주차가 편합니다.' },
          { t: '12:30', name: '점심', ref: 1593013454, note: '불국사 인근 순두부 또는 한옥 비스트로.' },
          { t: '14:00', name: '경북천년숲정원', ref: 'forestgarden', note: '무료. 외나무다리 포토존. 16시 마감.' },
          { t: '15:30', name: '국립경주박물관', ref: 'museum', note: '' },
          { t: '18:00', name: '보문단지 체크인·저녁', ref: 878135740, note: '북군동 순두부·갈비탕 골목.' },
          { t: '20:00', name: '보문호 밤 산책', ref: 'bomun', note: '' }
        ] },
        { title: '3일차 · 보문 반나절', stops: [
          { t: '10:00', name: '경주월드 또는 동궁원·버드파크', ref: 'birdpark', note: '아이가 있으면 버드파크, 스릴이면 경주월드.' },
          { t: '13:00', name: '점심', ref: 10341223, note: '맷돌순두부·조돌칼국수.' },
          { t: '14:30', name: '황룡사지·분황사 → 귀가', ref: 'hwangnyongsa', note: '시내로 돌아오는 길목.' }
        ] }
      ]
    },
    {
      id: 'c3', nights: 3, label: '3박 4일', title: '동해안까지 넓히기', who: '여유 있는 일정 · 사진 좋아하는 분', budget: '2인 약 70~120만 원',
      stay: '시내 2박 + 감포 바닷가 1박 (풀빌라·료칸형 숙소)',
      days: [
        { title: '1일차 · 시내 핵심', stops: [
          { t: '12:00', name: '황리단길 점심', ref: 'hw:meal', note: '' },
          { t: '13:30', name: '대릉원 → 첨성대', ref: 'daereungwon', note: '' },
          { t: '16:00', name: '금관총·신라고분정보센터', ref: 'geumgwanchong', note: '실내. 18시 마감.' },
          { t: '18:00', name: '저녁 → 월정교 → 동궁과 월지', ref: 'donggung', note: '' }
        ] },
        { title: '2일차 · 불국사와 박물관', stops: [
          { t: '09:00', name: '불국사 → 석굴암', ref: 'bulguksa', note: '' },
          { t: '13:00', name: '점심', ref: 1593013454, note: '' },
          { t: '14:30', name: '국립경주박물관', ref: 'museum', note: '' },
          { t: '17:00', name: '황리단길 저녁·소품샵', ref: 'hw:shop', note: '' }
        ] },
        { title: '3일차 · 남산 숲과 동해', stops: [
          { t: '08:30', name: '삼릉 소나무숲', ref: 'p-samneung', note: '이른 아침 안개 낀 숲.' },
          { t: '10:00', name: '용산회식당 회덮밥', ref: 13718224, note: '수~일 08:30~14:00. 재료 소진 시 마감.' },
          { t: '11:30', name: '경북천년숲정원·통일전', ref: 'forestgarden', note: '' },
          { t: '14:00', name: '문무대왕릉·해양역사관', ref: 'munmu', note: '시내에서 차로 40분.' },
          { t: '16:00', name: '주상절리 파도소리길', ref: 'jusangjeolli', note: '' },
          { t: '18:00', name: '감포 숙소 체크인·횟집', ref: 'songdaemal', note: '' }
        ] },
        { title: '4일차 · 일출과 보문', stops: [
          { t: '일출', name: '송대말등대 또는 문무대왕릉 일출', ref: 'p-songdaemal', note: '' },
          { t: '10:30', name: '보문단지 (경주월드·미술관·카페)', ref: 'bomun', note: '' },
          { t: '13:30', name: '점심 후 귀가', ref: 878135740, note: '' }
        ] }
      ]
    },
    {
      id: 'c4', nights: 4, label: '4박 5일', title: '경주를 천천히', who: '부모님 동반 · 재방문', budget: '2인 약 90~160만 원',
      stay: '시내 2박 + 보문 2박',
      days: [
        { title: '1일차 · 대릉원 권역', stops: [
          { t: '오후', name: '대릉원·천마총 → 황리단길', ref: 'daereungwon', note: '' },
          { t: '저녁', name: '첨성대 → 월정교 → 동궁과 월지', ref: 'donggung', note: '' }
        ] },
        { title: '2일차 · 불국사 권역', stops: [
          { t: '오전', name: '불국사 → 석굴암', ref: 'bulguksa', note: '' },
          { t: '오후', name: '신라역사과학관·추억의 달동네', ref: 'sillascience', note: '석굴암 구조 모형을 보고 나면 이해가 깊어집니다.' },
          { t: '저녁', name: '황리단길 저녁', ref: 'hw:meal', note: '' }
        ] },
        { title: '3일차 · 박물관과 절터', stops: [
          { t: '오전', name: '국립경주박물관', ref: 'museum', note: '2시간 이상.' },
          { t: '점심', name: '기와메밀막국수', ref: 725002926, note: '분황사 앞.' },
          { t: '오후', name: '황룡사역사문화관 → 분황사', ref: 'hwangnyongsa', note: '' },
          { t: '저녁', name: '보문 숙소 이동 · 보문호 산책', ref: 'bomun', note: '' }
        ] },
        { title: '4일차 · 보문과 양동마을', stops: [
          { t: '오전', name: '양동마을', ref: 'yangdong', note: '보문에서 차로 30분.' },
          { t: '오후', name: '경주APEC기념공원·솔거미술관', ref: 'apecpark', note: '밤에는 루미나이트.' },
          { t: '저녁', name: '화산 불고기단지 한우', ref: 15376998, note: '' }
        ] },
        { title: '5일차 · 동해 반나절', stops: [
          { t: '오전', name: '문무대왕릉 → 주상절리', ref: 'munmu', note: '' },
          { t: '점심', name: '감포항 → 귀가', ref: 'songdaemal', note: '' }
        ] }
      ]
    },
    {
      id: 'c30', nights: 30, label: '한 달 이상', title: '경주 한 달 살기', who: '워케이션 · 은퇴 부부 · 아이 방학', budget: '숙소 4주 약 76만~192만 원 (삼삼엠투 1주 19만~48만 원 기준) + 생활비',
      stay: '단기임대(삼삼엠투) 또는 에어비앤비 장기 할인',
      days: [
        { title: '어디에 살까', stops: [
          { t: '시내', name: '황오동·성건동', ref: 'st:month', note: '황리단길·중앙시장·터미널이 걸어갈 거리. 차 없이 살 수 있습니다.' },
          { t: '주거지', name: '황성동·동천동', ref: 'st:month', note: '아파트 매물이 많고 마트·황성공원이 가깝습니다. 1주 20만 원대.' },
          { t: '역 근처', name: '건천읍', ref: 'st:month', note: 'KTX역 옆 신축 아파트. 서울·부산을 자주 오갈 때.' }
        ] },
        { title: '1주차 · 관광객처럼', stops: [
          { t: '', name: '시내 → 불국사 → 보문 → 동해안', ref: 'c3', note: '3박 4일 코스를 일주일에 나눠 느긋하게.' }
        ] },
        { title: '2주차 · 걷기와 산', stops: [
          { t: '', name: '경주 남산 (삼릉~금오봉~용장골)', ref: 'p-samneung', note: '서남산주차장 2,000원. 반나절 산행.' },
          { t: '', name: '황성공원·금장대 아침 산책', ref: 'hwangseong', note: '' },
          { t: '', name: '보문호반길 7km', ref: 'bomun', note: '' }
        ] },
        { title: '3주차 · 현지인 식탁', stops: [
          { t: '', name: '성동시장·중앙시장 장보기', ref: 'pk:seongdong', note: '중앙시장 공영주차장은 매월 1·15일 무료.' },
          { t: '', name: '현지인 맛집 순례', ref: 'food:local', note: '뒷고기·밀면·콩국·회덮밥.' },
          { t: '', name: '카페 작업', ref: 'hw:cafe', note: '평일 오전 황리단길은 한산합니다.' }
        ] },
        { title: '4주차 · 근교', stops: [
          { t: '', name: '양동마을·운곡서원', ref: 'yangdong', note: '' },
          { t: '', name: '감포·양남 바다', ref: 'jusangjeolli', note: '' },
          { t: '', name: '달빛기행·야행 등 그달의 행사', ref: 'ev', note: '' }
        ] }
      ],
      tips: ['경주시에 전입 신고를 하면 사적지 9곳이 무료이고, 오류캠핑장은 20% 할인됩니다.', '삼삼엠투 계약은 최대 12주이며 이후 연장 신청을 합니다.', '시내버스 순환 노선(월정1·2·3, 10·11번)이 황리단길 공영주차장을 기점으로 주요 관광지를 돕니다.']
    }
  ]
};
