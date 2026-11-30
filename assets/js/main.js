/* =========================================================
   SOLRICH Inc. — site script
   Language toggle (EN default / KR), header state, mobile
   nav, workspace view switching (tab bar + sidebar kept in
   step), and early-access form validation and confirmation.
   No external dependencies, no tracking.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- Korean dictionary ---------------- */
  var KO = {
    "a11y.skip": "본문으로 이동",

    "brand.sub": "Inc.",

    "nav.expertise": "전문 분야",
    "nav.platform": "플랫폼",
    "nav.insights": "인사이트",
    "nav.about": "회사 소개",
    "nav.access": "얼리 액세스",
    "nav.cta": "얼리 액세스",

    "hero.eyebrow": "부동산 인텔리전스 · 서울",
    "hero.sub": "AI 기반 부동산 인텔리전스 &amp; 어드바이저리",
    "hero.lede": "경매·공매, 단기임대, 포트폴리오 데이터를 하나의 어드바이저리 워크스페이스로 모읍니다. 자금을 투입하기 전에 가치와 수익률, 현금흐름을 한 화면에서 검토할 수 있습니다.",
    "hero.cta1": "얼리 액세스 신청",
    "hero.cta2": "플랫폼 살펴보기",
    "hero.f1t": "경매 · 공매",
    "hero.f1d": "가치평가와 입찰 상한",
    "hero.f2t": "단기임대",
    "hero.f2d": "수익률과 운영",
    "hero.f3t": "포트폴리오",
    "hero.f3d": "통합 현금흐름",

    "ex.label": "전문 분야",
    "ex.title": "세 가지 전문 영역, 하나의 기준",
    "ex.lede": "각 영역은 단독으로도 완결됩니다. 셋이 함께할 때 거래를 결정하는 질문에 답합니다. 얼마에 사야 하는가, 얼마를 벌 수 있는가, 매달 얼마가 남는가.",
    "ex.1.title": "AI 경매 · 공매 가치평가",
    "ex.1.body": "비교 매매 사례와 낙찰가율 곡선에 선순위 근저당, 인수 비용, 점유 리스크를 반영해 보정합니다. 모든 입찰에 근거 있는 상한선이 생깁니다.",
    "ex.1.b1": "비교 매매 사례와 감정가 대비 낙찰가율",
    "ex.1.b2": "선순위 근저당·임차인·인수 비용 조정",
    "ex.1.b3": "회수 시나리오와 권장 입찰 범위",
    "ex.2.title": "단기임대 수익률 · 운영",
    "ex.2.body": "지역과 시즌별 1박 요금과 가동률을 예측하고, 채널 구성과 운영 비용을 반영해 호실별 순수익률까지 계산합니다.",
    "ex.2.b1": "지역·월별 평균 객단가(ADR)와 가동률 예측",
    "ex.2.b2": "채널 수수료·청소·운영 비용 모델",
    "ex.2.b3": "호실별 순수익률과 회수 기간 비교",
    "ex.3.title": "포트폴리오 · 현금흐름 인텔리전스",
    "ex.3.body": "대출 상환 일정, 임대 롤, 공실, 비용을 자산과 법인 단위로 통합해 하나의 월간 현금흐름 화면으로 보여줍니다.",
    "ex.3.b1": "자산별 손익·현금흐름 통합",
    "ex.3.b2": "대출·이자·만기 추적",
    "ex.3.b3": "공실·연체·약정 알림",

    "pf.label": "플랫폼 &amp; 아키텍처",
    "pf.title": "한국 데이터 위에, 실사에 맞춰 설계했습니다",
    "pf.lede": "클라우드 네이티브 파이프라인이 등기·근저당·입찰·임대 기록을 항목별로 검증할 수 있는 가치평가와 예측으로 바꿉니다.",

    "arch.title": "참조 아키텍처",
    "arch.tag": "2026년 11월 기준",
    "arch.1.t": "데이터 수집",
    "arch.1.d": "경매·공매 공고, 등기·근저당 기록, 매물·운영(PMS) 피드, 거래 이력.",
    "arch.2.t": "문서 인텔리전스",
    "arch.2.d": "LLM이 등기·임대차·근저당 조항을 추출해 출처가 연결된 정형 레코드로 만듭니다.",
    "arch.3.t": "가치평가 모델",
    "arch.3.d": "비교 가치평가, 낙찰가율 시계열, 객단가·가동률 예측, 현금흐름 시뮬레이션.",
    "arch.4.t": "플랫폼 &amp; API",
    "arch.4.d": "AWS 기반 컨테이너 서비스, 인증된 REST API, 테넌트 단위 격리와 감사 로그.",
    "arch.5.t": "의사결정 화면",
    "arch.5.d": "투자팀을 위한 가치평가·수익률·포트폴리오·리포트 워크스페이스.",
    "arch.s1.t": "클라우드",
    "arch.s1.d": "AWS 기반 관리형 데이터 저장소와 테넌트별 격리.",
    "arch.s2.t": "보안",
    "arch.s2.d": "전송 중·저장 시 암호화, 역할 기반 접근 제어, 위변조 방지 감사 로그.",
    "arch.s3.t": "AI",
    "arch.s3.d": "출처 인용과 사람의 검토를 거치는 한국어 LLM 파이프라인.",
    "arch.s4.t": "데이터 모델",
    "arch.s4.d": "등기·근저당·입찰·임대 데이터를 원화 기준으로 다루는 스키마.",

    "prev.title": "플랫폼 미리보기",
    "prev.lede": "네 개의 화면이 투자 판단의 전 과정을 담습니다. 자산을 평가하고, 수익률을 점검하고, 현금흐름을 확인한 뒤 메모를 발행합니다. 상단 탭과 좌측 사이드바는 항상 같은 화면을 가리킵니다.",
    "prev.cta": "이용 신청",
    "prev.demo": "예시 데이터",
    "prev.workspace": "워크스페이스",
    "prev.tab1": "가치평가",
    "prev.tab2": "수익률",
    "prev.tab3": "포트폴리오",
    "prev.tab4": "리포트",
    "prev.sync": "3분 전 동기화",
    "prev.caption": "위 수치는 데모 워크스페이스의 예시 데이터이며 실제 고객 성과가 아닙니다.",
    "prev.ok": "정상",
    "prev.watch": "요금 조정 검토",

    "prev.v.pt": "경매 가치평가 · 오피스텔 59.8㎡",
    "prev.v.ptmeta": "인천 부평구 · 경매 물건 2024-0551",
    "prev.v.k1": "AI 가치평가",
    "prev.v.n1": "▲ <b class=\"num\">4.2%</b> 감정가 대비",
    "prev.v.k2": "권장 입찰가",
    "prev.v.n2": "<b class=\"num\">83.0%</b> 감정가 대비",
    "prev.v.k3": "인수 비용",
    "prev.v.n3": "근저당과 임차인",
    "prev.v.k4": "신뢰도",
    "prev.v.n4": "높음 · 비교 <b class=\"num\">34</b>건",
    "prev.v.ch": "낙찰가율 추이",
    "prev.v.chip": "지역 · 2026",
    "prev.v.signals": "시그널 구성",
    "prev.v.m1": "비교 매매",
    "prev.v.m2": "낙찰가율 이력",
    "prev.v.m3": "근저당 순위",
    "prev.v.m4": "임차인·공실",
    "prev.v.table": "비교 거래 사례",
    "prev.v.tablechip": "최근 12개월",
    "prev.v.th1": "자산",
    "prev.v.th2": "면적",
    "prev.v.th3": "매매가",
    "prev.v.th4": "낙찰가율",
    "prev.v.th5": "거리",
    "prev.v.r1": "오피스텔 · 부평",
    "prev.v.r2": "아파트 · 십정",
    "prev.v.r3": "오피스텔 · 산곡",

    "prev.y.pt": "수익률 모델 · 1204호",
    "prev.y.ptmeta": "서울 회기동 · 단기임대",
    "prev.y.k1": "예측 객단가",
    "prev.y.n1": "▲ <b class=\"num\">6.1%</b> 전년 대비",
    "prev.y.k2": "가동률",
    "prev.y.n2": "성수기 기준",
    "prev.y.k3": "순수익률",
    "prev.y.n3": "운영 비용 차감 후",
    "prev.y.k4": "회수 기간",
    "prev.y.n4": "현재 객단가 기준",
    "prev.y.ch": "월별 가동률 예측",
    "prev.y.chip": "1204호",
    "prev.y.cost": "비용 구조",
    "prev.y.c1": "청소·턴오버",
    "prev.y.c2": "채널 수수료",
    "prev.y.c3": "공과금·인터넷",
    "prev.y.c4": "유지보수",
    "prev.y.note": "같은 모델을 모든 호실에 적용해, 계약 전에 지역별 수익성을 비교할 수 있습니다.",
    "prev.y.table": "호실 비교",
    "prev.y.tablechip": "3개 지역",
    "prev.y.th1": "호실",
    "prev.y.th2": "객단가",
    "prev.y.th3": "가동률",
    "prev.y.th4": "순수익률",
    "prev.y.th5": "상태",

    "prev.p.pt": "포트폴리오 · 전체 법인",
    "prev.p.ptmeta": "14개 호실 · 2개 법인",
    "prev.p.k1": "포트폴리오 가치",
    "prev.p.n1": "▲ <b class=\"num\">3.8%</b> 전분기 대비",
    "prev.p.k2": "월 순현금흐름",
    "prev.p.n2": "12개월 평균",
    "prev.p.k3": "공실률",
    "prev.p.n3": "<b class=\"num\">14</b>개 호실 기준",
    "prev.p.k4": "원리금 상환 비중",
    "prev.p.n4": "총 임대료 대비",
    "prev.p.ch": "최근 12개월 현금흐름",
    "prev.p.chip": "전체 법인",
    "prev.p.table": "자산 등록부",
    "prev.p.tablechip": "14개 호실",
    "prev.p.th1": "자산",
    "prev.p.th2": "유형",
    "prev.p.th3": "월 임대료",
    "prev.p.th4": "가동률",
    "prev.p.th5": "순현금흐름",
    "prev.p.r1": "부평 · 경매 물건",
    "prev.p.r1t": "경매",

    "prev.r.pt": "리포트 · 투자 메모",
    "prev.r.ptmeta": "모든 수치는 원문 서류로 추적됩니다",
    "prev.r.k1": "발행 메모",
    "prev.r.n1": "파일럿·내부 기준",
    "prev.r.k2": "평균 작성 시간",
    "prev.r.n2": "정리된 자산 파일 기준",
    "prev.r.k3": "인용 출처",
    "prev.r.n3": "메모당 평균",
    "prev.r.k4": "형식",
    "prev.r.n4": "엑셀 부록 포함",
    "prev.r.table": "최근 리포트",
    "prev.r.tablechip": "최근 30일",
    "prev.r.th1": "리포트",
    "prev.r.th2": "대상",
    "prev.r.th3": "유형",
    "prev.r.th4": "발행일",
    "prev.r.th5": "상태",
    "prev.r.a1": "가치평가 메모",
    "prev.r.a2": "수익률 검토",
    "prev.r.a3": "현금흐름 명세",
    "prev.r.a3s": "14개 호실",
    "prev.r.a4": "입찰 민감도",
    "prev.r.t1": "가치평가",
    "prev.r.t2": "수익률",
    "prev.r.t3": "포트폴리오",
    "prev.r.s1": "확정",
    "prev.r.s2": "초안",
    "prev.r.note": "각 메모에는 등기부 등본부터 거래 비교 사례까지 원문 서류가 첨부되어, 검토자가 어떤 수치든 출처까지 추적할 수 있습니다.",

    "ins.label": "인사이트",
    "ins.title": "리서치 데스크의 브리프",
    "ins.lede": "실무에서 나온 짧은 기록입니다. 데이터가 말하는 것, 모델에서 바꾼 것, 아직 사람의 판단이 필요한 지점을 정리했습니다.",
    "ins.1.kind": "시장 노트",
    "ins.1.title": "한국 경매 시장의 낙찰가율 모델링",
    "ins.1.body": "낙찰가율은 지역, 자산 유형, 유찰 횟수에 따라 달라집니다. 시장 전체 평균 하나로는 인천 오피스텔 물건을 7~11퍼센트포인트 잘못 평가하게 되며, 지역별 곡선을 쓰면 그 차이의 대부분이 메워집니다.",
    "ins.1.read": "8분",
    "ins.2.kind": "수익률 노트",
    "ins.2.title": "단기임대 마진은 어디에서 나오는가",
    "ins.2.body": "총 임대수익과 순수익률의 차이는 대부분 청소비, 채널 수수료, 공실에서 발생합니다. 호실 단위로 모델링하면 비수기를 견디는 지역은 표면 객단가가 가장 높은 지역과 상당히 다르게 나타납니다.",
    "ins.2.read": "11분",
    "ins.3.kind": "방법론",
    "ins.3.title": "등기 서류에서 근저당·임차 리스크 읽기",
    "ins.3.body": "언어 모델 파이프라인이 등기·임대차 서류에서 이미 추출할 수 있는 것, 아직 사람의 검토가 필요한 지점, 그리고 인용을 통해 모든 추출 결과를 원문과 대조할 수 있게 하는 방법을 정리했습니다.",
    "ins.3.read": "6분",
    "ins.note": "전문은 얼리 액세스 회원에게 공유됩니다. 위 요약은 당사 자체 분석이며 투자 자문이 아닙니다.",

    "co.label": "회사 소개",
    "co.title": "운영자가 만든, 운영자를 위한 도구",
    "co.p1": "주식회사 솔리치는 부동산 투자자를 위한 분석 소프트웨어를 만드는 한국의 테크놀로지 기업입니다. 팀은 10년 넘게 주거·단기임대 자산을 매입하고 운영하고 금융을 조달해 왔으며, 필요했던 도구를 직접 만들었습니다.",
    "co.p2": "플랫폼은 한국의 경매·공매 데이터, 단기임대 운영 데이터, 포트폴리오 회계를 하나의 의사결정 레이어로 통합합니다. 정식 출시에 앞서 제한된 투자자·자산관리자 그룹에 얼리 액세스를 열고 있습니다.",
    "co.cta": "대기 명단 등록",
    "co.facts": "회사 정보",
    "co.dt1": "법인명",
    "co.dt2": "사업자등록번호",
    "co.dt3": "본사",
    "co.dd3": "경기도 화성시 동탄구 동탄지성로 11, 7층<br>18454",
    "co.dt4": "연락처",
    "co.dt5": "주요 분야",
    "co.dd5": "경매 · 공매 · 단기임대",

    "ea.label": "얼리 액세스",
    "ea.title": "프라이빗 베타에 참여하시기 바랍니다",
    "ea.lede": "투자자, 중개사, 자산관리자를 소수 그룹으로 온보딩하고 있습니다. 소속과 연락처를 남겨 주시면 접속 안내를 보내드립니다.",
    "ea.b1": "가치평가·수익률·포트폴리오·리포트를 한 계정에서",
    "ea.b2": "보유 자산 목록으로 진행하는 온보딩",
    "ea.b3": "제품 팀과 직접 연결되는 채널",
    "ea.formTitle": "얼리 액세스 신청",
    "ea.formIntro": "모든 항목은 필수입니다. 신청하신 건에는 영업일 기준 이틀 안에 회신드립니다.",
    "ea.name": "이름",
    "ea.company": "회사명",
    "ea.email": "회사 이메일",
    "ea.submit": "얼리 액세스 신청",
    "ea.note": "신청하시면 솔리치 얼리 액세스 안내를 위한 연락에 동의하게 됩니다. 자세한 내용은",
    "ea.noteLink": "개인정보 처리방침",
    "ea.noteTail": "을 확인해 주시기 바랍니다.",
    "ea.okTitle": "신청이 접수되었습니다",
    "ea.okMail": "이메일로 사본 보내기",
    "ea.okAgain": "다른 신청서 작성",

    "ft.tagline": "부동산 투자자를 위한 AI 의사결정 인텔리전스.",
    "ft.platform": "플랫폼",
    "ft.expertise": "전문 분야",
    "ft.preview": "플랫폼 미리보기",
    "ft.access": "얼리 액세스",
    "ft.company": "회사",
    "ft.about": "솔리치 소개",
    "ft.insights": "인사이트",
    "ft.contact": "문의",
    "ft.legal": "법적 고지",
    "ft.privacy": "개인정보 처리방침",
    "ft.terms": "이용약관",
    "ft.line1": "사업자등록번호 637-86-03327",
    "ft.line2": "경기도 화성시 동탄구 동탄지성로 11, 7층, 18454, 대한민국",
    "ft.line3": "7F, 11 Dongtanjiseong-ro, Dongtan-gu, Hwaseong-si, Gyeonggi-do, 18454, Republic of Korea",
    "ft.line4": "contact@solrich.co.kr",
    "ft.copy": "© 2024–2026 SOLRICH Inc. 모든 권리 보유."
  };

  var META = {
    en: {
      title: "SOLRICH Inc. — AI-Driven Real Estate Intelligence & Advisory",
      desc: "SOLRICH is an AI-powered real estate intelligence platform for Korean auction and public-sale valuation, short-term rental yield, and portfolio cash flow."
    },
    ko: {
      title: "솔리치(SOLRICH Inc.) — AI 기반 부동산 인텔리전스 & 어드바이저리",
      desc: "솔리치는 경매·공매 가치평가, 단기임대 수익률, 포트폴리오 현금흐름을 하나의 어드바이저리 워크스페이스에서 제공하는 AI 부동산 분석 플랫폼입니다."
    }
  };

  var LANG_LABEL = { en: "Language", ko: "언어" };

  var ERR = {
    en: {
      name: "Please enter your name.",
      company: "Please enter your company.",
      email: "Please enter a valid email address.",
      ok: function (n, c, e) {
        return "Thank you, " + n + ". Your early-access request for " + c +
          " is registered, and we will follow up at " + e + " as the next seats open.";
      },
      ref: "Request ID: "
    },
    ko: {
      name: "이름을 입력해 주세요.",
      company: "회사명을 입력해 주세요.",
      email: "올바른 이메일 주소를 입력해 주세요.",
      ok: function (n, c, e) {
        return n + "님, 신청이 접수되었습니다. " + c +
          "의 얼리 액세스 요청이 등록되었으며, 다음 자리가 열리는 대로 " + e + " 주소로 안내드리겠습니다.";
      },
      ref: "접수번호: "
    }
  };

  var PLACEHOLDER = {
    en: { "f-name": "Alex Kim", "f-company": "Your company", "f-email": "you@company.com" },
    ko: { "f-name": "홍길동", "f-company": "회사명", "f-email": "you@company.com" }
  };

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var originals = [];
  var lang = "en";
  var lastSubmission = null;
  var formErrorState = null;

  function captureOriginals() {
    $$("[data-i18n]").forEach(function (el) {
      originals.push({ el: el, html: el.innerHTML });
    });
  }

  function applyLang(next) {
    lang = next === "ko" ? "ko" : "en";
    document.documentElement.lang = lang;

    if (lang === "ko") {
      $$("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (Object.prototype.hasOwnProperty.call(KO, key)) el.innerHTML = KO[key];
      });
    } else {
      originals.forEach(function (item) {
        item.el.innerHTML = item.html;
      });
    }

    // placeholders
    var ph = PLACEHOLDER[lang];
    Object.keys(ph).forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.setAttribute("placeholder", ph[id]);
    });

    // document metadata
    var meta = META[lang];
    document.title = meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.desc);

    // toggle state
    $$(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var langGroup = $(".lang-toggle");
    if (langGroup) langGroup.setAttribute("aria-label", LANG_LABEL[lang]);

    var primaryNav = $("#primary-nav");
    if (primaryNav) primaryNav.setAttribute("aria-label", lang === "ko" ? "주 메뉴" : "Primary");
    var sideNav = $(".side-nav");
    if (sideNav) sideNav.setAttribute("aria-label", lang === "ko" ? "워크스페이스 화면" : "Workspace views");
    var dashTabs = $(".dash-tabs");
    if (dashTabs) dashTabs.setAttribute("aria-label", lang === "ko" ? "워크스페이스 화면" : "Workspace views");

    // mobile nav button label follows the current language
    var navToggle = $("#nav-toggle");
    if (navToggle) {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-label", open
        ? (lang === "ko" ? "메뉴 닫기" : "Close menu")
        : (lang === "ko" ? "메뉴 열기" : "Open menu"));
    }

    // keep any visible confirmation and error text in the current language
    if (lastSubmission && successBox && !successBox.hidden) renderSuccess(lastSubmission);
    if (formErrorState) showFieldErrors(formErrorState);

    try { localStorage.setItem("solrich.lang", lang); } catch (e) {}
  }

  /* ---------------- header state + mobile nav ---------------- */
  var header = $("#site-header");

  function onScroll() {
    if (!header) return;
    var solid = window.pageYOffset > 40;
    header.classList.toggle("is-solid", solid);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  var navToggle = $("#nav-toggle");
  var nav = $("#primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open
        ? (lang === "ko" ? "메뉴 닫기" : "Close menu")
        : (lang === "ko" ? "메뉴 열기" : "Open menu"));
    });
    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- workspace views: tab bar + sidebar ---------------- */
  var VIEWS = ["valuation", "yield", "portfolio", "reports"];
  var tabs = $$(".tab");
  var sideItems = $$(".side-item");

  function activateView(name) {
    if (VIEWS.indexOf(name) === -1) return;

    tabs.forEach(function (tab) {
      var selected = tab.getAttribute("data-view") === name;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });

    sideItems.forEach(function (item) {
      var selected = item.getAttribute("data-view") === name;
      item.classList.toggle("is-active", selected);
      if (selected) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });

    VIEWS.forEach(function (view) {
      var panel = document.getElementById("view-" + view);
      if (!panel) return;
      var selected = view === name;
      panel.classList.toggle("is-active", selected);
      panel.hidden = !selected;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateView(tab.getAttribute("data-view"));
    });
    tab.addEventListener("keydown", function (ev) {
      var idx = tabs.indexOf(tab);
      var next = null;
      if (ev.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
      else if (ev.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (ev.key === "Home") next = tabs[0];
      else if (ev.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        ev.preventDefault();
        activateView(next.getAttribute("data-view"));
        next.focus();
      }
    });
  });

  sideItems.forEach(function (item) {
    item.addEventListener("click", function () {
      activateView(item.getAttribute("data-view"));
    });
  });

  /* ---------------- early-access form ---------------- */
  var form = $("#waitlist-form");
  var successBox = $("#form-success");

  function fieldWrap(id) {
    var input = document.getElementById(id);
    return input ? input.closest(".field") : null;
  }

  function setFieldError(id, message) {
    var wrap = fieldWrap(id);
    var err = document.getElementById("err-" + id.replace("f-", ""));
    var input = document.getElementById(id);
    if (!wrap || !err || !input) return;
    if (message) {
      wrap.classList.add("has-error");
      err.textContent = message;
      err.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      wrap.classList.remove("has-error");
      err.hidden = true;
      err.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  function showFieldErrors(errors) {
    setFieldError("f-name", errors.name || "");
    setFieldError("f-company", errors.company || "");
    setFieldError("f-email", errors.email || "");
  }

  function validate(values) {
    var e = ERR[lang];
    var errors = {};
    if (!values.name || values.name.trim().length < 2) errors.name = e.name;
    if (!values.company || values.company.trim().length < 2) errors.company = e.company;
    if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = e.email;
    return errors;
  }

  function renderSuccess(data) {
    var e = ERR[lang];
    var body = $("#success-body");
    var ref = $("#success-ref");
    var mail = $("#success-mail");
    if (!body) return;

    body.textContent = e.ok(data.name, data.company, data.email);
    if (ref) ref.textContent = e.ref + data.id;
    if (mail) {
      var subject = lang === "ko"
        ? "솔리치 얼리 액세스 신청 - " + data.company
        : "SOLRICH early access request - " + data.company;
      var text = (lang === "ko" ? "이름: " : "Name: ") + data.name + "\n"
        + (lang === "ko" ? "회사: " : "Company: ") + data.company + "\n"
        + (lang === "ko" ? "이메일: " : "Email: ") + data.email + "\n"
        + (lang === "ko" ? "접수번호: " : "Request ID: ") + data.id;
      mail.setAttribute("href", "mailto:contact@solrich.co.kr?subject="
        + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text));
    }
  }

  if (form) {
    ["f-name", "f-company", "f-email"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) {
        input.addEventListener("input", function () {
          var wrap = fieldWrap(id);
          if (wrap && wrap.classList.contains("has-error")) setFieldError(id, "");
        });
      }
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var values = {
        name: $("#f-name").value,
        company: $("#f-company").value,
        email: $("#f-email").value
      };
      var errors = validate(values);
      formErrorState = (errors.name || errors.company || errors.email) ? errors : null;
      showFieldErrors(errors);

      if (formErrorState) {
        var firstKey = errors.name ? "f-name" : (errors.company ? "f-company" : "f-email");
        document.getElementById(firstKey).focus();
        return;
      }

      lastSubmission = {
        name: values.name.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        id: "SR-" + Date.now().toString(36).toUpperCase().slice(-6)
      };

      try {
        var store = JSON.parse(localStorage.getItem("solrich.requests") || "[]");
        store.push({
          id: lastSubmission.id,
          name: lastSubmission.name,
          company: lastSubmission.company,
          email: lastSubmission.email,
          at: new Date().toISOString()
        });
        localStorage.setItem("solrich.requests", JSON.stringify(store.slice(-20)));
      } catch (e) {}

      form.hidden = true;
      successBox.hidden = false;
      renderSuccess(lastSubmission);
      successBox.setAttribute("tabindex", "-1");
      successBox.focus({ preventScroll: true });
    });
  }

  var resetBtn = $("#reset-form");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      formErrorState = null;
      showFieldErrors({});
      successBox.hidden = true;
      form.hidden = false;
      var nameInput = $("#f-name");
      if (nameInput) nameInput.focus();
    });
  }

  /* ---------------- boot ---------------- */
  try {
    var saved = localStorage.getItem("solrich.lang");
    if (saved) lang = saved === "ko" ? "ko" : "en";
  } catch (e) {}

  captureOriginals();
  $$(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  applyLang(lang);
  onScroll();
  activateView("valuation");
})();
