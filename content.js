/* 솔라하우스 숙소 가이드 — 5개 언어 */

const LANGS = [
  { id: "ko", label: "한국어", sub: "Korean", tab: "한국어" },
  { id: "en", label: "English", sub: "English", tab: "EN" },
  { id: "zh-CN", label: "简体中文", sub: "Simplified Chinese", tab: "简体" },
  { id: "zh-TW", label: "繁體中文", sub: "Traditional Chinese", tab: "繁體" },
  { id: "ja", label: "日本語", sub: "Japanese", tab: "日本語" }
];

const I18N = {
  ko: {
    ui: { skip:"콘텐츠로 건너뛰기", navWelcome:"소개",navFacilities:"시설",navArrival:"오시는 길",navFood:"맛집",navAttractions:"명소",navPractical:"안내",navManual:"사용 안내",navRules:"숙소 규칙", viewMap:"지도에서 보기",openMap:"지도 열기",viewPhoto:"사진 크게 보기",close:"닫기",allDetails:"모든 상세 정보 보기",collapseDetails:"접기",naver:"네이버 지도",google:"구글 지도",chooseFirst:"먼저 살펴볼 곳을 골라보세요" },
    hero: { eyebrow:"SOLA HOUSE 공식 숙소 가이드", title:"솔라하우스 · 고려대역 5분, 따뜻한 햇살이 머무는 서울 숙소", copy:"6호선 고려대역에서 도보 5분, 시내버스 정류장에서 1분. 침실 3개·거실·주방·욕실을 갖춘 따뜻한 우드톤 2층 전체(약 73㎡) 프라이빗 숙소입니다.", cta:"숙소 가이드 열기", place:"숙소 위치", helper:"다운로드 없이 바로 확인할 수 있습니다." },
    welcome: { eyebrow:"WELCOME TO SOLA HOUSE", title:"햇살처럼 따뜻하고, 집처럼 편안한 서울의 공간", body:"안녕하세요 😊 솔라하우스를 찾아주셔서 감사합니다. 따뜻한 우드톤 인테리어의 넓은 3베드룸 프라이빗 숙소에서 서울의 하루를 편안하게 쉬어가세요. 가족, 친구, 그룹 여행은 물론 고려대 방문·병원 동행·장기 숙박에도 잘 어울리는 공간입니다.", features:[["고려대역 도보 5분","지하철 6호선 고려대역에서 도보 약 5분. 이동이 편리합니다."],["버스 정류장 1분","시내버스 정류장이 숙소에서 약 1분 거리에 있습니다."],["고려대학교 도보 5분","고려대학교 안암 캠퍼스까지 걸어서 약 5분이면 도착합니다."],["2층 전체 단독 사용","약 73㎡, 2층 전체를 프라이빗하게 단독 사용합니다. 최대 8명까지 여유롭게 머물 수 있습니다."],["꼼꼼한 청소와 스팀 케어","매 숙박마다 기본 청소를 진행하고, 침구는 고온 스팀으로 위생 관리합니다."]], highlights:[["BEDROOMS","3개의 침실, 넉넉한 침대 구성","큰방은 퀸 침대 1개 + 슈퍼싱글 침대 1개, 나머지 방 2개는 각각 퀸 침대 1개가 있습니다. 거실과 식사 공간도 넉넉해 함께 머물기 좋습니다."],["CLEAN & CARE","365일 청결 관리","매 숙박 기본 청소와 침구 고온 스팀 위생 관리, 제습·공기청정 관리로 쾌적한 공간을 유지합니다."]], closing:"따뜻한 햇살이 머무는 솔라하우스에서 편안한 서울의 시간을 보내시길 바랍니다." },
    languages: { eyebrow:"SUPPORTED LANGUAGES", title:"원하시는 언어를 선택해 주세요", copy:"한국어, 영어, 중국어(간체·번체), 일본어로 안내합니다. 언어를 누르면 이 가이드의 모든 내용이 해당 언어로 바뀝니다.", note:"숙소 위치와 오시는 길은 아래 지도 링크에서 바로 확인하실 수 있습니다. 궁금한 점은 언제든 호스트에게 메시지 주세요." },
    facilities: { eyebrow:"SPACES & AMENITIES", title:"편안한 숙박을 위한 준비", copy:"각 공간(방) 기준으로 비품과 가구를 정리했습니다. 머무실 방과 공용 공간에 무엇이 있는지 항목을 눌러 확인해 주세요.", spaces:[["침실 1","큰방","퀸 1 + 슈퍼싱글 1"],["침실 2","침실","퀸 1"],["침실 3","침실","퀸 1"],["공용","거실·주방·욕실","식사공간, 주방, 욕실, 세탁"]], groups:[
      ["침실 1 (큰방)",["퀸 침대 1 + 슈퍼싱글 침대 1","옷장","접이식 러기지 랙 2개","전신 거울","에어컨","휴대용 스팀다리미","※ 각각의 침대를 따로 사용 시 인원 추가 예약이 필요합니다."]],
      ["침실 2",["퀸 침대 1","테이블","옷장 · 옷걸이","전신 거울","에어컨"]],
      ["침실 3",["퀸 침대 1","에어컨","간단한 수납/휴식 공간"]],
      ["거실 · 식사공간",["8인용 식탁","이동형 스마트 TV (OTT 개인 계정 사용 가능)","Wi-Fi · 멀티탭","에어컨","제습기 · 공기청정기","정수기 · 커피캡슐머신"]],
      ["주방",["가스레인지","전자레인지 · 전기포트","냉장고(냉동고 있음)","냄비 · 프라이팬","8인용 식기세트 & 컵·수저·포크","와인잔 & 오프너","기본 조미료 (소금, 설탕, 간장, 후추, 식용유)","간단한 조리 가능 (생선/튀김류 등 강한 냄새 음식은 삼가 주세요)"]],
      ["욕실 · 세탁",["세면대 · 샤워기 · 비데","샴푸 · 린스 · 바디워시 · 핸드워시 · 비누","수건 15매","칫솔·치약·바디타올 (일회용, 숙박일 인원 수에 맞춰 1회 제공)","두루마리 화장지","드럼세탁기 · 건조기","※ 염색/탈색 금지 (침구·수건·욕실 오염 시 비용 청구)"]],
      ["추가 비품 · 안전/안내",["추가 침구: 퀸 토퍼 1개 / 싱글 토퍼 2개","스탠드 스팀다리미","구급함 · 청소도구 · 모기 퇴치제","소화기 · 화재경보기","난방 · 온수(보일러)","중요: 보일러를 높게 설정하고 에어컨을 함께 사용하는 등 전기요금 과다 사용은 추가 요금이 발생할 수 있습니다. 적절하게 사용해 주세요."]]
    ], caution:"숙소는 2층(계단 이용)에 위치합니다. 예약 인원에 맞춰 침구가 준비되니 예약 인원을 정확히 확인해 주세요. 예약 인원 외 방문/숙박은 금지됩니다.", note:"필요한 물건이 보이지 않거나 사용법이 궁금하면 호스트에게 편하게 메시지 주세요." },
    gallery: { eyebrow:"PHOTO TOUR", title:"숙소 사진", copy:"침실과 거실, 주방, 욕실, 도면을 사진으로 먼저 살펴보세요.", hint:"사진을 누르면 크게 볼 수 있습니다." },
    arrival: {
      eyebrow: "GETTING TO SOLA HOUSE", title: "인천공항에서 솔라하우스까지", copy: "세 가지 방법 중 짐의 양과 도착 시간에 맞는 이동 수단을 선택하세요.",
      cards: [
        ["공항 철도","정확하고 편리한 방법","인천공항 1·2터미널역 → 공덕역에서 6호선 환승 → 고려대역 하차 → 5번 출구",[["요금","약 4,500원~5,500원"],["출구","고려대역 5번 출구"]]],
        ["공항버스 6102번","짐이 많을 때 편리","인천공항 제1여객터미널 1층 7A(7A-1) → 고려대역·숭례초교 하차 → 숙소까지 도보 이동",[["요금","18,000원"],["도보","정류장에서 약 15분"]]],
        ["공항 택시","가장 편리한 방법","인천공항 택시 승강장 → 서울 동대문구 제기로 19-10",[["요금","교통상황에 따라 상이"],["주소","서울 동대문구 제기로 19-10"]]]
      ],
      addressLabel: "SOLA HOUSE · LOCATION", addressKo: "서울 동대문구 제기로 19-10", addressEn: "19-10 Jegi-ro, Dongdaemun-gu, Seoul", },
    food: { eyebrow:"NEARBY FOOD & LOCAL PICKS", title:"고려대 근처 맛집 · 카페", copy:"고려대·제기동 근처에서 사랑받는 식당과 카페를 골라 담았습니다.", count:"18곳" },
    attractions: { eyebrow:"EXPLORE SEOUL", title:"서울 추천 명소", copy:"숙소 주변과 서울 곳곳의 명소를 모았습니다. 교통이 편리한 고려대역 6호선을 이용하면 주요 관광지로 쉽게 이동할 수 있습니다.", count:"18곳", note:"명소까지의 이동 시간은 교통 상황에 따라 달라질 수 있습니다." },
    practical: { eyebrow:"PRACTICAL INFORMATION", title:"편안한 숙박을 위한 안내", copy:"처음 오셔도 쉽게 이용할 수 있도록 필요한 정보를 모았습니다. 궁금한 점은 언제든 호스트에게 편하게 물어봐 주세요.", items:[
      { title:"긴급 상황 및 호스트 연락", intro:"안전이 가장 중요합니다. 응급 상황에서는 주저하지 말고 아래 번호로 연락하시고, 호스트에게도 메시지를 보내주세요.", list:[["119","화재 · 구급 · 응급 상황"],["112","경찰"],["숙소 주소","서울 동대문구 제기로 19-10"],["호스트 연락","예약 플랫폼을 통해 편하게 메시지 주세요."]], cta:"응급실: 고려대학교 안암병원" },
      { title:"숙소 주변 편의시설", grid:[["숙소 주변","CU · GS25 편의점 · 세븐일레븐 · 이마트24"],["고려대/제기동 인근","다이소 · 올리브영 · 약국 · 카페거리"],["주요 시설","고려대학교 안암병원 · 경동시장 · 서울약령시장 · 청량리시장 · 롯데백화점 청량리점"]] },
      { title:"주차 안내", parking:"숙소 내 주차는 불가합니다. 주변 유료주차장은 ‘모두의 주차장’ 앱 이용을 추천드립니다." }
    ]},
    manual: { eyebrow:"HOW TO USE", title:"기기 사용 안내", copy:"숙소에 있는 주요 기기의 기본 사용법입니다. 필요한 항목을 확인해 주세요.", floorplanEyebrow:"FLOOR PLAN", floorplanTitle:"숙소 도면", floorplanCopy:"침실 3개, 거실, 주방, 욕실 위치를 한눈에 확인할 수 있습니다. 사진을 눌러 크게 보세요.", floorplanAlt:"솔라하우스 도면", cards:[
      ["세탁기/건조기","세탁물 투입 후 세제함에 세제를 넣고 코스를 선택해 시작하세요. 사용 후 문을 살짝 열어 두면 냄새 예방에 도움이 됩니다."],
      ["에어컨/보일러","리모컨/온도조절기로 조절하세요. 보일러를 과도하게 높게 설정하거나 에어컨과 함께 과다 사용하면 추가 요금이 발생할 수 있습니다."],
      ["전자레인지/인덕션(가스레인지)","음식을 넣고 시간/화력을 조절해 사용하세요. 사용 후 전원을 확인해 주세요. 강한 냄새 음식(튀김/생선/고기/마라탕/청국장 등) 조리는 삼가주세요."],
      ["TV/OTT","이동형 스마트 TV의 전원을 켜고 원하는 OTT를 선택하세요. OTT는 개인 계정으로 로그인하고, 퇴실 시 로그아웃해 주세요."],
      ["정수기/커피캡슐머신","정수기는 필요량만 받아 사용해 주세요. 커피캡슐머신은 사용 후 캡슐/물받이를 정리해 주세요."]
    ]},
    rules: { eyebrow:"HOUSE RULES", title:"숙소 규칙 및 체크아웃", copy:"편안한 숙박을 위해 아래 내용을 확인해 주세요. 예약 완료 시 숙소 규칙에 동의한 것으로 간주됩니다.", checkinLabel:"체크인", checkin:"오후 4:00 (16:00)", checkoutLabel:"체크아웃", checkout:"오후 12:00 (정오)", wifiLabel:"Wi-Fi", wifi:"네트워크: SK_WiFiGIGAD2F8_2.4G / 비밀번호: DAV43@1958", rulesTitle:"지내실 때 주의사항", rules:[
      "실내 절대 금연입니다 (전자담배 포함). 위반 시 청소비 최소 30만원 청구 및 즉시 퇴실됩니다.",
      "반려동물은 동반할 수 없습니다.",
      "밤 9시 ~ 아침 8시까지 소음을 자제해 주세요. (민원 발생 시 환불 없이 퇴실 조치)",
      "예약 인원 외 방문/숙박은 금지됩니다. 위반 시 1인 2만원이 부과됩니다.",
      "파티·촬영·벽장식 부착 금지 (파손/훼손 시 추가 비용 청구).",
      "실내에서는 신발을 벗고 이용해 주세요. 욕실 슬리퍼는 욕실 내에서만 사용.",
      "이불/러그 위 음식 섭취·메이크업은 삼가고, 오염 시 즉시 닦아주세요. (이염 시 세탁/교체 비용 발생 가능)",
      "사용한 식기는 세척하고 쓰레기는 분리수거해 주세요.",
      "강한 냄새 음식(튀김/생선/고기/마라탕/청국장 등) 조리는 삼가주세요.",
      "화장실에는 휴지·물티슈·위생용품 등 모든 쓰레기를 휴지통에 버려주세요. (변기 막힘 시 수리비 청구)"
    ], checkoutTitle:"체크아웃 안내", checkoutSteps:[
      "사용하신 물건은 제자리에 정리해 주세요.",
      "쓰레기는 분리수거해 주세요. (일반/재활용/음식물)",
      "사용한 식기류는 세척해 주세요.",
      "에어컨, 난방, 조명, TV 등 전자제품은 꺼주세요.",
      "창문과 문을 확인하고 퇴실 시 문을 잠가 주세요.",
      "개인 물품(충전기, 세면도구 등)을 빠짐없이 확인해 주세요."
    ], emergencyTitle:"긴급 연락처", emergencyPolice:"경찰: 112", emergencyFire:"소방 · 응급: 119" },
    footer: { name:"SOLA HOUSE", copy:"고려대역 5분, 따뜻한 햇살이 머무는 서울의 프라이빗 하우스. 편안한 여행 되세요." }
  },  en: {
    ui:{skip:"Skip to content",navWelcome:"About",navFacilities:"Amenities",navArrival:"Getting Here",navFood:"Food",navAttractions:"Attractions",navPractical:"Info",navManual:"How to Use",navRules:"House Rules",viewMap:"View on map",openMap:"Open map",viewPhoto:"View photo",close:"Close",allDetails:"See all details",collapseDetails:"Show less",naver:"Naver Map",google:"Google Maps",chooseFirst:"Choose what you would like to explore first"},
    hero:{eyebrow:"OFFICIAL SOLA HOUSE GUEST GUIDE",title:"SOLA HOUSE · A warm Seoul stay 5 minutes from Korea University Station",copy:"A 5-minute walk from Korea University Station (Line 6) and 1 minute from a bus stop. A warm wood-tone private home on the entire 2nd floor (about 73㎡) with 3 bedrooms, living room, kitchen, and bathroom.",cta:"Open the guest guide",place:"Stay location",helper:"Everything you need, without a download."},
    welcome:{eyebrow:"WELCOME TO SOLA HOUSE",title:"Warm like sunlight, comfortable like home in Seoul",body:"Hello 😊 Thank you for choosing SOLA HOUSE. This spacious 3-bedroom private home with warm wood-tone interiors is perfect for relaxing in Seoul. Great for families, friends, group trips, Korea University visits, hospital stays, and longer stays.",features:[["5 min to Korea Univ. Station","About a 5-minute walk from Korea University Station (Line 6)."],["1 min to bus stop","A city bus stop is about a 1-minute walk away."],["5 min to Korea University","Korea University's Anam campus is about a 5-minute walk."],["Entire 2nd floor","Private use of the entire 2nd floor (about 73㎡). Comfortably fits up to 8 guests."],["Careful cleaning & steam care","We clean after every stay and sanitize bedding with high-temperature steam."]],highlights:[["BEDROOMS","3 bedrooms, generous bedding","Bedroom 1: 1 queen bed + 1 super single bed. Bedrooms 2 & 3: 1 queen bed each. A living/dining area makes group stays comfortable."],["CLEAN & CARE","365-day care","Basic cleaning every stay, high-temperature steam bedding care, plus dehumidifying and air-purifying management."]],closing:"We hope you enjoy a warm, comfortable stay at SOLA HOUSE."},
    languages:{eyebrow:"SUPPORTED LANGUAGES",title:"Choose your language",copy:"Available in Korean, English, Simplified Chinese, Traditional Chinese, and Japanese. Tap a language to switch the whole guide.",note:"Use the map links below for location and directions. Message the host anytime if you need help."},
    facilities:{eyebrow:"SPACES & AMENITIES",title:"Everything prepared for an easy stay",copy:"Items are organized by room/space so guests can quickly see what each room includes.",spaces:[["Bedroom 1","Main bedroom","1 queen + 1 super single"],["Bedroom 2","Bedroom","1 queen"],["Bedroom 3","Bedroom","1 queen"],["Shared","Living / Kitchen / Bath","Dining, kitchen, bathroom & laundry"]],groups:[
      ["Bedroom 1 (Main)",["1 queen bed + 1 super single bed","Wardrobe","2 folding luggage racks","Full-length mirror","Air conditioner","Handheld steam iron","* Using beds separately requires booking for the correct guest count."]],
      ["Bedroom 2",["1 queen bed","Table","Wardrobe / hangers","Full-length mirror","Air conditioner"]],
      ["Bedroom 3",["1 queen bed","Air conditioner","Simple storage/rest space"]],
      ["Living / Dining",["Dining table for up to 8","Mobile smart TV (use your own OTT account)","Wi-Fi & power strips","Air conditioner","Dehumidifier & air purifier","Water purifier & capsule coffee machine"]],
      ["Kitchen",["Gas stove","Microwave & electric kettle","Refrigerator (with freezer)","Pots & frying pan","Tableware set for 8, cups/spoons/forks","Wine glasses & opener","Basic seasonings (salt, sugar, soy sauce, pepper, cooking oil)","Simple cooking is OK. Please avoid strong-smelling foods (fried fish/meat, mala, cheonggukjang, etc.)."]],
      ["Bathroom / Laundry",["Sink, shower, bidet","Shampoo, conditioner, body wash, hand wash, soap","15 towels","Disposable toothbrush/toothpaste/body towel (provided once per guest count on check-in day)","Toilet paper rolls","Drum washer & dryer","* No hair dyeing/bleaching (damage/stains may incur charges)."]],
      ["Extra items / Safety & notes",["Extra bedding: 1 queen topper / 2 single toppers","Standing steam iron","First-aid kit, cleaning tools, mosquito repellent","Fire extinguisher, smoke detector","Heating & hot water (boiler)","Important: Excessive electricity use (e.g., very high boiler + AC together) may incur extra charges. Please use appropriately."]]
    ],caution:"The stay is on the 2nd floor (stairs). Bedding is prepared according to the booked number of guests. No unregistered visitors/extra guests.",note:"If you need anything or have questions, please message the host anytime."},
    gallery:{eyebrow:"PHOTO TOUR",title:"Photos of the stay",copy:"Preview the bedrooms, living room, kitchen, bathroom, and floor plan.",hint:"Tap a photo to enlarge it."},
    arrival:{ eyebrow:"GETTING TO SOLA HOUSE", title:"From Incheon Airport to SOLA HOUSE", copy:"Choose whichever route suits your luggage and arrival time best.", cards:[["Airport Railroad","Fast and reliable","Incheon Airport T1/T2 → transfer to Line 6 at Gongdeok → Korea University Station → Exit 5",[["Fare","Approx. KRW 4,500–5,500"],["Exit","Korea University Station Exit 5"]]],["Airport Bus 6102","Convenient with heavy luggage","Incheon Airport T1, 1F, stop 7A (7A-1) → Korea Univ. Station / Sungnyeo Elementary School → walk to the stay",[["Fare","KRW 18,000"],["Walk","About 15 min from the stop"]]],["Airport Taxi","The simplest option","Incheon Airport taxi stand → 19-10 Jegi-ro, Dongdaemun-gu, Seoul",[["Fare","Varies with traffic"],["Address","19-10 Jegi-ro, Dongdaemun-gu, Seoul"]]]], addressLabel:"SOLA HOUSE · LOCATION", addressKo:"서울 동대문구 제기로 19-10", addressEn:"19-10 Jegi-ro, Dongdaemun-gu, Seoul", },
    food:{eyebrow:"NEARBY FOOD & LOCAL PICKS",title:"Restaurants & cafés near Korea University",copy:"A selection of popular places around Korea University/Jegi-dong.",count:"18 PICKS"},
    attractions:{eyebrow:"EXPLORE SEOUL",title:"Recommended Seoul sights",copy:"Explore nearby spots and major Seoul attractions. Line 6 from Korea Univ. Station makes getting around easy.",count:"18 PLACES",note:"Travel times may vary depending on traffic."},
    practical:{eyebrow:"PRACTICAL INFORMATION",title:"A little guide for a comfortable stay",copy:"Essentials for an easy first visit. Message the host anytime.",items:[
      {title:"Emergency & host contact",intro:"In an emergency, call the number below and also message the host.",list:[["119","Fire / ambulance / medical emergency"],["112","Police"],["Stay address","19-10 Jegi-ro, Dongdaemun-gu, Seoul"],["Contact host","Message us through your booking platform."]],cta:"Emergency room: Korea University Anam Hospital"},
      {title:"Nearby essentials",grid:[["Around the stay","CU · GS25 · 7-Eleven · emart24 convenience stores"],["Near Korea Univ./Jegi-dong","Daiso · Olive Young · pharmacies · cafe street"],["Major nearby facilities","Korea Univ. Anam Hospital · Gyeongdong Market · Seoul Yangnyeong Market · Cheongnyangni Market · Lotte Dept. Store (Cheongnyangni)"]]},
      {title:"Parking",parking:"No parking at the stay. We recommend using a nearby paid parking lot (\"Modu's Parking\" app)."}
    ]},
    manual:{eyebrow:"HOW TO USE",title:"How to use the appliances",copy:"Basic instructions for the main appliances. Check the items you need below.",floorplanEyebrow:"FLOOR PLAN",floorplanTitle:"Floor plan",floorplanCopy:"See the 3 bedrooms, living room, kitchen, and bathroom at a glance. Tap to enlarge.",floorplanAlt:"SOLA HOUSE floor plan",cards:[
      ["Washer / Dryer","Load laundry, add detergent, select a cycle and start. Leave the door slightly open after use to prevent odors."],
      ["Air conditioner / Boiler","Use the remote/controller to adjust. Excessive use (very high boiler + AC together) may result in extra electricity charges."],
      ["Microwave / Gas stove","Adjust time/heat as needed. Check power after use. Please avoid cooking strong-smelling foods."],
      ["TV / OTT","Turn on the mobile smart TV and choose an OTT app. Use your own account and log out at check-out."],
      ["Water purifier / Capsule coffee machine","Use only the water you need. After using the coffee machine, clean up capsules/drip tray."]
    ]},
    rules:{eyebrow:"HOUSE RULES",title:"House rules & check-out",copy:"Please review the rules below. Booking means you agree to these rules.",checkinLabel:"Check-in",checkin:"4:00 PM (16:00)",checkoutLabel:"Check-out",checkout:"12:00 PM (noon)",wifiLabel:"Wi-Fi",wifi:"Network: SK_WiFiGIGAD2F8_2.4G / Password: DAV43@1958",rulesTitle:"House rules",rules:[
      "No smoking indoors (including e-cigarettes). Violation: minimum KRW 300,000 cleaning fee and immediate eviction.",
      "No pets allowed.",
      "Keep quiet from 9:00 PM to 8:00 AM. (Complaints may result in eviction without refund.)",
      "No unregistered visitors or extra guests. (Violation: KRW 20,000 per person.)",
      "No parties, filming, or attaching decorations to walls (damage may be charged).",
      "Take off shoes indoors. Bathroom slippers are for the bathroom only.",
      "Avoid eating/makeup on bedding or rugs; clean spills immediately (stains may incur laundry/replacement costs).",
      "Wash used dishes and separate trash/recycling.",
      "Avoid cooking strong-smelling foods (fried food, fish/meat, mala, cheonggukjang, etc.).",
      "Do not flush tissues/wipes/sanitary products; put all trash in the bin (clogs may be charged)."
    ],checkoutTitle:"Check-out checklist",checkoutSteps:["Return used items to their place.","Separate trash (general/recycling/food waste).","Wash used dishes.","Turn off appliances (AC/heating/lights/TV).","Close windows/doors and lock the door when leaving.","Check for personal belongings (chargers, toiletries, etc.)."],emergencyTitle:"Emergency contacts",emergencyPolice:"Police: 112",emergencyFire:"Fire / Ambulance: 119"},
    footer:{name:"SOLA HOUSE",copy:"A warm private house in Seoul, 5 minutes from Korea University Station. Have a comfortable trip."}
  },
  "zh-CN": {
    ui:{skip:"跳至正文",navWelcome:"介绍",navFacilities:"设施",navArrival:"交通",navFood:"美食",navAttractions:"景点",navPractical:"实用信息",navManual:"使用指南",navRules:"入住须知",viewMap:"在地图查看",openMap:"打开地图",viewPhoto:"查看大图",close:"关闭",allDetails:"查看全部详情",collapseDetails:"收起",naver:"Naver 地图",google:"谷歌地图",chooseFirst:"选一个想先去的地方"},
    hero:{eyebrow:"SOLA HOUSE 官方住宿指南",title:"SOLA HOUSE · 距高丽大学站步行5分钟的温暖首尔民宿",copy:"距地铁6号线高丽大学站步行5分钟，距公交站1分钟。整层2楼（约73㎡）独立使用，设有3间卧室、客厅、厨房和浴室的温暖木质风民宿。",cta:"打开住宿指南",place:"住宿位置",helper:"无需下载即可查看。"},
    welcome:{eyebrow:"WELCOME TO SOLA HOUSE",title:"像阳光一样温暖，像家一样舒适",body:"您好 😊 感谢您选择 SOLA HOUSE。这是一套温暖木质风的宽敞3卧室独立空间，适合在首尔放松休息。无论家庭/朋友/团体旅行、高丽大学访问、医院陪护还是长期入住都很合适。",features:[["步行5分钟到高丽大学站","距地铁6号线高丽大学站步行约5分钟。"],["公交站1分钟","公交站距住宿约1分钟。"],["步行5分钟到高丽大学","步行约5分钟即可到高丽大学安岩校区。"],["整层2楼独享","约73㎡整层2楼独立使用，最多可舒适入住8人。"],["细致清洁与蒸汽消毒","每次入住后清洁，并对床品进行高温蒸汽卫生管理。"]],highlights:[["BEDROOMS","3间卧室，充裕床位","卧室1：1张Queen+1张Super Single；卧室2/3：各1张Queen。客厅与餐桌空间宽敞，适合多人入住。"],["CLEAN & CARE","365天清洁管理","每次清洁+床品高温蒸汽+除湿/空气净化管理，保持舒适。"]],closing:"愿您在 SOLA HOUSE 度过温暖舒适的首尔时光。"},
    languages:{eyebrow:"SUPPORTED LANGUAGES",title:"请选择语言",copy:"提供韩语、英语、简体中文、繁体中文和日语。点击语言即可切换整页内容。",note:"可通过下方地图链接查看位置和路线。有问题随时联系房东。"},
    facilities:{eyebrow:"SPACES & AMENITIES",title:"为舒适入住做好准备",copy:"按房间/空间整理了物品与家具，方便查看每个房间都有什么。",spaces:[["卧室 1","主卧","1张Queen + 1张Super Single"],["卧室 2","卧室","1张Queen"],["卧室 3","卧室","1张Queen"],["公共空间","客厅/厨房/浴室","餐厅、厨房、浴室与洗衣共用"]],groups:[
      ["卧室 1（主卧）",["1张Queen床 + 1张Super Single床","衣柜","2个折叠行李架","全身镜","空调","手持挂烫机","* 分开使用床位需按实际人数预订。"]],
      ["卧室 2",["1张Queen床","桌子","衣柜/衣架","全身镜","空调"]],
      ["卧室 3",["1张Queen床","空调","简易收纳/休息空间"]],
      ["客厅 · 餐厅",["可供8人用餐的餐桌","移动智能电视（请使用个人OTT账号）","Wi-Fi 与插排","空调","除湿机与空气净化器","净水器与胶囊咖啡机"]],
      ["厨房",["燃气灶","微波炉与电热水壶","冰箱（含冷冻）","锅具与煎锅","8人餐具套装、杯子/勺叉","红酒杯与开瓶器","基本调料（盐、糖、酱油、胡椒、食用油）","可简单烹饪。请避免强烈气味食物（炸物/鱼肉/麻辣烫/清麴酱等）。"]],
      ["浴室 / 洗衣",["洗手台、淋浴、智能马桶盖","洗发水、护发素、沐浴露、洗手液、香皂","毛巾15条","一次性牙刷/牙膏/搓澡巾（按入住人数入住当天提供一次）","卷纸","滚筒洗衣机与烘干机","* 禁止染发/漂发（污染可能产生费用）。"]],
      ["额外物品 / 安全与提示",["额外床品：1个Queen床垫/2个Single床垫","立式蒸汽挂烫机","急救箱、清洁工具、驱蚊剂","灭火器、烟雾报警器","供暖与热水（锅炉）","重要：锅炉过高+空调同时过度使用可能产生额外电费，请适当使用。"]]
    ],caution:"住宿位于2楼（需走楼梯）。床品按预订人数准备。禁止未预约人员进入/住宿。",note:"如需帮助，请随时联系房东。"},
    gallery:{eyebrow:"PHOTO TOUR",title:"住宿照片",copy:"提前查看卧室、客厅、厨房、浴室和平面图。",hint:"点击照片可放大。"},
    arrival:{eyebrow:"GETTING TO SOLA HOUSE",title:"从仁川机场到 SOLA HOUSE",copy:"请根据行李多少和抵达时间，选择最合适的交通方式。",cards:[["机场铁路","准确又方便","仁川机场 1·2 航站楼站 → 在孔德站换乘 6 号线 → 高丽大学站下车 → 5 号出口",[["费用","约 4,500～5,500 韩元"],["出口","高丽大学站 5 号出口"]]],["机场大巴 6102 路","行李多时更轻松","仁川机场第 1 航站楼 1 层 7A（7A-1）→ 高丽大学站·崇礼小学站下车 → 步行到住宿",[["费用","18,000 韩元"],["步行","从车站约 15 分钟"]]],["机场出租车","最省心的方式","仁川机场出租车乘车处 → 首尔东大门区祭基路 19-10",[["费用","视交通情况而定"],["地址","首尔东大门区祭基路 19-10"]]]],addressLabel:"SOLA HOUSE · 位置",addressKo:"서울 동대문구 제기로 19-10",addressEn:"19-10 Jegi-ro, Dongdaemun-gu, Seoul", },
    food:{eyebrow:"NEARBY FOOD & LOCAL PICKS",title:"高丽大学附近美食·咖啡",copy:"精选高丽大学/祭基洞附近人气店铺。",count:"18 家"},
    attractions:{eyebrow:"EXPLORE SEOUL",title:"首尔推荐景点",copy:"周边与首尔主要景点。利用6号线高丽大学站出行方便。",count:"18 处",note:"移动时间可能因交通而变化。"},
    practical:{eyebrow:"PRACTICAL INFORMATION",title:"舒适入住小指南",copy:"为初次入住整理了必要信息。",items:[
      {title:"紧急情况与联系房东",intro:"紧急情况请拨打下方号码并联系房东。",list:[["119","火灾/急救/医疗急救"],["112","警察"],["住宿地址","首尔东大门区祭基路19-10"],["联系房东","通过预订平台发送消息"]],cta:"急诊室：高丽大学安岩医院"},
      {title:"周边便利设施",grid:[["住宿周边","CU · GS25 · 7-Eleven · emart24 便利店"],["高丽大/祭基洞附近","Daiso · Olive Young · 药店 · 咖啡街"],["主要设施","高丽大学安岩医院 · 京东市场 · 首尔药令市场 · 清凉里市场 · 乐天百货清凉里店"]]},
      {title:"停车",parking:"住宿内不可停车。建议使用附近付费停车场（推荐“大家的停车场”App）。"}
    ]},
    manual:{eyebrow:"HOW TO USE",title:"设备使用指南",copy:"主要设备的基本使用方法。",floorplanEyebrow:"FLOOR PLAN",floorplanTitle:"平面图",floorplanCopy:"可一眼查看3间卧室、客厅、厨房和浴室位置。点击放大。",floorplanAlt:"SOLA HOUSE 平面图",cards:[
      ["洗衣机/烘干机","放入衣物和洗涤剂，选择程序后启动。使用后门稍开可防异味。"],
      ["空调/锅炉","用遥控器/控制器调节。锅炉过高与空调同时过度使用可能产生额外电费。"],
      ["微波炉/燃气灶","按需调节时间/火力。使用后确认关闭。请避免强烈气味烹饪。"],
      ["电视/OTT","打开移动智能电视选择OTT。请使用个人账号并在退房时退出登录。"],
      ["净水器/胶囊咖啡机","按需取水。咖啡机使用后请整理胶囊和接水盘。"]
    ]},
    rules:{eyebrow:"HOUSE RULES",title:"入住须知与退房",copy:"请确认以下规则。完成预订即视为同意。",checkinLabel:"入住",checkin:"下午4:00 (16:00)",checkoutLabel:"退房",checkout:"中午12:00",wifiLabel:"Wi-Fi",wifi:"网络：SK_WiFiGIGAD2F8_2.4G / 密码：DAV43@1958",rulesTitle:"入住须知",rules:[
      "室内绝对禁烟（含电子烟）。违规：最低30万韩元清洁费并立即退房。",
      "禁止携带宠物。",
      "晚上9点至早8点请保持安静。（投诉可能导致无退款退房）",
      "禁止未预约人员进入/住宿。（违规每人2万韩元）",
      "禁止派对、拍摄、墙面粘贴装饰（损坏将收费）。",
      "室内请脱鞋。浴室拖鞋仅限浴室内使用。",
      "请勿在被子/地毯上吃东西或化妆，弄脏请立即清理（可能产生清洗/更换费）。",
      "请清洗餐具并分类垃圾。",
      "请避免烹饪强烈气味食物（炸物/鱼肉/麻辣烫/清麴酱等）。",
      "纸巾/湿巾/卫生用品等请丢垃圾桶，勿冲马桶（堵塞将收费）。"
    ],checkoutTitle:"退房清单",checkoutSteps:["将物品归位。","垃圾分类（一般/回收/食物垃圾）。","清洗使用过的餐具。","关闭电器（空调/暖气/灯/电视）。","关好门窗并锁门。","检查个人物品（充电器、洗漱品等）。"],emergencyTitle:"紧急联系",emergencyPolice:"报警：112",emergencyFire:"消防/急救：119"},
    footer:{name:"SOLA HOUSE",copy:"距高丽大学站5分钟的温暖独立民宿。祝您旅途愉快。"}
  },
  "zh-TW": {
    ui:{skip:"跳至正文",navWelcome:"介紹",navFacilities:"設施",navArrival:"交通",navFood:"美食",navAttractions:"景點",navPractical:"實用資訊",navManual:"使用指南",navRules:"入住須知",viewMap:"在地圖查看",openMap:"開啟地圖",viewPhoto:"查看大圖",close:"關閉",allDetails:"查看全部詳情",collapseDetails:"收起",naver:"Naver 地圖",google:"Google 地圖",chooseFirst:"選一個想先去的地方"},
    hero:{eyebrow:"SOLA HOUSE 官方住宿指南",title:"SOLA HOUSE · 距高麗大學站步行5分鐘的溫暖首爾民宿",copy:"距地鐵6號線高麗大學站步行5分鐘，距公車站1分鐘。整層2樓（約73㎡）獨立使用，設有3間臥室、客廳、廚房與浴室的溫暖木質風民宿。",cta:"開啟住宿指南",place:"住宿位置",helper:"無需下載即可查看。"},
    welcome:{eyebrow:"WELCOME TO SOLA HOUSE",title:"像陽光一樣溫暖，像家一樣舒適",body:"您好 😊 感謝您選擇 SOLA HOUSE。這是一套溫暖木質風的寬敞3臥室獨立空間，適合在首爾放鬆休息。適合家庭/朋友/團體旅行、高麗大學訪問、醫院陪護與長期入住。",features:[["步行5分鐘到高麗大學站","距地鐵6號線高麗大學站步行約5分鐘。"],["公車站1分鐘","公車站距住宿約1分鐘。"],["步行5分鐘到高麗大學","步行約5分鐘即可到高麗大學安岩校區。"],["整層2樓獨享","約73㎡整層2樓獨立使用，最多可舒適入住8人。"],["細緻清潔與蒸氣消毒","每次入住後清潔，並對寢具進行高溫蒸氣衛生管理。"]],highlights:[["BEDROOMS","3間臥室，充裕床位","臥室1：1張Queen+1張Super Single；臥室2/3：各1張Queen。客廳與餐桌空間寬敞，適合多人入住。"],["CLEAN & CARE","365天清潔管理","每次清潔+寢具高溫蒸氣+除濕/空氣清淨管理。"]],closing:"願您在 SOLA HOUSE 度過溫暖舒適的首爾時光。"},
    languages:{eyebrow:"SUPPORTED LANGUAGES",title:"請選擇語言",copy:"提供韓語、英語、簡體中文、繁體中文與日語。點擊語言即可切換整頁內容。",note:"可透過下方地圖連結查看位置與路線。有問題隨時聯絡房東。"},
    facilities:{eyebrow:"SPACES & AMENITIES",title:"為舒適入住做好準備",copy:"依房間/空間整理了物品與家具，方便確認每個房間的配置。",spaces:[["臥室 1","主臥","1張Queen + 1張Super Single"],["臥室 2","臥室","1張Queen"],["臥室 3","臥室","1張Queen"],["共用空間","客廳/廚房/浴室","餐廳、廚房、浴室與洗衣共用"]],groups:[
      ["臥室 1（主臥）",["1張Queen床 + 1張Super Single床","衣櫃","2個折疊行李架","全身鏡","空調","手持掛燙機","* 分開使用床位需依實際人數預訂。"]],
      ["臥室 2",["1張Queen床","桌子","衣櫃/衣架","全身鏡","空調"]],
      ["臥室 3",["1張Queen床","空調","簡易收納/休息空間"]],
      ["客廳 · 餐廳",["可供8人用餐的餐桌","移動智慧電視（請使用個人OTT帳號）","Wi-Fi 與延長線","空調","除濕機與空氣清淨機","淨水器與膠囊咖啡機"]],
      ["廚房",["瓦斯爐","微波爐與電熱水壺","冰箱（含冷凍）","鍋具與平底鍋","8人餐具組、杯子/湯匙叉子","紅酒杯與開瓶器","基本調味料（鹽、糖、醬油、胡椒、食用油）","可簡單烹飪。請避免強烈氣味食物（炸物/魚肉/麻辣燙/清麴醬等）。"]],
      ["浴室 / 洗衣",["洗手台、淋浴、免治馬桶","洗髮精、潤髮乳、沐浴乳、洗手乳","香皂","毛巾15條","一次性牙刷/牙膏/搓澡巾（依入住人數入住當天提供一次）","捲筒衛生紙","滾筒洗衣機與烘衣機","* 禁止染髮/漂髮（污染可能產生費用）。"]],
      ["額外物品 / 安全與提示",["額外寢具：1個Queen床墊/2個Single床墊","直立式蒸氣掛燙機","急救箱、清潔工具、防蚊液","滅火器、煙霧警報器","暖氣與熱水（鍋爐）","重要：鍋爐過高+空調同時過度使用可能產生額外電費，請適當使用。"]]
    ],caution:"住宿位於2樓（需走樓梯）。寢具依預訂人數準備。禁止未預約人員進入/住宿。",note:"如需協助，請隨時聯絡房東。"},
    gallery:{eyebrow:"PHOTO TOUR",title:"住宿照片",copy:"提前查看臥室、客廳、廚房、浴室與平面圖。",hint:"點擊照片可放大。"},
    arrival:{eyebrow:"GETTING TO SOLA HOUSE",title:"從仁川機場到 SOLA HOUSE",copy:"請依行李多寡與抵達時間，選擇最適合的交通方式。",cards:[["機場鐵路","準確又方便","仁川機場 1·2 航站樓站 → 在孔德站轉乘 6 號線 → 高麗大學站下車 → 5 號出口",[["費用","約 4,500～5,500 韓元"],["出口","高麗大學站 5 號出口"]]],["機場巴士 6102 路","行李多時更輕鬆","仁川機場第 1 航站樓 1 樓 7A（7A-1）→ 高麗大學站·崇禮小學站下車 → 步行到住宿",[["費用","18,000 韓元"],["步行","從車站約 15 分鐘"]]],["機場計程車","最省心的方式","仁川機場計程車乘車處 → 首爾東大門區祭基路 19-10",[["費用","視交通情況而定"],["地址","首爾東大門區祭基路 19-10"]]]],addressLabel:"SOLA HOUSE · 位置",addressKo:"서울 동대문구 제기로 19-10",addressEn:"19-10 Jegi-ro, Dongdaemun-gu, Seoul", },
    food:{eyebrow:"NEARBY FOOD & LOCAL PICKS",title:"高麗大學附近美食·咖啡",copy:"精選高麗大學/祭基洞附近人氣店家。",count:"18 家"},
    attractions:{eyebrow:"EXPLORE SEOUL",title:"首爾推薦景點",copy:"周邊與首爾主要景點。利用6號線高麗大學站出行方便。",count:"18 處",note:"移動時間可能因交通而異。"},
    practical:{eyebrow:"PRACTICAL INFORMATION",title:"舒適入住小指南",copy:"整理了初次入住所需資訊。",items:[
      {title:"緊急情況與聯絡房東",intro:"緊急情況請撥打下方號碼並聯絡房東。",list:[["119","火災/急救/醫療急救"],["112","警察"],["住宿地址","首爾東大門區祭基路19-10"],["聯絡房東","透過訂房平台傳訊息"]],cta:"急診室：高麗大學安岩醫院"},
      {title:"周邊便利設施",grid:[["住宿周邊","CU · GS25 · 7-Eleven · emart24 便利商店"],["高麗大/祭基洞附近","Daiso · Olive Young · 藥局 · 咖啡街"],["主要設施","高麗大學安岩醫院 · 京東市場 · 首爾藥令市場 · 清涼里市場 · 樂天百貨清涼里店"]]},
      {title:"停車",parking:"住宿內不可停車。建議使用附近付費停車場（推薦「大家的停車場」App）。"}
    ]},
    manual:{eyebrow:"HOW TO USE",title:"設備使用指南",copy:"主要設備的基本使用方法。",floorplanEyebrow:"FLOOR PLAN",floorplanTitle:"平面圖",floorplanCopy:"可一眼查看3間臥室、客廳、廚房與浴室位置。點擊放大。",floorplanAlt:"SOLA HOUSE 平面圖",cards:[
      ["洗衣機/烘衣機","放入衣物與洗劑，選擇行程後啟動。使用後門稍開可防異味。"],
      ["空調/鍋爐","用遙控器/控制器調節。鍋爐過高與空調同時過度使用可能產生額外電費。"],
      ["微波爐/瓦斯爐","依需求調節時間/火力。使用後確認關閉。請避免強烈氣味烹飪。"],
      ["電視/OTT","打開移動智慧電視選擇OTT。請使用個人帳號並於退房時登出。"],
      ["淨水器/膠囊咖啡機","依需求取水。咖啡機使用後請整理膠囊與接水盤。"]
    ]},
    rules:{eyebrow:"HOUSE RULES",title:"入住須知與退房",copy:"請確認以下規則。完成預訂即視為同意。",checkinLabel:"入住",checkin:"下午4:00 (16:00)",checkoutLabel:"退房",checkout:"中午12:00",wifiLabel:"Wi-Fi",wifi:"網路：SK_WiFiGIGAD2F8_2.4G / 密碼：DAV43@1958",rulesTitle:"入住須知",rules:[
      "室內絕對禁菸（含電子菸）。違規：最低30萬韓元清潔費並立即退房。",
      "禁止攜帶寵物。",
      "晚上9點至早上8點請保持安靜。（投訴可能導致無退款退房）",
      "禁止未預約人員進入/住宿。（違規每人2萬韓元）",
      "禁止派對、拍攝、牆面黏貼裝飾（損壞將收費）。",
      "室內請脫鞋。浴室拖鞋僅限浴室內使用。",
      "請勿在被子/地毯上吃東西或化妝，弄髒請立即清理（可能產生清洗/更換費）。",
      "請清洗餐具並分類垃圾。",
      "請避免烹飪強烈氣味食物（炸物/魚肉/麻辣燙/清麴醬等）。",
      "衛生紙/濕紙巾/衛生用品等請丟垃圾桶，勿沖馬桶（堵塞將收費）。"
    ],checkoutTitle:"退房清單",checkoutSteps:["將物品歸位。","垃圾分類（一般/回收/廚餘）。","清洗使用過的餐具。","關閉電器（空調/暖氣/燈/電視）。","關好門窗並鎖門。","確認個人物品（充電器、盥洗用品等）。"],emergencyTitle:"緊急聯絡",emergencyPolice:"報警：112",emergencyFire:"消防/急救：119"},
    footer:{name:"SOLA HOUSE",copy:"距高麗大學站5分鐘的溫暖獨立民宿。祝您旅途愉快。"}
  },
  ja: {
    ui:{skip:"本文へ移動",navWelcome:"紹介",navFacilities:"設備",navArrival:"アクセス",navFood:"グルメ",navAttractions:"観光",navPractical:"案内",navManual:"使い方",navRules:"ハウスルール",viewMap:"地図で見る",openMap:"地図を開く",viewPhoto:"写真を拡大",close:"閉じる",allDetails:"詳細をすべて見る",collapseDetails:"閉じる",naver:"Naver地図",google:"Googleマップ",chooseFirst:"まず見たい場所を選んでください"},
    hero:{eyebrow:"SOLA HOUSE 公式ゲストガイド",title:"SOLA HOUSE · 高麗大学駅から徒歩5分、陽だまりのようなソウル宿",copy:"地下鉄6号線・高麗大学駅から徒歩5分、バス停から徒歩1分。寝室3室・リビング・キッチン・バスを備えた、温かいウッド調の2階まるごと貸切(約73㎡)です。",cta:"ガイドを開く",place:"宿の場所",helper:"ダウンロード不要ですぐ見られます。"},
    welcome:{eyebrow:"WELCOME TO SOLA HOUSE",title:"陽の光のように温かく、家のように快適に",body:"こんにちは 😊 SOLA HOUSEをご利用いただきありがとうございます。温かいウッド調インテリアの広い3ベッドルーム貸切宿で、ソウルの滞在をゆっくりお楽しみください。家族・友人・グループ旅行はもちろん、高麗大訪問・病院付き添い・長期滞在にも最適です。",features:[["高麗大学駅 徒歩5分","地下鉄6号線・高麗大学駅から徒歩約5分。"],["バス停 徒歩1分","バス停まで徒歩約1分。"],["高麗大学 徒歩5分","高麗大学(安岩キャンパス)まで徒歩約5分。"],["2階まるごと貸切","約73㎡の2階全体を貸切。最大8名まで快適に滞在できます。"],["丁寧な清掃・スチームケア","毎回清掃し、寝具は高温スチームで衛生管理しています。"]],highlights:[["BEDROOMS","寝室3室・ゆったりベッド構成","寝室1：クイーン1台+スーパーシングル1台。寝室2・3：クイーン各1台。リビング/ダイニングも広く、グループに便利です。"],["CLEAN & CARE","365日清潔管理","毎回の清掃、寝具の高温スチーム管理、除湿・空気清浄管理で快適さを保ちます。"]],closing:"SOLA HOUSEで温かく快適なソウル滞在をお過ごしください。"},
    languages:{eyebrow:"SUPPORTED LANGUAGES",title:"言語を選択してください",copy:"韓国語・英語・中国語(簡体/繁体)・日本語に対応。タップするとガイド全体が切り替わります。",note:"場所や行き方は下の地図リンクから確認できます。質問はいつでもホストへメッセージしてください。"},
    facilities:{eyebrow:"SPACES & AMENITIES",title:"快適な滞在のための設備",copy:"各部屋・スペースごとに備品や家具をまとめました。滞在前に確認しやすい構成です。",spaces:[["寝室1","メイン寝室","クイーン1 + スーパーシングル1"],["寝室2","寝室","クイーン1"],["寝室3","寝室","クイーン1"],["共用","リビング/キッチン/バス","ダイニング・キッチン・バス・洗濯"]],groups:[
      ["寝室1（メイン）",["クイーンベッド1台 + スーパーシングルベッド1台","クローゼット","折りたたみ荷物ラック2個","全身鏡","エアコン","ハンディスチーマー","※ベッドを分けて使用する場合は人数分の予約が必要です。"]],
      ["寝室2",["クイーンベッド1台","テーブル","クローゼット/ハンガー","全身鏡","エアコン"]],
      ["寝室3",["クイーンベッド1台","エアコン","簡易収納/休憩スペース"]],
      ["リビング・ダイニング",["8人用ダイニングテーブル","移動式スマートTV（OTTは個人アカウントで利用）","Wi-Fi・電源タップ","エアコン","除湿機・空気清浄機","浄水器・カプセルコーヒーマシン"]],
      ["キッチン",["ガスコンロ","電子レンジ・電気ケトル","冷蔵庫（冷凍庫あり）","鍋・フライパン","8人用食器セット、カップ/スプーン/フォーク","ワイングラス・オープナー","基本調味料（塩・砂糖・醤油・こしょう・油）","簡単な調理は可能。匂いの強い料理（揚げ物/魚・肉/マーラータン/チョングッチャン等）はお控えください。"]],
      ["バスルーム / 洗濯",["洗面台・シャワー・ウォシュレット","シャンプー・リンス・ボディソープ・ハンドソープ・石鹸","タオル15枚","使い捨て歯ブラシ/歯磨き粉/ボディタオル（宿泊人数分をチェックイン日に1回提供）","トイレットペーパー","ドラム式洗濯機・乾燥機","※染色/脱色禁止（汚れ・損傷は請求対象）。"]],
      ["追加備品 / 安全・案内",["追加寝具：クイーントッパー1枚/シングルトッパー2枚","スタンド式スチームアイロン","救急箱・掃除用具・虫よけ","消火器・煙感知器","暖房・温水（ボイラー）","重要：ボイラー高設定+エアコン併用など過度な使用は追加料金の対象になる場合があります。"]]
    ],caution:"宿は2階（階段のみ）です。寝具は予約人数に合わせて準備します。予約外の入室/宿泊は禁止です。",note:"不明点があればホストへお気軽にご連絡ください。"},
    gallery:{eyebrow:"PHOTO TOUR",title:"宿の写真",copy:"寝室・リビング・キッチン・バス・間取り図をご覧ください。",hint:"写真をタップすると拡大します。"},
    arrival:{eyebrow:"GETTING TO SOLA HOUSE",title:"仁川空港からSOLA HOUSEへ",copy:"お荷物の量と到着時間に合わせて、行き方をお選びください。",cards:[["空港鉄道","正確で便利","仁川空港第1・第2ターミナル駅 → 孔徳駅で6号線に乗り換え → 高麗大学駅下車 → 5番出口",[["運賃","約4,500〜5,500ウォン"],["出口","高麗大学駅 5番出口"]]],["空港バス 6102番","荷物が多い時に便利","仁川空港第1ターミナル1階 7A（7A-1）→ 高麗大学駅・崇礼初等学校停留所下車 → 宿まで徒歩",[["運賃","18,000ウォン"],["徒歩","停留所から約15分"]]],["空港タクシー","一番簡単な方法","仁川空港タクシー乗り場 → ソウル東大門区祭基路19-10",[["運賃","交通状況により異なります"],["住所","ソウル東大門区祭基路19-10"]]]],addressLabel:"SOLA HOUSE · 所在地",addressKo:"서울 동대문구 제기로 19-10",addressEn:"19-10 Jegi-ro, Dongdaemun-gu, Seoul", },
    food:{eyebrow:"NEARBY FOOD & LOCAL PICKS",title:"高麗大学周辺のグルメ・カフェ",copy:"高麗大/祭基洞エリアの人気店をセレクト。",count:"18軒"},
    attractions:{eyebrow:"EXPLORE SEOUL",title:"ソウルおすすめスポット",copy:"周辺とソウル主要観光地。高麗大学駅(6号線)で移動も便利です。",count:"18か所",note:"移動時間は交通状況により変わります。"},
    practical:{eyebrow:"PRACTICAL INFORMATION",title:"快適に過ごすための案内",copy:"初めてでも安心の基本情報です。",items:[
      {title:"緊急時・ホスト連絡",intro:"緊急時は下記番号に連絡し、ホストにもメッセージしてください。",list:[["119","火災/救急/医療"],["112","警察"],["住所","ソウル東大門区祭基路19-10"],["ホスト連絡","予約プラットフォームのメッセージで連絡"]],cta:"救急：高麗大学安岩病院"},
      {title:"周辺の便利施設",grid:[["宿の周辺","CU・GS25・セブンイレブン・emart24"],["高麗大/祭基洞周辺","ダイソー・オリーブヤング・薬局・カフェ通り"],["主な施設","高麗大学安岩病院・京東市場・ソウル薬令市場・清凉里市場・ロッテ百貨店(清凉里)"]]},
      {title:"駐車",parking:"宿内駐車はできません。近隣の有料駐車場(「모두의 주차장（皆の駐車場）」アプリ推奨)をご利用ください。"}
    ]},
    manual:{eyebrow:"HOW TO USE",title:"設備の使い方",copy:"主な設備の基本的な使い方です。",floorplanEyebrow:"FLOOR PLAN",floorplanTitle:"間取り図",floorplanCopy:"寝室3室・リビング・キッチン・バスの配置を確認できます。タップで拡大。",floorplanAlt:"SOLA HOUSE 間取り図",cards:[
      ["洗濯機/乾燥機","洗濯物と洗剤を入れ、コースを選んで開始。使用後はドアを少し開けるとニオイ防止になります。"],
      ["エアコン/ボイラー","リモコン/コントローラーで調整。ボイラー高設定+エアコン併用など過度な使用は追加料金の対象になる場合があります。"],
      ["電子レンジ/ガスコンロ","時間/火力を調整して使用。使用後は電源/火を確認。匂いの強い料理はお控えください。"],
      ["TV/OTT","移動式スマートTVでOTTを選択。個人アカウントでログインし、チェックアウト時にログアウトしてください。"],
      ["浄水器/カプセルコーヒー","必要な分だけ利用してください。コーヒーマシン使用後はカプセル/トレイを整理してください。"]
    ]},
    rules:{eyebrow:"HOUSE RULES",title:"ハウスルール・チェックアウト",copy:"以下をご確認ください。予約完了時点で同意したものとみなされます。",checkinLabel:"チェックイン",checkin:"午後4:00 (16:00)",checkoutLabel:"チェックアウト",checkout:"正午12:00",wifiLabel:"Wi-Fi",wifi:"ネットワーク：SK_WiFiGIGAD2F8_2.4G / パスワード：DAV43@1958",rulesTitle:"注意事項",rules:[
      "室内完全禁煙(電子タバコ含む)。違反時は清掃費30万ウォン以上+即時退室。",
      "ペット同伴不可。",
      "夜9時〜朝8時は静かに。(苦情の場合は返金なし退室)",
      "予約外の入室/宿泊は禁止(違反1名2万ウォン)。",
      "パーティー・撮影・壁への装飾取り付け禁止(破損は請求)。",
      "室内は土足禁止。浴室スリッパは浴室内のみ。",
      "寝具/ラグの上での飲食・メイクは控え、汚れはすぐ拭いてください(汚れ残りは洗濯/交換費用)。",
      "使用した食器は洗い、ゴミは分別してください。",
      "匂いの強い料理(揚げ物/魚・肉/マーラータン/チョングッチャン等)は控えてください。",
      "トイレットペーパー/ウェットティッシュ/生理用品などはトイレに流さずゴミ箱へ(詰まりは修理費請求)。"
    ],checkoutTitle:"チェックアウト手順",checkoutSteps:["使用した物を元の場所へ戻す。","ゴミを分別(一般/リサイクル/生ゴミ)。","使用した食器を洗う。","電化製品(エアコン/暖房/照明/TV)を消す。","窓・ドアを確認し施錠して退出。","忘れ物(充電器・洗面用具など)を確認。"],emergencyTitle:"緊急連絡先",emergencyPolice:"警察：112",emergencyFire:"消防・救急：119"},
    footer:{name:"SOLA HOUSE",copy:"高麗大学駅から5分、陽だまりのようなソウルの貸切宿。快適な旅を。"}
  }
};

const FOOD = [
  { native:"소문난의정부부대찌개 고대점", name:{ ko:"소문난의정부부대찌개 고대점", en:"Somunhan Uijeongbu Budae Jjigae (Korea Univ.)", "zh-CN":"有名议政府部队锅·高丽大店", "zh-TW":"有名議政府部隊鍋·高麗大店", ja:"ソムンナン議政府部隊チゲ 高麗大店" }, cat: { ko:"찌개·전골", en:"Stew & hot pot", "zh-CN":"汤锅·火锅", "zh-TW":"湯鍋·火鍋", ja:"チゲ・鍋" } },
  { native:"오소리순대본점", name:{ ko:"오소리순대본점", en:"Osori Sundae & Soup (Main branch)", "zh-CN":"Osori 米肠总店", "zh-TW":"Osori 米腸本店", ja:"オソリ スンデ本店" }, cat: { ko:"순대·순댓국", en:"Sundae & soup", "zh-CN":"米肠·汤饭", "zh-TW":"米腸·湯飯", ja:"スンデ・スンデクッパ" } },
  { native:"이수영피자 본점", name:{ ko:"이수영피자 본점", en:"Lee Soo-young Pizza (Main branch)", "zh-CN":"李秀英披萨总店", "zh-TW":"李秀英披薩本店", ja:"イ・スヨンピザ本店" }, cat: { ko:"피자", en:"Pizza", "zh-CN":"披萨", "zh-TW":"披薩", ja:"ピザ" } },
  { native:"카페 커먼룸", name:{ ko:"카페 커먼룸", en:"Cafe Common Room", "zh-CN":"Common Room 咖啡馆", "zh-TW":"Common Room 咖啡館", ja:"カフェ コモンルーム" }, cat: { ko:"카페·디저트", en:"Cafe & dessert", "zh-CN":"咖啡·甜点", "zh-TW":"咖啡·甜點", ja:"カフェ・デザート" } },
  { native:"고래돈가스 고대점", name:{ ko:"고래돈가스 고대점", en:"Gorae Tonkatsu (Korea Univ.)", "zh-CN":"鲸鱼炸猪排·高丽大店", "zh-TW":"鯨魚炸豬排·高麗大店", ja:"ゴレ とんかつ 高麗大店" }, cat: { ko:"돈가스", en:"Tonkatsu", "zh-CN":"炸猪排", "zh-TW":"炸豬排", ja:"とんかつ" } },
  { native:"비나레스토랑", name:{ ko:"비나레스토랑", en:"Vina Restaurant", "zh-CN":"Vina 印度餐厅", "zh-TW":"Vina 印度餐廳", ja:"ヴィナ・レストラン" }, cat: { ko:"인도음식", en:"Indian food", "zh-CN":"印度料理", "zh-TW":"印度料理", ja:"インド料理" } },
  { native:"까페뚜이", name:{ ko:"까페뚜이", en:"Cafe Tui", "zh-CN":"Tui 咖啡馆", "zh-TW":"Tui 咖啡館", ja:"カフェ トゥイ" }, cat: { ko:"카페·디저트", en:"Cafe & dessert", "zh-CN":"咖啡·甜点", "zh-TW":"咖啡·甜點", ja:"カフェ・デザート" } },
  { native:"메가MGC커피 고대정문점", name:{ ko:"메가MGC커피 고대정문점", en:"Mega MGC Coffee (Korea Univ. Main Gate)", "zh-CN":"Mega MGC 咖啡·高丽大正门店", "zh-TW":"Mega MGC 咖啡·高麗大正門店", ja:"メガMGCコーヒー 高麗大正門店" }, cat: { ko:"카페", en:"Cafe", "zh-CN":"咖啡馆", "zh-TW":"咖啡館", ja:"カフェ" } },
  { native:"일미리금계찜닭 고대점", name:{ ko:"일미리금계찜닭 고대점", en:"Ilmi Golden Chicken Jjimdak (Korea Univ.)", "zh-CN":"一美里黄金炖鸡·高丽大店", "zh-TW":"一美里黃金燉雞·高麗大店", ja:"イルミリ金鶏チムタク 高麗大店" }, cat: { ko:"찜닭", en:"Braised chicken (jjimdak)", "zh-CN":"炖鸡", "zh-TW":"燉雞", ja:"チムタク" } },
  { native:"래디컬브루잉클럽", name:{ ko:"래디컬브루잉클럽", en:"Radical Brewing Club", "zh-CN":"Radical Brewing Club 咖啡", "zh-TW":"Radical Brewing Club 咖啡", ja:"ラディカル・ブリューイング・クラブ" }, cat: { ko:"카페·디저트", en:"Cafe & dessert", "zh-CN":"咖啡·甜点", "zh-TW":"咖啡·甜點", ja:"カフェ・デザート" } },
  { native:"루루반점", name:{ ko:"루루반점", en:"Lulu Chinese Restaurant", "zh-CN":"露露中餐厅", "zh-TW":"露露中餐廳", ja:"ルル中華料理店" }, cat: { ko:"중식당", en:"Chinese restaurant", "zh-CN":"中餐厅", "zh-TW":"中餐廳", ja:"中華料理店" } },
  { native:"일곱평", name:{ ko:"일곱평", en:"Ilgobpyeong (Seven Pyeong)", "zh-CN":"七坪意式餐厅", "zh-TW":"七坪義式餐廳", ja:"イルゴッピョン（七坪）" }, cat: { ko:"이탈리아음식", en:"Italian food", "zh-CN":"意大利料理", "zh-TW":"義大利料理", ja:"イタリア料理" } },
  { native:"연한담", name:{ ko:"연한담", en:"Yeonhandam (Korean food)", "zh-CN":"延寒潭 韩餐", "zh-TW":"延寒潭 韓餐", ja:"ヨンハンダム（韓国料理）" }, cat: { ko:"한식", en:"Korean food", "zh-CN":"韩餐", "zh-TW":"韓餐", ja:"韓国料理" } },
  { native:"수유리닭집 고려대점", name:{ ko:"수유리닭집 고려대점", en:"Suyuri Chicken (Korea Univ.)", "zh-CN":"水逾里炸鸡·高丽大店", "zh-TW":"水逾里炸雞·高麗大店", ja:"スユリ鶏屋 高麗大店" }, cat: { ko:"치킨·닭강정", en:"Chicken", "zh-CN":"炸鸡·甜辣鸡", "zh-TW":"炸雞·甜辣雞", ja:"チキン" } },
  { native:"연어사랑", name:{ ko:"연어사랑", en:"Yeoneo Sarang (Salmon Sashimi)", "zh-CN":"三文鱼之爱（生鱼片）", "zh-TW":"三文魚之愛（生魚片）", ja:"ヨノサラン（サーモン刺身）" }, cat: { ko:"생선회", en:"Sashimi / raw fish", "zh-CN":"生鱼片", "zh-TW":"生魚片", ja:"刺身" } },
  { native:"소요재", name:{ ko:"소요재", en:"Soyojae Cafe", "zh-CN":"逍遥斋 咖啡", "zh-TW":"逍遙齋 咖啡", ja:"ソヨジェ カフェ" }, cat: { ko:"카페·디저트", en:"Cafe & dessert", "zh-CN":"咖啡·甜点", "zh-TW":"咖啡·甜點", ja:"カフェ・デザート" } },
  { native:"시샘달 아뜰리에", name:{ ko:"시샘달 아뜰리에", en:"Sisaemdal Atelier", "zh-CN":"Sisaemdal 工作室咖啡", "zh-TW":"Sisaemdal 工作室咖啡", ja:"シセムダル アトリエ" }, cat: { ko:"카페·디저트", en:"Cafe & dessert", "zh-CN":"咖啡·甜点", "zh-TW":"咖啡·甜點", ja:"カフェ・デザート" } },
  { native:"스타벅스 경동1960점", name:{ ko:"스타벅스 경동1960점", en:"Starbucks Gyeongdong 1960", "zh-CN":"星巴克 京东1960店", "zh-TW":"星巴克 京東1960店", ja:"スターバックス 京東1960店" }, cat: { ko:"카페", en:"Cafe", "zh-CN":"咖啡馆", "zh-TW":"咖啡館", ja:"カフェ" } }
];

const ATTRACTION_GROUPS = [
  { title:{ko:"궁궐 · 전통",en:"Palaces & tradition","zh-CN":"宫殿 · 传统","zh-TW":"宮殿 · 傳統",ja:"宮殿・伝統"}, items:[
    { native:"경복궁", name:{ko:"경복궁",en:"Gyeongbokgung Palace","zh-CN":"景福宫","zh-TW":"景福宮",ja:"景福宮"}, desc:{ko:"서울 대표 궁궐, 수문장 교대식",en:"Seoul's grand royal palace with guard ceremony","zh-CN":"首尔代表性宫殿，可看守门将换岗","zh-TW":"首爾代表性宮殿，可看守門將換崗",ja:"ソウル代表の王宮、守門将交代式"} },
    { native:"창덕궁", name:{ko:"창덕궁",en:"Changdeokgung Palace","zh-CN":"昌德宫","zh-TW":"昌德宮",ja:"昌徳宮"}, desc:{ko:"유네스코 세계유산, 후원 정원",en:"UNESCO World Heritage palace with secret garden","zh-CN":"联合国教科文组织遗产，后苑庭园","zh-TW":"聯合國教科文組織遺產，後苑庭園",ja:"ユネスコ世界遺産、後苑の庭園"} },
    { native:"창경궁", name:{ko:"창경궁",en:"Changgyeonggung Palace","zh-CN":"昌庆宫","zh-TW":"昌慶宮",ja:"昌慶宮"}, desc:{ko:"고궁 산책과 야간 개장",en:"A quiet palace stroll, lovely at night","zh-CN":"适合漫步的古宫，也有夜间开放","zh-TW":"適合漫步的古宮，也有夜間開放",ja:"古宮の散策と夜間開放"} },
    { native:"덕수궁", name:{ko:"덕수궁",en:"Deoksugung Palace","zh-CN":"德寿宫","zh-TW":"德壽宮",ja:"徳寿宮"}, desc:{ko:"돌담길과 근대 건축",en:"Stone-wall road and modern architecture","zh-CN":"石墙路与近代建筑","zh-TW":"石牆路與近代建築",ja:"石垣道と近代建築"} },
    { native:"종묘", name:{ko:"종묘",en:"Jongmyo Shrine","zh-CN":"宗庙","zh-TW":"宗廟",ja:"宗廟"}, desc:{ko:"조선 왕실 사당, 유네스코 유산",en:"Royal ancestral shrine, UNESCO heritage","zh-CN":"朝鲜王室宗庙，世界遗产","zh-TW":"朝鮮王室宗廟，世界遺產",ja:"朝鮮王室の宗廟、ユネスコ遺産"} },
    { native:"북촌 한옥마을", name:{ko:"북촌 한옥마을",en:"Bukchon Hanok Village","zh-CN":"北村韩屋村","zh-TW":"北村韓屋村",ja:"北村韓屋村"}, desc:{ko:"한옥 골목 풍경",en:"Traditional hanok alleyways","zh-CN":"韩屋巷弄风景","zh-TW":"韓屋巷弄風景",ja:"韓屋の路地風景"} }
  ]},
  { title:{ko:"안암/동대문 주변 & 핫플레이스",en:"Around Anam/Dongdaemun & hot places","zh-CN":"安岩/东大门周边热门","zh-TW":"安岩/東大門周邊熱門",ja:"安岩/東大門周辺"}, items:[
    { native:"청계천", name:{ko:"청계천",en:"Cheonggyecheon Stream","zh-CN":"清溪川","zh-TW":"清溪川",ja:"清渓川"}, desc:{ko:"도심 속 산책로",en:"A relaxing stream walk in downtown Seoul","zh-CN":"市中心的散步溪流","zh-TW":"市中心的散步溪流",ja:"都心の散策路"} },
    { native:"동대문디자인플라자", name:{ko:"동대문디자인플라자(DDP)",en:"Dongdaemun Design Plaza (DDP)","zh-CN":"东大门设计广场(DDP)","zh-TW":"東大門設計廣場(DDP)",ja:"東大門デザインプラザ(DDP)"}, desc:{ko:"디자인·전시·야경",en:"Design, exhibitions and night views","zh-CN":"设计、展览与夜景","zh-TW":"設計、展覽與夜景",ja:"デザイン・展示・夜景"} },
    { native:"동대문시장", name:{ko:"동대문시장",en:"Dongdaemun Market","zh-CN":"东大门市场","zh-TW":"東大門市場",ja:"東大門市場"}, desc:{ko:"쇼핑과 먹거리의 대표 시장",en:"Famous market for shopping and food","zh-CN":"购物与美食的代表市场","zh-TW":"購物與美食的代表市場",ja:"ショッピングとグルメの市場"} },
    { native:"경동시장", name:{ko:"경동시장",en:"Gyeongdong Market","zh-CN":"京东市场","zh-TW":"京東市場",ja:"京東市場"}, desc:{ko:"전통시장과 스타벅스 경동1960",en:"Traditional market & Starbucks Gyeongdong 1960","zh-CN":"传统市场与星巴克京东1960","zh-TW":"傳統市場與星巴克京東1960",ja:"伝統市場とスターバックス京東1960"} },
    { native:"서울약령시", name:{ko:"서울약령시장",en:"Seoul Yangnyeongsi Market","zh-CN":"首尔药令市场","zh-TW":"首爾藥令市場",ja:"ソウル薬令市場"}, desc:{ko:"한약재와 전통시장 분위기",en:"Herbal medicine market atmosphere","zh-CN":"韩药材与传统市场氛围","zh-TW":"韓藥材與傳統市場氛圍",ja:"漢方市場の雰囲気"} },
    { native:"낙산공원", name:{ko:"낙산공원",en:"Naksan Park","zh-CN":"骆山公园","zh-TW":"駱山公園",ja:"駱山公園"}, desc:{ko:"성곽길과 서울 야경",en:"City wall views and night scenery","zh-CN":"城郭路与首尔夜景","zh-TW":"城郭路與首爾夜景",ja:"城郭道とソウル夜景"} }
  ]},
  { title:{ko:"랜드마크 · 쇼핑",en:"Landmarks & shopping","zh-CN":"地标 · 购物","zh-TW":"地標 · 購物",ja:"ランドマーク・ショッピング"}, items:[
    { native:"명동거리", name:{ko:"명동",en:"Myeongdong","zh-CN":"明洞","zh-TW":"明洞",ja:"明洞"}, desc:{ko:"쇼핑과 길거리 음식",en:"Shopping and street food","zh-CN":"购物与街头美食","zh-TW":"購物與街頭美食",ja:"ショッピングと屋台グルメ"} },
    { native:"인사동", name:{ko:"인사동",en:"Insadong","zh-CN":"仁寺洞","zh-TW":"仁寺洞",ja:"仁寺洞"}, desc:{ko:"전통 공예와 찻집",en:"Traditional crafts and tea houses","zh-CN":"传统工艺与茶馆","zh-TW":"傳統工藝與茶館",ja:"伝統工芸と茶屋"} },
    { native:"홍대 걷고싶은거리", name:{ko:"홍대",en:"Hongdae","zh-CN":"弘大","zh-TW":"弘大",ja:"弘大"}, desc:{ko:"젊음의 거리, 공연과 맛집",en:"Youthful streets, busking and food","zh-CN":"年轻活力街区，表演与美食","zh-TW":"年輕活力街區，表演與美食",ja:"若者の街、ストリート公演とグルメ"} },
    { native:"남산서울타워", name:{ko:"남산서울타워",en:"N Seoul Tower","zh-CN":"南山首尔塔","zh-TW":"南山首爾塔",ja:"Nソウルタワー"}, desc:{ko:"서울 전망 명소",en:"Iconic Seoul city views","zh-CN":"首尔全景地标","zh-TW":"首爾全景地標",ja:"ソウルの展望名所"} },
    { native:"롯데월드", name:{ko:"잠실 롯데월드",en:"Lotte World (Jamsil)","zh-CN":"蚕室乐天世界","zh-TW":"蠶室樂天世界",ja:"蚕室ロッテワールド"}, desc:{ko:"실내·실외 테마파크",en:"Indoor & outdoor theme park","zh-CN":"室内外主题乐园","zh-TW":"室內外主題樂園",ja:"屋内・屋外テーマパーク"} },
    { native:"광장시장", name:{ko:"광장시장",en:"Gwangjang Market","zh-CN":"广藏市场","zh-TW":"廣藏市場",ja:"広蔵市場"}, desc:{ko:"빈대떡·마약김밥 등 먹거리",en:"Famous for bindaetteok and mayak gimbap","zh-CN":"绿豆煎饼、麻药紫菜包饭等美食","zh-TW":"綠豆煎餅、麻藥紫菜包飯等美食",ja:"ピンデトッ・麻薬キンパなど名物グルメ"} }
  ]}
];
