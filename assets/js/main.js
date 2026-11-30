/* =========================================================
   SOLRICH Inc. — site script
   Language toggle (EN default / KR), mobile nav, workspace
   tabs, and waitlist form validation + confirmation.
   No external dependencies, no tracking.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- Korean dictionary ---------------- */
  var KO = {
    "a11y.skip": "본문으로 이동",

    "nav.platform": "플랫폼",
    "nav.capabilities": "핵심 기능",
    "nav.preview": "미리보기",
    "nav.company": "회사 소개",
    "nav.cta": "얼리 액세스 신청",
    "nav.ctaShort": "얼리 액세스 신청",

    "hero.eyebrow": "얼리 액세스 · 한국 데이터 기반, 글로벌 자본을 위해 설계",
    "hero.title": "자산을 평가하고, 수익을 계산하고, 포트폴리오를 운영하세요.",
    "hero.lede": "솔리치는 등기·근저당·낙찰·임대 데이터를 하나의 의사결정 워크스페이스로 통합합니다. 자금을 투입하기 전에 경매·공매 자산의 가치를 평가하고, 단기임대 수익률을 계산하고, 현금흐름을 확인할 수 있습니다.",
    "hero.cta1": "얼리 액세스 신청",
    "hero.cta2": "플랫폼 살펴보기",
    "hero.fact1": "AI 가치평가 · 입찰 상한",
    "hero.fact2": "수익률 · 운영 최적화",
    "hero.fact3": "포트폴리오 현금흐름",

    "metrics.1": "자산군: 경매 · 공매 · 단기임대",
    "metrics.2": "자산당 가치평가 시그널",
    "metrics.3": "등기·근저당·낙찰 데이터 원화 기준",
    "metrics.4": "포트폴리오 연동 · CSV 내보내기",

    "cap.eyebrow": "핵심 기능",
    "cap.title": "세 개의 엔진, 하나의 의사결정 레이어",
    "cap.lede": "각 엔진은 단독으로도 작동합니다. 셋이 함께일 때 거래를 결정하는 질문에 답합니다. 얼마에 사야 하는가, 얼마를 벌 수 있는가, 매달 얼마가 남는가.",
    "cap.1.title": "AI 경매 · 공매 가치평가",
    "cap.1.body": "비교 매매 사례와 낙찰가율 곡선을 선순위 근저당, 인수 비용, 점유 리스크까지 반영해 보정합니다. 모든 입찰에 근거 있는 상한선이 생깁니다.",
    "cap.1.b1": "비교 매매 사례와 감정가 대비 낙찰가율",
    "cap.1.b2": "선순위 근저당·임차인·인수 비용 조정",
    "cap.1.b3": "회수 시나리오와 권장 입찰 범위",
    "cap.2.title": "단기임대 수익률 · 운영 최적화",
    "cap.2.body": "지역과 시즌별 1박 요금과 가동률을 예측하고, 채널 구성과 운영 비용을 반영해 호실별 순수익률까지 계산합니다.",
    "cap.2.b1": "지역·월별 평균 객단가(ADR)와 가동률 예측",
    "cap.2.b2": "채널 수수료·청소·운영 비용 모델",
    "cap.2.b3": "호실별 순수익률과 회수 기간 비교",
    "cap.3.title": "포트폴리오 · 현금흐름 자동화",
    "cap.3.body": "대출 상환 일정, 임대 롤, 공실, 비용을 자산과 법인 단위로 통합해 하나의 월간 현금흐름 뷰로 보여줍니다.",
    "cap.3.b1": "자산별 손익·현금흐름 통합",
    "cap.3.b2": "대출·이자·만기 추적",
    "cap.3.b3": "공실·연체·약정 알림",

    "prev.eyebrow": "플랫폼 미리보기",
    "prev.title": "로그인 전에 보는 워크스페이스",
    "prev.lede": "세 개의 뷰가 투자 판단의 전체 흐름을 담습니다. 자산을 평가하고, 수익률을 점검하고, 현금흐름을 지켜봅니다.",
    "prev.demo": "예시 데이터",
    "prev.nav1": "가치평가",
    "prev.nav2": "수익률",
    "prev.nav3": "포트폴리오",
    "prev.nav4": "리포트",
    "prev.sync": "3분 전 동기화",
    "prev.tab1": "경매 가치평가",
    "prev.tab2": "수익률 모델",
    "prev.tab3": "포트폴리오",
    "prev.caption": "위 수치는 데모 워크스페이스의 예시 데이터이며 실제 고객 성과가 아닙니다.",

    "prev.v.k1": "AI 가치평가",
    "prev.v.k2": "권장 입찰가",
    "prev.v.k3": "인수 비용",
    "prev.v.k4": "신뢰도",
    "prev.v.n4": "높음 · 비교 34건",
    "prev.v.ch": "낙찰가율 추이",
    "prev.v.chip": "2026년 지역",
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

    "prev.y.k1": "예측 객단가",
    "prev.y.k2": "가동률",
    "prev.y.k3": "순수익률",
    "prev.y.k4": "회수 기간",
    "prev.y.n2": "성수기 기준",
    "prev.y.n3": "운영 비용 차감 후",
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
    "prev.ok": "정상",
    "prev.watch": "요금 조정 검토",

    "prev.p.k1": "포트폴리오 가치",
    "prev.p.k2": "월 순현금흐름",
    "prev.p.k3": "공실률",
    "prev.p.k4": "원리금 상환 비중",
    "prev.p.n2": "12개월 평균",
    "prev.p.n3": "14개 호실 기준",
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

    "co.eyebrow": "회사 소개",
    "co.title": "운영자가 만든, 운영자를 위한 도구",
    "co.p1": "주식회사 솔리치는 부동산 투자자를 위한 분석 소프트웨어를 만드는 한국의 테크놀로지 기업입니다. 우리 팀은 10년 넘게 주거·단기임대 자산을 매입하고 운영하고 금융을 조달해 왔으며, 필요했던 도구를 직접 만들었습니다.",
    "co.p2": "플랫폼은 한국의 경매·공매 데이터, 단기임대 운영 데이터, 포트폴리오 회계를 하나의 의사결정 레이어로 통합합니다. 정식 출시에 앞서 제한된 투자자·자산관리자 그룹에 얼리 액세스를 열고 있습니다.",
    "co.cta": "대기 명단에 등록",
    "co.facts": "회사 정보",
    "co.dt1": "법인명",
    "co.dt2": "사업자등록번호",
    "co.dt3": "본사",
    "co.dt4": "연락처",
    "co.dt5": "주요 분야",
    "co.dd5": "경매 · 공매 · 단기임대",

    "ea.eyebrow": "얼리 액세스",
    "ea.title": "프라이빗 베타에 참여하세요",
    "ea.lede": "투자자, 중개사, 자산관리자를 소수 그룹으로 온보딩하고 있습니다. 소속과 연락처를 남겨주시면 접속 안내를 보내드립니다.",
    "ea.b1": "가치평가·수익률·포트폴리오를 한 계정에서",
    "ea.b2": "보유 자산 목록으로 진행하는 온보딩",
    "ea.b3": "제품 팀과 직접 연결되는 채널",
    "ea.name": "이름",
    "ea.company": "회사명",
    "ea.email": "회사 이메일",
    "ea.submit": "얼리 액세스 신청",
    "ea.note": "신청 시 솔리치 얼리 액세스 안내를 위한 연락에 동의하게 됩니다. <a href=\"privacy.html\">개인정보 처리방침</a>을 확인해 주세요.",
    "ea.okTitle": "신청이 접수되었습니다",
    "ea.okMail": "이메일로 사본 보내기",
    "ea.okAgain": "다른 신청서 작성",

    "ft.tagline": "부동산 투자자를 위한 AI 의사결정 인텔리전스.",
    "ft.platform": "플랫폼",
    "ft.preview": "플랫폼 미리보기",
    "ft.access": "얼리 액세스",
    "ft.company": "회사",
    "ft.about": "솔리치 소개",
    "ft.contact": "문의",
    "ft.privacy": "개인정보 처리방침",
    "ft.terms": "이용약관",
    "ft.line1": "사업자등록번호: 637-86-03327",
    "ft.line2": "주소: 경기도 화성시 동탄지성로 11, 7층 (18454)",
    "ft.line3": "문의: contact@solrich.co.kr",
    "ft.copy": "© 2024–2026 SOLRICH Inc. All rights reserved."
  };

  var META = {
    en: {
      title: "SOLRICH Inc. — AI Real Estate, Short-Term Rental & Auction Analytics",
      desc: "SOLRICH is an AI-powered analytics platform for real estate investors: auction and public-sale valuation, short-term rental yield optimization, and automated portfolio cash flow in one workspace."
    },
    ko: {
      title: "솔리치(SOLRICH Inc.) — AI 부동산 · 단기임대 · 경매 분석 플랫폼",
      desc: "솔리치는 경매·공매 가치평가, 단기임대 수익률 최적화, 포트폴리오 현금흐름을 하나의 워크스페이스에서 제공하는 AI 부동산 분석 플랫폼입니다."
    }
  };

  var ERR = {
    en: {
      name: "Please enter your name.",
      company: "Please enter your company.",
      email: "Please enter a valid email address.",
      ok: function (n, c, e) {
        return "Thanks, " + n + ". Your early-access request for " + c + " is registered. We will follow up at " + e + " as we open the next seats.";
      },
      ref: "Request ID: "
    },
    ko: {
      name: "이름을 입력해 주세요.",
      company: "회사명을 입력해 주세요.",
      email: "올바른 이메일 주소를 입력해 주세요.",
      ok: function (n, c, e) {
        return n + "님, 신청이 접수되었습니다. " + c + "의 얼리 액세스 요청이 등록되었고, 다음 자리가 열리는 대로 " + e + "로 안내드리겠습니다.";
      },
      ref: "접수번호: "
    }
  };

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var originals = [];
  var lang = "en";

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
        if (KO[key]) el.innerHTML = KO[key];
      });
    } else {
      originals.forEach(function (item) {
        item.el.innerHTML = item.html;
      });
    }

    // placeholders
    var ph = lang === "ko"
      ? { "f-name": "이승호", "f-company": "회사명", "f-email": "you@company.com" }
      : { "f-name": "Seungho Lee", "f-company": "Your company", "f-email": "you@company.com" };
    Object.keys(ph).forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.setAttribute("placeholder", ph[id]);
    });

    // title and description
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

    // re-render any visible success message in the current language
    if (lastSubmission && !$("#form-success").hidden) {
      renderSuccess(lastSubmission);
    }
    if (formErrorState) {
      showFieldErrors(formErrorState);
    }

    try { localStorage.setItem("solrich.lang", lang); } catch (e) {}
  }

  /* ---------------- language toggle ---------------- */
  try {
    var saved = localStorage.getItem("solrich.lang");
    if (saved === "ko") lang = "ko";
  } catch (e) {}

  captureOriginals();

  $$(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  /* ---------------- mobile nav ---------------- */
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

  /* ---------------- workspace tabs ---------------- */
  var tabs = $$(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateTab(tab);
    });
    tab.addEventListener("keydown", function (ev) {
      var idx = tabs.indexOf(tab);
      var next = null;
      if (ev.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
      if (ev.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
      if (next) {
        ev.preventDefault();
        next.focus();
        activateTab(next);
      }
    });
  });

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", selected ? "true" : "false");
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) {
        panel.classList.toggle("is-active", selected);
        panel.hidden = !selected;
      }
    });
  }

  /* ---------------- waitlist form ---------------- */
  var form = $("#waitlist-form");
  var successBox = $("#form-success");
  var lastSubmission = null;
  var formErrorState = null;

  function fieldWrap(id) { return document.getElementById(id).closest(".field"); }

  function setFieldError(id, message) {
    var wrap = fieldWrap(id);
    var err = document.getElementById("err-" + id.replace("f-", ""));
    if (!wrap || !err) return;
    if (message) {
      wrap.classList.add("has-error");
      err.textContent = message;
      err.hidden = false;
      document.getElementById(id).setAttribute("aria-invalid", "true");
    } else {
      wrap.classList.remove("has-error");
      err.hidden = true;
      err.textContent = "";
      document.getElementById(id).removeAttribute("aria-invalid");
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

    body.textContent = e.ok(data.name, data.company, data.email);
    ref.textContent = e.ref + data.id;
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
          if (fieldWrap(id).classList.contains("has-error")) setFieldError(id, "");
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

      var id = "SR-" + Date.now().toString(36).toUpperCase().slice(-6);
      lastSubmission = {
        name: values.name.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        id: id
      };

      try {
        var store = JSON.parse(localStorage.getItem("solrich.requests") || "[]");
        store.push({ id: id, name: lastSubmission.name, company: lastSubmission.company, email: lastSubmission.email, at: new Date().toISOString() });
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
      $("#f-name").focus();
    });
  }

  /* ---------------- apply saved language ---------------- */
  applyLang(lang);
})();
