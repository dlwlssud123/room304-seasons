(function (root) {
  root.GAME_DATA = {
    traitNames: {
      night_owl: "야행성",
      prideful: "자존심",
      anxious: "불안",
      generous: "넉넉한 손",
      homesick: "향수",
      earnest: "성실함",
      veteran: "복학생의 연륜",
      cynical: "냉소",
      ex_athlete: "선수 출신",
      stoic: "인내심",
      caregiver: "돌봄 경험",
      guilty: "미안한 마음",
      creative: "창의력",
      people_pleaser: "거절 못 하는 성격",
      independent: "자립심",
      guarded: "경계심"
    },
    students: [
      {
        id: "seoyeon",
        name: "박서연",
        profile: "야간 편의점 알바생",
        traits: ["night_owl", "prideful"],
        start: { money: 3, mental: 6, grade: 5 },
        intro: "보증금 빼고 나니 통장에 십팔만 원이 남았다. 새벽 교대 근무를 마치고 올라온 304호 바닥은 아직 냉골이지만, 누구한테도 아쉬운 소리 안 하고 내 힘으로 버텨 볼 생각이다."
      },
      {
        id: "jiho",
        name: "윤지호",
        profile: "부유하지만 공황장애를 숨긴 신입생",
        traits: ["anxious", "generous"],
        start: { money: 8, mental: 3, grade: 5 },
        intro: "부모님이 월세와 생활비는 넉넉히 보내 주셨다. 대신 사람이 꽉 찬 강의실만 들어가면 숨이 턱 막히는 이유를 아무에게도 들키지 않고 무사히 졸업장만 따야 한다."
      },
      {
        id: "haneul",
        name: "김하늘",
        profile: "지방에서 올라온 첫 대학생 장학생",
        traits: ["homesick", "earnest"],
        start: { money: 3, mental: 5, grade: 6 },
        intro: "집안에서 처음으로 사년제 대학에 왔다. 학점 컷을 한 번이라도 놓치면 국가장학금과 생활비 대출이 막히지만, 곤란한 사람 얼굴을 보면 쉽게 거절이 안 나온다."
      },
      {
        id: "doyoon",
        name: "최도윤",
        profile: "휴학 후 돌아온 늦깎이 복학생",
        traits: ["veteran", "cynical"],
        start: { money: 5, mental: 5, grade: 3 },
        intro: "군대와 물류센터 휴학 삼 년 만에 복학했더니 아는 얼굴은 하나도 없고 전공 기초는 백지장이다. 이제 더 물러설 데도 없다."
      },
      {
        id: "chaewoon",
        name: "송채운",
        profile: "무릎 수술 후 전과한 전직 체육특기생",
        traits: ["ex_athlete", "stoic"],
        start: { money: 4, mental: 6, grade: 3 },
        intro: "십 년 동안 코트만 보고 달렸는데 인대 파열 한 번으로 일반 학과 강의실 맨 뒷줄에 앉게 됐다. 아픈 티를 내는 건 패배라고 배웠는데 전공 원서는 운동장보다 훨씬 막막하다."
      },
      {
        id: "yuna",
        name: "정유나",
        profile: "주말마다 본가 동생을 돌보는 영케어러",
        traits: ["caregiver", "guilty"],
        start: { money: 4, mental: 3, grade: 6 },
        intro: "금요일 오후만 되면 시외버스 시간표부터 확인한다. 아픈 동생 약 챙기는 일엔 도가 텄는데, 정작 서울 방에서 나 혼자 따뜻한 밥을 사 먹으면 가슴 한구석이 자꾸 찔린다."
      },
      {
        id: "minjae",
        name: "강민재",
        profile: "거절 못 하는 미대 외주 자취생",
        traits: ["creative", "people_pleaser"],
        start: { money: 3, mental: 4, grade: 6 },
        intro: "재료비를 벌려고 시작한 포스터 외주인데 '재능 기부'라는 말에 또 고개를 끄덕여 버렸다. 미움받는 게 무서워 웃고 나면 새벽마다 내 과제 캔버스만 하얗게 비어 있다."
      },
      {
        id: "arin",
        name: "오아린",
        profile: "정착금 통장 하나로 입학한 자립준비청년",
        traits: ["independent", "guarded"],
        start: { money: 6, mental: 4, grade: 4 },
        intro: "시설을 나오며 받은 정착금이 통장에 찍혀 있지만 이 숫자가 바닥나면 뒤에서 받아 줄 본가는 없다. 남의 호의에는 언젠가 청구서가 따라온다는 걸 너무 일찍 배웠다."
      }
    ],

    characters: [
      {
        id: "jun",
        name: "이준",
        emoji: "🎧",
        desc: "옆방 305호 새내기. 살갑게 형·누나 하며 따르지만 계획성이 없고, 대신 수습해 주면 어느새 새벽마다 선을 넘는 부탁을 들고 온다."
      },
      {
        id: "tariq",
        name: "타리크",
        emoji: "🌍",
        desc: "복도 끝방 공대 유학생. 성적 장학금에 체류 자격이 걸려 있다. 자존심이 강해 어설픈 동정이나 일방적인 호의를 받으면 오히려 문을 닫아 버린다."
      },
      {
        id: "mina",
        name: "강미나",
        emoji: "💄",
        desc: "맞은편 303호 거주자. 새벽 통화와 복도 택배 상자로 사람을 미치게 하는 민폐 이웃이지만, 집주인의 횡포 앞에서는 누구보다 먼저 총대를 멘다."
      },
      {
        id: "sunwoo",
        name: "한선우",
        emoji: "📋",
        desc: "학과 스터디 팀장 겸 학생회 실세. 족보와 조교 자리 정보를 다 쥐고 있으나, 쓸모가 없다고 판단하면 조원 이름도 조용히 지우는 현실주의자."
      },
      {
        id: "jungsoon",
        name: "박정순 사장님",
        emoji: "🍲",
        desc: "언덕 아래 삼십 년 된 '정순네 찬방' 주인. 외상값 떼먹은 학생들에게 데어 말투가 맵고 동정성 홍보엔 소금을 뿌리지만, 정당한 일손과 거래에는 밥그릇부터 고봉으로 채운다."
      },
      {
        id: "mansoo",
        name: "최만수 어르신",
        emoji: "🔧",
        desc: "골목 어귀 구두수선·열쇠 좌판 주인이자 주민센터 야학 수강생. 젊은이가 답답하다며 휴대폰을 빼앗아 대신 누르면 버럭 화를 내지만, 속도를 맞춰 기다려 주면 누구보다 든든한 기술자가 된다."
      }
    ],

    items: [
      {
        id: "clinic_memo",
        name: "야간 무료진료·약국 메모지",
        emoji: "🩹",
        resource: "health_medical",
        desc: "서툰 한국어와 아랍어로 동네 심야 약국과 무료 진료소 약도가 적힌 노란 메모지.",
        story: "새벽에 혼자 아플 때 돈 걱정 말고 여기로 가세요. 304호 덕분에 저도 이 동네에 남았습니다. — 타리크"
      },
      {
        id: "rice_cooker",
        name: "선배의 미니 전기밥솥",
        emoji: "🍚",
        resource: "food_daily",
        desc: "뚜껑 김 빠지는 소리가 요란하지만 쌀 두 컵이면 이틀을 버티게 해 주는 낡은 밥솥.",
        story: "삼각김밥으로 끼니 때우다 위장 버리지 말고 쌀부터 안쳐라. 아직 현역이다."
      },
      {
        id: "worn_notes",
        name: "귀퉁이가 닳은 전공 족보 바인더",
        emoji: "📓",
        resource: "academic_scholarship",
        desc: "서로 다른 필체로 기출 함정과 교수님 채점 기준이 빼곡히 적힌 두꺼운 바인더.",
        story: "서술형 마지막 문제는 해마다 조건만 바꿔 내신다. 나처럼 재수강에 학기 날리지 마라."
      },
      {
        id: "lease_guide",
        name: "형광펜 친 임대차 보호법 사본",
        emoji: "📑",
        resource: "housing_legal",
        desc: "부당 관리비와 보증금 공제 대응 문구에 빨간 밑줄이 그어진 인쇄물 묶음.",
        story: "집주인이 원래 학생들은 다 내는 돈이라고 우기면 네 번째 장을 펼쳐서 그대로 읽어라."
      },
      {
        id: "earplug_jar",
        name: "귀마개 통과 빗소리 스피커",
        emoji: "🫙",
        resource: "mental_crisis",
        desc: "폼 귀마개 한 줌과 빗소리 백색소음이 나오는 손바닥만 한 구형 스피커.",
        story: "복도가 시끄러운 밤에 화내다 내일 시험 망치지 말고 일단 이거 켜고 눈부터 붙여."
      },
      {
        id: "convenience_card",
        name: "골목 편의점 폐기 시간표",
        emoji: "🏪",
        resource: "food_daily",
        desc: "대학가 편의점 세 곳의 도시락 폐기 시각과 인심 좋은 교대 시간대가 적힌 코팅 카드.",
        story: "사거리 점포 밤 열한 시 반 김밥은 꼭 남는다. 굶으면서 자존심 부리지 마라."
      },
      {
        id: "camping_lantern",
        name: "충전식 비상 캠핑 랜턴",
        emoji: "🏮",
        resource: "housing_living",
        desc: "손잡이 칠이 벗겨진 노란 랜턴. 바닥에 '정전 나면 복도에 켜 둘 것'이라 적혀 있다.",
        story: "깜깜한 방에 혼자 누워 있으면 나쁜 생각만 자란다. 불 켜 두고 방문 조금 열어 놔."
      },
      {
        id: "rooftop_key",
        name: "옥상 비상문 복사 열쇠",
        emoji: "🗝️",
        resource: "mental_crisis",
        desc: "동네 철물점에서 몰래 깎은 듯한 녹슨 열쇠. 작은 군번줄 태그가 달려 있다.",
        story: "가슴이 답답해서 방에 못 있겠는 밤엔 옥상 올라가서 찬 바람 쐬어라. 다시 내려올 거지?"
      },
      {
        id: "banchan_box",
        name: "매직 글씨 스텐 반찬통",
        emoji: "🥡",
        resource: "food_daily",
        desc: "뚜껑에 유성매직으로 큼지막하게 '304'라 적힌 묵직한 스테인리스 반찬통.",
        story: "빈 통 들고 언덕 아래 정순네 찬방 가 봐라. 이 통 내밀면 계란말이 한 줄은 더 얹어 주신다."
      },
      {
        id: "repair_kit",
        name: "만수 어르신의 만능 수리 파우치",
        emoji: "🧰",
        resource: "housing_living",
        desc: "십자드라이버, 테프론 테이프, 육각렌치와 윤활유가 반듯하게 꽂힌 가죽 파우치.",
        story: "문짝이나 세면대 조금 샜다고 집주인 부르면 수리비 바가지 쓴다. 테프론 세 바퀴만 감아 봐라. — 만수"
      },
      {
        id: "reading_magnifier",
        name: "불빛 돋보기와 동네 직통 번호표",
        emoji: "🔍",
        resource: "housing_legal",
        desc: "주민센터 야학에서 쓰던 휴대용 조명 돋보기와 수선집·철물점 직통 연락처 카드.",
        story: "계약서 깨알 약관 읽을 때도 쓰고, 급할 때 동네 어르신들께 정중히 기술 청할 때도 써라."
      },
      {
        id: "spice_tea_tin",
        name: "카다멈 홍차 틴케이스",
        emoji: "🫖",
        resource: "mental_crisis",
        desc: "은은한 카다멈과 계피 향이 배어 있는 양철 차통. 바닥에 티백 여분이 넉넉히 들어 있다.",
        story: "커피만 마시면 심장만 빨리 뛰고 글자가 안 읽혀요. 시험 전날 밤엔 이걸로 속부터 데우세요. — 타리크"
      },
      {
        id: "umbrella_stand",
        name: "현관의 이름 없는 장우산 두 자루",
        emoji: "☂️",
        resource: "health_medical",
        desc: "방문 뒤편에 세워 둔 튼튼한 곤색 장우산 두 자루. 손잡이에 '쓰고 제자리에' 스티커가 붙어 있다.",
        story: "소나기 올 때 우산값 아끼려다 감기약 값으로 열 배 나간다. 여분 하나는 옆 사람 씌워 주든가."
      },
      {
        id: "electric_blanket",
        name: "온도조절 일인용 전기장판",
        emoji: "🛏️",
        resource: "housing_living",
        desc: "작동 램프가 주황색으로 빛나는 일인용 전기요. 우풍 심한 겨울 자취방의 일등 공신이다.",
        story: "창가 쪽으로 코드 꽂고 저온에 맞춰 자라. 등허리만 따뜻해도 자퇴 생각 절반은 줄어든다."
      },
      {
        id: "suit_voucher",
        name: "백양세탁 정장 대여·수선권",
        emoji: "👔",
        resource: "career_special_care",
        desc: "학교 앞 노포 세탁소 도장이 찍힌 면접용 자켓 무료 대여 및 다림질 쿠폰.",
        story: "면접 한 번 보자고 비싼 정장 사지 마라. 세탁소 아저씨께 이 표 내밀면 셔츠 칼라까지 빳빳하게 잡아 주신다."
      },
      {
        id: "first_aid_pouch",
        name: "라벨 붙은 상비약 지퍼백",
        emoji: "💊",
        resource: "health_medical",
        desc: "해열진통제, 소화제, 밴드, 전자체온계가 용도별 견출지와 함께 정리된 투명 파우치.",
        story: "혼자 살 때 제일 서러운 게 새벽에 열나는데 약통 비어 있는 거다. 먹었으면 다음 사람을 위해 한 알씩 채워 둘 것."
      }
    ],

    resourcesStatic: [
      {
        id: "static_109",
        category: "mental_crisis",
        phone: "109",
        title: "자살예방 상담전화 109 (24시간 무료)",
        agency: "보건복지부 · 한국생명존중희망재단",
        summary: "삶이 버겁고 위기감이 들 때 국번 없이 109로 전화하면 24시간 전문가 위기상담을 받을 수 있습니다.",
        url: "https://www.kfsp.or.kr"
      },
      {
        id: "static_1577_0199",
        category: "mental_crisis",
        phone: "1577-0199",
        title: "정신건강 위기상담전화 1577-0199 (24시간)",
        agency: "보건복지부 국립정신건강센터 · 전국 정신건강복지센터",
        summary: "공황·불안·우울 등 정신건강 위기 시 거주 지역 정신건강복지센터 전문요원과 24시간 연결됩니다.",
        url: "https://www.ncmh.go.kr"
      },
      {
        id: "static_1388",
        category: "mental_crisis",
        phone: "1388",
        title: "청소년·청년 상담전화 1388 (만 24세 이하 · 문자·채팅 가능)",
        agency: "한국청소년상담복지개발원 청소년사이버상담센터",
        summary: "만 9~24세 후기청소년·대학생은 전화(1388)뿐 아니라 문자·웹 채팅으로 24시간 비대면 상담을 받을 수 있습니다.",
        url: "https://www.1388.go.kr"
      },
      {
        id: "static_129",
        category: "emergency_finance",
        phone: "129",
        title: "보건복지상담센터 129 (긴급복지 생계·의료·주거 위기상담)",
        agency: "보건복지부 보건복지상담센터",
        summary: "당장 생계비·병원비·방값이 막막한 위기 상황에서 긴급복지지원제도와 사회보장 급여 신청을 안내합니다.",
        url: "https://www.129.go.kr"
      },
      {
        id: "static_132",
        category: "housing_legal",
        phone: "132",
        title: "대한법률구조공단 법률·주택임대차 상담 132",
        agency: "대한법률구조공단",
        summary: "전·월세 보증금 미반환, 부당 관리비·계약 분쟁, 명의 도용 피해 등 무료 법률상담과 구조 절차를 안내합니다.",
        url: "https://www.klac.or.kr"
      }
    ],

    lessons: [
      {
        id: "les_respect_over_pity",
        title: "동정이 아니라 나란히 걷는 구실",
        text: "현금 봉투를 억지로 쥐여 줬을 때 끝방 문은 잠겼고, 영어 서류를 봐 달라며 나란히 걸었을 때 비로소 노란 약도가 돌아왔다.",
        who: "tariq"
      },
      {
        id: "les_let_them_give",
        title: "기꺼이 신세 지는 일도 우정이다",
        text: "빚진 채로 못 견디는 사람에게는 괜찮다고 손사래 치는 말보다, 내 빈 공책을 펼쳐 모르는 문제를 묻는 편이 더 따뜻한 답이었다.",
        who: "tariq"
      },
      {
        id: "les_line_not_wall",
        title: "딱 한 시간만 빌려주는 선",
        text: "밤새 대신 고쳐 준 과제는 새벽의 대리 출석 부탁으로 돌아왔고, 한 시간 뒤에 돌려달라던 충전기는 따뜻한 김밥 봉지로 돌아왔다.",
        who: "jun"
      },
      {
        id: "les_wait_own_click",
        title: "대신 덮어 주지 않고 옆에 앉기",
        text: "경고장을 숨겨 주는 거짓말 대신 떨리는 손이 직접 재수강 신청을 누를 때까지 자판기 커피를 두고 기다리는 밤이 있었다.",
        who: "jun"
      },
      {
        id: "les_face_not_back",
        title: "익명 경고장보다 문 두 번 두드리기",
        text: "단톡방의 익명 신고는 복도를 냉전으로 얼렸지만, 눈이 부은 얼굴과 마주 앉은 새벽 복도에서는 녹슨 옥상 열쇠가 건네졌다.",
        who: "mina"
      },
      {
        id: "les_shared_brake",
        title: "같이 싸우되 같이 다치지 않는 브레이크",
        text: "목소리 큰 이웃의 분노에 내용증명 한 장의 제동을 얹었을 때, 아무도 연체료를 물지 않고 복도의 평화를 지켰다.",
        who: "mina"
      },
      {
        id: "les_cut_name_echo",
        title: "지워 버린 이름이 돌아오는 길목",
        text: "성적표 한 줄을 위해 쉽게 빼 버린 이름은 좁은 복도 끝에서 다시 마주쳤고, 미련하게 메운 새벽 슬라이드는 뜻밖의 추천서로 남았다.",
        who: "sunwoo"
      },
      {
        id: "les_quiet_presence",
        title: "캐묻지 않고 놓아두는 캔커피",
        text: "무너진 완벽주의자에게 필요한 건 어설픈 위로의 말보다, 아무것도 묻지 않고 비상계단 난간에 올려 둔 미지근한 커피 한 캔이었다.",
        who: "sunwoo"
      },
      {
        id: "les_dignity_trade",
        title: "구걸도 적선도 아닌 정당한 밥값",
        text: "불쌍한 가게라며 떠들썩하게 동정을 모았을 땐 셔터가 내려갔고, 설거지 삼십 분과 맞바꾼 저녁상에는 계란말이 두 줄이 더 올랐다.",
        who: "jungsoon"
      },
      {
        id: "les_wait_not_take",
        title: "화면을 빼앗지 않고 기다리는 시간",
        text: "답답하다고 대신 눌러 준 주문기 앞에서는 어르신의 뒷모습만 굳었지만, 돋보기 너머로 직접 버튼을 누르신 날엔 수선집 불이 환해졌다.",
        who: "mansoo"
      },
      {
        id: "les_ask_with_courage",
        title: "무너지기 전에 문을 여는 용기",
        text: "혼자 다 해내겠다는 오기가 방 안의 산소를 갉아먹던 새벽, 부끄러움을 무릅쓰고 먼저 도움을 청한 한마디가 한 학기를 건져 올렸다.",
        who: null
      }
    ],

    events: [
      // =========================================================================
      // 0. 첫 판 빈 방에서도 생활 유산을 쉽게 얻는 입주 초반 사건 (거절해도 획득)
      // =========================================================================
      {
        id: "ev_first_week_closet",
        who: null,
        title: "침대 밑 수납장에 남은 전 세입자의 흔적",
        text: "짐을 풀다 침대 서랍 깊숙한 곳에서 접힌 일인용 전기장판 꾸러미를 발견했다. 작동은 멀쩡해 보이는데 남이 쓰던 침구라 그냥 쓸지 관리실 분실물함에 내려 둘지 망설여진다.",
        weight: 18,
        once: true,
        req: { maxSem: 2 },
        choices: [
          {
            label: "소독용 알코올로 깨끗이 닦아 내 침대 매트리스 위에 깐다",
            hint: "우풍 심한 밤을 버텨 줄 든든한 침구가 생긴다",
            effects: { mental: 1 },
            gainItem: "electric_blanket",
            result: "전원을 올리자 은은한 온기가 등허리를 감싼다. 낯설던 방바닥이 비로소 내 방처럼 느껴지기 시작했다."
          },
          {
            label: "찝찝해서 관리실에 반납하러 내려갔다가 주인 없는 분실 우산 두 자루를 얻어 온다",
            hint: "거절하고 내려가도 실용적인 현관 생활용품을 챙긴다",
            effects: { grade: 1 },
            gainItem: "umbrella_stand",
            result: "\"전기요는 내가 치울 테니 비 올 때 그 우산이나 가져가 쓰게.\" 관리인 아저씨가 튼튼한 곤색 장우산 두 자루를 안겨 주셨다."
          },
          {
            label: "수납장은 그대로 닫아 두고 동네 약국 개강 할인에서 상비약 지퍼백부터 맞춘다",
            hint: "작은 지출로 새벽 응급 상황에 대비할 약주머니를 갖춘다",
            effects: { money: -1, mental: 1 },
            gainItem: "first_aid_pouch",
            result: "해열제와 소화제, 체온계를 지퍼백에 나란히 적어 넣어 두니 혼자 자는 첫 주 밤이 한결 덜 불안하다."
          },
          {
            label: "장판은 분실물함에 맡기고 접힌 자국을 목탄으로 옮겨 첫 과제 표지를 그린다",
            hint: "주인을 찾아 주느라 알바 한 시간을 빼고 과제 소재를 건진다",
            req: { trait: "creative" },
            effects: { money: -1, grade: 1 },
            result: "낡은 천이 접힌 자리마다 다른 짙기의 선이 나왔다. 관리실에 다녀와 그 아래 ‘누가 여기서 잤을까’라고 적었다."
          },
          {
            label: "고향집 장판이랑 무늬가 똑같아 엄마에게 영상 전화로 보여 주며 방을 마저 정리한다",
            hint: "개강 준비가 늦어져도 낯선 방에 정이 든다",
            req: { trait: "homesick" },
            effects: { grade: -1, mental: 1 },
            gainItem: "electric_blanket",
            result: "‘그 꽃무늬 아직도 나오나?’ 엄마가 안방 바닥을 비춰 줬다. 두 화면을 맞대 보다가 개강 안내 방송을 놓쳤다. 장판은 내 침대에 깔았다."
          },
          {
            label: "물류센터 반품 검수하던 버릇대로 모델 번호와 흠집을 적어 관리실에 인계한다",
            hint: "수업 준비는 밀리지만 입주 비품 조사 일감을 얻는다",
            req: { trait: "veteran" },
            effects: { grade: -1, money: 1 },
            result: "아저씨가 내 글씨를 보더니 남은 방 비품도 세어 달라셨다. 복학 첫 주부터 출석부보다 재고표에 이름을 먼저 올렸다."
          },
          {
            label: "수술 뒤 병실에서처럼 말없이 추위를 참다가 이불을 들고 동전 세탁방으로 간다",
            hint: "세탁비를 내고 나니 남의 물건을 쓸지 고민하지 않아도 된다",
            req: { trait: "stoic" },
            effects: { money: -1, mental: 1 },
            result: "장판은 관리실에 맡겼다. 건조기에서 막 꺼낸 이불을 무릎에 둘렀다. 이 정도 호강은 혼자 누려도 아무도 모른다."
          },
          {
            label: "혼자 따뜻하게 잘 생각에 마음이 걸려 동생한테 장판 얘기를 먼저 꺼낸다",
            hint: "긴 통화로 예습은 못 해도 오늘 밤은 편하게 눕는다",
            req: { trait: "guilty" },
            effects: { grade: -1, mental: 1 },
            gainItem: "electric_blanket",
            result: "‘거기다 내 자리도 따뜻하게 해 놔. 방학에 놀러 갈 거야.’ 침대 절반을 비워 두고 장판을 폈다. 한 사람 누울 자리도 빠듯했다."
          },
          {
            label: "퇴소할 때 배운 대로 장판이 발견된 자리부터 사진으로 남기고 비품 목록에 확인 도장을 받는다",
            hint: "첫 강의에 늦어도 이사 나갈 때 쓸 기록이 남는다",
            req: { trait: "independent" },
            effects: { grade: -1, mental: 1 },
            result: "목록 맨 아래 ‘전 입주자 물건 인계함’ 옆에 도장이 찍혔다. 나중에 내 짐도 아닌 걸 물어낼까 봐 졸이던 마음이 풀렸다."
          }
        ]
      },

      {
        id: "ev_orientation_booth",
        who: null,
        title: "학생회관 앞 개강 나눔 천막",
        text: "수업 끝나고 나오는 길에 자취생 복지위원회가 천막을 치고 생활 안전 키트를 나눠 주고 있다. 설문지를 쓰면 약 파우치를 주는데 줄이 꽤 길다.",
        weight: 17,
        once: true,
        req: { maxSem: 2 },
        choices: [
          {
            label: "줄을 서서 설문을 마치고 상비약과 체온계가 든 지퍼백을 받아 온다",
            hint: "약간의 발품으로 자취방 필수 구급약을 챙긴다",
            effects: { mental: 1 },
            gainItem: "first_aid_pouch",
            result: "작은 지퍼백 안에 진통제부터 밴드까지 알차게 들어 있다. 책상 첫째 칸에 고이 넣어 두었다."
          },
          {
            label: "긴 줄은 사양하고 옆 세탁소 제휴 바구니에서 면접 정장 무료 대여권만 집어 온다",
            hint: "기다리지 않고도 나중에 요긴할 쿠폰 한 장이 남는다",
            effects: { grade: 1 },
            gainItem: "suit_voucher",
            result: "도장이 선명히 찍힌 '백양세탁 정장 대여·다림질권'을 지갑 안쪽에 꽂아 두었다. 언젠가 급한 발표나 면접 날 제값을 할 것이다."
          },
          {
            label: "줄 한가운데 설 엄두가 안 나 천막 접을 때 다시 오겠다고 이름을 남긴다",
            hint: "다시 오느라 수업 끝부분을 놓치지만 숨 돌릴 틈이 생긴다",
            req: { trait: "anxious" },
            effects: { grade: -1, mental: 1 },
            gainItem: "first_aid_pouch",
            result: "칠판에 마지막 문제가 올라갈 때 가방을 쌌다. 사람이 빠진 천막에서 설문을 마치자 손끝에 잡힌 파우치 지퍼가 차가웠다."
          },
          {
            label: "공짜로 받긴 영 쑥스러워 천막 걷는 일까지 하고 내 몫을 받아 온다",
            hint: "예습할 시간은 줄지만 다음에 쓸 약값은 아낀다",
            req: { trait: "prideful" },
            effects: { grade: -1, money: 1 },
            gainItem: "first_aid_pouch",
            result: "천막 끈을 다 감자 위원이 ‘오늘 일당입니다’ 하며 파우치를 내밀었다. 농담인 줄 알면서도 그제야 손이 나갔다."
          },
          {
            label: "장학 서류에 붙일 생활비 내역을 꺼내 설문 빈칸을 실제 쓴 금액으로 하나씩 채운다",
            hint: "알바 한 시간을 놓치지만 생활비 조사 과제에 쓸 자료를 건진다",
            req: { trait: "earnest" },
            effects: { money: -1, grade: 1 },
            gainItem: "first_aid_pouch",
            result: "내가 쓴 교통비를 보고 위원이 숫자를 잘못 적은 줄 알았단다. 파우치를 받아 들고 과제 첫 줄에 버스 환승 횟수부터 썼다."
          },
          {
            label: "‘공짜라더니 어디까지 적으라는 거야.’ 설문 뒷장의 선택 항목부터 확인한다",
            hint: "줄에서 시간을 쓰지만 연락처를 남기지 않고 필요한 물건을 받는다",
            req: { trait: "cynical" },
            effects: { grade: -1, money: 1 },
            gainItem: "first_aid_pouch",
            result: "예전에 구직 설문을 쓰고 한 달이나 광고 전화에 시달렸다. 이번엔 전화번호 칸을 비운 채 파우치를 챙겼다. 강의실로 돌아오니 출석은 끝나 있었다."
          },
          {
            label: "동생을 돌보러 집에 갈 때마다 빠뜨리던 물건을 적어 가며 파우치 구성을 확인한다",
            hint: "강의 영상을 볼 시간은 줄어도 이번엔 내 몫까지 챙긴다",
            req: { trait: "caregiver" },
            effects: { grade: -1, mental: 1 },
            gainItem: "first_aid_pouch",
            result: "노트에 쓴 목록 끝에 내 이름으로 한 줄을 더 그었다. 버스에서 볼 강의 영상은 반밖에 못 봤지만 이번엔 내 체온계도 가방에 있다."
          },
          {
            label: "긴 줄에서 파우치를 그리다가 복지위 안내장에 들어갈 삽화 한 컷을 맡는다",
            hint: "내 크로키 과제는 밀리지만 소액의 그림값을 받는다",
            req: { trait: "creative" },
            effects: { grade: -1, money: 1 },
            result: "마지막 파우치가 나갈 때쯤 내 그림에도 지퍼가 달렸다. 과제 크로키 한 장은 못 채웠지만 다음 안내장 구석에 내 이름이 들어간다."
          }
        ]
      },

      {
        id: "ev_rainy_entrance_rack",
        who: null,
        title: "장마 첫날 현관의 뒤엉킨 우산통",
        text: "건물 현관 우산꽂이에 살이 부러진 비닐우산과 주인 잃은 장우산들이 뒤엉켜 통로를 막고 있다. 관리인 아저씨가 분리수거를 하려다 허리를 두드리신다.",
        weight: 15,
        once: true,
        req: { maxSem: 3 },
        choices: [
          {
            label: "십 분만 거들어 부러진 우산을 골라내고 멀쩡한 무주인 장우산 두 자루를 분양받는다",
            hint: "잠깐 손을 보태고 튼튼한 우산 두 자루를 얻는다",
            effects: { mental: 1 },
            gainItem: "umbrella_stand",
            result: "\"작년 졸업생들이 두고 간 거라 버리려던 참이었어. 방에 두고 써!\" 현관문 뒤에 우산 두 자루가 나란히 섰다."
          },
          {
            label: "바쁜 걸음으로 지나쳐 방에 올라와 창틀 방음 정리를 하다 미개봉 귀마개 통을 건진다",
            hint: "내 방 정리에 집중해도 쓸 만한 방음 소품이 나온다",
            effects: { grade: 1 },
            gainItem: "earplug_jar",
            result: "블라인드 뒤쪽 선반 구석에서 건전지 넣는 빗소리 스피커와 새 귀마개 통을 찾아냈다. 얇은 벽 너머 소음 걱정을 덜었다."
          },
          {
            label: "물류센터에서 하던 대로 빈 상자 세 개를 펴고 우산을 상태별로 분류한다",
            hint: "첫 수업엔 늦어도 짧은 정리 일당을 받는다",
            req: { trait: "veteran" },
            effects: { grade: -1, money: 1 },
            result: "손이 먼저 움직였다. 통로가 뚫리자 관리인 아저씨가 내 손바닥에 작업비를 쥐여 주셨다. 첫 강의 출석은 이미 끝나 있었다."
          },
          {
            label: "아저씨 눈치를 보다 우산 정리에 주인 찾아 주는 그림 공고까지 덜컥 맡는다",
            hint: "작업실엔 늦지만 공고 재료비와 수고비를 받는다",
            req: { trait: "people_pleaser" },
            effects: { grade: -1, money: 1 },
            result: "비슷한 검정 우산 일곱 개를 그리느라 오전이 다 갔다. 손잡이 무늬를 보고 제 걸 찾아가는 사람이 생기자 아저씨가 수고비를 얹어 주셨다."
          },
          {
            label: "야간 근무를 마치고 돌아올 때마다 남아 있던 우산부터 골라 사진을 찍는다",
            hint: "낮잠은 줄지만 주인을 찾아 주고 내 우산 값도 아낀다",
            req: { trait: "night_owl" },
            effects: { mental: -1, money: 1 },
            gainItem: "umbrella_stand",
            result: "‘그거 첫차 타려고 뛰다가 놓고 간 건데!’ 사진을 본 빵집 직원이 달려왔다. 끝내 주인이 안 나타난 장우산은 관리인 아저씨가 내게 주셨다."
          },
          {
            label: "관리인 아저씨 혼자 묶기 벅차 보여 내 돈으로 큰 고무 끈과 작업 장갑 두 켤레를 사 온다",
            hint: "철물점에 돈을 쓰지만 둘이 나누니 마음이 한결 가볍다",
            req: { trait: "generous" },
            effects: { money: -1, mental: 1 },
            result: "아저씨가 한쪽 장갑에 내 호수를 적어 현관에 걸어 두셨다. ‘다음엔 그냥 달라고 해.’ 내 몫까지 남겨 두실 줄은 몰랐다."
          },
          {
            label: "체육관 장비실에서 배운 대로 긴 우산부터 눕혀 묶고 끌차를 빌려 온다",
            hint: "무릎에 힘을 덜 주는 대신 강의 앞부분을 놓친다",
            req: { trait: "ex_athlete" },
            effects: { grade: -1, mental: 1 },
            gainItem: "umbrella_stand",
            result: "허리를 두드리던 아저씨가 끌차 손잡이를 같이 잡았다. 장비 옮길 때 늘 내 옆에 서던 후배 생각이 나서 한참 웃었다. 멀쩡한 두 자루는 방으로 가져왔다."
          },
          {
            label: "첫 자취 때 모아 둔 동네 수선집 번호로 전화를 걸어 우산 수리 견적을 받아 온다",
            hint: "수선집을 오가느라 수업은 놓쳐도 새 우산 값은 아낀다",
            req: { trait: "independent" },
            effects: { grade: -1, money: 1 },
            gainItem: "umbrella_stand",
            result: "아저씨와 같이 살릴 우산만 골라 들고 언덕을 두 번 오갔다. 수업은 반이나 지나 있었지만 수선집에서 돌아온 두 자루가 현관에 섰다."
          },
          {
            label: "장학생 근로 일지 쓰듯 우산마다 번호를 붙이고 찾아갈 날짜를 적은 표를 만든다",
            hint: "첫 강의 필기를 놓치는 대신 분실물 정리 일당을 받는다",
            req: { trait: "earnest" },
            effects: { grade: -1, money: 1 },
            result: "부러진 우산까지 칸을 따로 그렸더니 아저씨가 근로 시간도 십 분 단위로 꼼꼼히 적어 주셨다. 친구한테 빌린 첫 시간 필기는 딱 두 줄이었다."
          }
        ]
      },

      // =========================================================================
      // 1. 이준 (jun) 4단계 아크 — 경계선과 자립
      // =========================================================================
      {
        id: "ev_jun_charger",
        who: "jun",
        arc: { char: "jun", stage: 1 },
        title: "밤 열한 시의 노크",
        text: "옆방 새내기 이준이 끊어진 노트북 충전선을 들고 문 앞에 서 있다. \"자정까지 레포트 내야 하는데 충전기가 죽었어요… 살려 주세요, 진짜 이번 한 번만요!\"",
        weight: 15,
        once: true,
        req: { maxSem: 3 },
        choices: [
          {
            label: "방에 들여 충전기도 빌려주고 엉성한 레포트 문장까지 밤새 대신 고쳐 준다",
            hint: "준은 감동하겠지만 내 과제 시간은 날아간다",
            lessonMiss: "les_line_not_wall",
            effects: { mental: -1, grade: -1, bond: { jun: 2 } },
            setFlags: ["jun_spoiled"],
            schedule: { event: "ev_chain_jun_overstep", after: 2 },
            result: "\"와, 진짜 은인이세요! 앞으로 무슨 일 있으면 저한테 다 말만 하세요!\" 준은 새벽 두 시가 넘어서야 신나서 자기 방으로 돌아갔다."
          },
          {
            label: "\"한 시간 뒤엔 나도 써야 해.\" 충전기만 빌려주고 문 앞에서 선을 긋는다",
            hint: "조금 서운해해도 서로의 페이스를 지킨다",
            lesson: "les_line_not_wall",
            effects: { bond: { jun: 1 } },
            setFlags: ["jun_bounded"],
            schedule: { event: "ev_chain_jun_bento", after: 2 },
            result: "준은 멋쩍게 뒷머리를 긁적이더니 정확히 약속 시각 전에 초코우유 하나를 얹어 충전기를 돌려주었다. \"덕분에 제 손으로 마감 세이프했어요!\""
          },
          {
            label: "내일 아침 시험이라며 미안하다고 문을 닫는다",
            hint: "방은 조용해지지만 복도 공기가 서늘해진다",
            effects: { grade: 1, bond: { jun: -2 } },
            result: "문 너머로 잠시 정적이 흐르더니 터덜터덜 옆방 도어락 열리는 소리가 났다. 괜히 책이 눈에 잘 안 들어온다."
          },
          {
            label: "밤에도 여는 역 앞 매장에 택시로 다녀올 테니 준에게 충전기 규격을 확인해 달라고 한다",
            hint: "왕복 차비가 제법 들지만 준이 마감에 맞출 수 있다",
            req: { trait: "generous" },
            effects: { money: -2, bond: { jun: 2 } },
            result: "준이 노트북 밑면 사진을 보내 줬다. 돌아오는 택시 미터기가 무섭게 뛰더니 밤 열한 시 오십칠 분에 제출 완료 사진이 왔다."
          },
          {
            label: "원정 숙소에서 쓰던 멀티 충전기를 가져와 준과 남은 시간을 전후반으로 나눈다",
            hint: "내 연습 문제를 덜 풀고 충전 시간만 공평하게 나눈다",
            req: { trait: "ex_athlete" },
            lesson: "les_line_not_wall",
            effects: { grade: -1, bond: { jun: 1 } },
            setFlags: ["jun_bounded"],
            schedule: { event: "ev_chain_jun_bento", after: 2 },
            result: "타이머가 울리자 준이 제 손으로 선을 뽑았다. 파일은 자기가 마무리하겠다는 말에 경기 끝난 뒤처럼 손바닥을 마주쳤다."
          },
          {
            label: "준의 울상을 못 이겨 충전기를 빌려주고 레포트 표지까지 손봐 준다",
            hint: "준은 좋아하지만 내 외주 마감은 더 빠듯해진다",
            req: { trait: "people_pleaser" },
            effects: { mental: -1, bond: { jun: 1 } },
            setFlags: ["jun_spoiled"],
            schedule: { event: "ev_chain_jun_overstep", after: 2 },
            result: "표지만 해 준다던 게 목차에 쪽 번호까지 달아 주고 말았다. ‘다음에도 부탁해도 돼요?’ 묻는 준에게 또 웃어 버렸다."
          },
          {
            label: "‘빌려주는 건 서로 하는 거야.’ 충전기를 내주며 다음 주 대타를 부탁해 본다",
            hint: "오늘 밤 내 과제는 늦지만 혼자 끙끙대던 근무표가 풀린다",
            req: { trait: "prideful" },
            effects: { grade: -1, mental: 1, bond: { jun: 1 } },
            result: "준이 다음 주 근무표를 확인하더니 토요일 하루는 된단다. 꺼진 노트북에 비친 내 표정이 우스웠다. 부탁 한마디 하는 게 이렇게 어렵다니."
          },
          {
            label: "준이 내 충전기를 쓰는 동안 내 장학금 보고서와 준의 참고문헌을 나란히 대조한다",
            hint: "잠을 줄이는 대신 둘 다 빠뜨린 출처를 찾는다",
            req: { trait: "earnest" },
            effects: { mental: -1, grade: 1, bond: { jun: 1 } },
            result: "준이 내 보고서에서 빠진 연도를 먼저 짚었다. 충전기를 빌리러 온 애한테 빨간 펜까지 빌려 가며 빈칸을 메웠다."
          },
          {
            label: "군대에서 당직 서던 식으로 준과 충전 순번을 짜고 나는 종이에 전공 기초를 다시 푼다",
            hint: "한 줄씩 손으로 풀다 보니 잠은 줄어도 잊었던 공식이 떠오른다",
            req: { trait: "veteran" },
            effects: { mental: -1, grade: 1, bond: { jun: 1 } },
            result: "‘교대합니다.’ 준이 각을 잡고 충전기를 돌려줬다. 삼 년 전 필기에서 한 줄로 넘긴 식을 이번엔 종이 한 장 가득 풀어 놨다."
          },
          {
            label: "동생 숙제 봐주던 식으로 준에게 마감 알람을 맞춰 주고 그 틈에 집으로 전화한다",
            hint: "저녁 공부가 밀리지만 집안일 하나를 제때 끝낸다",
            req: { trait: "caregiver" },
            effects: { grade: -1, mental: 1, bond: { jun: 1 } },
            result: "동생이 준비물 이름을 다 불러 줄 즈음 옆방에서 알람이 울렸다. 준이 충전기를 돌려주며 내 책상에 굴러다니던 연필까지 깎아 놨다."
          },
          {
            label: "문은 반쯤만 열고 준에게 충전기 돌려줄 시각을 문자로 남겨 달라고 한다",
            hint: "반납 시각까지 마음이 쓰여도 방에 들이지 않고 도울 수 있다",
            req: { trait: "guarded" },
            effects: { mental: -1, bond: { jun: 1 } },
            result: "‘열한 시 오십오 분.’ 약속한 시각에 문고리에서 작은 소리가 났다. 준은 충전기 선을 내가 감아 둔 모양 그대로 돌려줬다."
          }
        ]
      },

      {
        id: "ev_chain_jun_overstep",
        who: "jun",
        arc: { char: "jun", stage: 2 },
        title: "선을 넘은 단골 부탁",
        text: "그때 레포트를 봐줬던 준이 이번엔 술 냄새를 풍기며 새벽에 문을 두드렸다. \"이번 달 카드값이 빵꾸났는데 조금만 메워 주시면 안 돼요? 내일 아침 교양 대리 출석도 한 번만요…\"",
        weight: 0,
        once: true,
        req: { flags: ["jun_spoiled"] },
        choices: [
          {
            label: "한숨을 쉬며 비상금을 쪼개 빌려주고 아침 수업 대리 출석까지 간다",
            hint: "지갑도 멘탈도 크게 흔들리고 적발 위험이 크다",
            lessonMiss: "les_line_not_wall",
            effects: { money: -2, mental: -1, bond: { jun: 1 } },
            chance: {
              p: 0.55,
              fail: {
                effects: { money: -2, mental: -2, grade: -2, bond: { jun: -1 } },
                result: "교수님이 호명 출석을 부르는 바람에 대리 출석이 현장에서 걸렸다. 학점 경고와 함께 준과의 사이까지 어색하게 얼어붙었다."
              }
            },
            result: "간신히 출석은 넘겼지만 통장 잔고를 보니 속이 쓰리다. 준은 다음 달엔 꼭 갚겠다는 짧은 이모티콘만 보냈다."
          },
          {
            label: "\"여기까지가 선이야. 돈도 출석도 네가 감당해.\" 단호하게 돌려보낸다",
            hint: "준과의 관계는 크게 틀어지겠지만 나를 지킨다",
            lesson: "les_line_not_wall",
            effects: { mental: -1, bond: { jun: -3 } },
            result: "준의 얼굴이 순식간에 붉어졌다. \"그땐 언제든 말하라면서요… 알았어요.\" 쾅 닫히는 옆방 문소리가 복도를 울렸다."
          },
          {
            label: "군대에서 수도 없이 들은 ‘내일 갚겠다’는 말이라며 방문에 붙인 근로 공고를 떼어 준다",
            hint: "말투 때문에 준의 빈정은 상해도 내일 내 수업은 지킨다",
            req: { trait: "cynical" },
            effects: { grade: 1, bond: { jun: -1 } },
            result: "‘군대 얘기까지 나와요?’ 준이 투덜대면서도 공고를 접어 넣었다. 다음 날 아침엔 내 이름이 불릴 때만 대답했다."
          }
        ]
      },

      {
        id: "ev_chain_jun_bento",
        who: "jun",
        arc: { char: "jun", stage: 2 },
        title: "문고리에 걸린 비닐봉지",
        text: "도서관에서 돌아오니 방문 고리에 아직 온기가 남은 도시락 봉지와 코팅된 카드 한 장이 걸려 있다. 옆방 문이 빼꼼 열리며 편의점 조끼 차림의 준이 고개를 내밀었다.",
        weight: 0,
        once: true,
        req: { flags: ["jun_bounded"] },
        choices: [
          {
            label: "고맙게 받아 들고 복도에 앉아 같이 야식을 나눠 먹는다",
            hint: "배도 마음도 든든해지고 유용한 시간표가 생긴다",
            lesson: "les_line_not_wall",
            effects: { money: 1, mental: 2, bond: { jun: 2 } },
            gainItem: "convenience_card",
            result: "\"그때 딱 한 시간만 빌려주신 덕분에 제가 직접 끝내는 버릇 들였거든요. 이거 우리 점포 폐기 나오는 시간표예요!\" 따뜻한 김밥이 목으로 넘어간다."
          },
          {
            label: "도시락만 받고 피곤하다며 일찍 들어가 쉰다",
            hint: "실속 있게 기력과 식비를 챙긴다",
            effects: { money: 1, mental: 1, bond: { jun: 1 } },
            gainItem: "convenience_card",
            result: "준은 씩 웃으며 손을 흔들었다. 봉지 안에는 편의점 세 곳의 폐기 도시락 시각이 꼼꼼히 적힌 카드가 들어 있었다."
          },
          {
            label: "다음 교대까지 시간이 남아 준과 도시락을 나눠 먹으며 마감 요령을 적어 준다",
            hint: "복습할 시간을 내주고 야간 근무 동료를 얻는다",
            req: { trait: "night_owl" },
            effects: { grade: -1, mental: 1, bond: { jun: 1 } },
            result: "준이 영수증 뒤에 내가 불러 준 순서대로 적었다. 맨 아래에 작은 글씨로 ‘선배 밥부터 챙기기’가 한 줄 더 늘었다."
          }
        ]
      },

      {
        id: "ev_jun_probation",
        who: "jun",
        arc: { char: "jun", stage: 3 },
        title: "뜯지 않은 학사경고 우편물",
        text: "일주일째 수업에서 안 보이던 준의 방문 밑에 교무처 등기 안내장이 구겨진 채 꽂혀 있다. 방에서 나온 준이 창백한 얼굴로 매달린다. \"엄마한테 확인 전화 오면 저랑 도서관에 있다고 한 번만 둘러대 주시면 안 돼요?\"",
        weight: 15,
        once: true,
        req: { minSem: 3, maxSem: 6, bondMin: { jun: 0 } },
        choices: [
          {
            label: "안쓰러운 마음에 어머니 전화를 대신 둘러대 주고 내 교양 요약본까지 넘겨준다",
            hint: "당장 준은 안도하겠지만 문제를 덮어 두는 거짓말이다",
            lessonMiss: "les_wait_own_click",
            effects: { mental: -1, grade: -1, bond: { jun: 1 } },
            setFlags: ["jun_covered_lie"],
            schedule: { event: "ev_chain_jun_dropout", after: 2 },
            result: "\"진짜 살았어요, 이번 한 번만 넘기면 정신 차릴게요!\" 준은 다시 방문을 걸어 잠갔고, 방 안에서는 밤새 게임 효과음만 새어 나왔다."
          },
          {
            label: "거짓말은 거절하고, 옆에 앉아 학사상담과 재수강 신청을 본인 손으로 누를 때까지 기다린다",
            hint: "내 저녁 시간은 날아가지만 도망칠 구석을 막아 준다",
            lesson: "les_wait_own_click",
            effects: { mental: -1, bond: { jun: 2 } },
            setFlags: ["jun_clicked_self"],
            schedule: { event: "ev_chain_jun_comeback", after: 1 },
            result: "마우스를 쥔 준의 손끝이 한참을 떨렸다. 한 시간이 지나서야 상담 예약 완료 창이 떴고, 준은 코끝이 빨개진 채 처음으로 본가에 직접 전화를 걸었다."
          },
          {
            label: "카다멈 홍차를 따뜻하게 우려 손에 쥐여 준 뒤 정정 신청 화면을 스스로 열게 한다",
            hint: "유산 아이템: 소모 없이 차분하게 자립의 첫 클릭을 돕는다",
            req: { heirloom: "spice_tea_tin" },
            lesson: "les_wait_own_click",
            effects: { mental: 1, bond: { jun: 2 } },
            setFlags: ["jun_clicked_self"],
            schedule: { event: "ev_chain_jun_comeback", after: 1 },
            result: "향긋한 차 김에 거친 숨을 고른 준이 스스로 포털 창을 열었다. \"도망치는 거 오늘까지만 할게요. 옆에 계셔 줘서 고마워요.\""
          },
          {
            label: "장학금 때문에 외워 둔 교무처 창구 번호를 적어 주고 준이 직접 전화할 때까지 기다린다",
            hint: "내 복습 시간은 줄어도 거짓말에 끼지 않는다",
            req: { trait: "earnest" },
            lesson: "les_wait_own_click",
            effects: { grade: -1, bond: { jun: 1 } },
            setFlags: ["jun_clicked_self"],
            schedule: { event: "ev_chain_jun_comeback", after: 1 },
            result: "준이 떨리는 목소리로 계절학기 신청 날짜를 받아 적었다. 나는 옆에서 장학금 서류 귀퉁이에 내일 볼 범위를 다시 옮겨 썼다."
          },
          {
            label: "보호자 대신 내 이름으로 서류를 떼던 날 얘기를 하고 준과 교무처 번호표를 뽑는다",
            hint: "내 얘기를 꺼내기가 버겁지만 준이 직접 절차를 밟는다",
            req: { trait: "independent" },
            lesson: "les_wait_own_click",
            effects: { mental: -1, bond: { jun: 1 } },
            setFlags: ["jun_clicked_self"],
            schedule: { event: "ev_chain_jun_comeback", after: 1 },
            result: "‘학생 본인이 왔는데요.’ 준이 내 말을 연습하듯 따라 했다. 창구가 열리자 내 앞을 지나 혼자 걸어갔다."
          }
        ]
      },

      {
        id: "ev_chain_jun_dropout",
        who: "jun",
        arc: { char: "jun", stage: 4 },
        title: "트럭에 실려 나가는 옆방 짐",
        text: "그때 둘러대 줬던 거짓말이 연속 학사경고와 함께 터졌다. 주말 아침, 굳은 표정의 준 아버지가 용달차에 박스를 싣고 준은 내 눈을 피한 채 고개만 숙이고 계단을 내려간다.",
        weight: 0,
        once: true,
        req: { flags: ["jun_covered_lie"] },
        choices: [
          {
            label: "계단 끝까지 따라 내려가 미안하다는 말 대신 악수를 건넨다",
            hint: "씁쓸한 후회가 오래 남아 마음이 가라앉는다",
            lessonMiss: "les_wait_own_click",
            effects: { mental: -2 },
            result: "\"그때 그냥 혼나게 두셨어야 했는데… 농담이에요. 건강하세요.\" 텅 빈 옆방 문이 열려 있는 복도가 유난히 춥다."
          },
          {
            label: "창문 너머로 트럭이 골목을 빠져나가는 모습만 조용히 지켜본다",
            hint: "도와준다는 착각이 남긴 무게가 적지 않다",
            lessonMiss: "les_wait_own_click",
            effects: { mental: -1, grade: -1 },
            result: "좋은 사람으로 남고 싶어서 해 준 거짓말이 결국 누구도 구하지 못했다는 생각에 한동안 책장이 넘어가지 않았다."
          }
        ]
      },

      {
        id: "ev_chain_jun_comeback",
        who: "jun",
        arc: { char: "jun", stage: 3 },
        title: "계절학기를 마친 근로장학생",
        text: "계절학기로 경고를 면한 준이 도서관 근로 명찰을 달고 방문을 두드렸다. \"첫 근로 월급 탔어요! 세탁소 아저씨한테 단골 쿠폰도 받아 왔는데 이거 꼭 쓰세요.\"",
        weight: 0,
        once: true,
        req: { flags: ["jun_clicked_self"] },
        choices: [
          {
            label: "기특하다고 등짝을 두드려 주고 세탁소 정장 대여권을 받아 둔다",
            hint: "마음이 환해지고 면접에 쓸 세탁소 쿠폰이 생긴다",
            lesson: "les_wait_own_click",
            effects: { mental: 2, bond: { jun: 1 } },
            gainItem: "suit_voucher",
            result: "\"엄마한테 솔직히 말하니까 죽을 것 같더니, 막상 말하고 나니 살 것 같더라고요.\" 준의 걸음걸이가 전보다 훨씬 단단해졌다."
          },
          {
            label: "쿠폰과 함께 준이 정리한 교양 기출 노하우를 들으며 시험 대비를 한다",
            hint: "학점과 세탁소 쿠폰을 함께 챙긴다",
            effects: { grade: 1, mental: 1 },
            gainItem: "suit_voucher",
            result: "스스로 바닥을 찍고 올라온 사람 특유의 꼼꼼한 공부법이 의외로 큰 도움이 됐다."
          },
          {
            label: "괜찮다는 말이 먼저 나오려는 걸 참고 재활 때 닳은 바지 수선을 준에게 부탁한다",
            hint: "맡기러 같이 가느라 복습은 늦지만 수선비를 아낀다",
            req: { trait: "stoic" },
            effects: { grade: -1, money: 1, bond: { jun: 1 } },
            result: "준이 내 바지 무릎을 살피더니 아무것도 묻지 않고 수선집 문을 열어 줬다. 나도 이번엔 고맙다고만 했다."
          }
        ]
      },

      {
        id: "ev_jun_mentor",
        who: "jun",
        arc: { char: "jun", stage: 4 },
        title: "복도에서 들려온 익숙한 한마디",
        text: "방문을 열려는데 복도에서 막 입주한 신입생이 준에게 충전기와 과제 파일을 빌려 달라며 울상을 짓고 있다. 준이 내 방문 쪽을 힐끔 보더니 웃음을 참으며 입을 연다.",
        weight: 16,
        once: true,
        req: { minSem: 6, bondMin: { jun: 2 }, flags: ["jun_clicked_self"] },
        choices: [
          {
            label: "문가에 기대서서 준이 신입생에게 선을 긋는 모습을 흐뭇하게 지켜본다",
            hint: "한 사람의 성장을 목격한 보람이 마음을 크게 채운다",
            lesson: "les_line_not_wall",
            effects: { mental: 2, bond: { jun: 2 } },
            result: "\"충전기는 딱 한 시간만 빌려줄게. 대신 결론 문단은 네 손으로 써야 안 망한다!\" 신입생이 돌아간 뒤 준과 눈이 마주쳐 둘 다 웃음을 터뜨렸다."
          },
          {
            label: "방에서 귤 두 개를 꺼내 나가 신입생과 준 손에 하나씩 올려 준다",
            hint: "훈훈한 층 분위기와 함께 학업 집중력도 오른다",
            effects: { mental: 1, grade: 1, bond: { jun: 1 } },
            result: "\"저도 이제 어엿한 선배 같죠?\" 준이 으쓱하며 귤껍질을 까서 내 쪽으로 먼저 내밀었다."
          }
        ]
      },

      // =========================================================================
      // 2. 타리크 (tariq) 5단계 심화 아크 — 자존심, 구실, 그리고 기꺼이 빚지는 우정
      // =========================================================================
      {
        id: "ev_tariq_fever",
        who: "tariq",
        arc: { char: "tariq", stage: 1 },
        title: "복도 끝방의 거친 숨소리",
        text: "공동 세탁실 앞을 지나는데 끝방 유학생 타리크가 벽을 짚고 주저앉아 불덩이 같은 숨을 몰아쉬고 있다. 다가서자 그는 손사래를 쳤다. \"보험 아직 안 나왔어요. 동정하는 거면 그냥 가세요.\"",
        weight: 16,
        once: true,
        req: { maxSem: 3 },
        choices: [
          {
            label: "봉투에 내 현금을 넣어 \"갚지 않아도 된다\"며 억지로 손에 쥐여 준다",
            hint: "선의지만 자존심 강한 사람에겐 상처가 될 수 있다",
            lessonMiss: "les_respect_over_pity",
            effects: { money: -2, bond: { tariq: -1 } },
            setFlags: ["tariq_pity"],
            schedule: { event: "ev_chain_tariq_wall", after: 2 },
            result: "타리크는 입술을 꽉 깨물더니 아무 말 없이 방문을 잠가 버렸다. 복도에 서 있는 내 손만 민망해졌다."
          },
          {
            label: "\"나도 감기약 사러 무료 야간진료소 가는데, 영어 서류 해석 좀 도와줘.\" 동행을 청한다",
            hint: "오늘 밤 내 공부는 포기해야 하지만 구실이 자연스럽다",
            lesson: "les_respect_over_pity",
            effects: { mental: -1, grade: -1, bond: { tariq: 2 } },
            gainItem: "clinic_memo",
            setFlags: ["tariq_equal"],
            schedule: { event: "ev_chain_tariq_thanks", after: 1 },
            result: "타리크가 잠시 나를 바라보더니 천천히 외투를 챙겨 입었다. 대기실 의자에서 수액을 맞으며 타리크가 노란 메모지에 진료소와 심야 약국 약도를 그려 내 손에 쥐여 주었다."
          },
          {
            label: "본인이 싫다는데 억지로 끼어들 수 없어 생수 한 병만 문 앞에 두고 온다",
            hint: "누구도 다치지 않지만 거리는 좁혀지지 않는다",
            effects: { mental: -1 },
            result: "다음 날 아침 생수병은 사라져 있었지만, 끝방 문은 사흘 내내 굳게 닫혀 있었다."
          },
          {
            label: "새벽 교대 길에 봐 둔 야간 약국에 전화해 진료소를 묻고 타리크와 탈 택시를 부른다",
            hint: "택시비를 내면 낯선 밤길을 같이 갈 수 있다",
            req: { trait: "night_owl" },
            effects: { money: -1, bond: { tariq: 1 } },
            result: "약사가 알려 준 야간 진료소 앞에서 내렸다. 매일 이 시간에 일하냐는 타리크의 물음에 나도 모르게 하품으로 대답했다."
          },
          {
            label: "동생 병원 갈 때 쓰는 수첩을 펴고 타리크가 접수대에서 묻고 싶은 말을 받아 적는다",
            hint: "저녁 공부를 접고 낯선 창구에 함께 선다",
            req: { trait: "caregiver" },
            lesson: "les_respect_over_pity",
            effects: { grade: -1, bond: { tariq: 1 } },
            setFlags: ["tariq_equal"],
            schedule: { event: "ev_chain_tariq_thanks", after: 1 },
            result: "수첩을 건네자 타리크가 질문 옆에 영어로 답을 적었다. 돌아오는 길엔 내 수첩 빈 칸에 야간 진료소 약도를 그려 줬다."
          },
          {
            label: "한 걸음 떨어져서 혼자 살며 모아 둔 야간 진료 연락처를 타리크에게 읽어 준다",
            hint: "마음이 쓰여 잠을 설치지만 사정을 캐묻지 않는다",
            req: { trait: "guarded" },
            effects: { mental: -1, bond: { tariq: 1 } },
            result: "번호를 두 번 불러 주고 내 방으로 돌아왔다. 복도에서 전화하는 목소리가 멎을 때까지 한참을 문에 등을 대고 있었다."
          },
          {
            label: "아플 때 질문부터 쏟아지는 게 싫었던 기억에 타리크가 부탁할 때까지 세탁실 벤치를 지킨다",
            hint: "실습 준비를 미루고 곁을 지켜 준다",
            req: { trait: "stoic" },
            effects: { grade: -1, bond: { tariq: 1 } },
            result: "세탁기가 멈추기도 전에 타리크가 먼저 입을 열었다. ‘나 좀 부축해 줄래요?’ 재활 첫날 나도 그 한마디가 그렇게 안 나왔다."
          }
        ]
      },

      {
        id: "ev_chain_tariq_wall",
        who: "tariq",
        arc: { char: "tariq", stage: 2 },
        title: "문 밑으로 돌아온 봉투",
        text: "아침에 일어나 보니 방문 밑으로 흰 봉투 하나가 밀려 들어와 있다. 예전에 타리크에게 쥐여 줬던 그 돈 그대로다. 복도에서 마주친 타리크는 짧게 목례만 하고 지나쳤다.",
        weight: 0,
        once: true,
        req: { flags: ["tariq_pity"] },
        choices: [
          {
            label: "봉투를 조용히 주워 넣고 그날 일을 마음에 묻어 둔다",
            hint: "돈은 돌아왔지만 씁쓸한 거리감이 남는다",
            lessonMiss: "les_respect_over_pity",
            effects: { money: 2, mental: -1, bond: { tariq: -1 } },
            result: "누군가를 돕는다는 게 내 마음 편하자고 한 일은 아니었나 곱씹게 된다. 복도 끝방은 여전히 멀다."
          },
          {
            label: "쫓아가서 \"그날 내가 무례했다\"고 솔직하게 사과한다",
            hint: "용기가 필요하지만 닫힌 문을 다시 두드릴 수 있다",
            lesson: "les_respect_over_pity",
            effects: { money: 2, mental: -1, bond: { tariq: 2 } },
            result: "타리크의 굳은 표정이 조금 풀렸다. \"알아요, 나쁜 뜻 아니었던 거. 다음엔 돈 말고 그냥 차나 같이 마셔요.\""
          },
          {
            label: "내가 남한테 돈 받을 때 제일 싫었던 말을 봉투 뒷면에 써 보고 사과한다",
            hint: "내 실수를 인정하기 쓰리지만 다시 인사를 나눈다",
            req: { trait: "prideful" },
            effects: { mental: -1, bond: { tariq: 1 } },
            result: "‘안 갚아도 돼.’ 내 글씨로 보니 더 낯이 뜨거웠다. 미안하다는 내 말에 타리크가 걸음을 늦춰 주었다."
          }
        ]
      },

      {
        id: "ev_chain_tariq_thanks",
        who: "tariq",
        arc: { char: "tariq", stage: 2 },
        title: "노란 포스트잇 약도",
        text: "타리크가 정장 셔츠 차림으로 방문을 두드렸다. \"장학금 면접 통과했어요! 그리고 그때 같이 갔던 야간 진료소에서 주말 통역 봉사 시작했습니다. 이거 방에 붙여 두세요.\"",
        weight: 0,
        once: true,
        req: { flags: ["tariq_equal"] },
        choices: [
          {
            label: "축하 인사를 건네고 약도 메모지를 책상 옆 벽에 단단히 붙여 둔다",
            hint: "소중한 동네 안전망 메모가 방에 남는다",
            lesson: "les_respect_over_pity",
            effects: { mental: 2, grade: 1, bond: { tariq: 2 } },
            gainItem: "clinic_memo",
            result: "\"기말 수학 막히면 언제든 끝방 두드리세요. 이번엔 제가 도울 차례니까요.\" 타리크가 환하게 웃었다."
          },
          {
            label: "약도를 받고 그 자리에서 전공 시험 예상 문제를 같이 맞춰 본다",
            hint: "학점에도 큰 도움이 되고 메모지도 챙긴다",
            effects: { grade: 2, bond: { tariq: 1 } },
            gainItem: "clinic_memo",
            result: "두 시간 만에 막혔던 공학 수학 단원이 뻥 뚫렸다. 책상 모서리에 붙은 노란 약도가 든든하다."
          },
          {
            label: "동생 진료 때마다 헷갈리던 접수 순서를 짚어 타리크의 통역 안내지를 같이 고친다",
            hint: "귀향 버스를 한 대 미루고 쓸 만한 안내지를 만든다",
            req: { trait: "caregiver" },
            effects: { grade: -1, mental: 1, bond: { tariq: 1 } },
            gainItem: "clinic_memo",
            result: "‘보호자 혼자 와도 되나요?’ 그 문장을 제일 위에 넣었다. 막차 안에서 완성된 약도를 보니 다음 주 동생과 갈 길도 조금 덜 막막했다."
          }
        ]
      },

      {
        id: "ev_tariq_visa_lab",
        who: "tariq",
        arc: { char: "tariq", stage: 3 },
        title: "체류 확인서를 볼모로 잡은 연구실",
        text: "복도 계단에서 타리크가 선임 박사과정 조교의 전화를 받고 있다. 비자 연장용 지도교수 서명을 빌미로 주말마다 조교 개인 번역과 이삿짐까지 떠넘기는 눈치다. 전화를 끊은 타리크는 \"절대 끼어들지 말라\"며 입술을 깨문다.",
        weight: 16,
        once: true,
        req: { minSem: 3, maxSem: 6, bondMin: { tariq: 0 } },
        choices: [
          {
            label: "참을 수 없어 타리크 몰래 학과 익명 신문고에 해당 연구실 갑질을 대리 고발한다",
            hint: "정의감은 시원하지만 당사자의 처지를 빼앗는 행동이 될 수 있다",
            lessonMiss: "les_respect_over_pity",
            effects: { mental: -1, bond: { tariq: -2 } },
            setFlags: ["tariq_whistle_misfire"],
            schedule: { event: "ev_chain_tariq_lab_fallout", after: 1 },
            result: "게시판이 발칵 뒤집혔고, 저녁에 내 방문을 연 타리크의 목소리가 차갑게 떨렸다. \"내 비자가 걸린 일을 왜 내 허락도 없이 네 정의감으로 결정해요!\""
          },
          {
            label: "나서지 않고 국제교류처 표준 근로 지침과 업무 시간 기록표를 함께 정리해 준다",
            hint: "시간은 걸려도 타리크 스스로 협상할 무기를 쥐여 준다",
            lesson: "les_respect_over_pity",
            effects: { mental: -1, grade: 1, bond: { tariq: 2 } },
            setFlags: ["tariq_lab_stood"],
            schedule: { event: "ev_chain_tariq_contract_win", after: 1 },
            result: "타리크는 밤새 메일 타임스탬프를 표로 묶어 국제교류처 담당자 배석 면담을 신청했다. \"대신 싸워 주려 하지 않고 내 손에 자료를 쥐여 줘서 고마워요.\""
          },
          {
            label: "불빛 돋보기로 영문 연구보조원 약관의 부당 업무 금지 조항을 찾아 함께 밑줄 긋는다",
            hint: "유산 아이템: 소모 없이 정확한 조항으로 타리크의 협상을 뒷받침한다",
            req: { heirloom: "reading_magnifier" },
            lesson: "les_respect_over_pity",
            effects: { grade: 1, bond: { tariq: 2 } },
            setFlags: ["tariq_lab_stood"],
            schedule: { event: "ev_chain_tariq_contract_win", after: 1 },
            result: "깨알 같은 영문 별첨 약관에서 핵심 문구를 찾아내자 타리크의 눈이 빛났다. \"이 한 줄이면 교수님 앞에서도 당당히 말할 수 있어요.\""
          },
          {
            label: "물류센터 잔업 수첩을 꺼내 내 것처럼 날짜와 시간을 적어 두는 법만 보여 준다",
            hint: "쉬는 시간을 내주고 타리크가 직접 말할 근거를 남긴다",
            req: { trait: "veteran" },
            lesson: "les_respect_over_pity",
            effects: { grade: -1, bond: { tariq: 1 } },
            setFlags: ["tariq_lab_stood"],
            schedule: { event: "ev_chain_tariq_contract_win", after: 1 },
            result: "구겨진 수첩에서 한 장을 뜯어 갔다. 며칠 뒤 타리크가 빼곡한 시간표를 들고 국제교류처 문을 두드렸다고 했다."
          }
        ]
      },

      {
        id: "ev_chain_tariq_lab_fallout",
        who: "tariq",
        arc: { char: "tariq", stage: 3 },
        title: "쫓겨나듯 옮긴 실험실 책상",
        text: "익명 고발 여파로 연구실 조교는 경고만 받고, 내부 고발자로 의심받은 타리크만 학기 도중 다른 실험실로 배정이 밀려났다. 복도에 실험 상자를 쌓아 둔 타리크의 얼굴이 수척하다.",
        weight: 0,
        once: true,
        req: { flags: ["tariq_whistle_misfire"] },
        choices: [
          {
            label: "변명하지 않고 고개 숙여 사과한 뒤 새 실험실로 상자 나르는 일을 묵묵히 돕는다",
            hint: "몸은 고되지만 깨진 신뢰를 조금이나마 깁는다",
            lesson: "les_respect_over_pity",
            effects: { mental: -1, grade: -1, bond: { tariq: 1 } },
            result: "세 번째 상자를 내려놓을 때쯤 타리크가 한숨을 쉬며 물병을 건넸다. \"다음부턴 나를 구하려 하지 말고 나한테 먼저 물어봐 줘요.\""
          },
          {
            label: "차마 얼굴 볼 면목이 없어 복도를 피해 도서관으로 돌아간다",
            hint: "마음의 부채감이 무겁게 가라앉는다",
            lessonMiss: "les_respect_over_pity",
            effects: { mental: -2, bond: { tariq: -1 } },
            result: "선의가 상대를 더 구석으로 몰았다는 사실이 밤마다 씁쓸하게 되살아난다."
          },
          {
            label: "내 용돈으로 용달 한 대를 잡고 타리크가 부탁한 상자만 새 연구실로 보낸다",
            hint: "운임을 부담해도 그날의 잘못이 다 풀리진 않는다",
            req: { trait: "generous" },
            effects: { money: -1, bond: { tariq: 1 } },
            result: "타리크가 넘겨준 상자는 딱 두 개였다. 나머지는 직접 들고 가겠다는 말에 이번엔 고개를 끄덕였다."
          }
        ]
      },

      {
        id: "ev_chain_tariq_contract_win",
        who: "tariq",
        arc: { char: "tariq", stage: 3 },
        title: "정식 연구보조 계약서와 향신료 차통",
        text: "국제교류처 중재로 정식 유급 연구원 계약서를 받아 온 타리크가 은은한 향이 나는 양철 차통을 들고 찾아왔다. \"어머니가 소포로 보내 주신 카다멈 홍차예요. 우리 층 첫 손님은 당신입니다.\"",
        weight: 0,
        once: true,
        req: { flags: ["tariq_lab_stood"] },
        choices: [
          {
            label: "차통을 고맙게 받고 주방에서 홍차를 우려 밤늦도록 이야기를 나눈다",
            hint: "마음이 맑아지고 향긋한 홍차 틴케이스가 방에 남는다",
            effects: { mental: 2, bond: { tariq: 1 } },
            gainItem: "spice_tea_tin",
            result: "따뜻한 카다멈 향이 좁은 복도 주방에 퍼졌다. 타리크가 처음으로 고향 집 옥상 이야기를 길게 들려주었다."
          },
          {
            label: "홍차 한 잔을 나누며 서로의 기말 설계 보고서 초안을 교차 첨삭한다",
            hint: "학점과 홍차 차통을 동시에 챙긴다",
            effects: { grade: 2 },
            gainItem: "spice_tea_tin",
            result: "커피 대신 마신 홍차 덕분인지 속 쓰림도 없이 새벽까지 논리 구멍을 깔끔하게 메웠다."
          }
        ]
      },

      {
        id: "ev_tariq_overpay",
        who: "tariq",
        arc: { char: "tariq", stage: 4 },
        title: "빚진 채로는 못 자는 사람",
        text: "자기 전공 시험이 모레인데도 타리크가 며칠째 내 과제 오류를 잡아 주고 층 공용 환풍기까지 고치다 결국 복도에서 코피를 쏟았다. 휴지로 코를 막으면서도 그는 \"내가 신세 진 게 더 많아서 그래요\"라며 버틴다.",
        weight: 16,
        once: true,
        req: { minSem: 4, maxSem: 7, bondMin: { tariq: 1 } },
        choices: [
          {
            label: "\"난 도움 필요 없으니까 제발 네 공부나 해!\" 화내듯 밀어내 방으로 들여보낸다",
            hint: "타리크는 쉬러 가겠지만 여전히 일방적으로 빚진 사람으로 남는다",
            lessonMiss: "les_let_them_give",
            effects: { grade: 1, bond: { tariq: -1 } },
            result: "타리크의 손이 허공에서 멋쩍게 멈췄다. \"그렇죠… 제가 괜히 폐를 끼쳤네요.\" 닫히는 끝방 문소리가 유난히 무거웠다."
          },
          {
            label: "내 빈 연습장을 펼치며 \"사실 이 단원 혼자 못 풀겠어. 딱 삼십 분만 내 과외 선생 해 줘\"라고 청한다",
            hint: "내 약점을 솔직히 보여 주어 대등하게 주고받는 자리를 만든다",
            lesson: "les_let_them_give",
            effects: { mental: 1, grade: 2, bond: { tariq: 2 } },
            setFlags: ["tariq_true_peer"],
            schedule: { event: "ev_tariq_farewell_tea", after: 1 },
            result: "타리크가 코에 휴지를 꽂은 채 피식 웃음을 터뜨렸다. \"그 문제 진짜 어렵긴 해요. 펜 줘 보세요.\" 삼십 분 뒤 그는 홀가분한 얼굴로 자기 시험공부를 하러 들어갔다."
          }
        ]
      },

      {
        id: "ev_tariq_farewell_tea",
        who: "tariq",
        arc: { char: "tariq", stage: 5 },
        title: "끝방 창가의 카다멈 홍차 두 잔",
        text: "대학원 진학과 본국 귀국 서류를 정리하던 타리크가 끝방 문을 활짝 열어 두었다. 책상 위에는 동네 야간진료소 다국어 안내문 초안과 김이 오르는 홍차 두 잔이 놓여 있다.",
        weight: 0,
        once: true,
        req: { flags: ["tariq_true_peer"] },
        choices: [
          {
            label: "찻잔을 부딪치며 다국어 진료 안내문의 한국어 문장을 마지막까지 함께 다듬는다",
            hint: "타리크 서사의 완결: 깊은 유대와 차통 유산을 함께 남긴다",
            lesson: "les_let_them_give",
            effects: { mental: 2, grade: 1, bond: { tariq: 2 } },
            gainItem: "spice_tea_tin",
            result: "\"처음 이 복도에 왔을 땐 아무한테도 빚지지 않고 졸업하는 게 목표였어요. 그런데 당신 덕분에… 조금은 신세 지고, 조금은 갚으면서 사는 법을 배웠습니다.\""
          },
          {
            label: "타리크가 새로 그려 준 심야 진료소 약도와 홍차 통을 다음 세입자를 위해 챙겨 둔다",
            hint: "마음이 든든해지고 동네 진료 약도가 다시 선명해진다",
            lesson: "les_respect_over_pity",
            effects: { mental: 3, bond: { tariq: 1 } },
            gainItem: "clinic_memo",
            result: "\"내가 이 방을 떠나도 진료소 주말 통역 자리는 후배 유학생이 이어받을 거예요. 그 방에 새로 오는 사람에게도 전해 주세요.\""
          }
        ]
      },

      // =========================================================================
      // 3. 강미나 (mina) 4단계 아크 — 가시 돋친 이웃과의 정면 대면과 브레이크
      // =========================================================================
      {
        id: "ev_mina_noise",
        who: "mina",
        arc: { char: "mina", stage: 1 },
        title: "새벽 두 시의 벽 너머 고성",
        text: "내일 아침 일찍 퀴즈가 있는데 맞은편 강미나 방에서 또 스피커폰 통화 소리와 쿵쾅거리는 발소리가 벽을 타고 넘어온다. 벌써 이번 주만 세 번째다.",
        weight: 15,
        once: true,
        req: { maxSem: 4 },
        choices: [
          {
            label: "익명으로 건물 단톡방과 관리실에 옆 호실 소음 경고장을 요청한다",
            hint: "당장 조용해지겠지만 누가 신고했는지 짐작할 수 있다",
            lessonMiss: "les_face_not_back",
            effects: { mental: 1, grade: 1, bond: { mina: -2 } },
            setFlags: ["mina_reported"],
            schedule: { event: "ev_chain_mina_feud", after: 2 },
            result: "십 분 뒤 거짓말처럼 건너편 방이 조용해졌다. 대신 다음 날 아침 복도에 붙은 경고장 앞에서 미나가 내 방문을 서늘하게 흘겨보았다."
          },
          {
            label: "직접 문을 두드리고 마주 서서 이야기를 꺼낸다",
            hint: "대화로 풀릴 수도, 새벽 말싸움으로 번질 수도 있다",
            lesson: "les_face_not_back",
            effects: { mental: -1, bond: { mina: 2 } },
            chance: {
              p: 0.65,
              fail: {
                effects: { mental: -2, grade: -1, bond: { mina: -1 } },
                result: "\"그쪽 방 알람 소리도 다 들리거든요?\" 예민해진 미나와 복도에서 언성을 높이다 밤을 꼬박 새우고 아침 퀴즈까지 망쳤다."
              }
            },
            setFlags: ["mina_talked"],
            schedule: { event: "ev_chain_mina_rooftop", after: 2 },
            result: "문을 연 미나의 눈가가 퉁퉁 부어 있었다. 집주인이 전세 보증금을 못 돌려준다고 버틴다는 사정을 듣다 보니 어느새 복도에 쪼그려 앉아 같이 집주인 욕을 하고 있었다."
          },
          {
            label: "선반에 있던 귀마개와 빗소리 스피커를 켜고 잠을 청한다",
            hint: "유산 아이템: 싸우지도 잠을 설치지도 않는다",
            req: { heirloom: "earplug_jar" },
            effects: { mental: 1, grade: 1 },
            result: "잔잔한 빗소리가 벽 너머 고성을 부드럽게 덮어 주었다. 누군가 남기고 간 작은 스피커 덕에 개운하게 아침을 맞았다."
          },
          {
            label: "야간 근무표 뒷장에 내가 꼭 자야 하는 두 시간을 그려 미나에게 보여 준다",
            hint: "쪽잠을 더 줄여야 하지만 내 사정을 직접 전한다",
            req: { trait: "night_owl" },
            lesson: "les_face_not_back",
            effects: { mental: -1, bond: { mina: 1 } },
            setFlags: ["mina_talked"],
            schedule: { event: "ev_chain_mina_rooftop", after: 2 },
            result: "미나가 통화를 끊고 내 손에서 펜을 받았다. 자기 집주인한테 전화가 오는 시간에도 동그라미를 쳤다. 둘이 한참 그 양반 욕을 했다."
          },
          {
            label: "원정 버스에서 그러던 대로 수건을 말아 귀를 덮고 퀴즈 답을 속으로 외운다",
            hint: "퀴즈는 챙겨도 불편하다는 말은 또 삼킨다",
            req: { trait: "stoic" },
            effects: { mental: -1, grade: 1 },
            result: "발소리 한 번에 단어 하나씩 외웠다. 아침에 답은 다 썼는데 미나가 잘 잤냐고 묻자 또 괜찮다고 해 버렸다."
          },
          {
            label: "문 앞에서 몇 번이나 돌아서다 통화 소리에 놀라 잠을 깬다고 쪽지를 써 넣는다",
            hint: "직접 마주칠 걱정은 덜어도 답장을 기다리느라 복습을 놓친다",
            req: { trait: "anxious" },
            effects: { grade: -1, mental: 1, bond: { mina: 1 } },
            result: "문틈으로 ‘나 지금부터 이어폰 낄게’라고 적힌 종이가 돌아왔다. 뒤집어 보니 내 글씨가 끝으로 갈수록 작아져 있었다."
          },
          {
            label: "고향집 마당에서처럼 목청을 높였다가 혼난 첫날 얘기로 미나에게 말을 건다",
            hint: "퀴즈 공부가 늦어지지만 서로 사정을 듣게 된다",
            req: { trait: "homesick" },
            effects: { grade: -1, bond: { mina: 1 }, mental: 1 },
            setFlags: ["mina_talked"],
            schedule: { event: "ev_chain_mina_rooftop", after: 2 },
            result: "‘너도 집에 전화할 땐 그래?’ 미나가 웃었다. 복도 끝까지 같이 걸어가 한참 집주인 욕을 하고 돌아오니 벌써 날이 밝고 있었다."
          },
          {
            label: "‘관리실이 새벽에 받겠어?’ 물류센터 야간조 동료에게 근처 밤샘 카페를 물어본다",
            hint: "커피값을 내고 조용히 퀴즈를 준비한다",
            req: { trait: "cynical" },
            effects: { money: -1, grade: 1 },
            result: "동료가 보내 준 지도 끝에 새벽조 기사들만 앉은 작은 가게가 있었다. 커피 한 잔에 한 단원을 다 보고 나왔다."
          },
          {
            label: "미나에게 소리 크기를 표시한 만화 세 칸을 그려 문 밑으로 밀어 넣는다",
            hint: "그리느라 퀴즈 복습이 줄지만 날 선 말을 피한다",
            req: { trait: "creative" },
            effects: { grade: -1, mental: 1, bond: { mina: 1 } },
            result: "마지막 칸엔 벽에 귀를 댄 채 뜬눈으로 밤을 새우는 나를 그렸다. 잠시 뒤 미나가 이어폰 낀 자기 얼굴을 네 번째 칸에 그려 보내 왔다."
          },
          {
            label: "내 호수가 드러나지 않는 공용 메모판에 조용했으면 하는 시간대만 표시한다",
            hint: "사정을 말하지 않아도 되지만 미나에겐 남들 앞에서 핀잔을 준 셈이다",
            req: { trait: "guarded" },
            effects: { mental: 1, bond: { mina: -1 } },
            result: "그날 새벽엔 푹 잤다. 다음 날 메모 옆에 익숙한 글씨로 ‘바로 앞방인데 나한테 말하지’라고 적혀 있었다."
          }
        ]
      },

      {
        id: "ev_chain_mina_feud",
        who: "mina",
        arc: { char: "mina", stage: 2 },
        title: "복도 택배 전쟁",
        text: "신고 사건 이후 미나와의 냉전이 깊어졌다. 오늘 온 내 전공 실습 재료 택배가 공용 현관 구석 물웅덩이 옆으로 치워져 상자가 다 젖어 있다. 마침 문 앞에 나온 미나가 팔짱을 꼈다.",
        weight: 0,
        once: true,
        req: { flags: ["mina_reported"] },
        choices: [
          {
            label: "\"내 택배 누가 저기 밀어 놨어요?\" 정면으로 따진다",
            hint: "감정 소모가 심하고 재구매 비용이 든다",
            lessonMiss: "les_face_not_back",
            effects: { money: -1, mental: -2, bond: { mina: -2 } },
            result: "\"통로 막는 건 소음보다 더 민폐 아닌가?\" 날 선 말들이 오가고 방에 들어와 문을 잠그니 진이 다 빠진다."
          },
          {
            label: "젖은 재료만 새로 사고, 밤잠을 지키려 귀마개와 소형 스피커를 장만한다",
            hint: "돈은 깨지지만 앞으로 남길 방음 도구가 생긴다",
            effects: { money: -2, mental: -1 },
            gainItem: "earplug_jar",
            result: "더 싸워 봤자 내 학기만 망가진다. 중고로 구한 빗소리 스피커를 머리맡에 켜 두니 그나마 숨통이 트인다."
          },
          {
            label: "젖은 실습 상자를 코트에서 다친 날처럼 사진부터 찍고 미나에게 같이 확인하자고 한다",
            hint: "재료를 말리느라 시간이 들지만 다시 살 물건은 줄어든다",
            req: { trait: "ex_athlete" },
            effects: { grade: -1, money: 1 },
            result: "‘누가 그랬냐고 안 물어?’ 미나가 수건을 가져왔다. 하나씩 펼쳐 보니 겉포장만 젖은 게 절반이었다."
          }
        ]
      },

      {
        id: "ev_chain_mina_rooftop",
        who: "mina",
        arc: { char: "mina", stage: 2 },
        title: "옥상 난간의 캔맥주",
        text: "보증금 분쟁을 끝낸 미나가 캔음료 두 개를 흔들며 방문을 두드렸다. \"그날 새벽에 같이 욕해 준 거 고마웠어. 관리인 아저씨 몰래 깎아 둔 옥상 열쇤데 너 가져.\"",
        weight: 0,
        once: true,
        req: { flags: ["mina_talked"] },
        choices: [
          {
            label: "옥상에 따라 올라가 밤바람을 쐬며 열쇠를 받아 둔다",
            hint: "답답하던 가슴이 뻥 뚫리고 비밀 열쇠가 생긴다",
            lesson: "les_face_not_back",
            effects: { mental: 2, bond: { mina: 2 } },
            gainItem: "rooftop_key",
            result: "대학가 불빛이 발아래 반짝였다. \"집주인이 헛소리하면 나 불러. 내가 목소리 큰 건 이 동네 일등이니까.\""
          },
          {
            label: "보증금 받아 낸 법령 자료도 복사해 달라고 부탁한다",
            hint: "실용적인 임대차 보호 자료를 손에 넣는다",
            effects: { mental: 1, bond: { mina: 1 } },
            gainItem: "lease_guide",
            result: "미나는 형광펜 자국이 가득한 서류 뭉치를 통째로 넘겨주었다. \"그래, 우리 층 애들은 절대 눈탱이 맞지 말자.\""
          },
          {
            label: "사람 많은 옥상은 아직 어렵다고 털어놓고 미나와 계단참에서만 한 잔 한다",
            hint: "복습은 밀리지만 눈치 보며 숨길 일이 하나 줄어든다",
            req: { trait: "anxious" },
            effects: { grade: -1, mental: 1, bond: { mina: 1 } },
            result: "미나가 옥상 문을 살짝 열어 바람만 들였다. ‘여기서도 달은 보이네.’ 캔 두 개가 계단 난간 위에서 살짝 부딪혔다."
          },
          {
            label: "빈 캔에 비친 야경을 그려 미나에게 주고 옥상에서 한 장 더 그려도 되냐고 묻는다",
            hint: "새 스케치북 값이 들지만 과제 한 장과 단골 모델을 얻는다",
            req: { trait: "creative" },
            effects: { money: -1, grade: 1, bond: { mina: 1 } },
            gainItem: "rooftop_key",
            result: "미나가 캔을 머리 위로 올리고 우스운 자세를 잡았다. 새로 산 스케치북 첫 장을 건네자 손바닥에 옥상 열쇠가 떨어졌다."
          }
        ]
      },

      {
        id: "ev_mina_boycott",
        who: "mina",
        arc: { char: "mina", stage: 3 },
        title: "과열된 관리비 납부 거부 연판장",
        text: "집주인이 영수증도 없이 '정화조 특별 부담금'을 청구하자 분노한 미나가 층 전체 월세 입금을 통째로 거부하자며 서명판을 들고 왔다. \"이번 달 월세 아무도 넣지 마! 버릇을 고쳐 놔야 해!\"",
        weight: 15,
        once: true,
        req: { minSem: 4, maxSem: 6, bondMin: { mina: 0 } },
        choices: [
          {
            label: "미나의 기세에 힘을 실어 법적 검토 없이 월세 전면 미납 투쟁에 동참한다",
            hint: "당장은 통쾌하지만 계약상 연체 꼬투리를 잡힐 위험이 크다",
            lessonMiss: "les_shared_brake",
            effects: { mental: 1, bond: { mina: 2 } },
            setFlags: ["mina_wild_strike"],
            schedule: { event: "ev_chain_mina_eviction_notice", after: 1 },
            result: "\"역시 내 편은 너밖에 없다!\" 미나는 의기양양하게 관리실 문에 연판장을 붙였다. 어딘가 불안한 예감이 스친다."
          },
          {
            label: "\"월세까지 안 내면 우리가 연체자가 돼.\" 월세는 내고 부담금 증빙만 내용증명으로 요구하자고 설득한다",
            hint: "흥분한 미나를 말리느라 진땀은 빼지만 아무도 다치지 않는 선을 만든다",
            lesson: "les_shared_brake",
            effects: { mental: -1, bond: { mina: 1 } },
            setFlags: ["mina_smart_brake"],
            schedule: { event: "ev_chain_mina_deposit_win", after: 1 },
            result: "미나가 잠시 인상을 쓰더니 볼펜을 고쳐 쥐었다. \"…맞네, 괜히 꼬투리 잡힐 뻔했네. 그럼 문구는 네가 불러 줘.\""
          },
          {
            label: "임대차 보호법 사본 조항을 펼쳐 연판장을 적법한 관리비 열람 청구서로 바로잡는다",
            hint: "유산 아이템: 감정 소모 없이 완벽한 방어 문서를 완성한다",
            req: { heirloom: "lease_guide" },
            lesson: "les_shared_brake",
            effects: { mental: 1, bond: { mina: 2 } },
            setFlags: ["mina_smart_brake"],
            schedule: { event: "ev_chain_mina_deposit_win", after: 1 },
            result: "형광펜 밑줄 문구를 본 미나가 휘파람을 불었다. \"너 완전 프로다? 이대로 등기 부치러 가자!\""
          },
          {
            label: "‘저 양반이 우리 연체부터 기다리겠지.’ 미나와 가산금 칸부터 계산한다",
            hint: "분위기에 찬물을 끼얹고 한밤을 쓰지만 미나의 걱정은 덜어 준다",
            req: { trait: "cynical" },
            lesson: "les_shared_brake",
            effects: { grade: -1, bond: { mina: 1 } },
            setFlags: ["mina_smart_brake"],
            schedule: { event: "ev_chain_mina_deposit_win", after: 1 },
            result: "휴학 때 월세가 밀린 내 통장까지 보여 줬다. 미나가 펜 뚜껑을 닫더니 서명판 뒷면에 영수증 요청서를 쓰기 시작했다."
          },
          {
            label: "시설 퇴소 때 만든 월세 장부를 펴서 미나와 다툴 금액만 따로 표시한다",
            hint: "장부를 다시 쓰느라 주말 근무를 줄이지만 미나의 동의를 얻는다",
            req: { trait: "independent" },
            lesson: "les_shared_brake",
            effects: { money: -1, bond: { mina: 1 } },
            setFlags: ["mina_smart_brake"],
            schedule: { event: "ev_chain_mina_deposit_win", after: 1 },
            result: "정착금에서 매달 빠져나간 숫자를 보더니 미나가 월세 칸을 지웠다. 우리가 같이 서명한 건 특별 부담금 영수증을 보여 달라는 종이였다."
          }
        ]
      },

      {
        id: "ev_chain_mina_eviction_notice",
        who: "mina",
        arc: { char: "mina", stage: 3 },
        title: "우편함에 꽂힌 월세 연체 최고장",
        text: "집주인이 기다렸다는 듯 약관상 월세 연체 가산금과 보증금 공제 통보서를 각 호실에 보냈다. 복도에서 마주친 미나도 당황해 얼굴이 굳어 있다.",
        weight: 0,
        once: true,
        req: { flags: ["mina_wild_strike"] },
        choices: [
          {
            label: "연체 가산금을 울며 겨자 먹기로 물어내고 밀린 월세를 급히 송금한다",
            hint: "생활비와 멘탈이 동시에 크게 깎인다",
            lessonMiss: "les_shared_brake",
            effects: { money: -2, mental: -2 },
            result: "미나가 작은 소리로 \"내가 너무 앞만 보고 달렸네, 미안하다\"라고 중얼거렸다. 분노만으로는 이길 수 없는 싸움이었다."
          },
          {
            label: "학생 법률상담소를 찾아가 사과 공문을 쓰고 가산금 절반 감면을 사정한다",
            hint: "돈은 덜 깨지지만 수업과 공부 시간을 크게 뺏긴다",
            effects: { money: -1, mental: -1, grade: -1 },
            result: "가까스로 계약 해지는 막았지만 한 주 내내 서류 떼러 다니느라 진이 다 빠졌다."
          }
        ]
      },

      {
        id: "ev_chain_mina_deposit_win",
        who: "mina",
        arc: { char: "mina", stage: 3 },
        title: "백지화된 정화조 부담금 공고",
        text: "관리실 게시판에 '특별 부담금 청구 철회' 안내문이 붙었다! 미나가 단골 세탁소 쿠폰과 커피를 들고 와 방문을 두드렸다. \"그때 네가 브레이크 안 걸어 줬으면 나 연체료 물고 쫓겨날 뻔했어.\"",
        weight: 0,
        once: true,
        req: { flags: ["mina_smart_brake"] },
        choices: [
          {
            label: "미나와 하이파이브를 하고 세탁소 정장 대여권을 선물로 받는다",
            hint: "생활비도 아끼고 면접용 세탁소 쿠폰까지 챙긴다",
            lesson: "les_shared_brake",
            effects: { money: 1, mental: 2, bond: { mina: 1 } },
            gainItem: "suit_voucher",
            result: "\"내가 불도저면 넌 핸들 해라. 우리 조합 꽤 괜찮네!\" 복도가 오랜만에 웃음소리로 환해졌다."
          },
          {
            label: "이번에 정리한 임대차 대응 문서를 묶어 방 책꽂이에 보관해 둔다",
            hint: "다음 위기를 막아 줄 법령 사본이 손에 남는다",
            effects: { money: 1, mental: 1 },
            gainItem: "lease_guide",
            result: "실전에서 이겨 본 서류 뭉치라 어떤 교과서보다 든든하다."
          },
          {
            label: "신세로 남기 싫어 쿠폰은 돌려주고 공고문 사진을 서로 한 장씩 보관하자고 한다",
            hint: "호의를 밀어내 서먹해져도 다음 통지에 대비하니 안심이 된다",
            req: { trait: "guarded" },
            effects: { mental: 1, bond: { mina: -1 } },
            result: "‘너 진짜 공짜 못 받는구나.’ 미나가 쿠폰을 접어 넣었다. 철회 날짜까지 보이게 찍은 사진을 정착금 폴더에 옮겨 뒀다."
          }
        ]
      },

      {
        id: "ev_mina_moveout_gift",
        who: "mina",
        arc: { char: "mina", stage: 4 },
        title: "이삿짐 빠진 맞은편 방문 앞에서",
        text: "보증금을 전액 받아 내 직장 근처로 이사 가는 미나가 마지막 짐 상자 위에서 나를 불렀다. \"처음엔 네가 세상에서 제일 답답한 모범생인 줄 알았거든? 근데 네 덕분에 이 지긋지긋한 건물에서 안 다치고 졸업한다.\"",
        weight: 16,
        once: true,
        req: { minSem: 6, bondMin: { mina: 2 } },
        choices: [
          {
            label: "이삿짐 트럭까지 상자를 같이 들어 주고 미나가 건넨 옥상 열쇠를 간직한다",
            hint: "미나 서사의 완결: 든든한 작별과 함께 옥상 열쇠가 남는다",
            lesson: "les_face_not_back",
            effects: { mental: 2, bond: { mina: 2 } },
            gainItem: "rooftop_key",
            result: "\"새로 들어올 애한테도 기죽지 말라고 전해 줘!\" 트럭 조수석에서 손 흔드는 미나의 목소리가 골목 끝까지 쩌렁쩌렁 울렸다."
          },
          {
            label: "새 집에선 필요 없다며 미나가 내민 일인용 전기장판을 물려받는다",
            hint: "따뜻한 침구 유산과 함께 기분 좋은 배웅을 마친다",
            effects: { mental: 2, money: 1 },
            gainItem: "electric_blanket",
            result: "\"겨울에 보일러 아끼다 얼어 죽지 말고 이거 깔고 자!\" 투박한 말투 속에 배어 있는 정이 오래 남는다."
          }
        ]
      },

      // =========================================================================
      // 4. 한선우 (sunwoo) 4단계 아크 — 효율이라는 갑옷과 무너진 밤의 캔커피
      // =========================================================================
      {
        id: "ev_sunwoo_cut",
        who: "sunwoo",
        arc: { char: "sunwoo", stage: 1 },
        title: "발표 전날 밤의 은밀한 제안",
        text: "전공 핵심 조별과제 제출 여섯 시간 전, 팀장 한선우가 빈 강의실로 나를 따로 불렀다. \"알바 핑계로 자료 늦게 낸 애 이름 그냥 빼자. 우리 둘만 올리면 교수님이 무조건 최고점 주신대.\"",
        weight: 14,
        once: true,
        req: { minSem: 2, maxSem: 5 },
        choices: [
          {
            label: "선우 말에 동의하고 둘 이름으로만 최종본을 올린다",
            hint: "당장 학점과 선우의 신뢰는 확실하지만 찜찜함이 남는다",
            lessonMiss: "les_cut_name_echo",
            effects: { mental: -1, grade: 2, bond: { sunwoo: 2 } },
            setFlags: ["cut_teammate"],
            schedule: { event: "ev_chain_cut_revenge", after: 3 },
            result: "성적표에는 선명한 최고 등급이 찍혔고 선우는 만족스럽게 어깨를 툭 쳤다. 복도에서 마주친 그 조원의 눈빛만 애써 외면했다."
          },
          {
            label: "\"그건 너무하잖아.\" 거절하고 내가 새벽까지 남아서 빠진 분량을 메운다",
            hint: "오늘 밤 내 몸과 멘탈이 갈려 나간다",
            lesson: "les_cut_name_echo",
            effects: { mental: -2, grade: 1, bond: { sunwoo: -1 } },
            setFlags: ["saved_teammate"],
            schedule: { event: "ev_chain_sunwoo_respect", after: 2 },
            result: "선우는 \"너 참 피곤하게 산다\"며 먼저 가 버렸다. 텅 빈 전산실에서 해 뜰 때까지 슬라이드를 고쳐 전원 이름을 올렸다."
          },
          {
            label: "닳은 족보 바인더에서 핵심 채점 기준을 꺼내 세 명 역할을 십 분 만에 재분배한다",
            hint: "유산 아이템: 아무도 자르지 않고 최고점을 노린다",
            req: { heirloom: "worn_notes" },
            lesson: "les_cut_name_echo",
            effects: { grade: 2, bond: { sunwoo: 1 } },
            result: "\"어, 이 채점 포인트 어디서 났어?\" 선우도 눈을 반짝이며 수긍했고, 늦게 합류한 조원까지 자기 몫을 마쳐 깔끔하게 발표를 끝냈다."
          },
          {
            label: "장학금 심사 때처럼 조원별 작업 내역을 한 줄씩 맞춰 늦은 자료까지 출처를 단다",
            hint: "밤새 대조하느라 지치지만 빠지는 이름은 없다",
            req: { trait: "earnest" },
            lesson: "les_cut_name_echo",
            effects: { mental: -1, grade: 1 },
            setFlags: ["saved_teammate"],
            schedule: { event: "ev_chain_sunwoo_respect", after: 2 },
            result: "파일을 열 개째 열자 늦게 온 표가 결론을 뒷받침하는 유일한 자료였다. 선우가 한숨을 쉬며 표지에 세 번째 이름을 넣었다."
          },
          {
            label: "교수님이 최고점을 약속했다는 말을 메일로 남겨 달라고 선우에게 되묻는다",
            hint: "팀장과는 서먹해지지만 무리한 수정을 피한다",
            req: { trait: "cynical" },
            effects: { grade: 1, bond: { sunwoo: -1 } },
            result: "선우가 메일 창을 열었다가 조용히 닫았다. ‘복학생은 피곤해.’ 핀잔은 들었지만 세 명이 만든 발표 자료는 그대로 올라갔다."
          },
          {
            label: "둘 다 미워할까 봐 선우에게는 발표 연습을, 늦은 조원에게는 도표 수정을 약속한다",
            hint: "두 약속에 밤을 꼬박 쓰고 세 사람 이름을 남긴다",
            req: { trait: "people_pleaser" },
            lesson: "les_cut_name_echo",
            effects: { mental: -1, grade: 1 },
            setFlags: ["saved_teammate"],
            schedule: { event: "ev_chain_sunwoo_respect", after: 2 },
            result: "내가 보낸 ‘괜찮아’가 채팅창 두 곳에 찍혔다. 손목은 욱신거렸지만 셋이 함께 발표한 도표에 교수님이 별을 달았다."
          }
        ]
      },

      {
        id: "ev_chain_cut_revenge",
        who: "sunwoo",
        arc: { char: "sunwoo", stage: 2 },
        title: "좁디좁은 학과 바닥",
        text: "졸업 요건이 걸린 학부 연구생·인턴 면접실 문을 열었는데, 심사를 돕고 있는 대학원 조교 옆에 예전에 우리가 조별과제에서 이름을 뺐던 그 동기가 앉아 있다. 공기가 싸늘하게 식는다.",
        weight: 0,
        once: true,
        req: { flags: ["cut_teammate"] },
        choices: [
          {
            label: "얼굴이 화끈거리는 걸 참고 끝까지 면접 질문에만 답한다",
            hint: "평판 타격으로 학점과 멘탈이 크게 깎인다",
            lessonMiss: "les_cut_name_echo",
            effects: { mental: -2, grade: -2 },
            result: "\"협업 과정에 대한 제보가 좀 있어서요.\" 정중한 탈락 통보 문자를 받고 나오는데 선우는 연락조차 받지 않는다."
          },
          {
            label: "자리를 박차고 나와 유료 외부 자격증 특강으로 요건을 대체한다",
            hint: "큰돈이 깨지지만 학점 치명상은 피한다",
            effects: { money: -3, mental: -1 },
            result: "비싼 수강료를 결제하며 한숨을 내쉬었다. 대학 바닥이 이렇게 좁을 줄은 몰랐다."
          }
        ]
      },

      {
        id: "ev_chain_sunwoo_respect",
        who: "sunwoo",
        arc: { char: "sunwoo", stage: 2 },
        title: "선우가 넘긴 조교 자리",
        text: "졸업 준비로 바쁜 한선우가 과사무실 앞에서 나를 불러 세웠다. \"이번 학기 학과 근로장학생 자리 하나 비었는데 교수님께 너 추천해 놨어. 그때 밤새워 조원 챙기는 거 보고 적어도 먹튀는 안 하겠다 싶더라.\"",
        weight: 0,
        once: true,
        req: { flags: ["saved_teammate"] },
        choices: [
          {
            label: "근로 조교 자리를 맡고 선우가 정리한 전공 바인더까지 물려받는다",
            hint: "생활비와 학점이 오르고 귀한 족보가 생긴다",
            lesson: "les_cut_name_echo",
            effects: { money: 2, grade: 1, bond: { sunwoo: 2 } },
            gainItem: "worn_notes",
            result: "\"공짜는 아니고, 후배들 이상한 길로 새면 네가 좀 잡아 줘라.\" 선우가 무심하게 두꺼운 족보 바인더를 안겨 주었다."
          },
          {
            label: "공부 시간이 부족해 단기 채점 보조만 맡고 현금으로 정산받는다",
            hint: "부담 없이 생활비와 휴식을 챙긴다",
            effects: { money: 2, mental: 1, bond: { sunwoo: 1 } },
            result: "짧고 굵은 근로 덕에 이번 달 통장에 숨통이 트였다."
          }
        ]
      },

      {
        id: "ev_sunwoo_crack",
        who: "sunwoo",
        arc: { char: "sunwoo", stage: 3 },
        title: "비상계단에 구겨진 면접 수험표",
        text: "밤늦은 학생회관 비상계단에서 늘 완벽하던 한선우가 본가 대출 이자 독촉 전화를 끊고 구겨진 최종 면접 탈락 안내문을 쥔 채 주저앉아 있다. 발소리에 놀란 선우가 안경을 급히 고쳐 쓴다.",
        weight: 15,
        once: true,
        req: { minSem: 5, maxSem: 7, bondMin: { sunwoo: 0 } },
        choices: [
          {
            label: "다가가 어깨를 두드리며 \"완벽한 척하느라 많이 힘들었지, 다 털어놔 봐\"라고 위로한다",
            hint: "좋은 뜻이지만 약점을 들킨 사람에겐 모욕처럼 들릴 수 있다",
            lessonMiss: "les_quiet_presence",
            effects: { mental: -1, bond: { sunwoo: -2 } },
            result: "선우의 표정이 순식간에 차갑게 굳었다. \"누가 너한테 동정해 달랬어? 못 본 척하고 그냥 갈 길 가.\" 서류 가방을 챙겨 내려가는 뒷모습에 가시가 서 있었다."
          },
          {
            label: "아무것도 못 들은 척 난간 끝에 따뜻한 자판기 캔커피 하나만 올려 두고 조용히 비켜 준다",
            hint: "캐묻지 않고 자존심을 지켜 주는 침묵을 택한다",
            lesson: "les_quiet_presence",
            effects: { money: -1, mental: 1, bond: { sunwoo: 2 } },
            setFlags: ["sunwoo_seen_quiet"],
            schedule: { event: "ev_sunwoo_open_archive", after: 1 },
            result: "계단 문을 닫고 나오는데 등 뒤에서 캔 따는 작은 소리가 들렸다. 한 시간 뒤 '커피 잘 마셨다'는 짧은 문자 한 통이 도착했다."
          },
          {
            label: "캔커피 밑에 백양세탁 정장 다림질권을 깔아 두고 \"다음 주 면접 셔츠 구겨졌길래\"라고만 말한다",
            hint: "유산 아이템: 부담 주지 않고 가장 실질적인 응원을 건넨다",
            req: { heirloom: "suit_voucher" },
            lesson: "les_quiet_presence",
            effects: { mental: 1, bond: { sunwoo: 3 } },
            setFlags: ["sunwoo_seen_quiet"],
            schedule: { event: "ev_sunwoo_open_archive", after: 1 },
            result: "선우가 쿠폰을 내려다보더니 낮게 웃음을 흘렸다. \"…너한테는 진짜 못 당하겠다. 고맙다, 잘 입을게.\""
          },
          {
            label: "내가 자주 숨던 계단 아래층에 앉아 누가 올라오면 헛기침으로 알려 준다",
            hint: "귀가가 늦어져 막차를 놓치지만 선우의 비밀을 지킨다",
            req: { trait: "anxious" },
            lesson: "les_quiet_presence",
            effects: { money: -1, bond: { sunwoo: 1 } },
            setFlags: ["sunwoo_seen_quiet"],
            schedule: { event: "ev_sunwoo_open_archive", after: 1 },
            result: "한 층 사이로 한동안 구두 굽 소리만 오갔다. 택시를 타고 나서야 ‘아무한테도 안 들켰지?’ 하는 문자가 왔다."
          },
          {
            label: "선발에서 빠진 날 내가 그랬듯 울음을 들키지 않게 계단 문 앞을 지켜 준다",
            hint: "도서관 마감까지 남은 시간을 선우에게 내준다",
            req: { trait: "stoic" },
            lesson: "les_quiet_presence",
            effects: { grade: -1, bond: { sunwoo: 2 } },
            setFlags: ["sunwoo_seen_quiet"],
            schedule: { event: "ev_sunwoo_open_archive", after: 1 },
            result: "등을 문에 붙이고 섰다. 한참 뒤 안경을 다시 쓴 선우가 내 어깨를 두 번 툭 쳤다. 벤치에서 받던 위로와 닮았다."
          }
        ]
      },

      {
        id: "ev_sunwoo_open_archive",
        who: "sunwoo",
        arc: { char: "sunwoo", stage: 4 },
        title: "자물쇠가 풀린 과방 기출 사물함",
        text: "취업 확정을 받은 한선우가 그동안 회비 낸 스터디원에게만 돌리던 기출 바인더와 면접 노트를 과방 공용 책장에 통째로 꽂아 두고 있었다. \"그날 계단에서 아무것도 안 물어봐 줘서 살았다. 원본 바인더는 네가 맡아 줘.\"",
        weight: 0,
        once: true,
        req: { flags: ["sunwoo_seen_quiet"] },
        choices: [
          {
            label: "선우와 악수를 나누고 원본 전공 족보 바인더를 방으로 가져온다",
            hint: "선우 서사의 완결: 학점과 족보 바인더, 깊어진 신뢰를 얻는다",
            lesson: "les_quiet_presence",
            effects: { mental: 1, grade: 2, bond: { sunwoo: 2 } },
            gainItem: "worn_notes",
            result: "\"회비 못 내는 후배들도 복사해 갈 수 있게 열어 두자. 나도 이제 좀 덜 팍팍하게 살아 보려고.\" 선우의 얼굴이 처음 본 날보다 훨씬 가벼워 보였다."
          },
          {
            label: "첫 출근 축하 인사를 건네고 선우가 남긴 면접 정장 쿠폰까지 함께 챙긴다",
            hint: "마음이 따뜻해지고 세탁소 정장 대여권이 생긴다",
            effects: { mental: 2, bond: { sunwoo: 1 } },
            gainItem: "suit_voucher",
            result: "차가운 실세인 줄만 알았던 선배가 남기고 간 흔적이 과방 한구석을 든든하게 채웠다."
          }
        ]
      },

      // =========================================================================
      // 5. 박정순 사장님 (jungsoon) 4단계 아크 — 골목 반찬집의 자존심과 정당한 밥값
      // =========================================================================
      {
        id: "ev_jungsoon_banchan",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 1 },
        title: "체크카드 점검 시간의 백반집 계산대",
        text: "언덕 아래 '정순네 찬방'에서 김치찌개를 비우고 카드를 내밀었는데 자정 은행 점검 시간이라 결제가 막혔다. 벽에는 '대학생 외상 절대 사절, 사정 봐주다 스무 번 떼임'이라는 매직 글씨가 붙어 있다.",
        weight: 16,
        once: true,
        req: { maxSem: 4 },
        choices: [
          {
            label: "\"고학생이라 사정이 어렵습니다, 내일 꼭 가져올게요\"라며 불쌍한 얼굴로 외상을 사정한다",
            hint: "사장님이 가장 싫어하는 변명이라 불호령이 떨어질 수 있다",
            lessonMiss: "les_dignity_trade",
            effects: { money: -1, mental: -1, bond: { jungsoon: -2 } },
            result: "\"그 소리 하고 야반도주한 놈들 장부만 한 권이야!\" 은행 점검이 풀릴 때까지 카운터 구석에 서서 기다리느라 얼굴이 화끈거렸다."
          },
          {
            label: "\"마감 설거지랑 식탁 닦기로 오늘 밥값을 정당하게 일해서 갚겠습니다\"라며 고무장갑을 낀다",
            hint: "몸은 피곤해도 적선이 아닌 거래로 신뢰를 연다",
            lesson: "les_dignity_trade",
            effects: { mental: -1, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_trusted"],
            result: "사장님이 흘끗 보더니 뜨거운 물을 틀어 주셨다. \"입만 산 놈들보단 손 빠른 놈이 낫지.\" 설거지를 마치자 사장님이 무심하게 멸치볶음 한 봉지를 가방에 찔러 넣어 주셨다."
          },
          {
            label: "상비약 지퍼백에서 사장님 손등의 기름 화상 자국에 바를 연고를 건네고 마감 정리를 거든다",
            hint: "유산 아이템: 세심한 배려와 일손으로 단번에 단골이 된다",
            req: { heirloom: "first_aid_pouch" },
            lesson: "les_dignity_trade",
            effects: { mental: 1, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_trusted"],
            result: "\"어쭈, 약주머니도 들고 다니네.\" 연고를 바른 사장님의 매서운 눈매가 한결 누그러지며 계란말이 한 줄이 포장 봉지에 더 담겼다."
          },
          {
            label: "외상 얘기가 나오기 전에 조끼에서 편의점 야간 수당으로 받은 비상금을 꺼낸다",
            hint: "비상금이 줄어도 내 밥값은 내 손으로 낸다",
            req: { trait: "prideful" },
            effects: { money: -1, mental: 1 },
            result: "꼬깃한 지폐를 한 장씩 펴서 드리니 사장님이 잔돈도 반듯하게 펴서 돌려주셨다. 굽었던 어깨가 슬며시 펴졌다."
          },
          {
            label: "고향 단골집에서 늘 하던 대로 점검이 풀릴 때까지 식탁에 앉아 사장님과 고향 얘기를 한다",
            hint: "밥값은 다 내지만 낯선 동네에서 익숙한 말씨를 듣는다",
            req: { trait: "homesick" },
            effects: { money: -1, mental: 1, bond: { jungsoon: 1 } },
            result: "우리 읍내 오일장 얘기에 사장님이 먼저 장터 이름을 대셨다. 결제 승인 소리가 나고도 나는 숟가락 통을 괜히 한 번 더 정리했다."
          },
          {
            label: "집에 있는 동생 빼고 나만 잘 먹은 것 같아 점검이 끝날 때까지 반찬 포장을 거든다",
            hint: "내일 필기 정리는 밀리지만 사장님이 포장 일당을 밥값에서 빼 주신다",
            req: { trait: "guilty" },
            effects: { grade: -1, money: 1, bond: { jungsoon: 1 } },
            result: "‘동생 건 누가 싸 주니?’ 사장님이 내 손에서 마지막 통을 받아 뚜껑을 닫았다. 계산하고 남은 돈을 주말 장 볼 봉투에 넣었다."
          },
          {
            label: "카드가 안 되자 당황해서 벽에 붙은 낡은 메뉴판까지 새로 써 드리겠다고 한다",
            hint: "내 작업은 밀리지만 메뉴판을 써서 밥값을 치른다",
            req: { trait: "people_pleaser" },
            effects: { grade: -1, money: 1, bond: { jungsoon: 1 } },
            result: "‘밥값이면 두 줄만 써.’ 사장님이 남은 종이를 내게서 뺏어 갔다. 속으로는 열 줄쯤 쓰려고 했던 걸 어떻게 아셨지."
          }
        ]
      },

      {
        id: "ev_jungsoon_viral",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 2 },
        title: "선의를 가장한 '불쌍한 할머니 밥집 돈쭐' 소동",
        text: "골목 입구에 대형 도시락 체인이 들어오며 정순네 찬방 손님이 줄었다. 홍보 동아리 학생들이 사장님 허락도 없이 '폐업 직전 가엾은 할머니 식당 살리기' 감성 글을 커뮤니티에 퍼뜨리자고 한다.",
        weight: 15,
        once: true,
        req: { minSem: 2, maxSem: 5, bondMin: { jungsoon: -1 } },
        choices: [
          {
            label: "가게를 돕는 좋은 일이라며 내 계정으로도 눈물겨운 사연 글을 열심히 공유한다",
            hint: "화제는 모으겠지만 평생 밥맛으로 장사해 온 자존심을 건드릴 수 있다",
            lessonMiss: "les_dignity_trade",
            effects: { mental: 1, bond: { jungsoon: -3 } },
            setFlags: ["jungsoon_pity_viral"],
            schedule: { event: "ev_chain_jungsoon_closed", after: 1 },
            result: "조회 수가 폭발하며 휴대폰 카메라를 들이미는 학생들이 몰려갔다. 주방 안에서 사장님의 표정이 싸늘하게 굳어 가는 걸 뒤늦게 보았다."
          },
          {
            label: "무단 동정 홍보를 말리고 사장님께 직접 '시험기간 자취생 반찬 정기 구독'을 제안한다",
            hint: "선불 회원을 모으는 발품이 들지만 서로 당당한 거래가 된다",
            lesson: "les_dignity_trade",
            effects: { money: -1, grade: 1, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_sub_deal"],
            schedule: { event: "ev_chain_jungsoon_jar", after: 1 },
            result: "\"구걸은 싫어도 선불 장사는 마다할 이유 없지!\" 기숙사 층에서 열 명을 모아 정식 주간 반찬 장부를 열었다."
          },
          {
            label: "부모님께 받은 이번 달 외식비로 동아리 정기 도시락 첫 주 값을 먼저 낸다",
            hint: "넉넉했던 용돈이 줄지만 사장님이 직접 가격을 정한다",
            req: { trait: "generous" },
            lesson: "les_dignity_trade",
            effects: { money: -2, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_sub_deal"],
            schedule: { event: "ev_chain_jungsoon_jar", after: 1 },
            result: "사장님이 내민 견적은 생각보다 셌다. 동아리방에 영수증을 붙이자 다음 주부터는 각자 돈을 걷자는 답이 줄줄이 달렸다."
          },
          {
            label: "사장님이 고른 반찬 세 가지를 그려 일주일치 구독 주문표로 만든다",
            hint: "내 합평 준비가 밀리는 대신 주문표 디자인 값을 받는다",
            req: { trait: "creative" },
            lesson: "les_dignity_trade",
            effects: { grade: -1, money: 1, bond: { jungsoon: 1 } },
            setFlags: ["jungsoon_sub_deal"],
            schedule: { event: "ev_chain_jungsoon_jar", after: 1 },
            result: "사장님이 내 그림 위에 직접 가격을 써 넣었다. ‘그림값은 따로 쳐야지.’ 원고료 봉투를 받는 사이 첫 주 주문 칸이 찼다."
          }
        ]
      },

      {
        id: "ev_chain_jungsoon_closed",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 2 },
        title: "내려진 찬방 셔터와 소금 자국",
        text: "카메라를 켜고 '할머니 힘내세요'라며 반찬만 남기고 간 손님들에게 격분한 정순 사장님이 결국 '내 밥은 적선 거리가 아닙니다. 당분간 학생 손님 안 받음' 종이를 붙이고 셔터를 내렸다.",
        weight: 0,
        once: true,
        req: { flags: ["jungsoon_pity_viral"] },
        choices: [
          {
            label: "셔터 앞에서 고개 숙여 사과하고 비싼 편의점 도시락으로 끼니를 때운다",
            hint: "동네 밥집을 잃어 식비와 마음이 모두 팍팍해진다",
            lessonMiss: "les_dignity_trade",
            effects: { money: -2, mental: -1 },
            result: "누군가를 불쌍한 사람으로 만들어 놓고 뿌듯해했던 내 오만이 부끄러워 골목을 빨리 지나쳤다."
          },
          {
            label: "동아리 친구들에게 게시물 삭제를 요청하고 새벽 가게 앞 골목만 조용히 쓸어 둔다",
            hint: "시간과 기력은 들지만 최소한의 예의를 지킨다",
            lesson: "les_dignity_trade",
            effects: { mental: -1, grade: -1, bond: { jungsoon: 1 } },
            result: "일주일 뒤 셔터가 반쯤 다시 올라갔다. 아직 예전 같진 않아도 사장님이 빗자루 자국은 알아채신 눈치다."
          },
          {
            label: "다들 내게 떠넘긴 사과문을 쓰다 말고 사장님께 지우고 싶은 문구부터 여쭙는다",
            hint: "동아리 눈치가 보여 지쳐도 사장님과 다시 얘기할 수 있다",
            req: { trait: "people_pleaser" },
            effects: { mental: -1, bond: { jungsoon: 1 } },
            result: "셔터 틈으로 들어간 초안이 새빨간 줄투성이로 돌아왔다. ‘할머니’ 위에 두 번 그어진 줄을 그대로 동아리방에 보여 줬다."
          }
        ]
      },

      {
        id: "ev_chain_jungsoon_jar",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 2 },
        title: "뚜껑에 매직으로 호수를 적은 스텐 반찬통",
        text: "정기 구독으로 매출이 안정된 정순 사장님이 유성매직으로 뚜껑에 우리 방 호수를 큼지막하게 적은 스텐 반찬통을 내밀었다. \"플라스틱 통은 냄새 배니까 앞으로 이 통 들고 와서 받아 가!\"",
        weight: 0,
        once: true,
        req: { flags: ["jungsoon_sub_deal"] },
        choices: [
          {
            label: "묵직한 스텐 반찬통을 두 손으로 받아 들고 따끈한 장조림으로 저녁을 챙긴다",
            hint: "식비와 건강이 살아나고 대물림할 반찬통 유산이 생긴다",
            lesson: "les_dignity_trade",
            effects: { money: 1, mental: 2, bond: { jungsoon: 1 } },
            gainItem: "banchan_box",
            result: "뚜껑을 열자 메추리알 장조림과 깻잎무침이 빈틈없이 꽉 차 있다. 자취방 책상이 단숨에 집밥 식탁이 됐다."
          },
          {
            label: "반찬통을 받고 답례로 가게 메뉴판 글씨를 큼지막하게 새로 코팅해 드린다",
            hint: "학업 감각도 살리고 반찬통도 챙긴다",
            effects: { money: 1, grade: 1, bond: { jungsoon: 1 } },
            gainItem: "banchan_box",
            result: "\"안경 안 쓰고도 잘 보이네!\" 사장님이 기분 좋게 숭늉 한 대접을 더 퍼 주셨다."
          },
          {
            label: "우리 집에서 빈 통 돌려보내듯 사장님 통에 고향 장터에서 온 콩을 담아 간다",
            hint: "콩을 불리고 삶느라 공부가 늦어져도 마음이 놓인다",
            req: { trait: "homesick" },
            effects: { grade: -1, mental: 1, bond: { jungsoon: 1 } },
            gainItem: "banchan_box",
            result: "‘니네 동네는 콩이 참 굵다.’ 사장님 말끝이 꼭 할머니 같아 빈 반찬통을 안고 한참 웃었다."
          }
        ]
      },

      {
        id: "ev_jungsoon_wrist",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 3 },
        title: "파스 냄새 나는 새벽 언덕의 배추 수레",
        text: "밤샘 과제를 마치고 새벽 공기를 쐬러 나왔는데, 손목에 파스를 칭칭 감은 정순 사장님이 무거운 배추 수레를 언덕길 중턱에 세워 두고 가쁜 숨을 고르고 계신다.",
        weight: 15,
        once: true,
        req: { minSem: 4, maxSem: 7, bondMin: { jungsoon: 1 } },
        choices: [
          {
            label: "\"손목도 다치셨는데 이제 장사 좀 쉬세요\"라며 수레 손잡이를 억지로 빼앗는다",
            hint: "걱정해서 한 말이지만 현역 장사꾼의 기운을 꺾는 말이다",
            lessonMiss: "les_dignity_trade",
            effects: { mental: -1, bond: { jungsoon: -1 } },
            result: "\"내 가게 문을 내가 닫지 네가 닫아 주냐!\" 사장님은 역정을 내며 혼자 수레를 끌고 올라가 버리셨다."
          },
          {
            label: "\"아침 나물 한 팩 품삯으로 주시면 가게 문 앞까지만 같이 밀게요\"라며 옆 손잡이를 잡는다",
            hint: "기분 좋은 거래로 사장님의 체면과 내 아침 반찬을 다 챙긴다",
            lesson: "les_dignity_trade",
            effects: { money: 1, mental: 1, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_family"],
            result: "\"요 녀석 이제 흥정도 늘었네!\" 언덕을 다 오르자 사장님이 갓 무친 참나물과 따끈한 두부 한 모를 품삯이라며 들려 보내셨다."
          },
          {
            label: "원정 경기 때 쓰던 짐수레 끈으로 배추를 나눠 묶고 언덕을 두 번 오른다",
            hint: "무릎에 무리가 덜 가도록 시간을 더 쓴다",
            req: { trait: "ex_athlete" },
            lesson: "les_dignity_trade",
            effects: { grade: -1, bond: { jungsoon: 2 } },
            setFlags: ["jungsoon_family"],
            result: "한 번에 밀어 버리고 싶은 걸 참았다. 두 번째로 올라가니 사장님이 내 무릎 높이에 맞는 낮은 의자를 내와 같이 쉬자고 하셨다."
          }
        ]
      },

      {
        id: "ev_jungsoon_table",
        who: "jungsoon",
        arc: { char: "jungsoon", stage: 4 },
        title: "영업 끝난 찬방의 뚝배기 된장국",
        text: "학기가 저물어 가는 겨울 밤, 불 꺼진 찬방 안에서 정순 사장님이 앞치마를 풀며 나를 부르셨다. 김이 모락모락 나는 된장국 옆에 우리 방 호수가 적힌 스텐 반찬통이 꽉 채워져 있다.",
        weight: 16,
        once: true,
        req: { minSem: 6, bondMin: { jungsoon: 2 } },
        choices: [
          {
            label: "사장님과 마주 앉아 된장국 한 그릇을 다 비우고 반찬통을 선반 유산으로 챙긴다",
            hint: "정순 사장님 서사의 완결: 따뜻한 집밥의 기억과 반찬통이 남는다",
            lesson: "les_dignity_trade",
            effects: { money: 1, mental: 2, bond: { jungsoon: 2 } },
            gainItem: "banchan_box",
            result: "\"네 뒤로 그 방 들어오는 애한테도 전해라. 라면만 끓여 먹지 말고 이 통 들고 내려오라고. 내가 번호 보고 알아볼 테니까.\""
          },
          {
            label: "사장님이 쥐여 주신 묵은지와 쌀 한 봉지를 받아 방 전기밥솥에 밥을 안친다",
            hint: "식비 걱정 없는 든든한 학기 말과 밥솥을 챙긴다",
            effects: { money: 2, mental: 1, bond: { jungsoon: 1 } },
            gainItem: "rice_cooker",
            result: "\"어딜 가든 밥심 없으면 지는 거다.\" 언덕을 오르는 두 손이 묵직하고 따뜻하다."
          },
          {
            label: "나만 따뜻한 국을 먹기 미안하다며 동생 몫 한 그릇은 내 돈으로 포장한다",
            hint: "버스비 옆에 떼어 둔 돈이 줄어도 마음은 가벼워진다",
            req: { trait: "guilty" },
            effects: { money: -1, mental: 1, bond: { jungsoon: 1 } },
            gainItem: "banchan_box",
            result: "사장님이 내 앞의 국부터 식는다고 나무라셨다. 그릇을 다 비우고 나니 뚜껑에 ‘동생 것’이라 적힌 통이 기다리고 있었다."
          }
        ]
      },

      // =========================================================================
      // 6. 최만수 어르신 (mansoo) 4단계 아크 — 기다리는 손과 동네 기술자의 품격
      // =========================================================================
      {
        id: "ev_mansoo_kiosk",
        who: "mansoo",
        arc: { char: "mansoo", stage: 1 },
        title: "무인 주문기 앞의 굳은 뒷짐",
        text: "학교 앞 국숫집 무인 주문기 앞에서 구두수선 좌판의 최만수 어르신이 작은 글씨를 찾지 못해 화면만 더듬고 계신다. 뒤에 줄 선 학생들의 한숨 소리가 점점 커진다.",
        weight: 16,
        once: true,
        req: { maxSem: 4 },
        choices: [
          {
            label: "\"어르신 제가 해 드릴게요!\" 하고 앞으로 나서 화면을 대신 빠르게 눌러 결제해 드린다",
            hint: "줄은 빨리 줄어들지만 어르신에게 깊은 무안함을 남긴다",
            lessonMiss: "les_wait_not_take",
            effects: { bond: { mansoo: -2 } },
            result: "\"내가 손가락이 없나, 글씨가 작은 거지!\" 어르신은 얼굴이 붉어진 채 주문표도 두고 가게 문을 박차고 나가 버리셨다."
          },
          {
            label: "뒷줄 시선을 등으로 가려 드리고 큰 버튼 위치만 짚어 직접 영수증을 뽑으실 때까지 기다린다",
            hint: "수업 전 점심시간은 빠듯해지지만 어르신의 자존심을 지킨다",
            lesson: "les_wait_not_take",
            effects: { mental: 1, grade: -1, bond: { mansoo: 2 } },
            setFlags: ["mansoo_waited"],
            schedule: { event: "ev_chain_mansoo_doorlock", after: 2 },
            result: "딸깍, 직접 뽑은 식권을 쥔 어르신의 입가에 잔잔한 미소가 번졌다. \"기다려 줘서 고맙소. 저 아래 좌판 지나갈 일 있으면 인사나 합시다.\""
          },
          {
            label: "뒷줄 시선에 손이 굳던 내 얘기를 꺼내며 만수 어르신 옆에 나란히 선다",
            hint: "내 점심시간도 줄고 손에 땀이 나지만 재촉을 막아 준다",
            req: { trait: "anxious" },
            lesson: "les_wait_not_take",
            effects: { mental: -1, bond: { mansoo: 2 } },
            setFlags: ["mansoo_waited"],
            schedule: { event: "ev_chain_mansoo_doorlock", after: 2 },
            result: "등 뒤에서 혀 차는 소리가 날 때마다 손에 땀이 났다. 어르신이 직접 누른 주문표가 나오자 내 손도 그제야 펴졌다."
          },
          {
            label: "동생과 병원 접수할 때처럼 한 화면씩 읽고 어르신이 고르실 때까지 옆에서 줄을 막아 선다",
            hint: "점심시간을 넘겨 수업엔 늦어도 주문은 어르신 몫이다",
            req: { trait: "caregiver" },
            lesson: "les_wait_not_take",
            effects: { grade: -1, bond: { mansoo: 2 } },
            setFlags: ["mansoo_waited"],
            schedule: { event: "ev_chain_mansoo_doorlock", after: 2 },
            result: "‘고수는 빼고, 곱빼기로.’ 어르신이 마지막 칸까지 직접 눌렀다. 내 국수가 나왔을 땐 이미 강의 시작 알림이 떠 있었다."
          },
          {
            label: "뒷줄 눈치도 보여 내 스케치북에 큼직하게 메뉴를 그려 어르신 앞에 펼친다",
            hint: "수업 시작이 다가오지만 어르신은 천천히 고르실 수 있다",
            req: { trait: "people_pleaser" },
            effects: { grade: -1, bond: { mansoo: 1 }, mental: 1 },
            result: "국수 그릇 옆에 곱빼기 표시까지 하고 나니 어르신이 직접 식권을 뽑아 흔드셨다. 그림 좀 달라는 뒷사람한테 종이를 뜯어 주는데 수업 알람이 울렸다."
          },
          {
            label: "복학 첫날 수강 신청 화면에서 길을 잃은 얘기를 꺼내고 어르신과 첫 화면부터 다시 본다",
            hint: "다음 강의엔 늦어도 누구 하나 혼자 헤매지는 않는다",
            req: { trait: "veteran" },
            effects: { grade: -1, bond: { mansoo: 1 }, mental: 1 },
            setFlags: ["mansoo_waited"],
            schedule: { event: "ev_chain_mansoo_doorlock", after: 2 },
            result: "‘삼 년 쉬었다고 학교가 그렇게 바뀌어?’ 어르신이 내 얘기에 웃으시며 주문을 마쳤다. 둘이 늦은 점심을 먹으며 한참 학교 앞 옛 지도를 그렸다."
          }
        ]
      },

      {
        id: "ev_chain_mansoo_doorlock",
        who: "mansoo",
        arc: { char: "mansoo", stage: 2 },
        title: "한밤중 먹통이 된 도어락과 가죽 공구 주머니",
        text: "시험 전날 밤 방 도어락 건전지 단자가 부식돼 문이 열리지 않는다. 야간 출장 수리공이 부르는 거액에 망연자실해 있는데, 퇴근하던 만수 어르신이 계단을 올라오다 나를 알아보셨다.",
        weight: 0,
        once: true,
        req: { flags: ["mansoo_waited"] },
        choices: [
          {
            label: "어르신이 단자를 갈아 끼우는 옆에서 손전등을 비추며 기술을 배운다",
            hint: "출장비를 통째로 아끼고 만능 수리 파우치까지 물려받는다",
            lesson: "les_wait_not_take",
            effects: { money: 1, mental: 2, bond: { mansoo: 2 } },
            gainItem: "repair_kit",
            result: "\"그날 국숫집에서 내 손 끝날 때까지 기다려 준 학생이지? 이건 여분 공구 주머닌데 방에 두고 쓰시오.\" 도어락이 경쾌한 소리와 함께 열렸다."
          },
          {
            label: "고쳐 주신 보답으로 어르신 스마트폰 글자 크기와 단축 번호를 차근차근 맞춰 드린다",
            hint: "서로 기술을 주고받으며 수리 파우치를 얻는다",
            effects: { mental: 1, grade: 1, bond: { mansoo: 2 } },
            gainItem: "repair_kit",
            result: "\"기술자는 기술로 갚는 거라더니 딱이구먼!\" 어르신이 껄껄 웃으며 가죽 수리 파우치를 내 손에 쥐여 주셨다."
          },
          {
            label: "야간 창고에서 수리반 보조하던 기억을 살려 어르신이 부르는 공구부터 꺼내 놓는다",
            hint: "시험 전날 잠을 줄여 출장비를 아낀다",
            req: { trait: "veteran" },
            effects: { mental: -1, money: 1, bond: { mansoo: 1 } },
            result: "말씀하시기 전에 드라이버를 건네니 어르신이 씩 웃었다. 문이 열린 건 새벽 두 시였다. 오랜만에 야간조를 뛴 것처럼 눈이 따가웠다."
          }
        ]
      },

      {
        id: "ev_mansoo_night_school",
        who: "mansoo",
        arc: { char: "mansoo", stage: 2 },
        title: "주민센터 야학 교실의 수상한 문자",
        text: "봉사점수를 채우러 나간 주민센터 야간 디지털 교실에서 만수 어르신이 휴대폰 화면을 손바닥으로 가리고 계신다. 슬쩍 보니 '검찰청 안전계좌 확인' 스미싱 링크가 열려 있다.",
        weight: 15,
        once: true,
        req: { minSem: 2, maxSem: 5, bondMin: { mansoo: -1 } },
        choices: [
          {
            label: "다급한 마음에 휴대폰을 확 빼앗아 링크를 지우고 교실 앞에서 큰 소리로 주의를 드린다",
            hint: "사기는 막지만 동네 학우들 앞에서 어르신의 체면이 무너진다",
            lessonMiss: "les_wait_not_take",
            effects: { mental: -1, bond: { mansoo: -2 } },
            setFlags: ["mansoo_shamed"],
            schedule: { event: "ev_chain_mansoo_quit", after: 1 },
            result: "교실 안 시선이 일제히 쏠리자 어르신은 공책을 가방에 쑤셔 넣고 수업 도중 뒷문으로 나가 버리셨다."
          },
          {
            label: "목소리를 낮추고 \"요즘 대학생들도 많이 속는 수법인데, 옆자리 분들께 시범으로 직접 차단 버튼 눌러 보실래요?\"라고 권한다",
            hint: "당황한 어르신을 피해자가 아닌 시범 반장으로 세워 드린다",
            lesson: "les_wait_not_take",
            effects: { mental: 1, bond: { mansoo: 2 } },
            setFlags: ["mansoo_empowered"],
            schedule: { event: "ev_chain_mansoo_teach", after: 1 },
            result: "어르신이 헛기침을 한 번 하시더니 직접 신고·차단 칸을 꾹 누르셨다. \"다들 봤지? 번호 앞에 국제 발신 찍히면 절대 누르지 마쇼!\""
          },
          {
            label: "장학 봉사 일지에 가짜 문자와 진짜 공지를 나란히 베껴 어르신과 한 글자씩 짚는다",
            hint: "내 공부는 늦어져도 다음엔 혼자 구별하실 수 있다",
            req: { trait: "earnest" },
            lesson: "les_wait_not_take",
            effects: { grade: -1, bond: { mansoo: 2 } },
            setFlags: ["mansoo_empowered"],
            schedule: { event: "ev_chain_mansoo_teach", after: 1 },
            result: "만수 어르신이 내 빨간 펜을 빌려 수상한 주소에 밑줄을 그었다. 한 장 더 써 달라셔서 그날 도서관 자리를 반납했다."
          },
          {
            label: "외주 시안 뒷면에 문자 화면을 크게 그려 만수 어르신과 수상한 곳 찾기 놀이를 한다",
            hint: "합평 준비 시간을 쓰고 어르신에게 펜을 건넨다",
            req: { trait: "creative" },
            lesson: "les_wait_not_take",
            effects: { grade: -1, bond: { mansoo: 1 } },
            setFlags: ["mansoo_empowered"],
            schedule: { event: "ev_chain_mansoo_teach", after: 1 },
            result: "빨간 동그라미가 종이 위를 가득 채웠다. 어르신이 다음 야학 때 자기가 문제를 내겠다며 그림을 곱게 접었다."
          }
        ]
      },

      {
        id: "ev_chain_mansoo_quit",
        who: "mansoo",
        arc: { char: "mansoo", stage: 2 },
        title: "비어 버린 야학 맨 뒷자리",
        text: "그날 이후 주민센터 야학 교실에 만수 어르신이 나오지 않으신다. 골목 수선 좌판 앞을 지날 때마다 어르신이 모자를 눌러쓰고 시선을 피하셔서 발걸음이 무겁다.",
        weight: 0,
        once: true,
        req: { flags: ["mansoo_shamed"] },
        choices: [
          {
            label: "구두 뒷굽 수선을 맡기러 가서 그날 경솔했다고 정중히 사과드린다",
            hint: "수선비는 들지만 꽁꽁 얼어붙은 골목 인사를 되살린다",
            lesson: "les_wait_not_take",
            effects: { money: -1, bond: { mansoo: 1 } },
            result: "어르신은 말없이 구두약을 문지르시다 \"다음 주부턴 다시 공책 들고 갈 거요\"라고 짧게 대꾸하셨다."
          },
          {
            label: "괜히 더 민망하게 해 드릴까 봐 먼 길로 돌아서 학교에 간다",
            hint: "마음 한구석에 씁쓸한 부채감이 남는다",
            lessonMiss: "les_wait_not_take",
            effects: { mental: -1 },
            result: "옳은 말을 했다고 해서 늘 옳은 도움이 되는 건 아니라는 사실이 뒤늦게 남았다."
          }
        ]
      },

      {
        id: "ev_chain_mansoo_teach",
        who: "mansoo",
        arc: { char: "mansoo", stage: 2 },
        title: "야학 반장님의 불빛 돋보기",
        text: "야학 디지털 반장이 된 만수 어르신이 수선 좌판 앞을 지나던 나를 불러 세우셨다. \"노인정에서 스미싱 구별법 알려 줬더니 구청에서 상으로 돋보기를 두 개 줬어. 하나는 학생이 방에 두고 쓰쇼.\"",
        weight: 0,
        once: true,
        req: { flags: ["mansoo_empowered"] },
        choices: [
          {
            label: "불빛 돋보기와 어르신이 직접 적은 동네 기술자 직통 번호표를 고맙게 받는다",
            hint: "계약서 독소 조항도 잡아낼 돋보기 유산이 생긴다",
            lesson: "les_wait_not_take",
            effects: { mental: 2, bond: { mansoo: 1 } },
            gainItem: "reading_magnifier",
            result: "삐뚤빼뚤하지만 힘 있는 글씨로 철물점·배관·열쇠 직통 번호가 적힌 코팅 카드가 돋보기 집 안에 함께 들어 있었다."
          },
          {
            label: "돋보기를 받고 좌판 옆 의자에서 어르신의 한글 받아쓰기 공책을 함께 봐 드린다",
            hint: "보람과 함께 공부 집중력도 맑아진다",
            effects: { mental: 1, grade: 1, bond: { mansoo: 1 } },
            gainItem: "reading_magnifier",
            result: "한 글자씩 꾹꾹 눌러쓰는 연필 소리를 듣다 보니 조급하던 내 마음까지 차분해졌다."
          }
        ]
      },

      {
        id: "ev_mansoo_boiler_fix",
        who: "mansoo",
        arc: { char: "mansoo", stage: 3 },
        title: "얼어 터진 세면대 배관과 기술의 값",
        text: "한겨울 새벽 욕실 세면대 배관이 얼어 물이 새기 시작했다. 집주인은 세입자 관리 소홀이라며 거액의 수리비를 부르고, 혼자 렌치를 잡자니 파이프 나사산이 뭉개질 판이다.",
        weight: 15,
        once: true,
        req: { minSem: 4, maxSem: 7, bondMin: { mansoo: 1 } },
        choices: [
          {
            label: "아쉬운 소리 하기 싫어 동영상만 보며 혼자 억지로 비틀다 배관을 아예 부러뜨린다",
            hint: "혼자 해결하려다 수리비와 멘탈이 크게 깨진다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: -2, mental: -2 },
            result: "콰아아 쏟아지는 냉수에 양말까지 다 젖었다. 결국 정식 배관 업체를 불러 두 배로 돈을 물었다."
          },
          {
            label: "수선 좌판으로 내려가 정식 출장비를 드리겠다며 만수 어르신께 정중히 기술을 청한다",
            hint: "모른다고 인정하고 도움을 청해 큰 출혈 없이 수리법까지 배운다",
            lesson: "les_ask_with_courage",
            effects: { money: -1, mental: 1, bond: { mansoo: 2 } },
            gainItem: "repair_kit",
            result: "\"모르면 기술자 부르는 게 부끄러운 게 아니요.\" 단숨에 누수를 잡은 어르신은 한사코 다방 커피값만 받으시고 테프론 감는 법과 수리 파우치를 물려주셨다."
          }
        ]
      },

      {
        id: "ev_mansoo_letter",
        who: "mansoo",
        arc: { char: "mansoo", stage: 4 },
        title: "구두약 냄새가 배어 있는 첫 자필 엽서",
        text: "수업을 마치고 돌아오니 우편함에 연필 자국이 진한 엽서 한 장과 빳빳한 세탁소 수선권이 꽂혀 있다. 야학 졸업반이 된 만수 어르신이 받침 하나 안 틀리고 직접 쓰신 첫 편지다.",
        weight: 16,
        once: true,
        req: { minSem: 6, bondMin: { mansoo: 2 } },
        choices: [
          {
            label: "좌판에 달려가 답장을 드리고 어르신이 챙겨 주신 수리 파우치를 방 선반에 모셔 둔다",
            hint: "만수 어르신 서사의 완결: 깊은 울림과 수리 파우치가 남는다",
            lesson: "les_wait_not_take",
            effects: { mental: 3, bond: { mansoo: 2 } },
            gainItem: "repair_kit",
            result: "'그때 재촉하지 않고 기다려 줘서 고맙소. 방 문짝 삐걱거리면 다음 학생도 나한테 보내시오.' 짧은 두 줄에 코끝이 찡해진다."
          },
          {
            label: "어르신이 친구 세탁소에서 받아 두셨다는 면접 정장 대여권과 엽서를 책상 앞에 꽂아 둔다",
            hint: "졸업 준비에 힘이 되는 세탁소 쿠폰과 응원을 받는다",
            effects: { mental: 2, grade: 1, bond: { mansoo: 1 } },
            gainItem: "suit_voucher",
            result: "\"졸업 사진 찍을 때 구두 닦으러 오쇼, 그날은 공짜로 광내 줄 테니!\" 골목 어귀에 내 편인 어른이 생겼다."
          }
        ]
      },
      // =========================================================================
      // 7. 추가 나비효과 예약 체인 (계정 대여, 카드 리볼빙, 길고양이 급식소)
      // =========================================================================
      {
        id: "ev_sketchy_gig",
        who: null,
        title: "당일 정산 삼십만 원의 유혹",
        text: "학교 익명 게시판에 '대학생 계정으로 병원·맛집 체험단 후기 세 건만 복붙하면 당일 현금 입금'이라는 쪽지가 왔다. 당장 다음 주 월세 이체일이 코앞이다.",
        weight: 11,
        once: true,
        req: { minSem: 2, maxSem: 5 },
        choices: [
          {
            label: "급한 불부터 끄자며 눈 딱 감고 계정을 빌려준다",
            hint: "당장 돈은 크게 들어오지만 뒤가 구린 일이다",
            effects: { money: 3, mental: -1 },
            setFlags: ["took_sketchy_gig"],
            schedule: { event: "ev_chain_gig_audit", after: 2 },
            result: "삼십 분 만에 통장에 현금이 찍혔다. 찝찝한 기분을 애써 지우며 밀린 월세를 먼저 이체했다."
          },
          {
            label: "찜찜한 쪽지를 차단하고 교내 도서관 야간 서가 정리 대타를 구한다",
            hint: "돈은 적고 몸은 고되지만 발 뻗고 잔다",
            effects: { money: 1, mental: -1 },
            result: "먼지 쌓인 책 수레를 밀다 보니 손목은 시큰거리지만 누구에게도 켕길 일 없는 깨끗한 일당이다."
          },
          {
            label: "휴학 때 떼인 일당이 생각나 후기 한 건 값부터 서면으로 달라고 답한다",
            hint: "당장 들어올 돈은 없고 실랑이로 지치지만 공부할 밤은 남는다",
            req: { trait: "cynical" },
            effects: { mental: -1, grade: 1 },
            result: "‘다들 그냥 하시는데요.’ 물류 반장이 하던 말과 토씨까지 똑같았다. 대화방을 나와 묵혀 둔 전공 기초 문제를 풀었다."
          }
        ]
      },

      {
        id: "ev_chain_gig_audit",
        who: null,
        title: "모르는 번호로 걸려 온 조사 통보",
        text: "두 학기 전 빌려줬던 계정이 허위 의료 광고 대행사에 도용됐다며 참고인 출석 및 위약금 안내 문자가 날아왔다. 강의실 복도에서 손끝이 하얗게 식는다.",
        weight: 0,
        once: true,
        req: { flags: ["took_sketchy_gig"] },
        choices: [
          {
            label: "학생 법률상담소에 도움을 청해 소명 자료를 내고 소액 과태료를 문다",
            hint: "돈과 학기 공부 시간을 잃지만 큰 처벌은 막는다",
            lesson: "les_ask_with_courage",
            resource: "housing_legal",
            effects: { money: -2, mental: -1, grade: -1 },
            result: "다행히 기소유예로 끝났지만 경찰서 문턱을 오가는 동안 중간고사 공부는 완전히 물 건너갔다."
          },
          {
            label: "아무에게도 알리지 않고 혼자 끌어안은 채 밤마다 불안에 떤다",
            hint: "돈은 덜 들지만 멘탈이 벼랑 끝까지 몰린다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: -1, mental: -3 },
            result: "진술서를 쓰고 나오는 길, 다리가 풀려 버스 정류장 벤치에 한참을 앉아 있었다."
          }
        ]
      },

      {
        id: "ev_credit_card_tempt",
        who: null,
        title: "결제일 전날 밤의 리볼빙 팝업창",
        text: "실습 재료비와 병원비가 겹친 달, 카드 앱에서 '이번 달은 최소 금액만 내고 나머지는 자동으로 이월하세요'라는 반짝이는 안내창이 떴다.",
        weight: 12,
        once: true,
        req: { minSem: 2, maxSem: 5 },
        choices: [
          {
            label: "일부 결제 이월 약정을 누르고 당장 이번 달 통장 잔고부터 지킨다",
            hint: "당장 숨통은 트이지만 높은 수수료가 뒤로 밀려난다",
            effects: { money: 2 },
            setFlags: ["used_revolving"],
            schedule: { event: "ev_chain_revolving_snowball", after: 2 },
            result: "결제 예정 금액이 순식간에 십분의 일로 줄어들었다. 마치 공짜 돈이 생긴 것 같은 착각이 스친다."
          },
          {
            label: "아끼던 계절 옷과 교양 서적을 중고로 급처분해 이번 달 안에 원금을 털어 낸다",
            hint: "지갑도 마음도 쓰리지만 빚을 남기지 않는다",
            effects: { money: -1, mental: -1, grade: 1 },
            result: "빈 옷걸이를 보니 허전하지만, 연체도 이월 이자도 없다는 문자에 두 다리 뻗고 잠들었다."
          },
          {
            label: "정순네 스텐 반찬통으로 한 달 외식비를 완전히 끊어 원금을 메운다",
            hint: "유산 아이템: 손해 없이 카드값 위기를 정면 돌파한다",
            req: { heirloom: "banchan_box" },
            effects: { mental: 1 },
            result: "배달 앱을 지우고 반찬통에 받아 온 집밥으로 버텼더니 결제일에 원금이 깔끔하게 빠져나갔다."
          },
          {
            label: "서랍에 묵힌 외주 탈락 시안을 손봐 단골 인쇄소에 전단지 도안으로 판다",
            hint: "다음 합평 준비를 미루고 카드값 일부를 메운다",
            req: { trait: "creative" },
            effects: { grade: -1, money: 1 },
            result: "‘이 그림은 버리기 아까웠어.’ 인쇄소 사장님이 꽃집 이름을 얹어 보셨다. 밤새 꽃잎 색을 바꿔 받은 돈을 바로 카드 대금에 보탰다."
          }
        ]
      },

      {
        id: "ev_chain_revolving_snowball",
        who: null,
        title: "눈덩이가 되어 돌아온 이월 청구서",
        text: "조금씩 미뤄 두었던 카드 이월 원금에 수수료가 붙어 이번 달 한도 초과 문자가 날아왔다. 당장 다음 주 등록금 분할 납부일과 겹쳐 숨이 턱 막힌다.",
        weight: 0,
        once: true,
        req: { flags: ["used_revolving"] },
        choices: [
          {
            label: "창피함을 무릅쓰고 학생처 긴급 생활안정자금 상담 창구를 찾아가 저금리 전환을 청한다",
            hint: "자존심은 깎여도 이자 폭탄의 고리를 끊어 낸다",
            lesson: "les_ask_with_courage",
            resource: "emergency_finance",
            effects: { money: -2, mental: -1 },
            result: "상담 선생님이 리볼빙 해지 버튼부터 함께 눌러 주셨다. \"혼자 끙끙 앓다 휴학하는 학생 많아요. 오늘 잘 왔어요.\""
          },
          {
            label: "아무에게도 말 못 하고 심야 물류와 주말 대타를 동시에 뛰며 몸으로 메운다",
            hint: "학점과 멘탈이 동시에 무너질 만큼 가혹한 강행군이다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: -1, mental: -2, grade: -2 },
            result: "이자는 겨우 막았지만 강의실 책상에 엎드려 눈을 뜨니 이미 중간고사가 끝나 있었다."
          }
        ]
      },

      {
        id: "ev_stray_cat_box",
        who: "mansoo",
        title: "계단 밑 비 젖은 길고양이 상자",
        text: "장마철 기숙사 계단 밑에 누군가 어미 잃은 고양이 사료 그릇을 두면서 벌레가 꼬인다는 민원파와 불쌍하다는 학생들 사이에 고성이 오간다.",
        weight: 12,
        once: true,
        req: { maxSem: 5 },
        choices: [
          {
            label: "불쌍한 마음에 이웃들 눈을 피해 우리 층 복도 구석에 몰래 사료와 담요를 들여놓는다",
            hint: "당장은 뿌듯하지만 공용 복도에 갈등의 불씨를 남긴다",
            lessonMiss: "les_shared_brake",
            effects: { mental: 1, bond: { mina: -1 } },
            setFlags: ["cat_hallway_mess"],
            schedule: { event: "ev_chain_cat_conflict", after: 1 },
            result: "고양이는 사료를 허겁지겁 먹었지만 좁은 복도에 사료 냄새와 털이 날리기 시작했다."
          },
          {
            label: "수의대 봉사 동아리와 만수 어르신 좌판 뒤 공터에 정식 급식·중성화 구역을 합의해 옮긴다",
            hint: "발품과 회비가 조금 들지만 동네와 공존할 자리를 만든다",
            lesson: "les_shared_brake",
            effects: { money: -1, mental: 1, bond: { mansoo: 1 } },
            setFlags: ["cat_shelter_agreed"],
            schedule: { event: "ev_chain_cat_winter", after: 2 },
            result: "\"청소 당번만 정확히 지키면 내 좌판 뒤 처마 밑을 쓰게 해 주지.\" 어르신이 나무 판자로 비 가림막까지 덧대 주셨다."
          },
          {
            label: "이번 달 용돈을 조금 헐어 만수 어르신 좌판 뒤에 놓을 사료 보관함과 청소 도구를 산다",
            hint: "내 지출은 크지만 이웃들과 번갈아 돌볼 자리가 생긴다",
            req: { trait: "generous" },
            effects: { money: -2, bond: { mansoo: 1, mina: 1 } },
            setFlags: ["cat_shelter_agreed"],
            schedule: { event: "ev_chain_cat_winter", after: 2 },
            result: "만수 어르신이 뚜껑에 내 이름을 적으려 하셔서 손을 저었다. 대신 미나가 거기에 첫 청소 당번으로 자기 이름을 썼다."
          }
        ]
      },

      {
        id: "ev_chain_cat_conflict",
        who: "mina",
        title: "방역비 청구가 붙은 복도 게시판",
        text: "복도 고양이 사료 그릇에 벼룩과 악취 민원이 터지면서 건물주가 전 호실에 특별 소독비를 물리고 고양이마저 쫓아내 버렸다. 미나가 내 방문 앞에서 한숨을 쉰다.",
        weight: 0,
        once: true,
        req: { flags: ["cat_hallway_mess"] },
        choices: [
          {
            label: "내 불찰을 인정하고 소독비를 더 보태 낸 뒤 복도를 직접 물청소한다",
            hint: "돈과 기력이 빠지지만 더 큰 불화는 막는다",
            lesson: "les_shared_brake",
            effects: { money: -2, mental: -1 },
            result: "락스 냄새 나는 복도를 닦으며 공용 공간의 선의는 합의 없이는 민폐가 된다는 걸 뼈저리게 배웠다."
          },
          {
            label: "끝까지 모른 척 입을 다물고 방 안에서만 지낸다",
            hint: "층 전체의 공기가 싸늘해지고 마음이 불편하다",
            lessonMiss: "les_shared_brake",
            effects: { money: -1, mental: -2, bond: { mina: -1 } },
            result: "복도를 지날 때마다 이웃들의 수군거림이 등 뒤에 꽂히는 기분이다."
          }
        ]
      },

      {
        id: "ev_chain_cat_winter",
        who: "mansoo",
        title: "수선 좌판 옆 단열 집의 겨울 고양이",
        text: "첫눈이 내리는 하굣길, 만수 어르신 좌판 옆 단열 급식소에서 통통해진 삼색 고양이가 튀어나와 내 발목에 몸을 비빈다. 어르신이 난로 위 군고구마를 내미신다.",
        weight: 0,
        once: true,
        req: { flags: ["cat_shelter_agreed"] },
        choices: [
          {
            label: "따끈한 군고구마를 나눠 먹으며 겨울 사료통을 함께 채워 놓는다",
            hint: "추운 학기 말에 마음이 훈훈하게 차오른다",
            lesson: "les_shared_brake",
            effects: { mental: 2, bond: { mansoo: 2 } },
            result: "\"규칙 정해 놓고 같이 돌보니까 동네 사람들도 다 예뻐해.\" 골목 어귀에 작은 온기가 자리 잡았다."
          },
          {
            label: "고양이 턱을 긁어 주고 맑아진 기분으로 도서관 야간 열람실로 향한다",
            hint: "마음도 풀리고 기말 집중력도 오른다",
            effects: { mental: 1, grade: 1 },
            result: "잠깐의 온기 덕분에 밤늦게까지 기분 좋게 시험 범위를 마무리했다."
          }
        ]
      },

      // =========================================================================
      // 8. 전 판 유산(Heirloom) 전용 특별 사건 & 판 너머의 인연 (16종 전종 대응)
      // =========================================================================
      {
        id: "ev_heirloom_tariq_clinic",
        who: "tariq",
        title: "새벽 세 시, 노란 메모지의 진료소",
        text: "갑작스러운 호흡 곤란과 오한에 눈을 떴다. 구급차를 부를 돈도 용기도 나지 않던 순간, 책상 구석에 누군가 붙여 둔 '야간 무료진료소 약도'가 눈에 들어와 비틀거리며 문을 나섰다.",
        weight: 18,
        once: true,
        req: { minSem: 2, heirloom: "clinic_memo" },
        choices: [
          {
            label: "진료소 접수처의 자원봉사 통역사 타리크에게 같은 층 그 방에서 왔다고 말한다",
            hint: "유산 서사: 이전 입주자가 남긴 인연이 나를 구한다",
            lesson: "les_ask_with_courage",
            effects: { mental: 3, bond: { tariq: 2 } },
            result: "타리크의 눈이 커졌다. \"그 메모지 아직 그 방에 붙어 있어요? 예전에 살던 친구 덕에 저도 여기 남았거든요.\" 따뜻한 차와 무료 처방전 덕분에 숨이 고르게 돌아왔다."
          },
          {
            label: "조용히 무료 진료와 안정제 처방만 받고 새벽 공기를 마시며 돌아온다",
            hint: "돈 한 푼 들이지 않고 몸과 학업 컨디션을 되찾는다",
            effects: { mental: 2, grade: 1 },
            result: "이름 모를 선배가 남겨 둔 포스트잇 한 장이 오늘 밤 한 사람을 살렸다. 방에 돌아와 떨어진 메모지 모서리에 테이프를 덧붙였다."
          }
        ]
      },

      {
        id: "ev_heirloom_rooftop_breathe",
        who: null,
        title: "옥상 난간 안쪽의 오래된 낙서들",
        text: "모든 게 버거워 방문조차 열기 싫은 밤, 서랍에 있던 녹슨 열쇠로 옥상 비상문을 열었다. 난간 아래 콘크리트 벽에 역대 세입자들이 적어 둔 작은 연필 글씨들이 달빛에 비친다.",
        weight: 15,
        once: true,
        req: { minSem: 3, heirloom: "rooftop_key" },
        choices: [
          {
            label: "'나도 다 때려치울 뻔했는데 살아남았다'는 낙서 옆에 내 이름을 작게 적는다",
            hint: "유산 서사: 혼자가 아니라는 감각이 멘탈을 크게 채운다",
            effects: { mental: 3 },
            result: "차가운 밤바람이 폐 깊숙이 들어왔다가 나간다. 내일 아침 첫 수업에는 일단 나가 볼 수 있을 것 같다."
          },
          {
            label: "옥상 벤치에서 맑아진 머리로 밀린 전공 노트를 차분히 정리한다",
            hint: "마음도 가라앉고 학점도 챙긴다",
            effects: { mental: 2, grade: 1 },
            result: "방 안에서는 한 줄도 안 읽히던 수식이 시원한 밤하늘 아래에서는 거짓말처럼 풀렸다."
          }
        ]
      },

      {
        id: "ev_heirloom_deposit_rescue",
        who: "mina",
        title: "세입자 긴급 대책회의와 형광펜 사본",
        text: "건물주가 바뀌면서 층 전체에 '노후 보일러 교체 분담금 각 호실 일괄 부과'라는 황당한 공문이 붙었다. 책꽂이에 꽂혀 있던 형광펜 투성이 임대차 보호법 사본이 번뜩 떠오른다.",
        weight: 15,
        once: true,
        req: { minSem: 2, heirloom: "lease_guide" },
        choices: [
          {
            label: "미나와 타리크를 복도에 모아 사본 조항을 나눠 주고 공동 내용증명을 보낸다",
            hint: "유산 서사: 내 돈도 지키고 층 전체가 든든한 동맹이 된다",
            lesson: "les_shared_brake",
            effects: { money: 1, mental: 1, bond: { mina: 2, tariq: 1 } },
            result: "이틀 뒤 관리실 게시판에 '분담금 부과 백지화 및 공용 정수기 무료 설치' 공지가 붙었다! 미나가 복도에서 휘파람을 불며 엄지를 치켜세웠다."
          },
          {
            label: "내 방 계약서와 사본만 들고 조용히 관리실에 가서 우리 방 청구분만 면제받는다",
            hint: "나만 쏙 빠져나와 돈과 시간을 아낀다",
            effects: { money: 1, grade: 1, bond: { mina: -1 } },
            result: "관리인은 입맛을 다시며 내 고지서에만 취소 도장을 찍었다. 밖에서 돈 내고 나오던 미나와 눈이 마주쳐 살짝 민망해졌다."
          }
        ]
      },

      {
        id: "ev_heirloom_jungsoon_box",
        who: "jungsoon",
        title: "매직 글씨 반찬통을 알아본 눈매",
        text: "선반에 놓여 있던 스텐 반찬통을 가방에 넣고 언덕 아래 정순네 찬방 문을 열었다. 반찬통 뚜껑의 굵은 매직 글씨를 본 박정순 사장님의 손이 우뚝 멈춘다.",
        weight: 17,
        once: true,
        req: { minSem: 1, heirloom: "banchan_box" },
        choices: [
          {
            label: "\"선반에 이 통이 남아 있어서 인사드리러 왔어요\"라며 정중히 밥값을 내민다",
            hint: "유산 서사: 전 입주자가 닦아 둔 신뢰 덕분에 첫날부터 단골 대접을 받는다",
            lesson: "les_dignity_trade",
            effects: { money: 1, mental: 2, bond: { jungsoon: 2 } },
            result: "\"그 방 살던 애는 졸업하고 밥이나 잘 먹고 다니나 몰라.\" 사장님은 밥값만 딱 받으시더니 반찬통 뚜껑이 안 닫힐 만큼 계란말이와 장조림을 눌러 담아 주셨다."
          },
          {
            label: "반찬을 넉넉히 받아 올라와 복도 이웃들과 따뜻한 저녁상을 펼친다",
            hint: "식비도 아끼고 층 이웃들과도 금세 가까워진다",
            effects: { money: 1, mental: 1, bond: { jungsoon: 1, jun: 1 } },
            result: "집밥 냄새에 이끌려 나온 준과 식탁을 맞대니 낯설던 기숙사가 단숨에 사람 사는 집 같아졌다."
          }
        ]
      },

      {
        id: "ev_heirloom_mansoo_fix",
        who: "mansoo",
        title: "가죽 파우치 매듭을 알아본 기술자",
        text: "공용 세탁실 수전이 헛돌아 선반에 있던 가죽 수리 파우치를 들고 나갔다. 마침 계단을 오르던 최만수 어르신이 파우치 끈 매듭을 보더니 걸음을 멈추신다.",
        weight: 16,
        once: true,
        req: { minSem: 2, heirloom: "repair_kit" },
        choices: [
          {
            label: "어르신께 파우치를 보여 드리고 스패너 잡는 각도를 한 수 배운다",
            hint: "유산 서사: 전 입주자의 인연으로 동네 기술자 어르신과 단번에 가까워진다",
            lesson: "les_wait_not_take",
            effects: { money: 1, mental: 1, bond: { mansoo: 2 } },
            result: "\"허어, 전에 그 방 살던 학생한테 준 주머니가 아직 현역이구먼!\" 어르신이 내 손목을 살짝 교정해 주시자 헛돌던 수전이 거짓말처럼 딱 맞물렸다."
          },
          {
            label: "배운 대로 내 방 창문 경첩과 책상 나사까지 직접 조여 새것처럼 고쳐 쓴다",
            hint: "수리비를 아끼고 공부 환경이 쾌적해진다",
            effects: { money: 1, grade: 1 },
            result: "덜컹거리던 책상이 반듯하게 고정되니 밤공부 집중력이 눈에 띄게 달라졌다."
          }
        ]
      },

      {
        id: "ev_heirloom_spice_tea",
        who: "tariq",
        title: "복도 주방에 퍼진 카다멈 향기",
        text: "비 오는 밤 복도 조리실에서 선반에 있던 양철 차통의 티백을 우렸다. 향긋한 김이 복도로 번지자 끝방 문이 열리며 타리크가 놀란 얼굴로 걸어 나온다.",
        weight: 16,
        once: true,
        req: { minSem: 2, heirloom: "spice_tea_tin" },
        choices: [
          {
            label: "머그잔 하나를 더 꺼내 따뜻한 홍차를 반씩 따라 건넨다",
            hint: "유산 서사: 차 한 잔으로 자존심 강한 유학생의 경계가 사르르 풀린다",
            lesson: "les_let_them_give",
            effects: { mental: 2, bond: { tariq: 2 } },
            result: "\"이 틴케이스… 전에 그 방 친구에게 남긴 건데 향이 그대로네요.\" 타리크가 미소 지으며 자기 방에서 대추야자 접시를 들고 나왔다."
          },
          {
            label: "커피 대신 카다멈 홍차로 속을 데우며 밀린 전공 원서를 차분히 읽는다",
            hint: "가슴 두근거림 없이 멘탈과 학점을 함께 챙긴다",
            effects: { mental: 1, grade: 2 },
            result: "은은한 계피와 카다멈 향 덕분인지 초조함이 가라앉고 어려운 문장이 또렷하게 읽혔다."
          }
        ]
      },

      {
        id: "ev_heirloom_electric_warmth",
        who: "jun",
        title: "첫 한파가 닥친 밤의 주황색 전원등",
        text: "시월 말인데도 기온이 영하로 뚝 떨어져 중앙난방이 들어오지 않는다. 선반 위에서 꺼낸 일인용 전기장판 코드를 꽂자 주황색 불이 들어오며 이불 속이 금세 훈훈해진다.",
        weight: 15,
        once: true,
        req: { minSem: 2, heirloom: "electric_blanket" },
        choices: [
          {
            label: "보일러 고장으로 떨고 있는 옆방 준을 불러 장판 가장자리에 앉혀 코코아를 나눈다",
            hint: "유산 서사: 전 입주자의 온기가 옆방 이웃에게까지 번진다",
            effects: { mental: 2, bond: { jun: 2 } },
            result: "\"와, 이 방만 봄인데요?\" 발끝을 녹인 준이 감기 기운이 싹 가셨다며 내일 아침 학식 쿠폰을 놓고 갔다."
          },
          {
            label: "난방비를 아끼면서 따뜻한 이불 위에 독서대를 펴고 시험 요약을 끝낸다",
            hint: "생활비 절약과 컨디션, 공부를 고루 챙긴다",
            effects: { money: 1, mental: 1, grade: 1 },
            result: "등허리가 따뜻하니 새벽 추위에도 감기 한 번 걸리지 않고 시험 주간을 넘겼다."
          }
        ]
      },

      {
        id: "ev_heirloom_shared_umbrella",
        who: "mina",
        title: "폭우 쏟아지는 본관 현관의 여분 우산",
        text: "하굣길 하늘에 구멍이 뚫린 듯 폭우가 쏟아진다. 전 입주자가 현관에 남겨 둔 장우산 두 자루를 챙겨 나왔더니, 본관 계단 앞에서 미나가 구두가 젖을까 봐 발만 동동 구르고 있다.",
        weight: 15,
        once: true,
        req: { minSem: 1, heirloom: "umbrella_stand" },
        choices: [
          {
            label: "\"쓰고 현관 우산통에 도로 꽂아 두세요\"라며 여분 장우산 한 자루를 무심하게 건넨다",
            hint: "유산 서사: 부담 없는 호의로 까칠한 이웃과 기분 좋게 물꼬를 튼다",
            effects: { mental: 1, bond: { mina: 2 } },
            result: "미나가 눈을 동그랗게 뜨더니 다음 날 우산 손잡이에 비싼 드립백 커피 봉투를 묶어 내 문 앞에 세워 두었다."
          },
          {
            label: "튼튼한 장우산 덕분에 노트북 가방과 교재를 한 방울도 적시지 않고 도서관으로 직행한다",
            hint: "비 오는 날의 우산 지출을 막고 학업 리듬을 지킨다",
            effects: { money: 1, grade: 1 },
            result: "'쓰고 제자리에' 스티커를 붙인 전 세입자의 센스에 감탄하며 뽀송하게 열람실에 앉았다."
          }
        ]
      },

      {
        id: "ev_heirloom_suit_interview",
        who: "sunwoo",
        title: "백양세탁 아저씨가 기억하는 자켓",
        text: "갑작스러운 교내 장학·인턴 면접 통보에 옷장을 열었지만 후드티뿐이다. 서랍 속 '백양세탁 정장 대여권'을 들고 골목 세탁소로 달려가자 백발 아저씨가 쿠폰 도장을 보며 반색하신다.",
        weight: 15,
        once: true,
        req: { minSem: 3, heirloom: "suit_voucher" },
        choices: [
          {
            label: "스팀으로 빳빳하게 다려 주신 네이비 자켓을 입고 당당히 면접장에 들어간다",
            hint: "유산 서사: 대여비 한 푼 안 들이고 면접 평가와 자신감을 크게 얻는다",
            effects: { money: 1, mental: 1, grade: 2 },
            result: "\"그 방 학생들은 대대로 이 자켓 입고 다 붙었어!\" 아저씨 덕담대로 면접관들에게 깔끔한 첫인상을 남기고 합격 문자를 받았다."
          },
          {
            label: "면접 대기실에서 넥타이가 비뚤어진 선우와 동기들의 옷매무새까지 챙겨 준다",
            hint: "여유로운 태도로 학과 평판과 학점을 함께 챙긴다",
            effects: { mental: 1, grade: 1, bond: { sunwoo: 2 } },
            result: "\"너 오늘 어디서 그렇게 멀끔하게 빼입고 왔냐?\" 선우가 감탄하며 면접 예상 질문지를 슬쩍 공유해 주었다."
          }
        ]
      },

      {
        id: "ev_heirloom_first_aid_night",
        who: "mina",
        title: "새벽 복도에 울린 급체 신음 소리",
        text: "새벽 두 시, 복도에서 무언가 쿵 떨어지는 소리가 나 문을 열었더니 맞은편 미나가 급체와 오한으로 문고리를 잡은 채 식은땀을 흘리고 있다. 선반의 상비약 지퍼백이 떠올랐다.",
        weight: 15,
        once: true,
        req: { minSem: 2, heirloom: "first_aid_pouch" },
        choices: [
          {
            label: "지퍼백에서 전자체온계와 액상 소화제, 온찜질 팩을 꺼내 미지근한 물과 함께 건넨다",
            hint: "유산 서사: 전 입주자의 약주머니가 새벽의 응급실을 대신한다",
            effects: { mental: 2, bond: { mina: 2 } },
            result: "삼십 분 뒤 혈색이 돌아온 미나가 약 봉지를 내려다보았다. \"다음에 빈 약은 내가 새 걸로 채워 놓을게. 오늘 진짜 살았다.\""
          },
          {
            label: "미나가 진정된 뒤 나도 환절기 감기 기운을 미리 다스리고 푹 잠든다",
            hint: "병원비 지출 없이 학기 중 컨디션을 지킨다",
            effects: { money: 1, mental: 1, grade: 1 },
            result: "'먹었으면 다음 사람을 위해 한 알씩 채워 둘 것'이라는 견출지 메모대로 다음 날 약국에서 소화제 한 통을 사다 채워 넣었다."
          }
        ]
      },

      {
        id: "ev_heirloom_magnifier_contract",
        who: "mansoo",
        title: "깨알 약관 끝에 숨은 위약금 조항",
        text: "개강 주간 복도에 '학교 제휴 무료 인터넷 교체'라며 방문 판매원이 서명을 재촉한다. 서랍 속 불빛 돋보기를 켜서 계약서 맨 아래 회색 깨알 글씨를 비춰 보았다.",
        weight: 15,
        once: true,
        req: { minSem: 2, heirloom: "reading_magnifier" },
        choices: [
          {
            label: "'일 년 뒤 자동 유료 전환 및 위약금 삼십만 원' 문구를 소리 내어 읽어 층 전체 계약을 막는다",
            hint: "유산 서사: 동네 야학 돋보기가 층 전체의 사기 피해를 막아 낸다",
            effects: { money: 1, mental: 2, bond: { jun: 1, mina: 1 } },
            result: "판매원은 서류를 챙겨 황급히 계단을 내려갔고, 사인 직전이던 준과 미나가 가슴을 쓸어내리며 내게 음료수를 사 주었다."
          },
          {
            label: "돋보기 집에 적힌 직통 번호로 만수 어르신께 여쭤 건물 공용 공유기 배선만 손본다",
            hint: "통신비도 아끼고 온라인 강의 끊김도 해결한다",
            effects: { money: 1, grade: 1, bond: { mansoo: 1 } },
            result: "먼지 낀 단자함만 닦았는데도 방 안 인터넷 속도가 두 배로 빨라졌다."
          }
        ]
      },

      {
        id: "ev_heirloom_rice_potluck",
        who: "jun",
        title: "복도에 퍼진 갓 지은 흰쌀밥 김",
        text: "비 내리는 일요일 저녁, 선반의 미니 전기밥솥에 쌀을 씻어 안쳤다. 칙칙폭폭 구수한 밥 냄새가 문틈을 넘어 복도로 퍼지자 배고픈 발소리들이 멈칫거린다.",
        weight: 14,
        once: true,
        req: { minSem: 2, heirloom: "rice_cooker" },
        choices: [
          {
            label: "주걱을 들고 문을 열어 각자 방에 있는 김치와 참치캔 하나씩만 들고 모이라고 외친다",
            hint: "유산 서사: 낡은 밥솥 하나로 돈 안 드는 층간 만찬이 열린다",
            effects: { money: 1, mental: 2, bond: { jun: 1, tariq: 1 } },
            result: "누군가는 계란을, 타리크는 볶은 병아리콩을 들고 나와 냄비 뚜껑을 식탁 삼아 한 그릇씩 뚝딱 비웠다."
          },
          {
            label: "일주일 치 밥을 소분해 냉동실에 얼려 두고 든든하게 시험 주간 식단을 짠다",
            hint: "식비 절약과 공부 체력을 동시에 비축한다",
            effects: { money: 1, grade: 1, mental: 1 },
            result: "새벽 공부를 마치고 전자레인지에 데워 먹는 흰쌀밥 한 공기가 어떤 보약보다 든든하다."
          }
        ]
      },

      {
        id: "ev_heirloom_notes_margin",
        who: "sunwoo",
        title: "족보 바인더 여백의 연필 농담",
        text: "선반에 있던 닳은 전공 족보 바인더를 넘기다 보니, 몇 해 전 이 방에 살던 선배가 어려운 증명 옆에 '여기서 포기하지 마라, 교수님도 칠판에서 한 번 틀리심'이라 적어 둔 연필 메모가 보인다.",
        weight: 14,
        once: true,
        req: { minSem: 2, heirloom: "worn_notes" },
        choices: [
          {
            label: "선배의 풀이 밑에 올해 바뀐 출제 경향을 내 글씨로 덧붙여 바인더를 한 층 더 두껍게 만든다",
            hint: "유산 서사: 세대를 잇는 필기 덕에 전공 성적과 자신감이 껑충 뛴다",
            effects: { mental: 1, grade: 2 },
            result: "실제 강의에서 교수님이 똑같은 대목에서 분필을 멈칫하셨을 때 웃음을 참느라 혼났다. 중간고사 답안이 술술 써졌다."
          },
          {
            label: "기초가 부족해 쩔쩔매는 스터디 조원들에게 핵심 요약 장을 복사해 나눠 준다",
            hint: "학과 평판과 성적을 고루 챙긴다",
            effects: { mental: 1, grade: 1, bond: { sunwoo: 1 } },
            result: "선우조차 \"이 연도 기출은 나도 못 구한 건데\"라며 감탄했다."
          }
        ]
      },

      {
        id: "ev_heirloom_rain_speaker",
        who: null,
        title: "공사판 소음을 덮어 준 빗소리 스피커",
        text: "기숙사 앞 도로 포장으로 낮부터 드릴 소리가 진동한다. 선반의 손바닥만 한 구형 스피커 전원을 켜자 차분한 여름 빗소리가 방 안 공기를 부드럽게 감싼다.",
        weight: 14,
        once: true,
        req: { minSem: 2, heirloom: "earplug_jar" },
        choices: [
          {
            label: "카페로 피신할 돈을 아끼고 방 안에서 빗소리를 들으며 레포트를 마감한다",
            hint: "유산 서사: 자릿세 지출 없이 학점과 평정심을 지킨다",
            effects: { money: 1, mental: 1, grade: 1 },
            result: "창밖은 아수라장인데 내 책상 위만 조용한 산장처럼 집중이 잘됐다."
          },
          {
            label: "여분 폼 귀마개 한 쌍을 소음에 지친 옆방 문고리에 쪽지와 함께 걸어 둔다",
            hint: "작은 나눔으로 이웃과의 유대와 마음의 여유를 얻는다",
            effects: { mental: 2, bond: { jun: 1, mina: 1 } },
            result: "저녁 무렵 내 문고리에 고맙다는 메모가 붙은 귤 세 개가 걸려 있었다."
          }
        ]
      },

      {
        id: "ev_heirloom_midnight_bento",
        who: "jun",
        title: "열한 시 반 사거리 점포의 마지막 김밥",
        text: "도서관 폐관 종이 울리고 배가 고파 어지러울 지경인데 지갑엔 동전뿐이다. 선반에서 챙긴 '편의점 폐기 시간표' 카드에 적힌 시각을 보니 사거리 점포 교대까지 딱 오 분 남았다.",
        weight: 14,
        once: true,
        req: { minSem: 1, heirloom: "convenience_card" },
        choices: [
          {
            label: "시간표에 적힌 점포로 달려가 야간 점장님께 인사드리고 남은 참치김밥과 도시락을 얻는다",
            hint: "유산 서사: 굶주린 밤을 돈 한 푼 안 들이고 든든히 넘긴다",
            effects: { money: 1, mental: 2 },
            result: "\"아, 그 코팅 카드 들고 온 걸 보니 그 방 후배구나!\" 점장님이 데워 주신 도시락 덕분에 허기가 싹 가셨다."
          },
          {
            label: "마침 야간 근무 중이던 준과 폐기 샌드위치를 반씩 나누며 시험 범위 퀴즈를 맞춘다",
            hint: "식비도 굳고 복습과 우정까지 챙긴다",
            effects: { money: 1, grade: 1, bond: { jun: 1 } },
            result: "계산대 구석에서 샌드위치를 베어 물며 맞춘 단답형 문제가 다음 날 시험에 그대로 나왔다."
          }
        ]
      },

      {
        id: "ev_heirloom_lantern_circle",
        who: "tariq",
        title: "두꺼비집 내려간 밤의 노란 랜턴",
        text: "폭설로 변압기가 내려가 복도 비상등마저 깜빡인다. 바닥에 '정전 나면 복도에 켜 둘 것'이라 적힌 노란 캠핑 랜턴을 켜서 방문 앞 복도 한가운데 내려놓았다.",
        weight: 14,
        once: true,
        req: { minSem: 2, heirloom: "camping_lantern" },
        choices: [
          {
            label: "방문을 조금 열어 두고 불빛을 보고 모여든 이웃들과 보온병의 뜨거운 물을 나눈다",
            hint: "유산 서사: 암흑 속 불안이 층 전체의 따뜻한 수다 시간으로 바뀐다",
            effects: { mental: 2, bond: { tariq: 1, mina: 1, jun: 1 } },
            result: "전 입주자가 랜턴 바닥에 남긴 한 줄 말대로, 불 하나 켜 두었을 뿐인데 아무도 어둠 속에서 혼자 떨지 않았다."
          },
          {
            label: "밝은 랜턴 불빛 아래서 흔들림 없이 내일 아침 오픈북 시험 색인표를 완성한다",
            hint: "정전 속에서도 학점과 멘탈을 끄떡없이 지킨다",
            effects: { mental: 1, grade: 2 },
            result: "모두가 우왕좌왕한 정전 다음 날 시험에서 가장 침착하게 답안을 작성했다."
          }
        ]
      },

      // =========================================================================
      // 9. 학기·생활 위기 & 유산/특성 탈출구 사건들 (기존 ID 전부 보존)
      // =========================================================================
      {
        id: "ev_rent_hike",
        who: null,
        title: "문틈에 꽂힌 월세 인상 통지서",
        text: "수업을 마치고 돌아오니 도어락 아래 '물가 상승으로 다음 달부터 관리비 및 월세 인상' 안내문이 꽂혀 있다. 지금 통장으로는 한 달만 밀려도 방을 빼야 한다.",
        weight: 13,
        once: true,
        req: { minSem: 2, maxSem: 6 },
        choices: [
          {
            label: "군말 없이 인상분을 내고 이번 달 식비와 교재비를 극단적으로 줄인다",
            hint: "생활비가 크게 깎여 퇴소 위기가 올 수 있다",
            effects: { money: -3, mental: -1 },
            result: "이체 확인 버튼을 누르는 손이 떨린다. 당분간 학식조차 사치다."
          },
          {
            label: "주말마다 공용 계단 청소와 분리수거를 맡는 조건으로 동결을 사정한다",
            hint: "돈은 덜 깨지지만 주말 공부와 체력이 깎인다",
            effects: { money: -1, mental: -1, grade: -1 },
            result: "집주인은 마지못해 고개를 끄덕였다. 일요일 새벽마다 음식물 쓰레기통을 닦으며 한숨을 삼킨다."
          },
          {
            label: "선반의 임대차 보호법 사본 네 번째 장을 펼쳐 인상 상한 초과를 조목조목 짚는다",
            hint: "유산 아이템: 돈 한 푼 안 뜯기고 인상을 막는다",
            req: { heirloom: "lease_guide" },
            effects: { mental: 1 },
            result: "빨간 밑줄이 그어진 법 조항을 본 집주인이 헛기침을 하더니 \"학생이 법대생인가? 이번 계약까지는 그냥 두지\"라며 물러섰다!"
          }
        ]
      },

      {
        id: "ev_midterm_crunch",
        who: "sunwoo",
        title: "재수강률 사십 퍼센트 전공 시험",
        text: "교수님이 첫 시간부터 '절반은 재수강 학점으로 자른다'고 선언한 지옥의 전공 시험이 사흘 앞으로 다가왔다. 도서관 열람실에는 새벽 네 시에도 빈자리가 없다.",
        weight: 13,
        once: true,
        req: { minSem: 1, maxSem: 6 },
        choices: [
          {
            label: "에너지 음료를 들이켜며 사흘 연속 밤샘 정공법으로 파고든다",
            hint: "학점은 확실히 오르지만 멘탈에 큰 무리가 온다",
            effects: { money: -1, mental: -2, grade: 2 },
            result: "시험지를 다 채우고 나오자마자 손이 덜덜 떨리고 심장이 미친 듯이 뛴다. 그래도 답안은 꽉 채웠다."
          },
          {
            label: "자주 나왔다는 두 단원만 집중해서 찍고 컨디션을 아낀다",
            hint: "운이 따라 주면 대박이지만 빗나가면 치명적이다",
            effects: { grade: 2 },
            chance: {
              p: 0.5,
              fail: {
                effects: { mental: -1, grade: -2 },
                result: "시험지를 넘기는 순간 눈앞이 캄캄해졌다. 버렸던 뒷단원에서만 서술형 세 문제가 통째로 나왔다."
              }
            },
            result: "첫 장을 여는 순간 속으로 쾌재를 불렀다! 어젯밤 외운 공식이 그대로 최고 배점 문제로 나왔다."
          },
          {
            label: "책꽂이의 닳은 전공 족보 바인더로 함정 유형만 골라 공략한다",
            hint: "유산 아이템: 밤샘 없이 학점을 크게 올린다",
            req: { heirloom: "worn_notes" },
            effects: { grade: 2, mental: 1 },
            result: "'해마다 조건만 바꾸는 마지막 문제'라는 선배의 메모가 정확히 적중했다! 일찍 시험실을 나오는데 발걸음이 가볍다."
          },
          {
            label: "훈련 일지에 세트 수를 적듯 틀린 유형별로 스무 문제씩 끊어 푼다",
            hint: "기록을 줄이는 데 매달리면 성적은 오르지만 마음이 닳는다",
            req: { trait: "ex_athlete" },
            effects: { mental: -1, grade: 1 },
            result: "첫 세트는 반도 못 풀었다. 셋째 장에 가서야 기록이 줄었다. 답안지를 덮어도 귓가에서 코치 휘슬이 떠나질 않았다."
          },
          {
            label: "새벽 배송차가 오기 전까지 점장님이 내준 휴게실 책상에서 기출을 푼다",
            hint: "교대 뒤 쉴 시간을 깎아 조용한 공부 자리를 확보한다",
            req: { trait: "night_owl" },
            effects: { mental: -1, grade: 1 },
            result: "우유 상자 끄는 소리가 나자 딱 마지막 문제였다. 답은 맞았는데 집에 가는 버스에서 꾸벅꾸벅 졸다 한 정거장을 지나쳤다."
          },
          {
            label: "사람이 빽빽한 열람실 대신 비상구 옆 자리가 보이는 유료 독서실을 잡는다",
            hint: "이용료가 들지만 들락거리는 사람을 살피지 않고 문제를 푼다",
            req: { trait: "anxious" },
            effects: { money: -1, grade: 1 },
            result: "문까지 몇 걸음인지 딱 한 번만 셌다. 고개를 다시 들었을 때는 시험 범위 끝에 붙여 둔 파란 딱지가 눈앞에 와 있었다."
          }
        ]
      },

      {
        id: "ev_broke_week",
        who: null,
        title: "월급날까지 남은 닷새, 잔고 사천 원",
        text: "교통카드 충전하고 나니 체크카드 잔액이 바닥이다. 알바비 들어오는 금요일까지 닷새를 버텨야 한다.",
        weight: 13,
        once: true,
        req: { minSem: 1, maxSem: 7 },
        choices: [
          {
            label: "수업을 자체 휴강하고 일당제 택배 상하차에 나간다",
            hint: "급전은 생기지만 허리와 출석 점수가 위험하다",
            effects: { money: 3, mental: -1, grade: -1 },
            chance: {
              p: 0.6,
              fail: {
                effects: { money: 1, mental: -3, grade: -1 },
                result: "새벽 컨베이어 벨트 앞에서 허리를 삐끗해 일당 절반을 정형외과 물리치료비로 날리고 방에 기어 들어왔다."
              }
            },
            result: "온몸에 파스를 붙였지만 현금 봉투를 쥐고 국밥 한 그릇을 사 먹으니 살 것 같다."
          },
          {
            label: "수돗물과 부서진 라면 사리로 닷새를 악착같이 굶으며 버틴다",
            hint: "돈은 안 들지만 멘탈과 집중력이 무너진다",
            effects: { mental: -2, grade: -1 },
            result: "강의실 옆자리 배꼽시계 소리가 내 배에서 나는 소린지 남의 소린지 분간이 안 간다."
          },
          {
            label: "선반의 미니 전기밥솥에 쌀을 안치고 간장계란밥으로 든든히 버틴다",
            hint: "유산 아이템: 돈도 아끼고 따뜻한 밥심으로 회복한다",
            req: { heirloom: "rice_cooker" },
            effects: { money: 1, mental: 1 },
            result: "칙칙폭폭 김 빠지는 소리와 함께 갓 지은 흰쌀밥 냄새가 작은 방을 가득 채웠다. 이 밥솥 남기고 간 사람에게 절이라도 하고 싶다."
          },
          {
            label: "고향 친구들 단톡방에 각자 뭘 먹는지 묻고 남은 쌀로 엄마표 누룽지를 끓인다",
            hint: "저녁 복습은 밀려도 한 끼 값과 웃음을 건진다",
            req: { trait: "homesick" },
            effects: { grade: -1, money: 1, mental: 1 },
            result: "화면 속 친구가 숟가락으로 냄비 바닥을 긁었다. 서울 사는 나나 읍내 남은 그 애나 오늘은 똑같은 저녁이었다."
          },
          {
            label: "빌려 달라는 문자를 지우고 편의점에 쌓아 둔 내 적립금부터 턴다",
            hint: "모아 둔 포인트로 끼니를 잇지만 혼자 버티는 게 서럽다",
            req: { trait: "prideful" },
            effects: { mental: -1, money: 1 },
            result: "겨울 장갑 사려고 한 푼씩 모은 숫자가 영이 됐다. 따뜻한 도시락을 무릎에 올려놓고 장갑 사진만 한참 넘겨 봤다."
          },
          {
            label: "예전 반장님의 ‘당일 지급’은 못 믿겠어서 퇴근할 때 바로 정산하는 두 시간짜리 짐 정리만 뛴다",
            hint: "당장 식비는 벌지만 보충 강의 하나를 포기한다",
            req: { trait: "cynical" },
            effects: { grade: -1, money: 1 },
            result: "‘다음 주에 한꺼번에 주면 안 돼?’ 역시나 싶어 작업 전에 주고받은 문자를 내밀었다. 입금 알림이 울린 뒤에야 장갑을 벗었다."
          },
          {
            label: "동생 돌봄 수첩 뒤에 적어 둔 한 주 식단을 꺼내 같은 재료로 세 끼씩 돌려 먹는다",
            hint: "밑손질에 공부 시간을 쓰고 급한 식비를 아낀다",
            req: { trait: "caregiver" },
            effects: { grade: -1, money: 1, mental: 1 },
            result: "감자 두 알이 볶음이 됐다가 국이 됐다. 금요일 칸까지 채우고 보니 동생이 싫어하는 파를 이번엔 실컷 넣어도 됐다."
          },
          {
            label: "정착금 장부에서 매달 따로 봉해 둔 비상 식비를 꺼내고 금요일에 채워 넣기로 한다",
            hint: "급한 끼니는 해결해도 마지막 봉투가 비는 게 불안하다",
            req: { trait: "independent" },
            effects: { mental: -1, money: 1 },
            result: "테이프를 뜯으니 방을 얻던 날 내 글씨가 보였다. ‘정말 급할 때만.’ 마트에 다녀와 빈 봉투 위에 금요일 날짜를 크게 썼다."
          },
          {
            label: "남은 목탄 반 토막으로 점심시간에 학생회관 앞에서 오 분 초상화를 그린다",
            hint: "실기실에 늦게 들어가지만 며칠 치 식비를 번다",
            req: { trait: "creative" },
            effects: { grade: -1, money: 2 },
            result: "점심 종이 울리자 마지막 손님이 목탄 묻은 내 손에 꼬깃한 지폐를 얹었다. 합평 순서는 놓쳤지만 금요일까지 먹을 식권은 샀다."
          }
        ]
      },

      {
        id: "ev_winter_blackout",
        who: "tariq",
        title: "영하 십이 도의 기습 정전",
        text: "기말 주간 한복판, 낡은 변압기가 터지며 건물 전체 전기와 보일러가 끊겼다. 입김이 나오는 어두운 방 안에서 휴대폰 배터리마저 바닥을 보인다.",
        weight: 12,
        once: true,
        req: { minSem: 2, maxSem: 8 },
        choices: [
          {
            label: "이불을 머리끝까지 뒤집어쓰고 혼자 추위와 어둠을 견딘다",
            hint: "외로움과 한기에 멘탈이 크게 깎인다",
            effects: { mental: -2 },
            result: "어둠 속에서 천장만 바라보다 보니 괜히 내가 왜 이렇게까지 살고 있나 서러운 생각이 밀려온다."
          },
          {
            label: "심야 프랜차이즈 카페로 피신해 밤새 음료를 시키며 버틴다",
            hint: "따뜻하고 공부도 되지만 지갑이 얇아진다",
            effects: { money: -2, grade: 1 },
            result: "비싼 계절 음료 두 잔 값을 자릿세로 내고서야 얼어붙은 손가락을 녹여 교재를 펼쳤다."
          },
          {
            label: "비상 캠핑 랜턴을 켜서 복도에 내놓고 이웃들에게 뜨거운 차를 나눈다",
            hint: "유산 아이템: 추운 밤이 따뜻한 층간 회동으로 바뀐다",
            req: { heirloom: "camping_lantern" },
            effects: { mental: 2, bond: { tariq: 1, jun: 1 } },
            result: "노란 랜턴 불빛을 보고 타리크는 대추야자를, 준은 담요를 들고 나왔다. 복도에 옹기종기 모여 앉아 웃다 보니 세 시간 만에 전기가 돌아왔다."
          },
          {
            label: "옛 선수단 방한복을 꺼내 입고 손전등 밑에서 시험 요약을 끝낸다",
            hint: "추위를 버티며 진도는 나가도 혼자 견디는 밤이 길다",
            req: { trait: "stoic" },
            effects: { mental: -1, grade: 1 },
            result: "등판에 학교 이름이 박힌 옷을 입으니 동계 훈련 첫날 같았다. 마지막 장에 줄을 긋고 나서야 꽉 깨물었던 어금니에 힘을 뺐다."
          }
        ]
      },

      {
        id: "ev_exam_stomach",
        who: null,
        title: "시험 두 시간 전의 급성 위경련",
        text: "며칠째 커피와 삼각김밥만 밀어 넣었더니 전공 기말고사 두 시간 전 배를 움켜쥐고 바닥에 주저앉을 만큼 식은땀이 쏟아진다.",
        weight: 11,
        once: true,
        req: { minSem: 2, maxSem: 8 },
        choices: [
          {
            label: "택시를 잡아타고 응급실에 가서 진통 수액을 맞은 뒤 지각 입실한다",
            hint: "응급실 비용이 크게 깨지고 시험 시간도 줄어든다",
            effects: { money: -2, grade: -1, mental: 1 },
            result: "통증은 가라앉았지만 카드 결제 문자를 보자 다시 속이 쓰려 온다. 종료 직전에 겨우 답안지를 냈다."
          },
          {
            label: "이를 악물고 맨몸으로 시험장에 들어가 버틴다",
            hint: "돈은 아끼지만 통증 속에서 멘탈과 성적이 위험하다",
            effects: { mental: -2, grade: -1 },
            result: "식은땀으로 시험지가 젖어 글씨가 번졌다. 어떻게 나왔는지 기억조차 나지 않는다."
          },
          {
            label: "야간진료·약국 메모지에 적힌 골목 약사님께 달려가 응급 위장약과 온찜질을 받는다",
            hint: "유산 아이템: 큰 지출 없이 제시간에 시험장에 들어간다",
            req: { heirloom: "clinic_memo" },
            effects: { mental: 1, grade: 1 },
            result: "\"그 방 학생이구나, 시험 때 이거 찾는 애들 많아.\" 약사님이 챙겨 준 따뜻한 물약 덕분에 제시간에 멀쩡히 문제를 다 풀었다."
          }
        ]
      },

      {
        id: "ev_textbook_shock",
        who: null,
        title: "원서 세 권에 십칠만 원",
        text: "새 학기 필수 전공 수업 세 과목 모두 개정판 원서와 유료 실습 코드를 사 오라고 한다. 중고 서점에도 매물이 없다.",
        weight: 12,
        once: true,
        req: { maxSem: 5 },
        choices: [
          {
            label: "눈물을 머금고 새 책과 실습 코드를 정가로 전부 결제한다",
            hint: "수업 따라가기는 좋지만 생활비가 크게 줄어든다",
            effects: { money: -2, grade: 1 },
            result: "묵직한 새 원서를 가방에 넣는데 내 통장 무게는 깃털처럼 가벼워졌다."
          },
          {
            label: "교재 없이 도서관 대출 대기열과 필기만으로 버텨 본다",
            hint: "돈은 굳지만 과제 때마다 피가 마른다",
            effects: { mental: -1, grade: -1 },
            result: "과제 제출 전날마다 열람실 지정 도서를 빌리려 눈치 싸움을 벌이느라 진이 빠진다."
          },
          {
            label: "폐기 시간표 카드로 이번 달 식비를 확 줄여 마련한 돈으로 교재를 산다",
            hint: "유산 아이템: 생활비 타격 없이 교재를 구한다",
            req: { heirloom: "convenience_card" },
            effects: { grade: 1 },
            result: "사거리 편의점 점장님이 챙겨 주신 유통기한 임박 도시락 덕분에 식비를 아껴 무사히 새 원서를 장만했다."
          },
          {
            label: "장학생 공지에서 봐 둔 교재 근로에 지원해 원서 세 권의 오탈자를 대조한다",
            hint: "근로 시간만큼 진도는 늦어도 교재비 일부를 돌려받는다",
            req: { trait: "earnest" },
            effects: { grade: -1, money: 1 },
            result: "첫 장부터 숫자가 틀렸다. 열세 쪽까지 표시하고 나니 다른 애들은 벌써 두 단원째였다. 통장에 찍힌 첫 근로비를 실습 코드 값으로 옮겼다."
          },
          {
            label: "전과하기 전 모은 경기 분석 교재를 후배에게 팔아 실습 코드 값에 보탠다",
            hint: "교재비는 줄지만 선수 시절 메모까지 떠나보낸다",
            req: { trait: "ex_athlete" },
            effects: { mental: -1, money: 1 },
            result: "후배가 ‘이때 선배 진짜 빨랐네요’ 하고 웃었다. 입금된 돈으로 코드를 샀다. 사진이라도 찍어 둘 걸 그랬다."
          },
          {
            label: "내 책값으로 동생에게 뭘 해 줄 수 있나 세다 교재 공동 구매 총무를 맡는다",
            hint: "주문을 취합하느라 진도가 늦지만 책값은 조금 내려간다",
            req: { trait: "guilty" },
            effects: { grade: -1, money: 1 },
            result: "학번 하나 잘못 적힌 걸 찾아내느라 첫 실습을 놓쳤다. 할인받은 만큼 동생에게 뭘 사 줄지 묻자 새 원서 사진부터 보내란다."
          },
          {
            label: "단골 제본소에 새 학기 원서 가격표를 손글씨로 써 주고 실습 코드 값을 번다",
            hint: "밤새 붓을 잡느라 피곤하지만 원서 살 돈을 지킨다",
            req: { trait: "creative" },
            effects: { mental: -1, money: 1 },
            result: "‘신간’ 두 글자만 스물세 번을 썼다. 손끝에 물감이 덜 마른 채로 내 원서 가격표를 마지막에 붙였다."
          }
        ]
      },

      {
        id: "ev_finals_insomnia",
        who: null,
        title: "천장만 멀뚱히 보는 기말 전야",
        text: "내일이 학기 마지막 시험인데 너무 긴장한 탓인지 새벽 세 시가 넘도록 심장 소리만 크게 들리고 눈이 말똥말똥하다.",
        weight: 11,
        once: true,
        req: { minSem: 4 },
        choices: [
          {
            label: "잠을 포기하고 아예 책상 불을 켜 밤을 꼬박 새운다",
            hint: "벼락치기는 되지만 내일 멘탈이 바닥날 수 있다",
            effects: { mental: -2, grade: 1 },
            result: "창밖이 파랗게 밝아 올 때까지 요약본을 외웠다. 커피 다섯 잔에 손끝이 저릿하다."
          },
          {
            label: "내일 아침 첫 문제를 포기할 각오로 휴대폰을 끄고 늦잠을 잔다",
            hint: "멘탈은 회복되지만 학점 손해를 감수한다",
            effects: { mental: 1, grade: -1 },
            result: "알람을 미루고 푹 자고 일어났더니 머리는 맑지만 빈칸으로 낸 마지막 문제가 아른거린다."
          },
          {
            label: "귀마개를 끼고 빗소리 스피커 예약을 맞춰 깊은 잠에 빠져든다",
            hint: "유산 아이템: 숙면과 시험 집중력을 둘 다 잡는다",
            req: { heirloom: "earplug_jar" },
            effects: { mental: 1, grade: 1 },
            result: "규칙적인 빗소리에 어느새 스르륵 잠들었다. 네 시간 남짓 잤는데도 머리가 놀랄 만큼 맑다."
          }
        ]
      },

      {
        id: "ev_dawn_convenience",
        who: "jun",
        title: "새벽 세 시의 열람실과 삼각김밥",
        text: "시험 주간 새벽, 집중력이 바닥나 자판기 앞에 섰는데 알바를 마친 준이 하품을 하며 지나간다. 지금 방에 들어가 자면 내일 아침 전공 퀴즈 범위 뒷부분을 못 본다.",
        weight: 11,
        once: true,
        req: { minSem: 1, maxSem: 6 },
        choices: [
          {
            label: "억지로 캔커피를 더 마시고 열람실 자리를 끝까지 지킨다",
            hint: "진도는 나가지만 속이 뒤집히고 신경이 곤두선다",
            effects: { mental: -2, grade: 2 },
            result: "범위는 다 훑었지만 아침 해가 뜰 무렵엔 카페인 탓에 손끝이 미세하게 떨렸다."
          },
          {
            label: "과감히 책을 덮고 준과 나란히 걸어 기숙사로 돌아가 눈을 붙인다",
            hint: "컨디션은 살지만 못 본 단원이 마음에 걸린다",
            effects: { mental: 1, grade: -2, bond: { jun: 1 } },
            result: "푹 자고 들어간 퀴즈에서 하필 덮어 둔 마지막 장 문제가 그대로 나와 뒷목을 잡았다."
          },
          {
            label: "모두 잠든 새벽이야말로 내 시간이라며 조용한 라운지에서 깔끔히 요약한다",
            hint: "야행성 기질: 무리 없이 새벽 집중력을 끌어올린다",
            req: { trait: "night_owl" },
            effects: { grade: 2 },
            result: "소음 하나 없는 새벽 공기가 오히려 머리를 맑게 해 주었다. 한 시간 만에 핵심 정리를 끝냈다."
          }
        ]
      },

      {
        id: "ev_abandoned_locker",
        who: "sunwoo",
        title: "비워야 하는 과방 미반납 사물함",
        text: "학생회가 방치된 과방 사물함을 정리하던 중 선우가 먼지 쌓인 상자 하나를 내밀었다. \"휴학하고 연락 끊긴 선배 사물함인데 폐기하기 아까운 게 좀 있네. 정리 좀 도와주고 하나 챙길래?\"",
        weight: 14,
        once: true,
        req: { maxSem: 3 },
        choices: [
          {
            label: "한 시간 동안 사물함 청소를 돕고 귀퉁이가 닳은 기출 바인더를 챙긴다",
            hint: "약간의 수고로 쓸 만한 전공 족보를 건진다",
            effects: { mental: -1, bond: { sunwoo: 1 } },
            gainItem: "worn_notes",
            result: "먼지를 털어 내니 과목별 출제 경향이 손글씨로 빽빽하게 정리된 보물 같은 바인더였다."
          },
          {
            label: "사물함 구석에 들어 있던 미개봉 귀마개 통과 작은 백색소음 스피커를 챙긴다",
            hint: "예민한 밤을 버텨 줄 방음 도구를 챙긴다",
            effects: { mental: 1 },
            gainItem: "earplug_jar",
            result: "건전지를 갈아 끼우니 잔잔한 빗소리가 아주 잘 나온다. 얇은 자취방 벽에 딱 필요한 물건이다."
          },
          {
            label: "청소할 시간도 아까워 사양하고 내 수업 강의실로 바로 올라간다",
            hint: "공부 시간을 지킨다",
            effects: { grade: 1 },
            result: "선우는 어깨를 으쓱하더니 상자를 재활용 수거함 옆에 내려놓았다."
          },
          {
            label: "복학 전 내 사물함 생각이 나 폐기할 물건을 찍어 선배에게 마지막으로 연락한다",
            hint: "답을 기다리느라 지치지만 놓쳤던 기초 강의 자료를 찾는다",
            req: { trait: "veteran" },
            effects: { mental: -1, grade: 1 },
            result: "한참 만에 ‘나도 다음 학기에 돌아가’라는 답이 왔다. 서로 수강 정정표를 맞춰 보다 복학생용 기초 강의가 따로 있는 걸 알았다."
          },
          {
            label: "선우가 난처해 보여 사물함마다 붙일 이름표까지 그려 주겠다고 나선다",
            hint: "공짜 작업이 또 늘지만 남는 제도 용지를 받아 간다",
            req: { trait: "people_pleaser" },
            effects: { grade: -1, money: 1, bond: { sunwoo: 1 } },
            result: "열 칸인 줄 알았는데 뒷면에도 열 칸이 더 있었다. 선우가 과방 소모품 장부를 확인하고 남은 종이 한 묶음을 내 품에 안겨 줬다."
          }
        ]
      },

      {
        id: "ev_hallway_moveout",
        who: null,
        title: "복도에 놓인 나눔 상자",
        text: "졸업하고 방을 빼는 위층 선배가 엘리베이터 앞에 상자 두 개를 내놓았다. 아직 쓸 만한 미니 전기밥솥과 충전식 캠핑 랜턴이 들어 있는데 양손에 들 수 있는 건 하나뿐이다.",
        weight: 13,
        once: true,
        req: { maxSem: 5 },
        choices: [
          {
            label: "자취생의 생명줄인 미니 전기밥솥을 품에 안고 온다",
            hint: "든든한 밥솥을 방에 들여놓는다",
            effects: { money: 1 },
            gainItem: "rice_cooker",
            result: "베이킹소다로 닦아 코드부터 꽂아 보니 보온 불이 선명하게 들어온다. 이제 라면만 먹던 날들은 끝이다."
          },
          {
            label: "낡은 건물 정전에 대비해 충전식 비상 캠핑 랜턴을 챙긴다",
            hint: "따뜻한 불빛의 비상 랜턴을 얻는다",
            effects: { mental: 1 },
            gainItem: "camping_lantern",
            result: "책상 머리맡에 켜 두니 차갑던 형광등 방이 단숨에 아늑한 아지트처럼 바뀌었다."
          },
          {
            label: "남이 쓰던 물건은 찝찝해 그냥 지나친다",
            hint: "빈손이지만 홀가분하게 지나간다",
            effects: {},
            result: "저녁에 다시 나가 보니 상자는 이미 텅 비어 있었다."
          },
          {
            label: "선배에게 밥솥으로 우리 동네 감자밥 짓는 법을 보여 주고 한 끼 같이 먹는다",
            hint: "이삿짐 정리와 저녁에 시간을 쓰고 끼니 걱정을 던다",
            req: { trait: "homesick" },
            effects: { grade: -1, money: 1 },
            gainItem: "rice_cooker",
            result: "바닥에 눌어붙은 감자부터 긁어 먹고 나니 영락없는 고향 부엌이었다. 선배가 쌀까지 담아 밥솥을 돌려줬다."
          },
          {
            label: "첫 독립 때 쓴 살림 목록을 꺼내 중고 가격과 한 끼 값을 따져 밥솥을 고른다",
            hint: "패킹을 바꿀 돈은 들지만 밥 걱정을 던다",
            req: { trait: "independent" },
            effects: { money: -1, mental: 1 },
            gainItem: "rice_cooker",
            result: "정착금 장부 맨 위에 적어 두고 매번 미뤘던 밥솥에 줄을 그었다. 첫 밥이 익을 때까지 뚜껑 위에 손을 얹고 있었다."
          }
        ]
      },

      {
        id: "ev_jun_ramen",
        who: "jun",
        title: "옆방에서 들리는 꼬르륵 소리",
        text: "복도 정수기 앞에서 마주친 준이 창백한 얼굴로 생수통만 채우고 있다. 슬쩍 보니 본가 용돈이 끊겨 사흘째 밀가루 과자로 버티는 눈치인데, 괜히 자존심에 아무렇지 않은 척 웃는다.",
        weight: 11,
        once: true,
        req: { minSem: 2, bondMin: { jun: 0 } },
        choices: [
          {
            label: "내 식비를 털어 동네 백반집에서 제육볶음을 사 먹인다",
            hint: "내 지갑은 얇아지지만 준이 크게 의지한다",
            effects: { money: -2, mental: 1, bond: { jun: 2 } },
            result: "공깃밥 두 그릇을 비운 준이 눈시울을 붉히며 계산대 앞에서 커피 쿠폰이라도 쓰겠다고 우겼다."
          },
          {
            label: "전기밥솥에 갓 지은 밥과 계란후라이를 얹어 우리 방으로 부른다",
            hint: "유산 아이템: 돈 안 들이고 따뜻한 집밥을 나눈다",
            req: { heirloom: "rice_cooker" },
            effects: { mental: 1, bond: { jun: 2 } },
            result: "\"자취방에서 진짜 쌀밥 냄새 맡는 거 반년 만이에요…\" 둘이 냄비 받침을 사이에 두고 앉아 한참을 웃었다."
          },
          {
            label: "나도 빠듯한 처지라 모른 척 눈인사만 하고 방으로 들어온다",
            hint: "내 생활비는 지키지만 마음이 무겁다",
            effects: { mental: -1, bond: { jun: -1 } },
            result: "방문을 닫고 내 저녁을 챙겨 먹는데 괜히 목이 메어 반을 남겼다."
          },
          {
            label: "부모님이 보내 주신 식비로 학식 두 장을 끊고 대신 내 옆자리를 부탁한다",
            hint: "두 사람 밥값이 들지만 붐비는 식당에 혼자 들어가지 않아도 된다",
            req: { trait: "generous" },
            effects: { money: -2, mental: 1, bond: { jun: 1 } },
            result: "준이 출입문 바로 옆에 내 가방까지 놓아 줬다. 밥풀 하나 남기지 않은 빈 접시 두 개를 보니 내 속도 든든했다."
          },
          {
            label: "혼자 먹기 찔려 싸 둔 주말 반찬을 준에게 조금 덜어 주고 나도 옆에 앉는다",
            hint: "다음 끼니를 따로 사야 하지만 오랜만에 밥이 넘어간다",
            req: { trait: "guilty" },
            effects: { money: -1, mental: 1, bond: { jun: 1 } },
            result: "준이 내 밥 위에 마지막 달걀말이를 올렸다. 동생에게 잘 먹었다고 보낼 사진에 젓가락 두 벌이 나란히 찍혔다."
          }
        ]
      },

      {
        id: "ev_mina_landlord",
        who: "mina",
        title: "공용 세탁기 동전함 시비",
        text: "집주인이 갑자기 복도 무료 세탁기에 유료 동전 투입기를 달아 놓았다. 강미나가 슬리퍼를 끌고 나와 내 방문을 두드렸다. \"야! 계약서에 세탁기 기본 포함이라 적혀 있잖아. 같이 따지러 안 갈래?\"",
        weight: 12,
        once: true,
        req: { minSem: 2, bondMin: { mina: -1 } },
        choices: [
          {
            label: "미나 옆에 서서 표준 임대차 계약 조항을 찾아 차분히 들이민다",
            hint: "시간은 뺏기지만 세탁비를 지키고 법령 사본을 건진다",
            lesson: "les_shared_brake",
            effects: { grade: -1, mental: 1, bond: { mina: 2 } },
            gainItem: "lease_guide",
            result: "두 사람이 조목조목 따지자 집주인은 투덜거리며 동전함을 도로 떼어 갔다. 미나가 뽑아 온 임대차 보호법 인쇄물을 내 손에 쥐여 주었다."
          },
          {
            label: "\"난 집주인이랑 얼굴 붉히기 싫어.\" 발을 빼고 골목 세탁방에 간다",
            hint: "싸움은 피하지만 돈이 새고 미나가 혀를 찬다",
            lessonMiss: "les_shared_brake",
            effects: { money: -1, bond: { mina: -2 } },
            result: "\"겁쟁이긴.\" 미나는 혼자 관리실로 쳐들어갔고, 그날 이후 복도에서 나를 투명 인간 취급한다."
          },
          {
            label: "내 계약서에서 이름과 보증금을 가린 뒤 세탁기 조항만 미나에게 복사해 준다",
            hint: "복사비를 쓰고 내 사정을 드러내지 않은 채 힘을 보탠다",
            req: { trait: "guarded" },
            effects: { money: -1, bond: { mina: 1 } },
            result: "검은 펜으로 몇 줄을 지우니 딱 필요한 한 줄이 남았다. 미나도 자기 계약서에서 그 줄만 잘라 나란히 붙였다."
          }
        ]
      },

      {
        id: "ev_sunwoo_study",
        who: "sunwoo",
        title: "입장료 있는 엘리트 스터디",
        text: "한선우가 학점 상위권만 모은 비공개 기출 스터디에 자리가 하나 났다며 연락해 왔다. \"대신 스터디룸 대관비랑 제본비로 회비부터 내야 하고, 한 번이라도 결석하면 바로 제명이야.\"",
        weight: 12,
        once: true,
        req: { minSem: 2, maxSem: 7, bondMin: { sunwoo: -1 } },
        choices: [
          {
            label: "비싼 회비를 내고 들어가 악착같이 기출 바인더를 흡수한다",
            hint: "돈과 멘탈을 태워 확실한 학점과 족보를 얻는다",
            effects: { money: -2, mental: -1, grade: 2, bond: { sunwoo: 1 } },
            gainItem: "worn_notes",
            result: "숨 막히는 경쟁 분위기였지만 자료의 질만큼은 진짜였다. 학기가 끝날 때 두꺼운 기출 바인더 한 권이 내 손에 남았다."
          },
          {
            label: "회비가 부담스러워 거절하고 도서관에서 혼자 무료 강의록을 판다",
            hint: "돈은 아끼지만 선우의 인맥에서 멀어진다",
            effects: { grade: 1, bond: { sunwoo: -1 } },
            result: "\"기회 줄 때 잡아야 하는데, 아쉽네.\" 선우는 곧바로 다른 동기에게 전화를 걸었다."
          },
          {
            label: "회비를 깎아 달라는 대신 매주 아침 열람실 자리 정리를 맡겠다고 흥정한다",
            hint: "새벽 퇴근 뒤 쉴 시간을 내고 기출을 같이 푼다",
            req: { trait: "prideful" },
            effects: { mental: -1, grade: 1, bond: { sunwoo: 1 } },
            result: "선우가 계산기를 두드리더니 열쇠를 건넸다. 아침마다 의자를 당기며 졸렸지만 내 이름 옆 회비 칸은 당당히 완납이었다."
          }
        ]
      },

      {
        id: "ev_night_shift",
        who: null,
        title: "사거리 편의점 주말 심야 대타",
        text: "단골 사거리 편의점 점장님이 주말 심야 근무자가 갑자기 잠적했다며 이틀만 대타를 뛰어 달라고 사정하신다. 다음 주 월요일 아침 첫 교시가 전공 발표다.",
        weight: 11,
        once: true,
        choices: [
          {
            label: "주말 이틀 밤을 새워 대타를 뛰고 주휴수당까지 챙긴다",
            hint: "생활비와 폐기 시간표를 얻지만 월요일 발표가 위태롭다",
            effects: { money: 2, mental: -1, grade: -1 },
            gainItem: "convenience_card",
            result: "점장님이 고맙다며 두둑한 일당에 폐기 도시락 나오는 시간표까지 적어 주셨다. 월요일 발표 시간엔 졸음을 참느라 허벅지를 꼬집었다."
          },
          {
            label: "월요일 전공 발표 준비를 위해 정중히 고사한다",
            hint: "돈 벌 기회는 놓치지만 학점을 안정적으로 지킨다",
            effects: { grade: 1 },
            result: "주말 내내 연습한 덕분에 발표는 무사히 끝났다. 대신 지갑 사정은 그대로다."
          },
          {
            label: "새벽 물류 검수만 두 번 맡고 발표 연습은 첫차 안에서 한다",
            hint: "익숙한 일로 돈은 벌지만 잠이 모자란다",
            req: { trait: "night_owl" },
            effects: { money: 2, mental: -1 },
            result: "우유 상자 수량을 다 맞추고 버스에 올랐다. 발표 첫 문장을 중얼거리다 종점에서 기사님이 깨워 주셨다."
          },
          {
            label: "물류센터 다닐 때처럼 새벽 입고 시간만 끊어서 이틀 맡겠다고 한다",
            hint: "밤을 통째로 팔진 않아도 발표에 쓸 기운이 줄어든다",
            req: { trait: "veteran" },
            effects: { money: 1, mental: -1 },
            result: "손수레 바퀴 소리가 나니 몸이 먼저 움직였다. 월요일엔 발표 순서를 기다리다 조교가 내 이름을 두 번 부르고 나서야 눈을 떴다."
          }
        ]
      },

      {
        id: "ev_panic_night",
        who: null,
        title: "숨이 안 쉬어지는 새벽 네 시",
        text: "과제 마감 창과 통장 내역, 단톡방 알림을 번갈아 보다가 갑자기 심장이 쿵쾅거리고 방 벽이 사방에서 좁혀 오는 것 같은 답답함이 덮쳤다.",
        weight: 12,
        once: true,
        req: { minSem: 2 },
        choices: [
          {
            label: "신발만 구겨 신고 무작정 건물 꼭대기 옥상 비상문으로 뛰어 올라간다",
            hint: "운 좋게 문이 열려 있으면 살 것 같고, 잠겨 있으면 더 서럽다",
            effects: { mental: 2 },
            chance: {
              p: 0.55,
              fail: {
                effects: { mental: -2 },
                result: "녹슨 자물쇠가 굳게 잠겨 있었다. 어두운 계단참에 쭈그리고 앉아 한참을 울다 내려왔다."
              }
            },
            gainItem: "rooftop_key",
            result: "청소하던 관리인 아저씨가 떨고 있는 내 모습을 보시더니 \"답답할 때만 잠깐씩 올라와\"라며 여분 옥상 열쇠를 몰래 쥐여 주셨다."
          },
          {
            label: "학생 상담센터 긴급 야간 전화에 전화를 걸어 삼십 분 동안 털어놓는다",
            hint: "부끄러움을 무릅쓰면 무너지는 마음을 붙잡을 수 있다",
            lesson: "les_ask_with_courage",
            effects: { mental: 1 },
            result: "수화기 너머 차분한 목소리를 따라 호흡을 세다 보니 어느새 손끝의 떨림이 잦아들었다."
          },
          {
            label: "약한 모습 보이기 싫어 찬물로 세수하고 다시 책상에 앉는다",
            hint: "학점은 안 놓쳐도 멘탈에 깊은 금이 간다",
            lessonMiss: "les_ask_with_courage",
            effects: { mental: -2, grade: 1 },
            result: "과제 제출 버튼은 눌렀지만 거울 속 내 얼굴이 낯설 만큼 창백하다."
          },
          {
            label: "못 받은 동생 전화가 마음에 걸려 내일 해 줄 일과 못 해 줄 일을 편지로 쓴다",
            hint: "마감 한 번을 놓치지만 편지에 마음을 털어놓는다",
            req: { trait: "guilty" },
            effects: { grade: -1, mental: 1 },
            result: "못 해 주는 일부터 쓰자 종이가 금세 찼다. 새벽에 보낸 편지에 아침 답장이 왔다. ‘나도 늦잠 좀 자자.’"
          }
        ]
      },

      {
        id: "ev_town_redev",
        who: "jungsoon",
        title: "골목 상가 재개발과 새벽 굴착기 소음",
        text: "기숙사 뒤편 저렴한 밥집 골목이 오피스텔 공사에 들어가며 아침 여섯 시부터 굴착기 소리가 창문을 흔든다. 정순 사장님과 학생들이 구청 앞 주민 간담회를 연다.",
        weight: 11,
        once: true,
        req: { minSem: 3, maxSem: 7 },
        choices: [
          {
            label: "간담회에 참석해 자취생 대표로 아침 공사 제한과 보행 안전망을 요구한다",
            hint: "뜻이 통하면 보람차지만 악성 민원에 시달릴 위험도 있다",
            effects: { mental: 2, money: 1, bond: { jungsoon: 1, mina: 1 } },
            chance: {
              p: 0.6,
              fail: {
                effects: { mental: -2, grade: -1 },
                result: "지역 게시판에 내 발언이 왜곡돼 올라와 시달리느라 한 주 내내 수업에 집중하지 못했다."
              }
            },
            result: "구청 중재로 이른 아침 소음 공사 금지와 통학로 안전 펜스가 설치됐다! 정순 사장님이 고맙다며 반찬 봉지를 가득 채워 주셨다."
          },
          {
            label: "간담회 대신 철물점에서 귀마개 통과 방음 문풍지를 사다 창문을 막는다",
            hint: "내 방 평화와 방음 도구를 확실히 챙긴다",
            effects: { money: -1, mental: 1 },
            gainItem: "earplug_jar",
            result: "골목이 어수선한 건 아쉽지만 당장 내일 아침 잠과 시험공부 환경은 지켜 냈다."
          }
        ]
      },

      {
        id: "ev_scholarship_gamble",
        who: null,
        title: "마감 한 시간 전의 동문회 장학금",
        text: "학과 게시판 구석에서 오늘 오후 다섯 시 마감인 소규모 동문 장학금 공고를 발견했다. 지금 당장 전공 수업을 빠지고 증빙 서류를 떼러 구청으로 뛰어야 접수가 가능하다.",
        weight: 11,
        once: true,
        req: { minSem: 2, maxSem: 7 },
        choices: [
          {
            label: "전공 수업을 결석하고 서류 발급비를 들여 막판 접수를 노린다",
            hint: "선발되면 단비 같은 목돈이지만 떨어지면 결석만 남는다",
            effects: { money: 3, grade: -1, mental: 1 },
            chance: {
              p: 0.55,
              fail: {
                effects: { money: -1, mental: -2, grade: -1 },
                result: "숨이 턱에 차도록 뛰어 접수했지만 결과는 예비 번호 탈락이었다. 결석 감점과 허탈감만 남았다."
              }
            },
            result: "지원자가 적었던 덕분에 장학금 대상자로 최종 선정됐다! 통장에 찍힌 장학금에 한 학기 시름이 가신다."
          },
          {
            label: "확률 낮은 도박 대신 원래 듣던 전공 수업에 들어가 출석과 필기를 챙긴다",
            hint: "작지만 확실하게 학점을 지킨다",
            effects: { grade: 1 },
            result: "마침 오늘 수업에서 교수님이 시험 출제 범위를 슬쩍 흘리셨다. 빠지지 않길 잘했다."
          },
          {
            label: "매달 갱신해 둔 장학 서류철을 들고 수업 중간 쉬는 시간에 택시를 잡는다",
            hint: "차비를 먼저 쓰고 수업과 접수 둘 다 챙긴다",
            req: { trait: "earnest" },
            effects: { money: -1, grade: 1 },
            result: "구청에서 새로 뗀 한 장까지 순서대로 끼워 넣었다. 접수 도장이 마르기도 전에 강의실로 뛰어와 뒷자리에서 필기를 이었다."
          }
        ]
      },

      {
        id: "ev_used_laptop",
        who: null,
        title: "중고 직거래로 내놓은 태블릿",
        text: "급전이 필요해 아끼던 필기용 구형 태블릿을 중고 장터에 올렸더니 밤 열 시에 학교 정문 가로등 아래서 현금 직거래를 하자는 연락이 왔다.",
        weight: 10,
        once: true,
        req: { minSem: 2, maxSem: 7 },
        choices: [
          {
            label: "정문으로 나가 직거래로 처분한다",
            hint: "깔끔한 거래일 수도, 막무가내 가격 후려치기일 수도 있다",
            effects: { money: 2, grade: -1 },
            chance: {
              p: 0.65,
              fail: {
                effects: { mental: -2 },
                result: "나온 구매자가 미세 흠집을 트집 잡으며 반값을 요구해 한 시간 동안 실랑이만 벌이다 빈손으로 돌아왔다."
              }
            },
            result: "새내기 구매자가 고맙다며 그 자리에서 현금을 건넸다. 이제 강의 필기는 공책과 볼펜으로 해야 하지만 급한 불은 껐다."
          },
          {
            label: "팔지 않고 남겨 두어 학기 말 시험 필기 효율을 지킨다",
            hint: "돈은 못 구하지만 공부 도구는 지킨다",
            effects: { grade: 1, money: -1 },
            result: "비상금을 조금 더 헐어 썼지만 태블릿 검색 기능 덕분에 방대한 강의 자료 정리는 훨씬 수월했다."
          },
          {
            label: "집 앞 거래는 거절하고 단골 중고 매장에 연락해 낮에 직접 감정을 받는다",
            hint: "값을 덜 받고 수업도 빠지지만 사는 곳을 알려 주지 않는다",
            req: { trait: "guarded" },
            effects: { grade: -1, money: 1 },
            result: "어느 건물에 사느냐는 채팅이 또 왔다. 대화방을 닫고 매입 전표를 챙겼다. 손에 남은 돈은 처음 부른 값보다 적었다."
          }
        ]
      },

      {
        id: "ev_tariq_cooking",
        who: "tariq",
        arc: { char: "tariq", stage: 2 },
        title: "공용 주방의 낯선 향신료 냄새",
        text: "저녁 시간 공용 조리실에서 타리크가 고향식 렌틸콩 수프를 끓이고 있는데, 지나가던 학생들이 냄새가 강하다며 창문을 쾅 닫고 수군거린다. 타리크가 조용히 가스 불을 줄인다.",
        weight: 12,
        once: true,
        req: { maxSem: 6, bondMin: { tariq: 0 } },
        choices: [
          {
            label: "내 반찬 통을 들고 들어가 \"한 국자만 바꿔 먹자\"며 옆자리에 앉는다",
            hint: "대등한 식탁 나눔으로 타리크의 마음이 열리고 저녁값도 아낀다",
            lesson: "les_respect_over_pity",
            effects: { money: 1, mental: 1, bond: { tariq: 2 } },
            result: "김치 한 조각과 따끈한 렌틸콩 수프를 나눠 먹자 어색하던 주방 공기가 풀렸다. 타리크가 다음 주엔 향신료를 조금 조절해 더 끓여 오겠다며 웃었다."
          },
          {
            label: "환풍기만 최대로 틀어 주고 어색하게 내 컵라면 물만 받아 나온다",
            hint: "누구 편도 들지 않고 조용히 넘어간다",
            effects: {},
            result: "등 뒤에서 타리크가 냄비를 정리하는 달그락 소리가 조용히 들렸다."
          },
          {
            label: "엄마가 부쳐 준 들깻가루 냄새도 만만찮다며 타리크 옆에서 고향 국을 끓인다",
            hint: "장을 새로 봐야 하지만 오랜만에 집밥 냄새를 맡는다",
            req: { trait: "homesick" },
            effects: { money: -1, mental: 1, bond: { tariq: 1 } },
            result: "타리크가 들깨 한 술을 코앞에 대더니 자기 집 찬장 냄새랑 비슷하단다. 국을 휘젓다 보니 사투리가 절로 나왔다."
          }
        ]
      },

      {
        id: "ev_alley_walk",
        who: "jun",
        title: "가로등 꺼진 골목길 귀가",
        text: "연속된 비로 대학가 뒤편 언덕길 가로등 세 개가 한꺼번에 나갔다. 밤늦게 도서관에서 내려오는데 앞서가던 준과 동네 학생들이 어두운 골목 어귀에서 발을 동동 구르고 있다.",
        weight: 10,
        once: true,
        req: { minSem: 3 },
        choices: [
          {
            label: "동네 철물점에서 튼튼한 충전식 랜턴을 사 와 다 같이 골목을 비추며 내려간다",
            hint: "지출은 생기지만 마음 든든한 밤길과 랜턴이 남는다",
            effects: { money: -1, mental: 1, bond: { jun: 1 } },
            gainItem: "camping_lantern",
            result: "\"와, 이거 하나 켰다고 골목이 다 보이네요!\" 세 명씩 짝지어 내려오다 보니 무섭던 밤길이 소풍길 같아졌다."
          },
          {
            label: "큰길로 빙 돌아서 혼자 빠르게 기숙사로 복귀한다",
            hint: "돈은 안 들지만 밤길 피로가 쌓인다",
            effects: { mental: -1 },
            result: "이십 분을 돌아 방에 도착하니 종아리가 뻐근하다."
          }
        ]
      },

      {
        id: "ev_family_call",
        who: null,
        title: "일요일 밤 본가에서 걸려 온 전화",
        text: "잠들기 직전 본가에서 전화가 왔다. \"별일 없지? 이번 달 집 보일러 수리비가 좀 나와서 그러는데, 너 장학금이랑 알바비로 다음 달은 혼자 버틸 만하니?\"",
        weight: 11,
        once: true,
        req: { minSem: 2, maxSem: 7 },
        choices: [
          {
            label: "\"나 돈 남아서 적금도 들어!\" 거짓말하고 오히려 내 비상금을 조금 보탠다",
            hint: "마음은 떳떳하지만 당장 내 생활비가 빠듯해진다",
            effects: { money: -2, mental: 1 },
            result: "통화를 끊고 송금 버튼을 눌렀다. 빈 지갑을 보며 웃음이 나는데 이상하게 어깨는 조금 펴졌다."
          },
          {
            label: "솔직하게 나도 이번 달 교재비 때문에 빠듯하다고 사정을 말씀드린다",
            hint: "소액 지원을 받지만 죄책감에 밤잠을 설친다",
            effects: { money: 1, mental: -2 },
            result: "송금 알림음 뒤에 들리던 짧은 한숨 소리가 새벽 내내 귓가를 맴돈다."
          },
          {
            label: "손 벌릴 일 없다고 큰소리친 뒤 점장님에게 한 타임 더 달라고 문자를 보낸다",
            hint: "집 걱정을 덜어 드리는 만큼 내 과제가 밀린다",
            req: { trait: "prideful" },
            effects: { grade: -1, money: 1 },
            result: "수화기 너머로 안도하는 숨이 들렸다. 추가 근무 날짜를 적으려니 달력 한가운데 과제 마감일이 걸렸다."
          },
          {
            label: "괜찮다는 말 대신 고향집 보일러가 켜질 때 나는 소리가 그립다고 말한다",
            hint: "집 얘기를 오래 듣다 예습은 놓쳐도 외로움이 좀 가신다",
            req: { trait: "homesick" },
            effects: { grade: -1, mental: 2 },
            result: "아버지가 보일러실까지 걸어가 전화기를 갖다 댔다. 덜컹대는 소리에 웃다가 내일 읽어 갈 책을 덮었다."
          }
        ]
      },

      {
        id: "ev_career_fair",
        who: "sunwoo",
        title: "졸업반 채용 박람회의 정장 구두",
        text: "캠퍼스 체육관에서 기업 채용 상담회가 열렸다. 멀끔한 정장을 차려입은 한선우가 내 후드티 차림을 위아래로 훑더니 말한다. \"너 아직 포트폴리오 인쇄도 안 했어? 지금이라도 내 양식 빌려줄까?\"",
        weight: 12,
        once: true,
        req: { minSem: 6 },
        choices: [
          {
            label: "자존심 접고 선우의 양식을 빌려 밤새 포트폴리오와 정장 대여까지 맞춘다",
            hint: "대여비와 기력이 들지만 졸업 전 진로 학점에 큰 보탬이 된다",
            effects: { money: -1, mental: -1, grade: 2, bond: { sunwoo: 1 } },
            result: "발뒤꿈치가 까질 만큼 부스를 돌았지만 실무자 두 명에게 명함과 긍정적인 피드백을 받아 냈다."
          },
          {
            label: "남들과 똑같은 양식은 싫다며 내 방식대로 소규모 동네 협동조합 부스를 찾는다",
            hint: "큰 스펙 점수는 아니어도 마음이 편해진다",
            effects: { mental: 1, grade: 1 },
            result: "화려한 대기업 부스 옆 작은 지역 기술 협동조합 대표님과 한 시간 동안 진짜 하고 싶은 일에 대해 이야기를 나눴다."
          },
          {
            label: "백양세탁 정장 대여권으로 깔끔하게 차려입고 내 현장 경험을 당당히 설명한다",
            hint: "유산 아이템: 지출 없이 높은 실무 평가와 자신감을 얻는다",
            req: { heirloom: "suit_voucher" },
            effects: { grade: 2, mental: 1 },
            result: "단정한 자켓 차림으로 솔직한 경험을 풀어놓자 담당자가 먼저 채용 전형 링크를 적어 주었다."
          }
        ]
      },

      {
        id: "ev_graduation_thesis",
        who: null,
        title: "졸업 논문·캡스톤 최종 심사 주간",
        text: "마지막 관문인 졸업 작품 심사 발표가 코앞이다. 완벽을 기하려면 사비로 시제품 부품을 더 사야 하고, 타협하면 아슬아슬하게 통과선만 노려야 한다.",
        weight: 14,
        once: true,
        req: { minSem: 7 },
        choices: [
          {
            label: "마지막 비상금과 밤샘을 쏟아부어 제대로 돌아가는 시제품을 완성한다",
            hint: "돈과 멘탈을 크게 태워 졸업 학점을 확정 짓는다",
            effects: { money: -2, mental: -2, grade: 3 },
            result: "심사위원 교수님들이 직접 시제품을 만져 보며 고개를 끄덕였다. 복도에 나오자마자 다리에 힘이 풀렸지만 입가엔 미소가 번진다."
          },
          {
            label: "무리하지 않고 기존 공개 자료 범위 안에서 안정적인 통과만 노린다",
            hint: "큰 소모 없이 무난한 학점을 받는다",
            effects: { mental: -1, grade: 1 },
            result: "날카로운 질문 몇 개에 진땀을 흘렸지만 통과 도장은 무사히 받아 냈다."
          },
          {
            label: "친해진 타리크와 준을 불러 밤새 시연 점검과 발표 연습을 함께 돌린다",
            hint: "쌓아 둔 인연: 큰돈 들이지 않고 완성도와 마음을 다 잡는다",
            req: { flags: ["tariq_equal"] },
            lesson: "les_ask_with_courage",
            effects: { grade: 2, mental: 1 },
            result: "타리크가 오류를 잡고 내가 발표 대본을 다듬었다. 작은 자취방이 어느새 최고의 연구실이 되어 있었다."
          }
        ]
      },
      // =========================================================================
      // 10. 학생 8인 고유 특성 전용 사건 (학생당 2개 이상 · 총 16개)
      // =========================================================================
      {
        id: "ev_trait_nightowl_shift",
        who: null,
        title: "새벽 다섯 시 교대 후의 첫교시 수강 정정",
        text: "편의점 야간 교대를 마치고 올라오니 눈꺼풀이 천근만근인데, 졸업 필수 전공이 하필 오전 첫 교시에만 열려 있다. 정정 마감이 오늘 오전까지다.",
        weight: 15,
        once: true,
        req: { trait: "night_owl", maxSem: 5 },
        choices: [
          {
            label: "오기로 아침 첫 교시를 그대로 두고 근무 직후 곧장 강의실로 출근한다",
            hint: "졸업 요건은 빨리 채우지만 생체 리듬이 무너진다",
            effects: { mental: -2, grade: 2 },
            result: "강의실 맨 앞자리에 앉아 찬물을 마셔 가며 버텼다. 필기는 남았지만 눈 밑 그늘이 턱까지 내려왔다."
          },
          {
            label: "필수 과목은 다음 학기로 미루고 오후 야간 분반 교양으로 시간표를 짠다",
            hint: "내 수면 리듬과 생활비를 안정적으로 지킨다",
            effects: { money: 1, mental: 1, grade: -1 },
            result: "해가 중천에 뜰 때까지 푹 자고 일어나 오후 수업에 가니 살 것 같다."
          },
          {
            label: "폐기 시간표로 식비를 줄이는 대신 주말 근무를 하루 빼 아침 체력을 확보한다",
            hint: "유산 아이템: 무리 없이 아침 전공과 컨디션을 다 챙긴다",
            req: { heirloom: "convenience_card" },
            effects: { mental: 1, grade: 2 },
            result: "근무를 줄여도 식비가 안 깨지니 아침 수업에 맑은 정신으로 들어갈 수 있었다."
          }
        ]
      },

      {
        id: "ev_trait_nightowl_biorhythm",
        who: "jun",
        title: "대낮 조별 모임과 야간 열람실 근로",
        text: "모두가 잠든 새벽에야 머리가 돌아가는 체질 탓에 정오에 잡힌 조별 회의에서 자꾸 하품이 나온다. 마침 중앙도서관 심야 폐관 관리 근로 공고가 떴다.",
        weight: 15,
        once: true,
        req: { trait: "night_owl", minSem: 2 },
        choices: [
          {
            label: "심야 도서관 근로를 신청해 밤 시간대에 돈도 벌고 시험공부까지 몰아서 한다",
            hint: "야행성 체질에 딱 맞는 자리라 생활비와 학점이 함께 오른다",
            effects: { money: 2, grade: 1, mental: -1 },
            result: "고요한 새벽 대출 데스크에 앉아 원서를 넘기니 낮보다 두 배는 빠르게 읽혔다."
          },
          {
            label: "낮 일정에 억지로 몸을 맞추려 수면 패턴 교정에 도전한다",
            hint: "조원들과 보조는 맞지만 한동안 머리가 멍하다",
            effects: { mental: -1, bond: { jun: 1 }, grade: 1 },
            result: "아침 햇살을 보며 준과 학식을 먹었지만 저녁 여덟 시만 되면 졸음이 쏟아진다."
          },
          {
            label: "낮잠 잘 때 귀마개와 빗소리 스피커를 켜 대낮 생활 소음을 완벽히 차단한다",
            hint: "유산 아이템: 짧은 낮잠으로도 개운하게 체력을 회복한다",
            req: { heirloom: "earplug_jar" },
            effects: { mental: 2, grade: 1 },
            result: "창밖이 아무리 시끄러워도 빗소리 스피커만 켜면 깊은 잠에 빠져 낮 모임에도 말끔히 나갔다."
          }
        ]
      },

      {
        id: "ev_trait_anxious_presentation",
        who: "sunwoo",
        title: "백 명 앉은 계단식 강의실의 마이크",
        text: "마이크를 넘겨받기 직전, 백 개의 시선이 일제히 쏠리는 순간 심장이 목구멍까지 차오르고 발표 대본 글자들이 물결치듯 흐려진다.",
        weight: 15,
        once: true,
        req: { trait: "anxious" },
        choices: [
          {
            label: "아무 일 없는 척 연단에 서서 떨리는 손으로 끝까지 대본을 읽어 내려간다",
            hint: "점수는 지키지만 발표가 끝난 뒤 극심한 탈진이 밀려온다",
            lessonMiss: "les_ask_with_courage",
            effects: { mental: -2, grade: 2 },
            result: "박수 소리가 물속에서 들리는 것 같았다. 화장실 칸에 들어가 삼십 분 동안 가쁜 숨을 골랐다."
          },
          {
            label: "쉬는 시간에 교수님께 증상을 솔직히 말씀드리고 질의응답 서면 대체를 정중히 청한다",
            hint: "숨기고 싶던 약점을 꺼내 놓는 대신 무너지지 않고 마친다",
            lesson: "les_ask_with_courage",
            effects: { mental: 1, grade: 1 },
            result: "교수님이 고개를 끄덕이며 물 한 컵을 건네주셨다. \"미리 말해 줘서 고마워요. 앞줄에 앉아서 차분히 설명해 봐요.\""
          },
          {
            label: "수업 전 옥상 비상문 열쇠로 올라가 찬 바람을 쐬며 호흡부터 안정시키고 내려온다",
            hint: "유산 아이템: 공황의 파도를 미리 가라앉히고 발표를 마친다",
            req: { heirloom: "rooftop_key" },
            effects: { mental: 1, grade: 2 },
            result: "탁 트인 하늘을 보며 천천히 숨을 세고 내려오니 마이크가 더는 무섭지 않았다."
          }
        ]
      },

      {
        id: "ev_trait_anxious_dinner",
        who: null,
        title: "기숙사 정문 앞에 서 있는 부모님 차",
        text: "예고도 없이 부모님이 기숙사 앞까지 찾아오셨다. 고급 식당에서 마주 앉자마자 \"요즘 얼굴이 왜 그러니, 설마 학교 적응 못 하는 건 아니지?\"라는 질문이 날아온다.",
        weight: 15,
        once: true,
        req: { trait: "anxious", minSem: 2 },
        choices: [
          {
            label: "\"전부 순조로워요\"라고 웃으며 용돈 봉투를 받고 완벽한 자녀 연기를 계속한다",
            hint: "생활비는 두둑해지지만 방에 돌아오면 숨이 막힌다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: 2, mental: -2 },
            result: "차가 골목을 빠져나가자마자 웃던 얼굴이 굳어 버렸다. 봉투가 돌덩이처럼 무겁다."
          },
          {
            label: "상담센터에 다니고 있다고 처음으로 고백하고 기대치를 조금만 낮춰 달라고 말한다",
            hint: "용돈 잔소리는 듣겠지만 오래 누르던 비밀의 무게가 줄어든다",
            lesson: "les_ask_with_courage",
            effects: { money: -1, mental: 2 },
            result: "식탁에 긴 침묵이 흘렀지만, 헤어질 때 어머니가 내 손을 조용히 한 번 더 쥐어 주셨다."
          }
        ]
      },

      {
        id: "ev_trait_homesick_parcel",
        who: "jungsoon",
        title: "고속버스 수하물로 올라온 김치 상자",
        text: "터미널에서 찾아온 본가 아이스박스 안에 열무김치와 볶은 콩가루가 꽉 차 있다. 그런데 신문지 완충재 사이에 미납된 동생 참고서 영수증이 실수로 딸려 들어와 있다.",
        weight: 15,
        once: true,
        req: { trait: "homesick" },
        choices: [
          {
            label: "내 국가장학금 생활비 일부를 동생 통장으로 몰래 부쳐 주고 김치만 꺼낸다",
            hint: "동생 걱정은 덜지만 내 한 달 생활비가 아슬아슬해진다",
            effects: { money: -2, mental: 1, grade: 1 },
            result: "동생에게서 '웬 돈이야 고마워!' 문자가 왔다. 텅 빈 지갑 대신 책상 앞 기출문제를 한 장 더 넘겼다."
          },
          {
            label: "지금은 내 학점 장학금을 지키는 게 집을 돕는 길이라며 독하게 책상에만 앉는다",
            hint: "돈과 성적은 지키지만 그리움과 미안함이 남는다",
            effects: { mental: -1, grade: 2 },
            result: "혼자 열무김치에 찬밥을 말아 먹는데 고향 부엌 냄새가 자꾸 떠올라 코끝이 시큰거렸다."
          },
          {
            label: "미니 전기밥솥에 햅쌀밥을 지어 복도 이웃들과 고향 김치를 나누며 향수를 달랜다",
            hint: "유산 아이템: 돈 안 들이고 외로움과 식비를 함께 녹인다",
            req: { heirloom: "rice_cooker" },
            effects: { money: 1, mental: 2, bond: { jun: 1, tariq: 1 } },
            result: "\"이 김치 진짜 예술인데요!\" 빈 통을 씻어 말리는 마음이 한결 가벼워졌다."
          }
        ]
      },

      {
        id: "ev_trait_homesick_accent",
        who: "sunwoo",
        title: "장학금 커트라인 소수점 싸움과 세미나",
        text: "장학금 유지 평점이 걸린 전공 토론 수업에서 긴장한 나머지 억센 고향 억양이 튀어나왔다. 뒤쪽 좌석에서 누군가 작게 킥킥거리는 소리가 들린다.",
        weight: 15,
        once: true,
        req: { trait: "homesick", minSem: 2 },
        choices: [
          {
            label: "아랑곳하지 않고 준비해 온 통계 근거를 끝까지 또박또박 밀어붙인다",
            hint: "신경은 곤두서도 학점만큼은 확실히 따낸다",
            effects: { mental: -1, grade: 2 },
            result: "교수님이 오늘 가장 날카로운 발제였다고 칭찬하셨다. 장학금 컷에 한 발짝 더 다가섰다."
          },
          {
            label: "위축되어 발표를 빨리 접는 대신 정순 사장님 가게에서 고향 말투로 수다를 떨며 마음을 푼다",
            hint: "성적 욕심은 덜어 내고 얼어붙은 마음을 녹인다",
            effects: { mental: 2, grade: -1, bond: { jungsoon: 1 } },
            result: "\"서울 말씨 흉내 내다 체하지 말고 밥이나 더 먹어!\" 사장님 호통에 막혔던 속이 뻥 뚫렸다."
          },
          {
            label: "세탁소 정장 대여권으로 단정하게 차려입고 기말 최종 발제에서 만회 점수를 쓸어 담는다",
            hint: "유산 아이템: 당당한 태도로 최고 평점을 받아 낸다",
            req: { heirloom: "suit_voucher" },
            effects: { mental: 1, grade: 2 },
            result: "어깨가 펴지니 목소리도 흔들리지 않았다. 성적 확인 창에서 장학금 유지 문구를 확인했다."
          }
        ]
      },

      {
        id: "ev_trait_veteran_group",
        who: "jun",
        title: "단톡방에서 얼어붙은 스무 살 조원들",
        text: "교양 필수 조별과제 첫 모임, 나이 차이가 나는 복학생인 내가 한마디 하자 새내기 조원 셋이 눈치만 보며 '선배님 뜻대로 하겠습니다'라고 입을 닫아 버린다.",
        weight: 15,
        once: true,
        req: { trait: "veteran", maxSem: 6 },
        choices: [
          {
            label: "답답해서 그냥 내가 자료 조사부터 발표까지 전부 도맡아 해치운다",
            hint: "성적은 나오지만 혼자 독박을 써 기력이 크게 깎인다",
            lessonMiss: "les_line_not_wall",
            effects: { mental: -2, grade: 2 },
            result: "과제는 무사히 냈지만 캠퍼스에서 마주친 후배들은 여전히 나를 피해 먼 길로 돌아간다."
          },
          {
            label: "\"나 최근 발표 트렌드 잘 몰라서 배우러 왔어.\" 먼저 커피를 돌리고 막내에게 기획을 맡긴다",
            hint: "권위를 내려놓고 후배들과 자연스럽게 어울린다",
            lesson: "les_let_them_give",
            effects: { money: -1, mental: 1, grade: 1, bond: { jun: 1 } },
            result: "어색하던 공기가 풀리자 새내기들의 기발한 아이디어가 쏟아져 나와 즐겁게 과제를 마쳤다."
          }
        ]
      },

      {
        id: "ev_trait_veteran_forklift",
        who: "mansoo",
        title: "예전 물류 반장님의 고수당 주말 호출",
        text: "휴학 시절 일했던 물류센터 반장님에게서 '경력자 급구, 주말 이틀만 지게차 보조 봐주면 특근 수당 두 배'라는 전화가 왔다. 하필 미적분 기초 보충 특강과 겹친다.",
        weight: 15,
        once: true,
        req: { trait: "veteran" },
        choices: [
          {
            label: "익숙한 현장으로 달려가 묵직한 특근 일당을 챙겨 온다",
            hint: "생활비는 단숨에 채워지지만 벌어진 전공 기초가 더 멀어진다",
            effects: { money: 3, grade: -2 },
            result: "몸이 기억하는 일이라 돈은 쉽게 벌었지만, 월요일 전공 칠판의 기호는 외계어처럼 보였다."
          },
          {
            label: "일당 유혹을 뿌리치고 스무 살 신입생들 틈에 앉아 기초 보충 수업을 끝까지 듣는다",
            hint: "자존심은 조금 긁혀도 약점인 학점을 단단히 메운다",
            effects: { mental: -1, grade: 2 },
            result: "삼 년 동안 비어 있던 공식의 빈칸이 하나씩 채워지기 시작했다. 복학하길 잘했다는 생각이 든다."
          },
          {
            label: "특근을 뛰되 닳은 전공 족보 바인더를 쉬는 시간마다 파고들어 진도 구멍을 막는다",
            hint: "유산 아이템: 목돈과 학점 기초를 둘 다 놓치지 않는다",
            req: { heirloom: "worn_notes" },
            effects: { money: 2, grade: 1 },
            result: "휴게실에서 족보 핵심 예제만 골라 풀었더니 월요일 퀴즈도 거뜬히 통과했다."
          }
        ]
      },

      {
        id: "ev_trait_athlete_knee",
        who: "mansoo",
        title: "비 오는 날 쑤시는 수술 자국과 체육관 함성",
        text: "장마철 습기가 올라오자 수술했던 무릎이 시큰거린다. 창밖 운동장에서는 체육부 후배들의 함성이 들려오고, 당장 이번 주 단기 행사 보조 알바는 하루 종일 서 있어야 한다.",
        weight: 15,
        once: true,
        req: { trait: "ex_athlete" },
        choices: [
          {
            label: "선수 시절 버릇대로 진통제를 삼키고 아픈 내색 없이 서서 일하는 알바를 강행한다",
            hint: "일당은 챙기지만 무릎 통증과 상실감이 멘탈을 갉아먹는다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: 2, mental: -2 },
            result: "밤에 방으로 돌아와 부어오른 무릎에 얼음주머니를 대니 이제 더는 코트로 못 돌아간다는 현실이 시리게 다가온다."
          },
          {
            label: "장애학생·부상학생 지원실에 진단서를 내고 앉아서 일하는 전산실 근로로 변경을 청한다",
            hint: "아프다고 말하는 건 어색하지만 몸과 학업을 함께 지킨다",
            lesson: "les_ask_with_courage",
            effects: { money: 1, mental: 1, grade: 1 },
            result: "\"진작 신청하지 그랬어요.\" 편안한 의자에 앉아 근무 틈틈이 전공 원서까지 읽을 여유가 생겼다."
          },
          {
            label: "일인용 전기장판으로 밤마다 무릎 온찜질을 해 컨디션을 끌어올린다",
            hint: "유산 아이템: 병원비 없이 통증과 마음을 다독인다",
            req: { heirloom: "electric_blanket" },
            effects: { mental: 2, money: 1 },
            result: "따뜻한 온기에 뻣뻣하던 관절이 부드럽게 풀렸다. 내일은 계단도 한결 가볍게 오를 수 있겠다."
          }
        ]
      },

      {
        id: "ev_trait_athlete_essay",
        who: "tariq",
        title: "처음 마주한 인문 교양 비평문 백지",
        text: "평생 실기와 훈련 일지만 쓰다 각주와 참고문헌을 갖춘 비평 에세이 과제를 처음 받았다. 세 시간째 깜빡이는 커서 앞에서 첫 문장조차 떼지 못했다.",
        weight: 15,
        once: true,
        req: { trait: "ex_athlete" },
        choices: [
          {
            label: "부끄러움을 무릅쓰고 교내 글쓰기 클리닉과 타리크에게 개요 잡는 법부터 배운다",
            hint: "자존심을 내려놓으면 학점의 기초 체력이 붙는다",
            lesson: "les_ask_with_courage",
            effects: { mental: 1, grade: 2, bond: { tariq: 1 } },
            result: "\"한국어 글쓰기는 나도 똑같이 밑바닥부터 배웠어요!\" 타리크와 문단을 쪼개 쓰다 보니 어느새 다섯 장이 꽉 찼다."
          },
          {
            label: "누구에게도 못 물어보고 밤새 인터넷 요약글을 짜깁기해 어설프게 제출한다",
            hint: "당장 제출 칸은 채우지만 낮은 평가와 자괴감이 남는다",
            lessonMiss: "les_ask_with_courage",
            effects: { mental: -1, grade: -1 },
            result: "빨간 첨삭 줄이 가득 그어진 과제물을 받아 들고 한참 동안 강의실을 나오지 못했다."
          }
        ]
      },

      {
        id: "ev_trait_caregiver_friday",
        who: null,
        title: "금요일 막차 시외버스와 토요일 실험 보강",
        text: "이번 주 토요일 오전에 필수 전공 실험 보강이 잡혔는데, 본가 어머니에게서 '주말에 당직이 잡혔는데 동생 병원 동행 좀 내려와 줄 수 있니'라는 문자가 왔다.",
        weight: 15,
        once: true,
        req: { trait: "caregiver" },
        choices: [
          {
            label: "금요일 밤차로 내려가 동생 진료를 챙기고 토요일 보강은 감점을 감수한다",
            hint: "마음의 빚은 덜지만 왕복 차비와 전공 성적이 깎인다",
            lessonMiss: "les_line_not_wall",
            effects: { money: -1, grade: -2, mental: 1 },
            result: "동생이 웃는 얼굴은 봤지만 서울로 올라오는 심야버스 창문에 비친 내 얼굴은 지쳐 있었다."
          },
          {
            label: "처음으로 이번 주는 시험 실험이라 못 내려간다고 말씀드리고 지역 돌봄 서비스를 알아봐 드린다",
            hint: "죄책감에 마음은 쓰리지만 내 학기와 경계선을 지켜 낸다",
            lesson: "les_line_not_wall",
            effects: { mental: -1, grade: 2 },
            result: "전화를 끊고 한참 울컥했지만, 막상 구청 돌봄 바우처를 연결해 드리니 어머니도 한결 수월해하셨다."
          }
        ]
      },

      {
        id: "ev_trait_caregiver_burnout",
        who: "jungsoon",
        title: "남의 죽만 끓이다 내가 쓰러진 밤",
        text: "감기 걸린 복도 이웃들 약 챙겨 주고 본가 안부까지 챙기다 정작 내 몸에 오한이 덮쳐 방바닥에서 꼼짝을 못 하게 됐다. 누군가에게 아프다고 연락하는 게 왜 이렇게 미안한지 모르겠다.",
        weight: 15,
        once: true,
        req: { trait: "caregiver", minSem: 2 },
        choices: [
          {
            label: "민폐 끼치기 싫어 찬물만 마시며 이틀 내내 혼자 끙끙 앓고 버틴다",
            hint: "돌보는 사람도 돌봄이 필요하다는 걸 외면해 멘탈과 학점이 상한다",
            lessonMiss: "les_ask_with_courage",
            effects: { mental: -2, grade: -1 },
            result: "열이 내렸을 땐 이미 사흘이 지나 있었다. 빈 생수병만 방바닥에 굴러다닌다."
          },
          {
            label: "용기를 내어 정순 사장님과 옆방에 죽과 해열제를 부탁하고 상비약 주머니도 정리해 둔다",
            hint: "도움을 받아 보니 기대는 일도 나쁘지 않다는 걸 배운다",
            lesson: "les_ask_with_courage",
            effects: { mental: 2, bond: { jungsoon: 1 } },
            gainItem: "first_aid_pouch",
            result: "\"맨날 남 걱정만 하더니 꼴 좋다, 어서 떠먹어!\" 사장님이 보온 도시락에 싸 보내신 흰죽 한 숟갈에 눈물이 핑 돌았다."
          },
          {
            label: "야간 무료진료소 메모지를 보고 바로 진료를 받아 하루 만에 털고 일어난다",
            hint: "유산 아이템: 돈도 학업도 잃지 않고 빠르게 회복한다",
            req: { heirloom: "clinic_memo" },
            effects: { mental: 2, grade: 1 },
            result: "누군가 남겨 둔 약도 한 장이 늘 남만 챙기던 나를 오늘 밤만큼은 온전히 돌봐 주었다."
          }
        ]
      },

      {
        id: "ev_trait_creative_poster",
        who: "sunwoo",
        title: "포트폴리오에 좋다며 맡겨진 공짜 포스터",
        text: "단과대 축제 기획단이 '이력서에 한 줄 넣게 해 줄게'라며 내일 아침까지 포스터 시안 세 종을 무료로 그려 달라고 한다. 내 정식 유료 외주 마감과 전공 실기 과제가 바로 코앞이다.",
        weight: 15,
        once: true,
        req: { trait: "creative" },
        choices: [
          {
            label: "거절하면 사이가 나빠질까 봐 웃으며 떠안고 밤을 새워 세 가지를 다 해 준다",
            hint: "좋은 사람 소리는 듣지만 내 외주비와 멘탈이 탈탈 털린다",
            lessonMiss: "les_line_not_wall",
            effects: { money: -1, mental: -2, bond: { sunwoo: 1 } },
            result: "인쇄된 포스터 하단에 내 이름은 빠진 채 기획단 로고만 박혀 있었다. 빈 캔버스를 보며 한숨만 나온다."
          },
          {
            label: "\"인쇄용 작업은 정식 단가표대로만 받아요.\" 작업료 기준표를 보내 정중히 선을 긋는다",
            hint: "약간의 뒷말은 감수하되 내 작업 시간과 외주 수입을 지킨다",
            lesson: "les_line_not_wall",
            effects: { money: 2, grade: 1, bond: { sunwoo: -1 } },
            result: "기획단은 투덜거리며 물러났고, 확보한 시간으로 유료 외주와 내 실기 과제를 모두 깔끔하게 끝냈다."
          }
        ]
      },

      {
        id: "ev_trait_creative_critique",
        who: "mansoo",
        title: "재료비 떨어진 실기 합평회 전야",
        text: "학기 말 공개 합평회 이틀 전인데 화방 물감과 아크릴판 살 돈이 바닥났다. 옆자리 동기들은 번쩍이는 유료 출력물로 부스를 채우고 있다.",
        weight: 15,
        once: true,
        req: { trait: "creative", minSem: 2 },
        choices: [
          {
            label: "무리해서 현금서비스와 식비를 털어 최고급 재료를 사다 맞춘다",
            hint: "작품 때깔은 살지만 한 달 생활비가 무너진다",
            effects: { money: -2, grade: 2 },
            result: "합평회 점수는 잘 받았지만 화방 영수증을 볼 때마다 속이 쓰리다."
          },
          {
            label: "만수 어르신 좌판의 자투리 가죽과 폐현수막을 얻어 골목의 흔적을 담은 설치작을 만든다",
            hint: "재료비를 아끼고 동네의 이야기가 담긴 독창적인 평가를 얻는다",
            lesson: "les_dignity_trade",
            effects: { mental: 1, grade: 2, bond: { mansoo: 1 } },
            result: "\"돈으로 바른 작품들 사이에서 이 작업만 진짜 사람 냄새가 나네.\" 교수님의 평에 밤샘 피로가 싹 날아갔다."
          }
        ]
      },

      {
        id: "ev_trait_independent_grant",
        who: null,
        title: "자립지원 전담기관에서 온 안부 문자",
        text: "퇴소 후 연결된 자립지원 전담사에게서 '대학생 주거 안정 지원금과 심리 멘토링 추가 신청 기간'이라는 안내 문자가 왔다. 서류를 내려면 학과 사무실에 보호종료 확인서를 제출해야 한다.",
        weight: 15,
        once: true,
        req: { trait: "independent" },
        choices: [
          {
            label: "학과에 내 배경이 알려지는 게 싫어 문자를 지우고 내 통장만으로 버틴다",
            hint: "자존심은 지키지만 든든한 지원금과 안전망을 스스로 걷어찬다",
            lessonMiss: "les_ask_with_courage",
            effects: { money: -1, mental: -1 },
            result: "아무에게도 약점을 안 보였다고 생각했는데, 밤에 통장 잔고를 계산할 때마다 어깨가 더 무거워진다."
          },
          {
            label: "비밀 유지 절차를 확인한 뒤 당당히 서류를 내고 주거 지원금과 상담을 신청한다",
            hint: "받을 자격이 있는 안전망에 손을 뻗어 생활비와 마음을 지킨다",
            lesson: "les_ask_with_courage",
            effects: { money: 2, mental: 1 },
            result: "조교 선생님은 서류 봉투를 확인만 하고 조용히 밀봉 처리해 주셨다. 통장에 찍힌 주거비 덕분에 숨통이 트였다."
          },
          {
            label: "지원금 신청과 함께 만능 수리 파우치로 방 단열과 문단속을 스스로 완벽히 정비한다",
            hint: "유산 아이템: 주거비도 아끼고 내 공간의 안정감이 크게 오른다",
            req: { heirloom: "repair_kit" },
            effects: { money: 2, mental: 2 },
            result: "창문 잠금쇠까지 튼튼히 조여 놓고 나니 이 작은 방이 세상에서 가장 안전한 내 성처럼 느껴진다."
          }
        ]
      },

      {
        id: "ev_trait_independent_holiday",
        who: "jungsoon",
        title: "명절 연휴, 텅 빈 복도와 전 굽는 냄새",
        text: "추석 연휴 첫날, 캐리어 바퀴 소리가 모두 빠져나간 기숙사 층에 나 혼자 남았다. 구내식당도 문을 닫은 저녁, 언덕 아래 정순네 찬방 창문에서만 고소한 동태전 기름 냄새가 올라온다.",
        weight: 15,
        once: true,
        req: { trait: "independent", minSem: 2 },
        choices: [
          {
            label: "괜히 동정받기 싫어 커튼을 치고 편의점 즉석밥으로 연휴 사흘을 조용히 넘긴다",
            hint: "누구에게도 신세 지지 않지만 고요한 방이 유난히 적막하다",
            effects: { money: -1, mental: -2, grade: 1 },
            result: "밀린 강의는 다 들었는데 삼 일 동안 내 목소리를 한 번도 안 냈다는 걸 연휴 끝날 밤에야 깨달았다."
          },
          {
            label: "찬방에 내려가 명절 전 포장 일손을 두 시간 거들고 따끈한 모둠전과 송편을 받아 온다",
            hint: "일손으로 당당히 명절 밥상을 나누며 외로움을 떨친다",
            lesson: "les_dignity_trade",
            effects: { money: 1, mental: 2, bond: { jungsoon: 2 } },
            result: "\"명절에 손 빠른 조수 왔네!\" 기름 냄새 배인 앞치마를 풀 때 손에 들린 전 꾸러미가 묵직하고 따뜻했다."
          },
          {
            label: "비상 캠핑 랜턴을 켜 두고 남은 유학생 타리크와 옥상에서 작은 명절 다과회를 연다",
            hint: "유산 아이템: 갈 곳 없는 연휴가 잊지 못할 가을밤 소풍이 된다",
            req: { heirloom: "camping_lantern" },
            effects: { mental: 3, bond: { tariq: 2 } },
            result: "둥근 보름달 아래 노란 랜턴을 켜 놓고 송편과 대추야자를 바꿔 먹으니 명절이 더는 외롭지 않았다."
          }
        ]
      },

      // =========================================================================
      // 11. 공동체·동네·캠퍼스 신규 딜레마 사건들
      // =========================================================================
      {
        id: "ev_public_fridge_thief",
        who: "jungsoon",
        title: "공용 냉장고의 반쪽짜리 우유팩",
        text: "층 공용 냉장고에 이름까지 적어 넣어 둔 내 우유와 반찬이 자꾸 누군가의 손에 야금야금 줄어든다. 단톡방에서도 서로 의심하는 날 선 말들이 오가기 시작했다.",
        weight: 12,
        once: true,
        req: { minSem: 1, maxSem: 7 },
        choices: [
          {
            label: "매운 소스를 잔뜩 넣은 미끼 음식을 넣어 두고 단톡방에 공개 망신 경고문을 띄운다",
            hint: "범인은 잡겠지만 층 전체 분위기가 흉흉하게 얼어붙는다",
            lessonMiss: "les_face_not_back",
            effects: { mental: -1, bond: { jun: -1, mina: -1 } },
            result: "그날 이후 도둑은 사라졌지만 공용 주방에서 마주치는 이웃들마다 눈을 피하며 인사조차 끊겼다."
          },
          {
            label: "냉장고 선반을 호실별로 테이프 구획하고 맨 아래 칸에 '급할 때 쓰고 채워 두는 나눔 바구니'를 만든다",
            hint: "작은 초기 비용으로 공용 자원의 규칙과 온기를 함께 세운다",
            lesson: "les_shared_brake",
            effects: { money: -1, mental: 1, bond: { tariq: 1, jungsoon: 1 } },
            result: "규칙이 생기니 도둑질이 멈췄고, 나눔 바구니에는 누군가 채워 둔 귤과 정순네 김자반이 오가기 시작했다."
          },
          {
            label: "호실 번호가 굵게 적힌 정순네 스텐 반찬통에 담아 보관해 손댈 엄두를 못 내게 한다",
            hint: "유산 아이템: 감정 소모 없이 내 식량을 깔끔하게 지킨다",
            req: { heirloom: "banchan_box" },
            effects: { money: 1, mental: 1 },
            result: "묵직한 스텐 통의 위압감 덕분인지 내 반찬만큼은 학기 끝까지 털끝 하나 건드리는 사람이 없었다."
          },
          {
            label: "동생 약 봉투에 찍던 요일 도장을 꺼내 내 반찬을 하루치씩 나눠 담는다",
            hint: "소분하느라 복습은 밀려도 남은 끼니를 가늠할 수 있다",
            req: { trait: "caregiver" },
            effects: { grade: -1, money: 1 },
            result: "금요일까지 네 봉지. 늘 동생 것만 세던 손으로 내 밥을 셌다. 아무도 남의 요일엔 손을 대지 않았다."
          },
          {
            label: "생활비 들어온 날 작은 우유를 한 묶음 사서 누구나 꺼내 가도 좋다고 적는다",
            hint: "장 보는 돈이 더 들고 없어진 내 음식의 행방은 모른 채다",
            req: { trait: "generous" },
            effects: { money: -1, bond: { jun: 1 }, mental: 1 },
            result: "다음 날 내 우유 옆에 준이 사 둔 빨대가 한 움큼 꽂혀 있었다. 누가 마셨냐고 묻던 단톡방엔 우유랑 먹을 빵 얘기가 올라왔다."
          }
        ]
      },

      {
        id: "ev_festival_night_booth",
        who: "jun",
        title: "봄 축제 함성과 반 페이지 남은 과제",
        text: "열어 둔 창문 너머 잔디밭에서 대동제 초청 밴드의 베이스 소리와 함성이 터져 나온다. 준이 주점 앞치마를 두른 채 복도에서 외친다. \"오늘만 놀아요, 대학 생활 몇 번이나 남았다고!\"",
        weight: 11,
        once: true,
        req: { minSem: 1, maxSem: 6 },
        choices: [
          {
            label: "노트북을 덮고 내려가 학과 주점에서 밤바람을 맞으며 실컷 웃고 떠든다",
            hint: "지갑과 과제 완성도는 흔들려도 숨 막히던 가슴이 탁 트인다",
            effects: { money: -1, mental: 2, grade: -1, bond: { jun: 1 } },
            result: "종이컵을 부딪치며 목이 쉬도록 노래를 따라 불렀다. 내일 감점은 내일의 내가 감당하기로 했다."
          },
          {
            label: "창문을 굳게 닫고 자정 마감 레포트의 마지막 참고문헌까지 완벽히 채워 제출한다",
            hint: "학점은 든든하지만 불 꺼진 방에 묘한 허전함이 남는다",
            effects: { mental: -1, grade: 2 },
            result: "제출 완료 창을 띄웠을 때 마침 창밖에서 축제 불꽃놀이 마지막 한 발이 터졌다."
          },
          {
            label: "동생에게 미안해 빠지려다 좋아하는 밴드 한 곡만 영상 통화로 같이 듣는다",
            hint: "남은 과제가 밀려도 둘만의 축제 한 곡은 남는다",
            req: { trait: "guilty" },
            effects: { grade: -1, mental: 2 },
            result: "화면 너머 동생이 나보다 먼저 후렴을 불렀다. 한 곡이 앙코르까지 길어져 과제는 반 페이지 그대로였다."
          },
          {
            label: "준에게 사람 빠질 때만 알려 달라고 하고 무대 뒤 잔디밭에서 마지막 곡을 듣는다",
            hint: "과제 마무리가 허술해져도 내 속도로 축제에 끼어 본다",
            req: { trait: "anxious" },
            effects: { grade: -1, mental: 1, bond: { jun: 1 } },
            result: "준이 앞치마를 흔들어 신호를 줬다. 빈 잔디밭에서 후렴을 따라 부르다 보니 마감까지 딱 오 분 남아 있었다."
          },
          {
            label: "오래 서 있긴 어려우니 준에게 의자를 얻어 옛 응원 구호로 주문을 받는다",
            hint: "과제 결론이 짧아져도 누군가와 박자를 맞추는 기분을 되찾는다",
            req: { trait: "ex_athlete" },
            effects: { grade: -1, mental: 1, bond: { jun: 1 } },
            result: "내가 ‘하나 둘’ 하면 준이 ‘파전 둘!’ 하고 받았다. 목이 잠기도록 웃은 뒤 남은 과제 반 페이지를 세 줄로 줄여 냈다."
          }
        ]
      },

      {
        id: "ev_community_flea_market",
        who: "mansoo",
        title: "주민센터 마당의 토요 골목 장터",
        text: "동네 상인회와 기숙사 자치회가 함께 여는 중고·수리 나눔 장터가 열렸다. 안 쓰는 교양 책도 팔 수 있고, 만수 어르신과 정순 사장님 천막에서도 일손을 찾고 있다.",
        weight: 13,
        once: true,
        req: { minSem: 2, maxSem: 7 },
        choices: [
          {
            label: "지난 학기 교양 교재와 자취 잡화를 돗자리에 펼쳐 놓고 알뜰하게 현금을 챙긴다",
            hint: "주말 반나절을 투자해 쏠쏠한 용돈을 만든다",
            effects: { money: 2, mental: 1, grade: -1 },
            result: "새내기들에게 책과 공부 팁까지 얹어 팔았더니 오후 네 시 전에 완판됐다."
          },
          {
            label: "만수 어르신 수선 천막 접수를 거들고 답례로 조명 돋보기와 직통 번호표를 받는다",
            hint: "동네 어르신과 가까워지고 실용적인 돋보기 유산이 생긴다",
            lesson: "les_dignity_trade",
            effects: { mental: 1, bond: { mansoo: 1, jungsoon: 1 } },
            gainItem: "reading_magnifier",
            result: "정순 사장님은 부침개를 부치고 어르신은 우산 살을 고치셨다. 장터가 끝날 때 돋보기 하나가 내 주머니에 들어왔다."
          },
          {
            label: "양쪽 천막 부탁을 다 받아 버려 가격표를 두 벌 그리는 대신 재료비만 청한다",
            hint: "내 작업 시간이 줄지만 밀린 재료비는 메운다",
            req: { trait: "people_pleaser" },
            effects: { grade: -1, money: 1, bond: { mansoo: 1 } },
            result: "앞뒤로 천막을 오가니 만수 어르신이 내 이름도 써 붙이라셨다. 작은 글씨로 ‘가격표 주문 받습니다’를 적어 봤다."
          }
        ]
      },

      {
        id: "ev_sublet_scam_warning",
        who: "mina",
        title: "방학 단기 전대차 계약의 달콤한 제안",
        text: "방학 두 달 동안 방을 빌려 쓰겠다며 시세보다 웃돈을 선입금하겠다는 낯선 연락이 왔다. 다만 집주인 동의 없이 열쇠 비밀번호만 넘겨 달라고 조건을 단다.",
        weight: 11,
        once: true,
        req: { minSem: 2, maxSem: 6 },
        choices: [
          {
            label: "집주인 몰래 두 달만 빌려주고 목돈을 챙겨 방학 생활비에 보탠다",
            hint: "들키지 않으면 큰돈이지만 적발되면 보증금 공제 위기다",
            effects: { money: 2 },
            chance: {
              p: 0.5,
              fail: {
                effects: { money: -2, mental: -2 },
                result: "단기 세입자가 벽지를 훼손하고 사라지는 바람에 집주인에게 발각되어 원상복구비를 고스란히 물어냈다."
              }
            },
            result: "조마조마했던 두 달이 무사히 지나가고 깨끗하게 방을 돌려받았다. 다시는 못 할 도박이다."
          },
          {
            label: "무단 전대는 위험하다며 거절하고 정식 기숙사 방학 근로로 생활비를 메운다",
            hint: "큰돈은 아니어도 안전하게 방과 학기 준비를 지킨다",
            effects: { money: 1, mental: -1, grade: 1 },
            result: "미나도 \"그거 요즘 유행하는 대포 택배 수법일 수 있다\"며 잘 끊었다고 고개를 끄덕였다."
          },
          {
            label: "입주 때 방을 함께 보던 자립 담당자에게 연락해 방학 동안 할 관리실 일을 소개받는다",
            hint: "웃돈은 포기하고 방학 공부 시간을 일당과 바꾼다",
            req: { trait: "independent" },
            effects: { grade: -1, money: 1 },
            result: "비밀번호를 묻는 연락을 지웠다. 방학 첫날, 내 방 열쇠는 주머니에 둔 채 관리실에서 빈방 목록을 넘겨받았다."
          }
        ]
      },

      {
        id: "ev_dentist_wisdom_tooth",
        who: null,
        title: "기말 주간에 부어오른 매복 사랑니",
        text: "오른쪽 잇몸이 퉁퉁 부어 침을 삼키기도 힘들다. 지금 대학병원 구강외과에 가면 발치 비용과 회복 이틀이 날아가고, 진통제로 버티자니 밤에 한 줄도 읽히지 않는다.",
        weight: 11,
        once: true,
        req: { minSem: 2 },
        choices: [
          {
            label: "비상금을 털어 바로 발치 수술을 받고 죽을 먹으며 시험 범위를 줄여 공부한다",
            hint: "치료비는 깨지지만 통증 지옥에서 빨리 벗어난다",
            effects: { money: -2, mental: 1 },
            result: "볼에 얼음팩을 대고 요약본을 읽었다. 통증이 사라지니 살 것 같다."
          },
          {
            label: "시험 끝날 때까지만 버티자며 편의점 진통제로 버티고 책상에 매달린다",
            hint: "돈은 아끼지만 통증과 수면 부족에 멘탈이 크게 깎인다",
            effects: { mental: -2, grade: 1 },
            result: "시험 마지막 과목 종이 치자마자 치과 의자에 쓰러지듯 누웠다."
          },
          {
            label: "상비약 지퍼백의 소염진통제와 야간 약국 응급 소독으로 급한 염증을 가라앉힌다",
            hint: "유산 아이템: 큰 지출 없이 시험 주간 고비를 무사히 넘긴다",
            req: { heirloom: "first_aid_pouch" },
            effects: { mental: 1, grade: 1 },
            result: "라벨에 적힌 복용 간격대로 약을 챙겨 먹으며 버틴 덕분에 시험 직후 여유 있게 치료를 받았다."
          }
        ]
      },

      {
        id: "ev_group_study_freerider",
        who: "tariq",
        title: "공용 실험 기구를 망가뜨리고 사라진 손",
        text: "야간 실습실 마지막 사용자로 내 이름이 적혀 있는데, 앞 시간대 누군가가 고가의 측정 센서 핀을 휘어 놓은 채 말없이 사라졌다. 이대로면 마지막 사용자인 내가 변상할 판이다.",
        weight: 11,
        once: true,
        req: { minSem: 3 },
        choices: [
          {
            label: "억울해도 조교와 부딪치기 싫어 내 사비로 부품 값을 물어내고 조용히 덮는다",
            hint: "분쟁은 피하지만 억울한 지출에 마음까지 상한다",
            effects: { money: -2, mental: -1 },
            result: "영수증을 구겨 넣으며 남의 무책임을 대신 치우는 밤이 유난히 길게 느껴졌다."
          },
          {
            label: "타리크와 출입 카드 기록 및 장비 대장을 대조해 앞 조의 과실을 공식 소명한다",
            hint: "시간과 에너지는 들지만 부당한 변상을 막고 공용 규칙을 세운다",
            lesson: "les_shared_brake",
            effects: { mental: -1, grade: 1, bond: { tariq: 1 } },
            result: "정확한 시간 로그 덕분에 누명을 벗었고, 실습실에 인계 점검표 규칙이 새로 만들어졌다."
          }
        ]
      },

      // =========================================================================
      // 12. 반복 가능한 일상·동네 순환 사건 (once: false, 기존 5개 보존 + 지역 2개)
      // =========================================================================
      {
        id: "ev_loop_laundry",
        who: "mina",
        title: "세탁기 안에 방치된 남의 빨래",
        text: "내일 입을 셔츠를 빨아야 하는데 공용 세탁기가 끝난 지 한 시간이 지나도록 비워지지 않고 있다. 바구니에는 익숙한 맞은편 방 섬유유연제 통이 놓여 있다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "깨끗한 바구니에 조심히 덜어 놓고 내 빨래를 돌린다",
            hint: "시간은 아끼지만 예민한 이웃과 마찰이 날 수도 있다",
            effects: { grade: 1 },
            chance: {
              p: 0.7,
              fail: {
                effects: { mental: -1, bond: { mina: -1 } },
                result: "마침 내려온 미나가 \"남의 옷에 왜 손대냐\"며 쏘아붙여 피곤한 실랑이를 벌였다."
              }
            },
            result: "다행히 아무 일 없이 빨래를 마치고 뽀송한 셔츠를 건조대에 널었다."
          },
          {
            label: "주인이 빼 갈 때까지 세탁실 의자에서 전공책을 읽으며 기다린다",
            hint: "갈등은 없지만 수면 시간이 조금 깎인다",
            effects: { mental: -1, grade: 1 },
            result: "사십 분쯤 뒤에야 미나가 머쓱하게 내려와 고맙다며 캔커피 하나를 건네고 빨래를 빼 갔다."
          }
        ]
      },

      {
        id: "ev_loop_cafeteria",
        who: "jun",
        title: "학생식당 식권 자판기 앞에서",
        text: "오후 연강 사이 짧은 점심시간, 자판기 앞에서 마주친 준이 \"오늘 특식 돈가스인데 같이 드실래요?\"라며 반갑게 손을 흔든다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "식권을 끊어 오랜만에 시끌벅적하게 수다를 떨며 밥을 먹는다",
            hint: "소소한 식비로 기분 전환을 한다",
            effects: { money: -1, mental: 1, bond: { jun: 1 } },
            result: "별것 아닌 교수님 성대모사에 웃다 보니 오전 내내 쌓였던 피로가 한결 가셨다."
          },
          {
            label: "다음 시간 퀴즈 복습을 핑계로 빵 하나만 사 들고 강의실로 향한다",
            hint: "외롭지만 학점 관리를 택한다",
            effects: { mental: -1, grade: 1 },
            result: "빈 강의실에서 빵 부스러기를 털며 요약 노트를 한 장 더 외웠다."
          }
        ]
      },

      {
        id: "ev_loop_rain_umbrella",
        who: null,
        title: "하굣길 예고 없던 소나기",
        text: "도서관 현관을 나서는데 먹구름이 쏟아붓듯 장대비가 내린다. 우산꽂이에는 주인 없는 부러진 비닐우산뿐이고 기숙사까지는 뛰어서 십오 분 거리다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "가방만 품에 안고 빗속을 전력 질주해 뛰어간다",
            hint: "우산값은 아끼지만 감기와 피로가 몰려온다",
            effects: { mental: -1 },
            result: "방에 도착해 젖은 양말을 벗으니 온몸이 으슬으슬 떨린다."
          },
          {
            label: "구내 매점에서 새 우산을 사고 비가 그칠 때까지 따뜻한 음료를 마신다",
            hint: "예상치 못한 지출로 컨디션을 지킨다",
            effects: { money: -1, mental: 1 },
            result: "처마 밑 빗소리를 들으며 잠시 숨을 골랐다. 벌써 방 안 비닐우산만 여러 개째다."
          },
          {
            label: "아침에 현관 우산통에서 챙겨 나온 튼튼한 장우산을 펴고 여유롭게 걸어간다",
            hint: "유산 아이템: 지출도 젖은 가방도 없이 뽀송하게 귀가한다",
            req: { heirloom: "umbrella_stand" },
            effects: { mental: 1 },
            result: "거센 빗줄기를 막아 주는 묵직한 장우산 아래서 콧노래를 부르며 언덕을 올랐다."
          }
        ]
      },

      {
        id: "ev_loop_group_chat",
        who: "sunwoo",
        title: "학과 단톡방의 급구 공지",
        text: "학과 행사 천막 철거 인력이 모자란다며 선우가 단톡방에 '오늘 두 시간만 도와줄 사람 식비와 봉사 확인서 챙겨 줌'이라고 공지를 띄웠다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "장갑을 끼고 나가 천막을 나르며 저녁 도시락과 일당을 챙긴다",
            hint: "몸은 고되지만 생활비와 평판에 보탬이 된다",
            effects: { money: 1, mental: -1, bond: { sunwoo: 1 } },
            result: "땀을 뻘뻘 흘리며 의자를 날랐더니 선우가 남은 도시락 두 개를 가방에 챙겨 주었다."
          },
          {
            label: "알림을 무음으로 돌려놓고 내 공부 일정을 지킨다",
            hint: "내 시간과 학점을 지킨다",
            effects: { grade: 1 },
            result: "단톡방 알림이 수십 개 쌓였지만 조용히 스탠드 불만 켜 두었다."
          }
        ]
      },

      {
        id: "ev_loop_seasonal_blues",
        who: null,
        title: "계절이 바뀌는 창밖의 저녁놀",
        text: "작은 창문 너머로 캠퍼스 은행나무 색이 바뀌고, 광장에서는 동아리 거리 공연 노랫소리가 아련하게 들려온다. 문득 나만 제자리걸음인 것 같은 기분이 든다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "책을 덮고 광장 계단에 나가 노랫소리를 들으며 잠시 멍을 때린다",
            hint: "공부 진도는 늦어져도 숨통이 트인다",
            effects: { mental: 2, grade: -1 },
            result: "선선한 저녁 바람을 맞으며 박수를 치고 돌아오니 다시 책상에 앉을 힘이 조금 생겼다."
          },
          {
            label: "창문을 닫고 커튼을 친 뒤 오늘 분량 문제집을 끝까지 푼다",
            hint: "학점은 오르지만 마음이 조금 팍팍해진다",
            effects: { mental: -1, grade: 2 },
            result: "계획표의 빈칸은 다 채웠는데 불 끈 방 안이 유난히 조용하다."
          }
        ]
      },

      {
        id: "ev_loop_jungsoon_soup",
        who: "jungsoon",
        title: "마감 직전 찬방의 국물 냄비",
        text: "저녁 여덟 시 반, 도서관에서 내려오는 언덕길에 정순네 찬방 간판 불이 막 꺼지려 한다. 주방 창문 너머로 시래기 된장국 냄새가 구수하게 흘러나온다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "문을 두드려 남은 반찬 한 팩을 정가에 사고 의자 올리는 일을 잠깐 거든다",
            hint: "소소한 밥값으로 집밥 같은 위로와 인사를 나눈다",
            effects: { money: -1, mental: 1, bond: { jungsoon: 1 } },
            result: "\"마수걸이도 아닌데 마감 손님이 제일 부지런하네.\" 사장님이 국물 한 대접을 덤으로 퍼 주셨다."
          },
          {
            label: "식비를 아끼려고 냄새만 삼키며 방으로 올라가 계란을 삶는다",
            hint: "돈은 굳지만 허전한 저녁이 된다",
            effects: { mental: -1, grade: 1 },
            result: "소금 찍은 삶은 계란으로 저녁을 간단히 넘기고 책상 앞에 앉았다."
          }
        ]
      },

      {
        id: "ev_loop_mansoo_alley",
        who: "mansoo",
        title: "골목 어귀 수선 좌판의 라디오 소리",
        text: "등굣길 골목 모퉁이에서 만수 어르신이 돋보기를 끼고 구두창을 두드리며 옛날 가요 라디오를 듣고 계신다. 내 운동화 밑창도 한쪽이 살짝 벌어져 있다.",
        weight: 6,
        once: false,
        choices: [
          {
            label: "좌판 옆 작은 의자에 앉아 밑창 접착을 맡기고 야학 숙제 모르는 단어를 봐 드린다",
            hint: "작은 수선비로 신발도 고치고 골목의 정을 쌓는다",
            effects: { money: -1, mental: 1, bond: { mansoo: 1 } },
            result: "단단히 붙은 운동화를 신고 일어서니 발걸음까지 새 신발처럼 가볍다."
          },
          {
            label: "수업 시간에 늦을세라 목례만 드리고 발걸음을 재촉한다",
            hint: "지출 없이 출석과 앞자리를 챙긴다",
            effects: { grade: 1 },
            result: "등 뒤로 어르신의 망치 두드리는 소리가 경쾌하게 따라왔다."
          }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
