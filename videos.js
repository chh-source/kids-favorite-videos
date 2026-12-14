/* 주제와 영상 목록
   - 새 주제를 추가하려면 TOPICS 배열에 { key, name, emoji, color, note, videos:[...] } 를 한 덩어리 추가하세요.
   - 영상 id = 유튜브 주소의 v= 뒤 11글자, t = 아이에게 보일 짧은 제목, ch = 채널 이름 */
window.TOPICS = [
  {key:'panda', name:'판다', emoji:'🐼', color:'#3f8f5a', note:'대나무 냠냠 먹방', videos:[
    {id:'GMYV5TlsPaw', t:'푸바오 대나무 냠냠 소리', ch:'에버랜드'},
    {id:'JRA4RORx3f0', t:'주먹밥이 대나무를 먹어요', ch:'에버랜드'},
    {id:'nSxiNwf-K-4', t:'러바오 대나무 먹방', ch:'뿌빠TV'},
    {id:'ct9tbt7Lpcc', t:'가만히 10분, 대나무 먹는 판다', ch:'EBS 다큐'},
    {id:'0AaT1sWFWEY', t:'아빠 닮은 푸바오 먹방', ch:'SBS 동물농장'},
    {id:'NP_Gsf74UwM', t:'뿌빠와 한글놀이: 판다', ch:'뿌빠TV'},
    {id:'T-txFsZCjds', t:'누워서 냠냠 러바오', ch:'GOOD SPORTS M'}
  ]},
  {key:'number', name:'숫자송', emoji:'🔢', color:'#e9762b', note:'하나 둘 셋 신나는 노래', videos:[
    {id:'G60TK5hZCdU', t:'숫자송 1, 2, 3', ch:'호기! 핑크퐁'},
    {id:'l4sSgUG_9iA', t:'1부터 10까지 숫자 놀이', ch:'호기! 핑크퐁'},
    {id:'MQGK6twBEOE', t:'하나 둘 셋 숫자 세기', ch:'핑크퐁 홈스쿨'},
    {id:'qySAraSZJqA', t:'열 꼬마 버스 숫자송', ch:'핑크퐁 홈스쿨'},
    {id:'KaJYEtKFEx4', t:'아기상어와 숫자 공부', ch:'핑크퐁'},
    {id:'kW8ezf8rX5I', t:'하나! 둘! 셋! 숫자송', ch:'캐리TV 송'}
  ]},
  {key:'tayo', name:'타요', emoji:'🚌', color:'#2f7fc1', note:'부릉부릉 타요 노래', videos:[
    {id:'FhBCf9t-yas', t:'타요 오프닝 노래', ch:'꼬마버스 타요'},
    {id:'UZPCKxKDzy0', t:'타요 3기 오프닝송', ch:'꼬마버스 타요'},
    {id:'Kv7J1T4Q2dk', t:'씽씽극장 오프닝', ch:'꼬마버스 타요'},
    {id:'6eoN056pxSI', t:'꼬마버스가 출발합니다', ch:'꼬마버스 타요'},
    {id:'L4kJytLNloQ', t:'사이좋게 지내요', ch:'꼬마버스 타요'},
    {id:'OM2JDQVNUmU', t:'꼬마자동차들의 운동회', ch:'뽀로로와 노래해요'},
    {id:'F9vnkRyb-5I', t:'빵을 구워요', ch:'뽀로로와 노래해요'}
  ]},
  {key:'katuri', name:'까투리', emoji:'🐣', color:'#b0763a', note:'엄마까투리와 아기 꺼병이들', videos:[
    {id:'YRxyORty_j4', t:'1화 엄마는 다 알아!', ch:'엄마까투리 (슈퍼윙스)'},
    {id:'n6U1kBSXYyI', t:'병아리네 놀러가요!', ch:'엄마 까투리'},
    {id:'U6x8FEnNTGQ', t:'소년과 꺼병이', ch:'엄마 까투리'},
    {id:'AB90fdC-GlA', t:'엄마가 웃어주면 (율동 동요)', ch:'엄마까투리 (슈퍼윙스)'},
    {id:'DcORB3lSMio', t:'팡팡이 (율동 동요)', ch:'엄마까투리 (슈퍼윙스)'},
    {id:'aFh7DkKr6t4', t:'똥똥똥 (율동 동요)', ch:'엄마까투리 (슈퍼윙스)'},
    {id:'YdiUtlhspWk', t:'아기별', ch:'엄마 까투리'},
    {id:'4CywxP9oVR4', t:'씨앗의 여행', ch:'엄마 까투리'}
  ]},
  {key:'santa', name:'산타', emoji:'🎅', color:'#c8423b', note:'산타 할아버지랑 친해지기 (노래 → 변신 → 실제 산타 순서)', videos:[
    {id:'8HZSx9qduK8', t:'산타 할아버지께 (노래)', ch:'뽀로로'},
    {id:'CvQA2F1nUEE', t:'오늘 밤에 산타 할아버지가 오신대!', ch:'EBS 키즈'},
    {id:'_qjJG_bCNlU', t:'꼬마 산타로 변신!', ch:'EBS 딩동댕유치원'},
    {id:'dk5SsdObSPQ', t:'산타가 된 번개타운 친구들', ch:'EBS 모여라 딩동댕'},
    {id:'DNCM1eEFDpo', t:'산타 옷을 입어요 (변신 과정)', ch:'Nathan Spies'},
    {id:'3E_IeZFsfAE', t:'산타 할아버지가 왔어요 (사실은 삼촌)', ch:'다나솔라'},
    {id:'kF6a7ShRc-U', t:'산타가 된 교장선생님', ch:'YTN'},
    {id:'o3PORF-X02s', t:'산타 할아버지의 깜짝 선물', ch:'무등일보'},
    {id:'KVgeFrEgT_4', t:'엘모가 산타를 만나요', ch:'세서미 스트리트'},
    {id:'vWyG9GI8Ilc', t:'엘모와 그로버, 산타에게 인사해요', ch:'세서미 스트리트'},
    {id:'RIJCyU5mx7o', t:'산타 할아버지가 책을 읽어줘요', ch:'Kids Storytime'},
    {id:'iINP0EW4J9w', t:'산타 할아버지와 이야기 시간', ch:'City of Orlando'}
  ]}
];
