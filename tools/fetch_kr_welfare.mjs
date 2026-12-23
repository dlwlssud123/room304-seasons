#!/usr/bin/env node
/**
 * Room 304 — 한국 복지·청년정책 공공 API 수집·정규화 파이프라인 (Node 24, 무의존성)
 *
 * 연동 소스:
 *   1. [필수] 한국사회보장정보원_중앙부처복지서비스 (data.go.kr B554287 XML)
 *   2. [필수] 한국사회보장정보원_민간복지서비스정보 (data.go.kr odcloud 15116392/v1 JSON)
 *   3. [필수] 한국사회보장정보원_지자체복지서비스 (data.go.kr B554287 XML — 청년 전수 및 키워드 보강)
 *   4. [선택] 국무조정실·한국고용정보원 온통청년 청년정책 (youthcenter.go.kr JSON — 키 설정 시 자동 합류, 미설정 시 경고 후 생략)
 *   5. [선택] 한국장학재단 학자금지원정보 (KOSAF_API_URL 설정 시 보강)
 *
 * 보안·안전 원칙:
 *   - 인증키는 환경변수 또는 Room304/.env 에서만 읽으며, 에러 메시지·로그·출력 파일 어디에도 키나 쿼리스트링을 출력하지 않습니다.
 *   - --dry-run은 픽스처만 검증하고 --verify는 기존 실데이터 파일만 검사합니다.
 *   - 중앙부처 API 호출 수는 개발계정 일일 한도(100건/일) 내인 최대 22건으로 제한합니다.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOM_ROOT = path.resolve(__dirname, "..");
const FIXTURE_DIR = path.join(__dirname, "fixtures");
const OUT_PROTO_JS = path.join(ROOM_ROOT, "prototype", "welfare_kr.js");
const OUT_GEN_JSON = path.join(ROOM_ROOT, "generated", "welfare_kr.json");

const OUTPUTS = { json: OUT_GEN_JSON, js: OUT_PROTO_JS };
const MIN_REGIONAL_RATIO = 0.7;

// Only messages composed from local labels and counts may reach CI logs.
class CollectionError extends Error {}

const DATA_HOSTS = new Set(["apis.data.go.kr", "api.odcloud.kr"]);
const SEARCH_URL = "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52005M.do";
const WELFARE_DOMAINS = [
  "bokjiro.go.kr", "kosaf.go.kr", "data.go.kr", "youthcenter.go.kr",
  "kohi.or.kr", "klac.or.kr", "ccrs.or.kr", "kinfa.or.kr", "nhis.or.kr", "e-gen.or.kr"
];

// Shared by the collector and the Lua exporter, including older snapshots.
export function welfareLink(value) {
  if (typeof value !== "string" || !/^https:\/\/[a-z0-9.-]+(?:[/?#]|$)/i.test(value)
      || /[\s\\\x00-\x1f\x7f]/.test(value)) return SEARCH_URL;
  try {
    const url = new URL(value);
    if (!WELFARE_DOMAINS.some(domain => url.hostname === domain || url.hostname.endsWith("." + domain))
        || /serviceKey=|apiKeyNm=/i.test(decodeURIComponent(value))) return SEARCH_URL;
    return url.href;
  } catch {
    return SEARCH_URL;
  }
}

const MAX_CENTRAL_CALLS = 22; // 중앙부처 100건/일 개발계정 한도 보호 (목록 5회 + 핵심 상세 최대 16회)
const CENTRAL_DELAY_MS = 180; // apis.data.go.kr 초당 버스트 429 방지
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIN_PER_CATEGORY = 2;
const MAX_PER_CATEGORY = 6;
const HTTP_TIMEOUT_MS = 15000;

const PRIVATE_OAS_URL = "https://infuser.odcloud.kr/oas/docs?namespace=15116392/v1";
const PRIVATE_FALLBACK_PATH = "/15116392/v1/uddi:077f7ff3-31fd-4dae-ad9a-fdcef63d1726";

/**
 * 8개 현실 지원 카테고리 및 대학생(만 19~24세) 관련도 분류·점수 규칙
 *
 * 점수 산정 기준 (scorePolicyForCategory):
 *  +35 : 카테고리 핵심 키워드(strongKeywords) 일치 (복수 일치 시 가산)
 *  +12 : 보조 키워드(broadKeywords) 일치
 *  +15 : 원본 API 대분류/관심주제(themes/lclsf) 일치
 *  +25 : 대학생·기숙사·청년 직접 대상 키워드(대학생, 재학생, 청년월세, 햇살론youth, 자립준비청년, 가족돌봄청년 등) 포함
 *  +18 : 전국 공통 사업(중앙부처 또는 전국 민간재단) 우대 / 단일 시·군·구 사업은 -18 감점해 대표성 확보
 *  +10 : 신청 링크·신청 방법·신청 주기 정보가 모두 채워진 완결 레코드
 */
const CATEGORY_RULES = {
  health_medical: {
    label: "의료·응급건강",
    youthLclsf: ["복지문화"],
    bokjiroThemes: ["신체건강", "안전·위기"],
    strongKeywords: [
      "긴급복지 의료", "재난적의료비", "의료비 지원", "의료비지원", "진료비 지원", "진료비지원",
      "수술비 지원", "일반건강검진", "국가건강검진", "건강검진", "심야약국", "응급의료", "상병수당", "생리용품"
    ],
    broadKeywords: ["의료급여", "치료비", "입원", "수술", "보건소", "검진"],
    excludeKeywords: ["마음건강", "심리상담", "정신건강", "자살", "전세", "월세", "장학", "면접정장", "먹거리", "반찬"]
  },
  mental_crisis: {
    label: "마음건강·위기상담",
    youthLclsf: ["복지문화"],
    bokjiroThemes: ["정신건강"],
    strongKeywords: [
      "정신건강 심리상담", "마음건강", "심리상담", "마음투자", "청소년상담1388", "1388",
      "청소년동반자", "자살유가족상담", "자살시도", "고립은둔", "번아웃", "또래상담", "청년, 함께 잇다", "과잉의존", "과의존 치료"
    ],
    broadKeywords: ["정신건강", "심리", "정서", "우울", "불안", "사이버 상담"],
    excludeKeywords: ["전세", "임대차", "학자금대출", "면접정장", "건강검진", "암환자", "시력회복", "실명", "화상", "심장"]
  },
  housing_legal: {
    label: "주거비·임대차보호",
    youthLclsf: ["주거"],
    bokjiroThemes: ["주거", "법률"],
    strongKeywords: [
      "청년월세", "주거급여", "분리지급", "행복주택", "전세임대", "주거안정 월세대출",
      "전세보증금반환보증", "전세사기", "무료법률상담", "법률구조", "마을변호사", "백암장학관", "임대차", "전월세 계약"
    ],
    broadKeywords: ["월세", "보증금", "전세", "임차료", "주거안정", "법률상담"],
    excludeKeywords: ["안심홈세트", "집수리", "생활공구", "연료비", "전기요금", "가스요금", "지역난방", "에너지효율", "연탄"]
  },
  housing_living: {
    label: "1인가구 주거환경·에너지",
    youthLclsf: ["주거", "복지문화"],
    bokjiroThemes: ["주거", "에너지", "생활지원"],
    strongKeywords: [
      "긴급복지 연료비", "긴급복지 주거지원", "에너지효율개선", "전기요금 복지할인", "가스요금할인",
      "지역난방", "에너지 나눔", "주거환경개선", "전기안전봉사", "안심홈세트", "집수리", "생활공구", "걱정해결사업(주거비"
    ],
    broadKeywords: ["난방", "단열", "전기요금", "연료비", "창호", "보일러", "에너지바우처"],
    excludeKeywords: ["전세보증금반환보증", "장학", "면접정장", "먹거리", "반찬", "공유부엌", "건강검진", "법률상담"]
  },
  food_daily: {
    label: "식생활·일상생계",
    youthLclsf: ["복지문화"],
    bokjiroThemes: ["생활지원"],
    strongKeywords: [
      "농식품바우처", "양곡할인", "천원의 아침밥", "아침밥", "먹거리", "반찬",
      "푸드뱅크", "푸드마켓", "기부식품", "공유부엌", "생계급여(맞춤형 급여)", "대중교통비 환급", "모두의카드"
    ],
    broadKeywords: ["식생활", "식품", "식비", "양곡", "결식", "교통비 부담"],
    excludeKeywords: ["학자금대출", "전세", "면접정장", "건강검진", "직장인 든든한 점심밥", "장학"]
  },
  emergency_finance: {
    label: "긴급생계·학자금금융",
    youthLclsf: ["복지문화", "교육"],
    bokjiroThemes: ["서민금융", "생활지원", "안전·위기"],
    strongKeywords: [
      "긴급복지 생계지원", "햇살론youth", "햇살론유스", "신용회복지원", "신용･부채관리", "부채관리 컨설팅",
      "불법사금융예방대출", "서민금융진흥원 금융상품 알선", "소액생계비", "채무조정", "청년내일저축계좌", "위기가정지원사업", "리스타트 금융"
    ],
    broadKeywords: ["긴급복지", "생계지원", "서민금융", "과중채무", "생활비 대출"],
    excludeKeywords: ["건강검진", "면접정장", "집수리", "의료지원", "해산비", "장제비", "소상공인", "자영업", "햇살론119"]
  },
  academic_scholarship: {
    label: "장학·근로·학업",
    youthLclsf: ["교육"],
    bokjiroThemes: ["교육"],
    strongKeywords: [
      "국가장학금", "국가근로장학", "근로장학", "취업 후 상환 학자금대출", "일반 상환 학자금대출",
      "인문100년장학금", "예술체육 비전장학금", "희망사다리", "농촌출신대학생학자금융자", "학자금 대여금이자",
      "학자금대출 이자", "향토장학", "장학사업", "국내장학생", "원모장학", "사랑드림장학금"
    ],
    broadKeywords: ["장학금", "학자금", "등록금", "대학생"],
    excludeKeywords: ["면접정장", "건강검진", "푸드뱅크", "고교 취업연계", "고등학생에게 해외유학", "초중고", "초.중.고"]
  },
  career_special_care: {
    label: "취업준비·자립·가족돌봄",
    youthLclsf: ["일자리", "복지문화"],
    bokjiroThemes: ["보호·돌봄", "일자리", "생활지원"],
    strongKeywords: [
      "면접정장", "취업날개", "희망옷장", "내일옷장", "자립준비청년", "자립수당", "자립정착금",
      "자립지원 전담기관", "자립역량강화사업", "위기청년(가족돌봄", "가족돌봄청년", "영케어러", "일상돌봄",
      "긴급돌봄", "국민취업지원제도", "자립지원 서비스"
    ],
    broadKeywords: ["보호종료", "가족돌봄", "구직촉진", "취업지원서비스"],
    excludeKeywords: ["천원의 아침밥", "에너지바우처", "심리상담 바우처", "노인", "출소"]
  }
};

// 대학생(만 19~24세 기숙사·자취생)에게 해당하지 않는 특수 대상·연령·직역 배제 규칙
const NON_STUDENT_TARGET_REGEX = new RegExp([
  "장애인|중증장애|발달장애|척수장애|시각장애|청각장애|장애아동|장애대학생",
  "임신|출산|산모|산후|난임|미혼모|미혼한부모|양육미혼모|해산급여|해산비|양육비\\s*선지급|보육료|영유아|어린이집",
  "한부모가족복지시설|한부모가족\\s*주거자금|한부모정서지원|한부모여성가장|모자가정|아버지교육|부모교육|예비부부|이혼상담|입양|가정위탁아동",
  "보훈|국가유공자|참전|제대군인|사할린|북한이탈|탈북|하나원|남북하나재단",
  "출소자|출소\\(예정\\)자|보호관찰|의사상자",
  "영농정착|영농창업|청년창업농|농업후계인력|축산업|축사\\s*시설|어업인|전업\\s*농업인|스마트팜|귀농|귀어|도서민\\s*여객선",
  "소상공인|개인사업자|영세\\s*자영업자|자영업\\s*컨설팅|햇살론119|노란우산공제|건설근로자|화물운송|여성기업",
  "내집마련\\s*디딤돌|공공분양|직장인\\s*든든한\\s*점심밥|청년내일채움공제|체불\\s*근로자|대지급금|생계유지곤란자\\s*병역감면",
  "기초연금|노인일자리|노인복지용구|노후준비서비스|장제급여|장제비지원|완전틀니",
  "소아암|백혈병소아암|백혈병어린이|환아|만\\s*10세까지|13~18세|초등학교\\s*1~6학년|중학교\\s*1학년\\s*~\\s*고등학교"
].join("|"));

const STUDENT_DIRECT_KEYWORDS = [
  "대학생", "대학교육", "재학생", "휴학생", "복학생", "학부", "기숙사", "장학관", "학자금", "국가장학", "근로장학",
  "천원의 아침밥", "청년월세", "청년 분리지급", "자립준비청년", "보호종료", "가족돌봄청년", "위기청년",
  "햇살론youth", "햇살론유스", "청소년상담1388", "면접정장", "취업날개"
];

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

function cleanText(value) {
  if (value == null) return "";
  return String(value)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .normalize("NFKC")
    .replace(/[\u2024\u2027\u30FB\uFF65]/g, "·")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, " ")
    .trim()
    .normalize("NFC");
}

function truncateSentence(text, maxLen = 145) {
  const cleaned = cleanText(text);
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen - 1).trimEnd() + "…";
}

function extractXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = block.match(re);
  return m ? cleanText(m[1]) : "";
}

function extractXmlBlocks(xml, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "gi");
  const out = [];
  let m;
  while ((m = re.exec(xml)) !== null) out.push(m[1]);
  return out;
}

function formatServiceKeyForQuery(rawKey) {
  return /%[0-9A-Fa-f]{2}/.test(rawKey) ? rawKey : encodeURIComponent(rawKey);
}

export function apiEndpoint(value, dataOnly = false) {
  const invalid = new CollectionError("허용되지 않은 API 주소입니다. HTTPS 호스트와 KOSAF_API_URL 설정을 확인하세요.");
  let url;
  try { url = new URL(value); } catch { throw invalid; }
  if (url.protocol !== "https:" || url.port || url.username || url.password || url.hash) throw invalid;
  if (DATA_HOSTS.has(url.hostname)) return url;
  if (!dataOnly && (url.href === PRIVATE_OAS_URL ||
      (url.hostname === "www.youthcenter.go.kr" && url.pathname === "/go/ythip/getPlcy"))) return url;
  throw invalid;
}

export async function fetchTextSafe(value, label) {
  const url = apiEndpoint(value);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "error",
      headers: { "Accept": "application/json, application/xml, text/xml, */*" },
      signal: AbortSignal.timeout(HTTP_TIMEOUT_MS)
    });
    if (!res.ok) throw new CollectionError("[" + label + "] HTTP " + res.status);
    return await res.text();
  } catch (err) {
    if (err instanceof CollectionError) throw err;
    throw new CollectionError("[" + label + "] 네트워크 요청 또는 응답 읽기 실패");
  }
}

function isEligibleForCollegeYouth(record) {
  const headerBlob = `${record.title} ${record.org || ""}`;
  const fullBlob = `${headerBlob} ${record.summary} ${record.detailText || ""} ${record.target} ${record.keywords || ""}`;

  // 대상특성(trgterIndvdlArray / 가구상황)이 장애인·보훈·임신출산·한부모·다문화전용으로만 묶인 사업 배제
  if (record.targetGroup) {
    const tg = record.targetGroup;
    if (/장애인|보훈|유공자|임신|출산|난임/.test(tg)) return false;
    if (/다문화|탈북/.test(tg) && !/저소득/.test(tg) && !/일반|누구나|청년|서민/.test(record.summary + " " + record.target)) return false;
    if (/한부모|조손/.test(tg) && !/가족돌봄|일상돌봄|청년월세|행복주택|생리용품/.test(record.title)) return false;
  }

  // 제목·소관부서에 비대학생 전용 키워드가 박힌 사업 배제 (단, 지자체 부서명 '노인장애인과'가 청년 사업을 겸하는 경우는 제목으로 판별)
  const titleCheckBlob = record.source === "복지로(지자체)" ? record.title : headerBlob;
  if (NON_STUDENT_TARGET_REGEX.test(titleCheckBlob)) {
    return false;
  }
  // 민간복지는 가구상황 태그가 비어 있는 경우가 많으므로 지원대상 원문도 검사하되, 대학생·청년·일반국민 명시 사업은 보존
  if (record.source.startsWith("민간복지")) {
    if (NON_STUDENT_TARGET_REGEX.test(record.target) && !/대학생|자립준비청년|보호종료|누구나/.test(record.target)) {
      return false;
    }
    if (/2인\s*이상\s*가구의\s*가장/.test(record.target)) return false;
  }
  if (/영농정착|축산업|축사\s*시설|스마트팜|기초연금|노인일자리|완전틀니/.test(fullBlob)) {
    return false;
  }

  // 초·중·고교생 전용 또는 대학원생 전용 배제 ("대학생" / "학부" / "전문대" 언급이 함께 있으면 허용)
  const mentionsUndergrad = /대학생|대학\(교\)|4년제\s*대학|전문대|학부|학점은행제/.test(fullBlob);
  if (!mentionsUndergrad) {
    if (/초중고|초·중·고|초\.중\.고|초등학생|중학생|고등학생|직업계고|고교\s*재학|고교생|고졸자\s*후속/.test(fullBlob)) {
      return false;
    }
    if (/대학원\s*석사|대학원생/.test(record.target)) {
      return false;
    }
  }

  // 예술인복지법 예술활동증명 필수 사업은 일반 대학생 대상이 아니므로 배제
  if (/예술활동증명/.test(fullBlob)) return false;

  // 생애주기 검사: 노년·영유아·임신출산 전용 제외, 아동·청소년 전용(1388·자립·대학생 언급 없는 경우) 제외
  if (record.lifeRaw) {
    const hasYouth = /청년|전체/.test(record.lifeRaw);
    if (!hasYouth) {
      if (/노년|영유아|임신|중장년/.test(record.lifeRaw)) return false;
      if (/아동|청소년/.test(record.lifeRaw) && !mentionsUndergrad && !/1388|자립|24세/.test(fullBlob)) {
        return false;
      }
    }
  }

  // 명시적 연령 제한 검사 (만 19~24세 구간과 교집합이 있어야 통과)
  if (record.ageLimited) {
    if (Number.isFinite(record.minAge) && record.minAge > 24) return false;
    if (Number.isFinite(record.maxAge) && record.maxAge > 0 && record.maxAge < 19) return false;
  }

  return true;
}

function scorePolicyForCategory(record, catId) {
  const rule = CATEGORY_RULES[catId];
  const blob = `${record.title} ${record.summary} ${record.detailText || ""} ${record.target} ${record.keywords || ""}`;

  if (rule.excludeKeywords.some(kw => record.title.includes(kw))) return -1;

  const strongHits = rule.strongKeywords.filter(kw => blob.includes(kw)).length;
  const broadHits = rule.broadKeywords.filter(kw => blob.includes(kw)).length;
  const themeHit =
    (record.lclsf && rule.youthLclsf.some(v => record.lclsf.includes(v))) ||
    (record.themes && rule.bokjiroThemes.some(v => record.themes.includes(v)));

  if (strongHits === 0 && !(broadHits >= 2 && themeHit)) return -1;

  let score = strongHits * 35 + broadHits * 12 + (themeHit ? 15 : 0);

  if (STUDENT_DIRECT_KEYWORDS.some(kw => blob.includes(kw)) || record.schoolCd === "0049005") {
    score += 25;
  }
  if (record.source === "복지로(중앙부처)") score += 10;
  if (record.isNational) score += 18;
  else if (/면접정장|취업날개|희망옷장|내일옷장|밑반찬|전세사기/.test(record.title)) score += 26;
  else score -= 18;

  // 신청방법 필드가 깨진 전화번호 조각인 경우 감점
  if (record.howToApply && record.howToApply.length < 12 && /\)$/.test(record.howToApply)) {
    score -= 40;
  }

  // 전국 일반 대학생 보편 적용 여부 (특정 시·도 출생/거주 한정 민간 장학금은 후순위)
  if (/포항|광양|울산|인천지역|경남도민/.test(record.target + " " + record.title)) {
    score -= 22;
  }

  if (record.link && record.howToApply && record.period) {
    score += 10;
  }
  return score;
}

function normalizeYouthCenterItems(jsonPayload) {
  const list =
    jsonPayload?.result?.youthPolicyList ||
    jsonPayload?.youthPolicyList ||
    jsonPayload?.empsInfo ||
    [];
  if (!Array.isArray(list)) {
    throw new CollectionError("[온통청년] youthPolicyList 배열을 찾을 수 없습니다.");
  }

  return list.map(item => {
    const id = cleanText(item.plcyNo || item.bizId);
    const title = cleanText(item.plcyNm || item.polyBizSjnm);
    const expln = cleanText(item.plcyExplnCn || item.polyItcnCn);
    const sprt = cleanText(item.plcySprtCn || item.sporCn);
    const minAge = Number.parseInt(item.sprtTrgtMinAge || "0", 10) || 0;
    const maxAge = Number.parseInt(item.sprtTrgtMaxAge || "0", 10) || 0;
    const ageLimited = cleanText(item.sprtTrgtAgeLmtYn) === "Y" || minAge > 0 || maxAge > 0;
    const zipCd = cleanText(item.zipCd);
    const inst = cleanText(item.sprvsnInstCdNm || item.operInstCdNm || "온통청년 등록기관");

    let targetText = ageLimited && (minAge || maxAge)
      ? `만 ${minAge || 19}~${maxAge || 34}세 청년`
      : "청년·대학생 (세부 요건 공고 참조)";
    if (cleanText(item.schoolCd) === "0049005") targetText += " · 대학 재학생/휴학생";
    if (inst) targetText += ` (${inst})`;

    const rawLink = cleanText(item.aplyUrlAddr || item.rqutUrla);
    const link = /^https?:\/\//i.test(rawLink)
      ? rawLink
      : "https://www.youthcenter.go.kr/youthPolicy/ythPlcyTotalSearch";

    return {
      id: `yc:${id}`,
      rawId: id,
      source: "온통청년",
      org: inst,
      title,
      summary: truncateSentence(sprt || expln, 145),
      detailText: expln,
      target: truncateSentence(targetText, 125),
      howToApply: truncateSentence(
        cleanText(item.aplyMthdCn || item.rqutProcCn) ||
        "온통청년 상세 공고에서 자격 확인 후 온라인·관할 기관 신청",
        135
      ),
      link,
      period: truncateSentence(cleanText(item.aplyYmd || item.rqutPrdCn) || "상시 또는 공고별 상이", 80),
      lclsf: cleanText(item.lclsfNm),
      keywords: cleanText(item.plcyKywdNm),
      schoolCd: cleanText(item.schoolCd),
      targetGroup: "",
      minAge,
      maxAge,
      ageLimited,
      isNational: !zipCd || zipCd.split(",").length > 5
    };
  }).filter(r => r.rawId && r.title);
}

function parseBokjiroListXml(xml, sourceLabel = "복지로(중앙부처)", isLocal = false) {
  const errCode = extractXmlTag(xml, "returnReasonCode") || extractXmlTag(xml, "errMsg");
  if (errCode && !/<servList>/i.test(xml)) {
    throw new CollectionError(`[${sourceLabel} XML] 게이트웨이 오류`);
  }
  const resultCode = extractXmlTag(xml, "resultCode");
  if (resultCode && resultCode !== "0" && resultCode !== "00" && !/<servList>/i.test(xml)) {
    throw new CollectionError(`[${sourceLabel} XML] 응답 오류`);
  }

  const blocks = [
    ...extractXmlBlocks(xml, "servList"),
    ...extractXmlBlocks(xml, "item")
  ];
  return blocks.map(b => {
    const servId = extractXmlTag(b, "servId");
    const rawTitle = extractXmlTag(b, "servNm");
    const ctpv = extractXmlTag(b, "ctpvNm");
    const sgg = extractXmlTag(b, "sggNm");
    const regionPrefix = isLocal && ctpv ? `[지자체 예시 · ${[ctpv, sgg].filter(Boolean).join(" ")}] ` : "";
    const title = regionPrefix + rawTitle;
    const ministry = extractXmlTag(b, "jurMnofNm") || extractXmlTag(b, "bizChrDeptNm");
    const dept = extractXmlTag(b, "jurOrgNm");
    const org = [ministry, dept].filter(Boolean).join(" ");
    const summary = extractXmlTag(b, "servDgst");
    const link = extractXmlTag(b, "servDtlLink") || "https://www.bokjiro.go.kr";
    const lifeRaw = extractXmlTag(b, "lifeArray") || extractXmlTag(b, "lifeNmArray");
    const themes = extractXmlTag(b, "intrsThemaArray") || extractXmlTag(b, "intrsThemaNmArray");
    const targetGroup = extractXmlTag(b, "trgterIndvdlArray") || extractXmlTag(b, "trgterIndvdlNmArray");
    const cycle = extractXmlTag(b, "sprtCycNm");
    const onap = extractXmlTag(b, "onapPsbltYn");
    const aplyMtdNm = extractXmlTag(b, "aplyMtdNm");
    const contact = extractXmlTag(b, "rprsCtadr");

    let howToApply = isLocal
      ? `${[ctpv, sgg].filter(Boolean).join(" ")} 청년포털·행정복지센터(${aplyMtdNm || "온라인·방문"}) 또는 복지로 상세 안내 확인`
      : `복지로${onap === "Y" ? " 온라인 신청 가능" : ""} 또는 거주지 읍·면·동 행정복지센터 문의${contact ? ` (대표문의: ${contact})` : ""}`;

    return {
      id: isLocal ? `lg:${servId}` : `wf:${servId}`,
      rawId: servId,
      source: sourceLabel,
      org,
      ministry,
      title,
      summary: truncateSentence(summary, 145),
      detailText: summary,
      target: truncateSentence(
        ministry ? `[${ministry}] ${lifeRaw || "전 연령·청년 위기가구"}${targetGroup ? ` (${targetGroup})` : ""}` : (lifeRaw || "청년·위기가구"),
        130
      ),
      howToApply: truncateSentence(howToApply, 135),
      link: /^https?:\/\//i.test(link) ? link : "https://www.bokjiro.go.kr",
      period: cycle ? `지원주기: ${cycle}` : "상시 또는 공고 기준",
      lifeRaw,
      themes,
      targetGroup,
      ageLimited: false,
      minAge: 0,
      maxAge: 0,
      isNational: !isLocal,
      rawTitle,
      ctpv,
      sgg,
      dept: extractXmlTag(b, "bizChrDeptNm")
    };
  }).filter(r => r.rawId && r.title);
}

// Every requested slot must yield a usable, distinct service before advancing.
export function readRegionalPage(xml, page, byId, expectedTotal) {
  const total = Number(extractXmlTag(xml, "totalCount"));
  const pageNo = extractXmlTag(xml, "pageNo");
  const code = extractXmlTag(xml, "resultCode");
  const invalid = new CollectionError(`[지역별] ${page}쪽 응답 또는 총건수가 불완전합니다.`);
  if (!Number.isSafeInteger(total) || total <= 0 || (expectedTotal !== undefined && total !== expectedTotal)
      || (pageNo && Number(pageNo) !== page) || (code && !/^0+$/.test(code))
      || extractXmlTag(xml, "errMsg") || extractXmlTag(xml, "returnReasonCode")) throw invalid;
  const rows = parseBokjiroListXml(xml, "복지로(지자체)", true);
  if (rows.length !== Math.min(100, total - byId.size) || !rows.length) throw invalid;
  for (const row of rows) {
    if (!row.rawTitle || !row.ctpv || byId.has(row.id)) throw invalid;
    byId.set(row.id, row);
  }
  return total;
}

function applyBokjiroDetailXml(record, detailXml) {
  const tgtr = extractXmlTag(detailXml, "tgtrDtlCn") || extractXmlTag(detailXml, "slctCritCn");
  const aplyDirect = extractXmlTag(detailXml, "aplyMtdCn");
  const applBlocks = extractXmlBlocks(detailXml, "applmetList");
  const applTexts = applBlocks
    .map(b => {
      const nm = extractXmlTag(b, "servSeDetailNm");
      const lk = extractXmlTag(b, "servSeDetailLink");
      if (!nm) return "";
      return /^https?:\/\//i.test(lk) ? `${nm} (${lk})` : nm;
    })
    .filter(Boolean);
  const alw = extractXmlTag(detailXml, "alwServCn") || extractXmlTag(detailXml, "wlfareInfoOutlCn");
  const contact = extractXmlTag(detailXml, "rprsCtadr");
  const link = extractXmlTag(detailXml, "servDtlLink");

  if (tgtr) {
    const prefix = record.ministry ? `[${record.ministry}] ` : "";
    record.target = truncateSentence(prefix + tgtr, 130);
    record.detailText = `${record.detailText || ""} ${tgtr} ${alw}`;
  }
  if (aplyDirect) {
    record.howToApply = truncateSentence(aplyDirect, 135);
  } else {
    // <applmetList> 내 '신청기관연락처목록' 등 내부 첨부표 명칭은 제외하고 실제 신청 안내 문구만 반영
    const meaningfulAppl = applTexts.filter(t => !/연락처목록|서식목록|근거법령/.test(t));
    if (meaningfulAppl.length > 0) {
      const suffix = contact ? ` · 문의 ${contact}` : "";
      record.howToApply = truncateSentence(meaningfulAppl.join(" / ") + suffix, 135);
    } else if (contact && !record.howToApply.includes(contact)) {
      record.howToApply = truncateSentence(`${record.howToApply} (문의: ${contact})`, 135);
    }
  }
  if (!record.summary && alw) record.summary = truncateSentence(alw, 145);
  if (/^https?:\/\//i.test(link)) record.link = link;
}

function extractUrlFromText(text) {
  const str = String(text || "");
  const full = str.match(/https?:\/\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]+/);
  const bare = !full && str.match(/\b((?:www\.|[A-Za-z0-9-]+\.)+(?:go\.kr|or\.kr)(?:\/[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]*)?)/i);
  const candidate = full
    ? full[0].replace(/\/?-+$|[.,;)'"-\s]+$/g, "")
    : (bare && !/@/.test(str.slice(Math.max(0, bare.index - 2), bare.index + bare[0].length + 2))
        ? "https://" + bare[1].replace(/\/?-+$|[.,;)'"-\s]+$/g, "")
        : "");
  if (!candidate) return "";
  // 공공기관(.go.kr) 및 검증된 공적 유관기관 도메인은 직접 연결(HTTPS 승격), 노후 민간 서브도메인(타임아웃 위험)은 복지로 안내로 폴백
  if (/^https?:\/\/([A-Za-z0-9-]+\.)*(go\.kr|kohi\.or\.kr|klac\.or\.kr|ccrs\.or\.kr|kinfa\.or\.kr|nhis\.or\.kr|e-gen\.or\.kr)(\/|$)/i.test(candidate)) {
    return candidate.replace(/^http:\/\//i, "https://");
  }
  return "";
}

function normalizePrivateWelfareItems(rows) {
  return rows.map((row, idx) => {
    const org = cleanText(row["기관명"]);
    const rawName = cleanText(row["사업명"]);
    if (!org && !rawName) return null;
    const isSamplePrefix = rawName.startsWith("[샘플");
    const title = isSamplePrefix || !org || rawName.includes(org)
      ? rawName
      : `${org} · ${rawName}`;

    const purpose = cleanText(row["사업목적"]);
    const content = cleanText(row["지원내용"]);
    const targetRaw = cleanText(row["지원대상"]);
    const applyRaw = cleanText(row["신청방법"]);
    const etcRaw = cleanText(row["기타"]);
    const startDate = cleanText(row["사업시작일"]);
    const endDate = cleanText(row["사업종료일"]);
    const lifeRaw = cleanText(row["생애주기"]);
    const targetGroup = cleanText(row["가구상황"]);
    const themes = cleanText(row["관심주제"]);

    const extractedUrl = extractUrlFromText(applyRaw) || extractUrlFromText(etcRaw);
    const link = extractedUrl || SEARCH_URL;

    let period = "기관별 공고 확인";
    if (endDate && !endDate.startsWith("2099") && !endDate.startsWith("9999")) {
      period = startDate ? `${startDate} ~ ${endDate}` : `~ ${endDate}`;
    } else if (/매년\s*[0-9~월\s]+/.test(applyRaw)) {
      period = `${applyRaw.match(/매년\s*[0-9~월\s]+/)[0].trim()} 공고`;
    } else if (startDate) {
      period = "연중·상시 운영 (기관별 모집 공고 확인)";
    }

    return {
      id: `pv:${idx + 1}`,
      rawId: String(idx + 1),
      source: "민간복지(사회보장정보원)",
      org,
      title,
      summary: truncateSentence(content || purpose || rawName, 145),
      detailText: `${purpose} ${content}`,
      target: truncateSentence(targetRaw ? `[${org}] ${targetRaw}` : `${org} 지원 대상 청년·대학생`, 130),
      howToApply: truncateSentence(applyRaw || `${org} 홈페이지 또는 복지로 민간복지 안내 확인`, 135),
      link,
      period: truncateSentence(period, 80),
      lifeRaw,
      themes,
      targetGroup,
      ageLimited: false,
      minAge: 0,
      maxAge: 0,
      isNational: true
    };
  }).filter(Boolean);
}

async function resolveLatestPrivateEndpointPath() {
  try {
    const raw = await fetchTextSafe(PRIVATE_OAS_URL, "민간복지:OAS");
    const oas = JSON.parse(raw);
    const candidates = Object.entries(oas?.paths || {})
      .map(([p, meta]) => ({ path: p, summary: meta?.get?.summary || "" }))
      .filter(x => /^\/15116392\/v1\/uddi:[a-f0-9-]+$/i.test(x.path));
    if (candidates.length > 0) {
      candidates.sort((a, b) => a.summary.localeCompare(b.summary));
      return candidates.at(-1).path;
    }
  } catch {
    // OAS 메타 조회 일시 실패 시 검증된 최신(20261130) 경로 사용
  }
  return PRIVATE_FALLBACK_PATH;
}

async function collectFromFixtures() {
  const ycRaw = JSON.parse(fs.readFileSync(path.join(FIXTURE_DIR, "youthcenter_getPlcy_sample.json"), "utf8"));
  const wfListXml = fs.readFileSync(path.join(FIXTURE_DIR, "bokjiro_national_list_sample.xml"), "utf8");
  const wfDetailXml = fs.readFileSync(path.join(FIXTURE_DIR, "bokjiro_national_detail_sample.xml"), "utf8");
  const pvRaw = JSON.parse(fs.readFileSync(path.join(FIXTURE_DIR, "private_welfare_sample.json"), "utf8"));

  const youthItems = normalizeYouthCenterItems(ycRaw);
  const centralItems = parseBokjiroListXml(wfListXml, "복지로(중앙부처)", false);
  const privateItems = normalizePrivateWelfareItems(pvRaw.data || []);

  const detailById = new Map();
  for (const block of extractXmlBlocks(wfDetailXml, "wantedDtl")) {
    const sid = extractXmlTag(block, "servId");
    if (sid) detailById.set(sid, block);
  }
  for (const rec of centralItems) {
    const dXml = detailById.get(rec.rawId);
    if (dXml) applyBokjiroDetailXml(rec, dXml);
  }

  return {
    youthItems,
    centralItems,
    privateItems,
    localItems: [],
    regionalItems: [],
    kosafItems: [],
    rawTotals: {
      centralFetched: centralItems.length,
      privateFetched: privateItems.length,
      localFetched: 0,
      youthFetched: youthItems.length,
      kosafFetched: 0
    },
    apiCalls: { central: 0, private: 0, local: 0, youthcenter: 0, kosaf: 0 }
  };
}

async function collectFromLiveApis({ youthKey, dataGoKrKey, kosafUrl }) {
  // Reject a misconfigured optional source before consuming any API quota.
  const kosaf = kosafUrl ? apiEndpoint(kosafUrl, true) : null;
  let centralCalls = 0;
  let privateCalls = 0;
  let localCalls = 0;
  let youthCalls = 0;
  let kosafCalls = 0;

  const svcKeyParam = formatServiceKeyForQuery(dataGoKrKey);

  // 1. 중앙부처 복지서비스 목록 (XML, srchKeyCode=003 필수!)
  const centralById = new Map();
  const centralQueries = [
    { lifeArray: "004", srchKeyCode: "003", numOfRows: "100", pageNo: "1" },
    { lifeArray: "004", srchKeyCode: "003", numOfRows: "100", pageNo: "2" },
    { srchKeyCode: "003", searchWrd: "긴급복지", numOfRows: "30", pageNo: "1" },
    { srchKeyCode: "003", searchWrd: "주거급여", numOfRows: "30", pageNo: "1" },
    { srchKeyCode: "003", searchWrd: "국가장학금", numOfRows: "20", pageNo: "1" }
  ];

  for (const q of centralQueries) {
    if (centralCalls >= MAX_CENTRAL_CALLS) break;
    if (centralCalls > 0) await sleep(CENTRAL_DELAY_MS);
    const qs = new URLSearchParams({ callTp: "L", ...q });
    const url =
      `https://apis.data.go.kr/B554287/NationalWelfareInformationsV001/NationalWelfarelistV001` +
      `?serviceKey=${svcKeyParam}&${qs.toString()}`;
    const xml = await fetchTextSafe(url, "중앙부처복지:목록");
    centralCalls++;
    for (const item of parseBokjiroListXml(xml, "복지로(중앙부처)", false)) {
      centralById.set(item.id, item);
    }
  }

  // 2. 민간복지서비스정보 (odcloud 15116392/v1 JSON — 2페이지 전수 수집)
  const latestPrivPath = await resolveLatestPrivateEndpointPath();
  const privRows = [];
  for (let page = 1; page <= 4; page++) {
    const url =
      `https://api.odcloud.kr/api${latestPrivPath}` +
      `?page=${page}&perPage=200&returnType=JSON&serviceKey=${svcKeyParam}`;
    const raw = await fetchTextSafe(url, `민간복지:p${page}`);
    privateCalls++;
    const parsed = JSON.parse(raw);
    const rows = parsed?.data || [];
    privRows.push(...rows);
    if (rows.length < 200) break;
  }
  const privateItems = normalizePrivateWelfareItems(privRows);

  // 3. 지자체복지서비스 특화 소량 보강 (면접정장·전세사기·1인가구 밑반찬 — 3회 호출, 1000건/일 한도 내)
  const localById = new Map();
  for (const kw of ["면접정장", "전세사기", "밑반찬"]) {
    const qs = new URLSearchParams({
      pageNo: "1",
      numOfRows: "10",
      lifeArray: "004",
      srchKeyCode: "003",
      searchWrd: kw
    });
    const url =
      `https://apis.data.go.kr/B554287/LocalGovernmentWelfareInformations/LcgvWelfarelist` +
      `?serviceKey=${svcKeyParam}&${qs.toString()}`;
    const xml = await fetchTextSafe(url, `지자체복지:${kw}`);
    localCalls++;
    // 키워드당 대표 1~2건만 후보에 넣어 특정 지자체 도배 방지
    const parsedLocal = parseBokjiroListXml(xml, "복지로(지자체)", true).slice(0, 2);
    for (const item of parsedLocal) localById.set(item.id, item);
  }

  // 3-b. 지역별 복지: 지자체복지서비스 청년(lifeArray=004) 전수 수집 (페이지당 최대 100건, 약 13회)
  const regionalById = new Map();
  let regionalTotal;
  for (let page = 1; page <= 30; page++) {
    const qs = new URLSearchParams({
      pageNo: String(page),
      numOfRows: "100",
      lifeArray: "004",
      srchKeyCode: "003"
    });
    const url =
      `https://apis.data.go.kr/B554287/LocalGovernmentWelfareInformations/LcgvWelfarelist` +
      `?serviceKey=${svcKeyParam}&${qs.toString()}`;
    const xml = await fetchTextSafe(url, `지자체복지:전수:p${page}`);
    localCalls++;
    regionalTotal = readRegionalPage(xml, page, regionalById, regionalTotal);
    if (regionalById.size === regionalTotal) break;
    await sleep(CENTRAL_DELAY_MS);
  }
  if (regionalById.size !== regionalTotal) throw new CollectionError("[지역별] 페이지 한도 내 전수 수집 미완료");
  console.log(`[지역별] 지자체 청년 복지 ${regionalById.size}건 수집`);

  // 4. 온통청년 청년정책 (선택: YOUTHCENTER_API_KEY가 있을 때만 호출)
  const youthById = new Map();
  if (youthKey) {
    for (const lclsf of ["주거", "복지문화", "교육", "일자리"]) {
      for (let page = 1; page <= 4; page++) {
        const qs = new URLSearchParams({
          apiKeyNm: youthKey,
          rtnType: "json",
          pageType: "1",
          pageNum: String(page),
          pageSize: "100",
          lclsfNm: lclsf
        });
        const url = `https://www.youthcenter.go.kr/go/ythip/getPlcy?${qs.toString()}`;
        const rawText = await fetchTextSafe(url, `온통청년:${lclsf}:p${page}`);
        youthCalls++;
        const parsed = JSON.parse(rawText);
        const batch = normalizeYouthCenterItems(parsed);
        for (const item of batch) youthById.set(item.id, item);
        if (batch.length < 100) break;
      }
    }
  } else {
    console.warn("[fetch_kr_welfare] 경고: YOUTHCENTER_API_KEY 미설정 — 온통청년 소스는 건너뛰고 공공데이터포털 실데이터로 구성합니다.");
  }

  // 5. 중앙부처 상위 후보만 상세조회(NationalWelfaredetailedV001) 호출해 신청방법·선정대상 보강
  const preSelectedCentralIds = new Set();
  const eligibleCentral = [...centralById.values()].filter(isEligibleForCollegeYouth);
  for (const catId of Object.keys(CATEGORY_RULES)) {
    const ranked = eligibleCentral
      .map(r => ({ r, s: scorePolicyForCategory(r, catId) }))
      .filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 2);
    for (const { r } of ranked) preSelectedCentralIds.add(r.id);
  }

  let detailSkipped429 = 0;
  for (const id of preSelectedCentralIds) {
    if (centralCalls >= MAX_CENTRAL_CALLS) break;
    const rec = centralById.get(id);
    if (!rec) continue;
    await sleep(CENTRAL_DELAY_MS);
    const url =
      `https://apis.data.go.kr/B554287/NationalWelfareInformationsV001/NationalWelfaredetailedV001` +
      `?serviceKey=${svcKeyParam}&callTp=D&servId=${encodeURIComponent(rec.rawId)}`;
    try {
      const detailXml = await fetchTextSafe(url, "중앙부처복지:상세");
      centralCalls++;
      applyBokjiroDetailXml(rec, detailXml);
    } catch (err) {
      if (err instanceof CollectionError && err.message.endsWith("HTTP 429")) {
        detailSkipped429++;
        console.warn("[fetch_kr_welfare] 경고: 상세조회 HTTP 429 한도 도달 — 목록 요약·링크 메타데이터로 유지합니다.");
        break;
      }
      throw err;
    }
  }

  // 6. (선택) 한국장학재단 학자금지원정보 URL이 지정된 경우 보강
  const kosafItems = [];
  if (kosaf) {
    kosaf.searchParams.set("serviceKey", decodeURIComponent(svcKeyParam));
    kosaf.searchParams.set("page", "1");
    kosaf.searchParams.set("perPage", "100");
    kosaf.searchParams.set("returnType", "JSON");
    const raw = await fetchTextSafe(kosaf, "한국장학재단");
    kosafCalls++;
    const parsed = JSON.parse(raw);
    for (const [idx, row] of (parsed?.data || []).entries()) {
      const title = cleanText(row["상품명"] || row["장학금명"]);
      const org = cleanText(row["운영기관명"]);
      if (!title) continue;
      kosafItems.push({
        id: `ks:${idx + 1}`,
        rawId: String(idx + 1),
        source: "한국장학재단",
        org,
        title: org && !title.includes(org) ? `${org} · ${title}` : title,
        summary: truncateSentence(cleanText(row["지원내역"] || row["지원금액"] || row["상품구분"] || "대학생 학자금·장학 지원"), 145),
        target: truncateSentence(cleanText(row["신청대상"] || row["대학구분"] || "대학생"), 125),
        howToApply: "한국장학재단 또는 운영기관 홈페이지 공고 확인 후 신청",
        link: "https://www.kosaf.go.kr",
        period: truncateSentence(cleanText(row["신청기간"] || "학기별 공고"), 80),
        themes: "교육",
        targetGroup: "",
        ageLimited: false,
        minAge: 0,
        maxAge: 0,
        isNational: true
      });
    }
  }

  return {
    youthItems: [...youthById.values()],
    centralItems: [...centralById.values()],
    privateItems,
    localItems: [...localById.values()],
    regionalItems: [...regionalById.values()],
    kosafItems,
    rawTotals: {
      centralFetched: centralById.size,
      privateFetched: privateItems.length,
      localFetched: localById.size,
      youthFetched: youthById.size,
      kosafFetched: kosafItems.length
    },
    apiCalls: {
      central: centralCalls,
      private: privateCalls,
      local: localCalls,
      youthcenter: youthCalls,
      kosaf: kosafCalls
    }
  };
}

function formatKstTimestamp() {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t)?.value || "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}+09:00`;
}


// 지자체 청년 사업용 보조 분류기 (중앙부처 규칙은 지자체 사업명에 너무 엄격해 매칭률이 낮음)
const REGIONAL_KEYWORDS = [
  ["mental_crisis", /마음|심리|정신건강|상담|고립|은둔|우울/],
  ["housing_legal", /월세|전세|임차|임대|보증금|주택|주거비|이사비|중개보수|부동산|법률/],
  ["academic_scholarship", /장학|학자금|등록금|대학생|학업|교육비|아르바이트|대학/],
  ["career_special_care", /취업|일자리|구직|면접|창업|자격증|인턴|직무|자립|돌봄|어학|정장|구직|일경험/],
  ["emergency_finance", /대출|이자|금융|신용|채무|통장|자산|저축|적금|생계|긴급/],
  ["health_medical", /의료|건강|진료|검진|치과|병원|생리/],
  ["housing_living", /1인가구|에너지|난방|전기|가스|안심|방범|주거환경|이사/],
  ["food_daily", /식|반찬|밥|교통|문화|여가|체육|생활|바우처|패스/]
];
const REGIONAL_YOUTH = /청년|대학|학생|1인가구|자립|사회초년/;
const REGIONAL_NON_STUDENT = /노숙|어르신|노인|장애|출산|산모|임산부|영유아|아동|보훈|유공자|농업인|어업인|신혼|다자녀|한부모/;
function classifyRegional(rec) {
  const name = rec.rawTitle || rec.title;
  const blob = `${name} ${rec.summary || ""}`;
  if (!REGIONAL_YOUTH.test(blob) || REGIONAL_NON_STUDENT.test(name)) return null;
  for (const [catId, re] of REGIONAL_KEYWORDS) {
    if (re.test(name)) return { catId, score: REGIONAL_YOUTH.test(name) ? 3 : 2 };
  }
  for (const [catId, re] of REGIONAL_KEYWORDS) {
    if (re.test(rec.summary || "")) return { catId, score: 1 };
  }
  return null;
}

function buildNormalizedCatalog(collected, isSample) {
  const allItems = [
    ...collected.centralItems,
    ...collected.privateItems,
    ...collected.localItems,
    ...collected.youthItems,
    ...collected.kosafItems
  ];
  const pool = allItems.filter(isEligibleForCollegeYouth);
  if (pool.length === 0) {
    throw new CollectionError("필터링 후 남은 청년·대학생 복지 데이터가 0건입니다.");
  }

  const categories = {};
  for (const catId of Object.keys(CATEGORY_RULES)) {
    const seenTitles = new Set();
    const scored = [];
    for (const rec of pool) {
      const score = scorePolicyForCategory(rec, catId);
      if (score <= 0) continue;
      const normTitle = rec.title.replace(/\[샘플\]|\[지자체 예시[^\]]*\]|\s+/g, "").toLowerCase();
      if (seenTitles.has(normTitle)) continue;
      seenTitles.add(normTitle);
      scored.push({ rec, score });
    }
    scored.sort((a, b) => b.score - a.score || a.rec.id.localeCompare(b.rec.id));
    const picked = scored.slice(0, MAX_PER_CATEGORY).map(({ rec }) => ({
      id: rec.id,
      source: rec.source,
      title: rec.title,
      summary: rec.summary,
      target: rec.target,
      howToApply: rec.howToApply,
      link: welfareLink(rec.link),
      period: rec.period
    }));
    if (picked.length < MIN_PER_CATEGORY) {
      throw new CollectionError(`[카테고리 부족] ${catId}: ${picked.length}건 (최소 ${MIN_PER_CATEGORY}건 필요)`);
    }
    categories[catId] = picked;
  }

  // 지역별 묶음: 시도 → (시군구 | "_all") → 카테고리 점수 상위 항목
  const PER_REGION_CATEGORY = 4;
  const PER_REGION_TOTAL = 12;
  const regionalPool = (collected.regionalItems || []).filter(isEligibleForCollegeYouth);
  const buckets = new Map(); // "시도\u0000시군구" → [{ rec, catId, score }]
  for (const rec of regionalPool) {
    if (!rec.ctpv || REGIONAL_NON_STUDENT.test(rec.rawTitle || rec.title)) continue;
    let best = null;
    for (const catId of Object.keys(CATEGORY_RULES)) {
      const score = scorePolicyForCategory({ ...rec, title: rec.rawTitle || rec.title }, catId);
      if (score > 0 && (!best || score > best.score)) best = { catId, score };
    }
    if (best) best.score += 10; // 엄격 규칙 통과 항목 우선
    else best = classifyRegional(rec);
    if (!best) continue; // 대학생 생활 카테고리와 무관한 사업은 제외
    const key = `${rec.ctpv}\u0000${rec.sgg || "_all"}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push({ rec, ...best });
  }
  const local = Object.create(null);
  for (const [key, list] of buckets) {
    const [ctpv, sgg] = key.split("\u0000");
    list.sort((a, b) => b.score - a.score || a.rec.id.localeCompare(b.rec.id));
    const perCat = {};
    const picked = [];
    for (const { rec, catId } of list) {
      if ((perCat[catId] = (perCat[catId] || 0) + 1) > PER_REGION_CATEGORY) continue;
      picked.push({
        id: rec.id,
        source: rec.source,
        title: rec.rawTitle || rec.title,
        summary: truncateSentence(rec.summary || "", 120),
        target: rec.target,
        howToApply: rec.howToApply,
        link: welfareLink(rec.link),
        category: catId,
        dept: rec.dept || ""
      });
      if (picked.length >= PER_REGION_TOTAL) break;
    }
    (local[ctpv] ||= Object.create(null))[sgg] = picked;
  }
  console.log(`[지역별] 원본 ${(collected.regionalItems||[]).length} → 대학생 적합 ${regionalPool.length} → 카테고리 매칭 ${[...buckets.values()].reduce((n,l)=>n+l.length,0)}`);
  const regions = Object.keys(local).sort((a, b) => a.localeCompare(b, "ko")).map(ctpv => ({
    ctpv,
    sggs: Object.keys(local[ctpv]).filter(s => s !== "_all").sort((a, b) => a.localeCompare(b, "ko"))
  }));

  const nowKst = formatKstTimestamp();
  const sources = [
    {
      name: "한국사회보장정보원_중앙부처복지서비스 Open API",
      attribution: "출처: 한국사회보장정보원(복지로, bokjiro.go.kr) · 공공데이터포털(data.go.kr), 공공데이터 이용허락범위 제한 없음",
      url: "https://www.bokjiro.go.kr"
    },
    {
      name: "한국사회보장정보원_민간복지서비스정보 Open API (15116392)",
      attribution: "출처: 한국사회보장정보원(복지로, bokjiro.go.kr) · 공공데이터포털(data.go.kr), 공공데이터 출처표시 기준",
      url: "https://www.data.go.kr/data/15116392/fileData.do"
    }
  ];
  if (collected.localItems.length > 0 || regions.length > 0) {
    sources.push({
      name: "한국사회보장정보원_지자체복지서비스 Open API",
      attribution: "출처: 한국사회보장정보원(복지로, bokjiro.go.kr) · 공공데이터포털(data.go.kr), 공공데이터 이용허락범위 제한 없음",
      url: "https://www.bokjiro.go.kr"
    });
  }
  if (collected.youthItems.length > 0 || isSample) {
    sources.push({
      name: "국무조정실·한국고용정보원 온통청년 청년정책 Open API",
      attribution: "출처: 국무조정실·한국고용정보원 온통청년(youthcenter.go.kr)",
      url: "https://www.youthcenter.go.kr"
    });
  }
  if (collected.kosafItems.length > 0) {
    sources.push({
      name: "한국장학재단 학자금지원정보 Open API (15028252)",
      attribution: "출처: 한국장학재단(kosaf.go.kr) · 공공데이터포털(data.go.kr)",
      url: "https://www.kosaf.go.kr"
    });
  }

  return {
    fetchedAt: isSample ? `SAMPLE — 실제 API 수집 전 (${nowKst.slice(0, 10)} · tools/fixtures 표본)` : nowKst,
    isSample,
    attributionNotice: "본 지원 제도 정보는 공공데이터포털(data.go.kr)을 통해 개방된 한국사회보장정보원(복지로) 중앙부처·민간·지자체 복지서비스 공공데이터를 대학생·청년 기준으로 정제하여 제공하며, 실제 신청 자격과 모집 기간은 각 기관 상세 링크에서 확인하시기 바랍니다.",
    sources,
    categories,
    regions,
    local
  };
}

function regionalCounts(payload) {
  const provinces = Object.values(payload.local ?? {});
  let services = 0;
  for (const group of provinces) {
    const lists = Object.values(group);
    if (!lists.length || lists.some(list => !Array.isArray(list) || !list.length || list.some(row => !row?.id))) {
      throw new CollectionError("[지역별] 비어 있거나 손상된 사업 목록입니다.");
    }
    for (const list of lists) services += list.length;
  }
  return { provinces: provinces.length, services };
}

export function validateLive(payload, previous) {
  if (payload.isSample !== false || !Number.isFinite(Date.parse(payload.fetchedAt)) ||
      /sample|예시|샘플/i.test(payload.fetchedAt)) {
    throw new CollectionError("배포에는 수집일이 있는 실데이터가 필요합니다.");
  }
  const names = Object.keys(CATEGORY_RULES);
  if (Object.keys(payload.categories ?? {}).length !== names.length ||
      names.some(k => !Array.isArray(payload.categories[k]) || payload.categories[k].length < MIN_PER_CATEGORY)) {
    throw new CollectionError("필수 복지 분류 또는 항목이 부족합니다.");
  }
  const current = regionalCounts(payload);
  if (!current.services || !Array.isArray(payload.regions) || payload.regions.length !== current.provinces ||
      new Set(payload.regions.map(r => r.ctpv)).size !== current.provinces ||
      payload.regions.some(r => !Object.hasOwn(payload.local, r.ctpv))) {
    throw new CollectionError("[지역별] 지역 자료가 비었거나 시도 목록과 일치하지 않습니다.");
  }
  if (previous && !previous.isSample) {
    const before = regionalCounts(previous);
    if (current.services < before.services * MIN_REGIONAL_RATIO ||
        current.provinces < before.provinces * MIN_REGIONAL_RATIO) {
      throw new CollectionError(`[지역별] 직전 대비 ${MIN_REGIONAL_RATIO * 100}% 미만 ` +
        `(사업 ${before.services} → ${current.services}, 시도 ${before.provinces} → ${current.provinces})`);
    }
  }
}

function checkSecrets(text, secrets) {
  if (/serviceKey=|apiKeyNm=/i.test(text)) throw new CollectionError("출력에 인증 매개변수가 포함되어 있습니다.");
  for (const key of secrets) {
    if (!key || key === "...") continue;
    const decoded = decodeURIComponent(formatServiceKeyForQuery(key));
    const forms = [key, decoded, encodeURIComponent(key), encodeURIComponent(decoded),
      new URLSearchParams({ k: key }).toString().slice(2)];
    if (forms.some(value => text.includes(value))) {
      throw new CollectionError("출력에 인증 정보가 포함되어 있습니다. 파일 생성을 중단합니다.");
    }
  }
}

function prototypeScript(payload) {
  const banner = `// 한국 복지 공공데이터 실수집 스냅샷 (fetchedAt: ${payload.fetchedAt})\n` +
    "// 출처: 한국사회보장정보원(복지로) · 공공데이터포털(data.go.kr) — 자동 생성 파일이므로 직접 편집하지 마세요.\n";
  return banner +
    "(function (root) {\n" +
    "  root.WELFARE_KR = " + JSON.stringify(payload, null, 2).replace(/\n/g, "\n  ") + ";\n" +
    "})(typeof window !== \"undefined\" ? window : globalThis);\n";
}

export function verifySnapshot(files = OUTPUTS) {
  const text = fs.readFileSync(files.json, "utf8");
  const payload = JSON.parse(text);
  validateLive(payload);
  checkSecrets(text, []);
  if (fs.readFileSync(files.js, "utf8").replace(/\r\n/g, "\n") !== prototypeScript(payload)) {
    throw new CollectionError("복지 JSON과 JS 전체 내용이 일치하지 않습니다.");
  }
}

export function publishSnapshot(payload, secrets, files = OUTPUTS) {
  const previous = fs.existsSync(files.json) ? fs.readFileSync(files.json) : null;
  validateLive(payload, previous && JSON.parse(previous.toString("utf8")));
  const jsonText = JSON.stringify(payload, null, 2) + "\n";
  checkSecrets(jsonText, secrets);
  const jsText = prototypeScript(payload);
  const tmpJson = `${files.json}.tmp.${process.pid}`;
  const tmpJs = `${files.js}.tmp.${process.pid}`;
  fs.mkdirSync(path.dirname(files.json), { recursive: true });
  fs.mkdirSync(path.dirname(files.js), { recursive: true });
  try {
    fs.writeFileSync(tmpJson, jsonText, "utf8");
    fs.writeFileSync(tmpJs, jsText, "utf8");
    fs.renameSync(tmpJson, files.json);
    try {
      fs.renameSync(tmpJs, files.js);
    } catch (err) {
      // The second rename failed. Restore the original JSON bytes, including its line endings.
      if (previous) {
        fs.writeFileSync(tmpJson, previous);
        fs.renameSync(tmpJson, files.json);
      } else {
        fs.unlinkSync(files.json);
      }
      throw err;
    }
  } finally {
    for (const f of [tmpJson, tmpJs]) fs.rmSync(f, { force: true });
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length && !["--dry-run", "--verify"].includes(args[0]))) {
    throw new CollectionError("사용법: node tools/fetch_kr_welfare.mjs [--dry-run | --verify]");
  }
  if (args[0] === "--verify") {
    verifySnapshot();
    console.log("Live welfare snapshot OK");
    return;
  }
  const sample = args[0] === "--dry-run";
  let collected;
  const secrets = [];
  if (sample) {
    collected = await collectFromFixtures();
  } else {
    loadDotEnv(path.join(ROOM_ROOT, ".env"));
    const dataGoKrKey = (process.env.DATA_GO_KR_API_KEY || "").trim();
    const youthKey = (process.env.YOUTHCENTER_API_KEY || "").trim();
    const kosafUrl = (process.env.KOSAF_API_URL || "").trim();
    if (!dataGoKrKey || dataGoKrKey === "...") {
      throw new CollectionError("DATA_GO_KR_API_KEY를 설정하거나 --dry-run으로 표본을 검증하세요.");
    }
    secrets.push(dataGoKrKey, youthKey);
    collected = await collectFromLiveApis({
      youthKey: youthKey === "..." ? "" : youthKey, dataGoKrKey, kosafUrl
    });
  }

  const catalog = buildNormalizedCatalog(collected, sample);
  if (!sample) publishSnapshot(catalog, secrets);
  console.log(JSON.stringify({
    mode: sample ? "dry-run (SAMPLE)" : "live",
    fetchedAt: catalog.fetchedAt,
    rawTotals: collected.rawTotals,
    apiCalls: collected.apiCalls,
    categoryCounts: Object.fromEntries(Object.entries(catalog.categories).map(([k, arr]) => [k, arr.length])),
    outputs: sample ? [] : Object.values(OUTPUTS).map(f => path.relative(ROOM_ROOT, f).replace(/\\/g, "/"))
  }, null, 2));
}

if (path.resolve(process.argv[1] ?? "") === __filename) {
  main().catch(err => {
    // Parser, network and filesystem exceptions can embed raw responses or URLs.
    const message = err instanceof CollectionError ? err.message : "응답 형식 또는 파일 읽기·쓰기 상태를 확인하세요.";
    console.error(`[fetch_kr_welfare] 실패: ${message}`);
    process.exitCode = 1;
  });
}
