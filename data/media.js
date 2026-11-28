/* 방송·유튜브 출연 정보
 * verified: 영상 제목·설명 또는 방영 목록에서 상호를 직접 확인한 항목.
 * mentions: 카카오맵 장소 요약에 "○○ 언급"으로 표시된 방송명(방영 회차는 확인하지 못함).
 * 조사일 2026-11-28. 조회수는 조사 시점 유튜브 표기입니다.
 */
window.GJ = window.GJ || {};

GJ.media = {
  updated: '2026-11-28',
  byKid: {
    // 빼돌린뒷고기
    2006190067: [
      { show: '또간집 EP.33 경주 편', who: '풍자 · 스튜디오 수제', date: '2023-08-04', views: '362만', note: '경주 편 최종 "또간집"으로 선정', url: 'https://www.youtube.com/watch?v=LwaM731M_Yw' }
    ],
    // 박용자 경주 명동쫄면
    21474812: [
      { show: '백종원의 3대 천왕 46회 쫄면 편', who: 'SBS', date: '2016-07-16', views: '', note: '경주 유부쫄면으로 소개', url: 'https://www.youtube.com/watch?v=ohWKjDY_9VE' }
    ],
    // 남정부일기사식당
    11992908: [
      { show: '백종원의 3대 천왕 35회', who: 'SBS', date: '2016-04-30', views: '', note: '돼지고기·낙지 짬뽕으로 소개', url: 'https://www.youtube.com/watch?v=FIiQFNWhFnI' },
      { show: '또간집 EP.33 경주 편', who: '풍자 · 스튜디오 수제', date: '2023-08-04', views: '362만', note: '후보 식당으로 등장(방문 후기 기준)', url: 'https://www.youtube.com/watch?v=LwaM731M_Yw' }
    ],
    // 경주천년한우 보문점
    22079525: [
      { show: '쯔양 "경주 정육식당 털었습니다 · 소고기 3kg 먹방"', who: 'tzuyang쯔양', date: '2021-05-28', views: '392만', note: '경주천년한우 제작비 지원 영상. 촬영 지점은 영상에서 확인하세요.', url: 'https://www.youtube.com/watch?v=C1osQlfEwfo', sponsored: true }
    ],
    // 알찬참숯뒷고기
    22051589: [
      { show: '토요일은 밥이 좋아 EP.127 경주 뒷고기 편', who: 'E채널 · 히밥 출연', date: '2024-06-29', views: '3.7만', note: '카카오맵 장소 요약에 이 방송 언급. 영상 제목에는 상호가 나오지 않습니다.', url: 'https://www.youtube.com/watch?v=cCqTiL8oRyE', unconfirmed: true }
    ]
  },
  // 카카오맵 장소 요약에 표시된 방송 언급
  mentions: {
    433901433: ['생활의 달인'], 825009109: ['생활의 달인'], 11807645: ['생활의 달인'], 25632984: ['생활의 달인'],
    1710719597: ['2TV 생생정보'], 1354847830: ['2TV 생생정보'], 9055130: ['2TV 생생정보'], 23012857: ['생생정보통'],
    1012514158: ['나 혼자 산다'], 11892180: ['나 혼자 산다'],
    1054251976: ['생방송 오늘저녁'], 8894721: ['생방송 오늘저녁'],
    15376998: ['식객 허영만의 백반기행'], 613988721: ['토요일은 밥이 좋아'], 1605081116: ['생방송 투데이']
  },
  // 분야 단위로 연결되는 영상
  byCategory: {
    'hw:snack': [
      { show: '쯔양밖정원 "경주 황리단길 원조 십원빵·대게 닭강정·컵물회·쫀드기"', who: '쯔양밖정원', date: '2025-08-10', views: '84만', note: '경북도·경북문화관광공사 제작 지원. 방문 점포명은 영상에서 확인하세요.', url: 'https://www.youtube.com/watch?v=RzvVSMkl8zw', sponsored: true }
    ],
    'hw:meal': [
      { show: '히밥 "황리단길 환상 정원뷰, 우대갈비찜 & 곱도리탕"', who: '대식좌의 밥상', date: '2025-10-06', views: '2.5만', note: '황리단길 한정식집 "포롱아밀"(첨성로81번길 27-4) 방문', url: 'https://www.youtube.com/watch?v=aCB9OV5GbIM' }
    ]
  },
  // 경주 먹방·방송 영상 모음 (식당을 특정하지 못한 편 포함)
  videos: [
    { show: '또간집 EP.33 경주 편', who: '풍자 · 스튜디오 수제', date: '2023-08-04', views: '362만', url: 'https://www.youtube.com/watch?v=LwaM731M_Yw' },
    { show: '쯔양 경주 정육식당 소고기 3kg', who: 'tzuyang쯔양', date: '2021-05-28', views: '392만', url: 'https://www.youtube.com/watch?v=C1osQlfEwfo' },
    { show: '쯔양밖정원 황리단길 길거리 음식', who: '쯔양밖정원', date: '2025-08-10', views: '84만', url: 'https://www.youtube.com/watch?v=RzvVSMkl8zw' },
    { show: '히밥 황리단길 우대갈비찜·곱도리탕', who: '대식좌의 밥상', date: '2025-10-06', views: '2.5만', url: 'https://www.youtube.com/watch?v=aCB9OV5GbIM' },
    { show: '토요일은 밥이 좋아 EP.100 경주 회덮밥', who: 'E채널 · 히밥 출연', date: '2023-12-02', views: '8만', url: 'https://www.youtube.com/watch?v=qDbu3OYScck' },
    { show: '토요일은 밥이 좋아 EP.100 경주 아귀 수육', who: 'E채널 · 히밥 출연', date: '2023-12-02', views: '1.8만', url: 'https://www.youtube.com/watch?v=1s4jwAvej70' },
    { show: '토요일은 밥이 좋아 EP.127 경주 순두부 짬뽕', who: 'E채널 · 히밥 출연', date: '2024-06-29', views: '2.9만', url: 'https://www.youtube.com/watch?v=kaAOMmHE5Xw' },
    { show: '토요일은 밥이 좋아 EP.35 경주 5천 원 쫄면', who: 'E채널 · 히밥 출연', date: '2022-08-29', views: '8.1만', url: 'https://www.youtube.com/watch?v=86xoctFCvmM' },
    { show: '전현무계획 경주 편 총집합', who: 'MBN', date: '2025-12-28', views: '10만', url: 'https://www.youtube.com/watch?v=JMOmbk9DvVY' },
    { show: '백종원의 3대 천왕 경주 쫄면 편', who: 'SBS', date: '2016-07-16', views: '', url: 'https://www.youtube.com/watch?v=ohWKjDY_9VE' },
    { show: '맛있는 녀석들 465회 경주 여행 특집', who: '코미디TV', date: '', views: '', url: 'https://www.youtube.com/watch?v=zqdUvZjohR8' },
    { show: '허영만의 백반기행 78회 경주 밥상(예고)', who: 'TV조선', date: '', views: '', url: 'https://www.youtube.com/watch?v=Kuh24diw7MQ' }
  ]
};
