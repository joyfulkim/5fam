const ADMIN_SESSION_KEY = "couple-academy-admin-password";
const TOTAL_ACTIVITY_COUNT = 6;
const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost"]);
const SUPPORTS_ADMIN_API = LOCAL_HOSTS.has(window.location.hostname);

const discChoiceToType = {
  A: "D",
  B: "I",
  C: "S",
  D: "C",
};

const discTypeLabels = {
  D: "주도형",
  I: "사교형",
  S: "안정형",
  C: "신중형",
};

const discQuestionOptions = {
  "disc-q1": {
    A: "바로 해결하려고 밀어붙인다",
    B: "주변 사람들과 이야기하며 풀고 싶다",
    C: "조용히 참고 기다린다",
    D: "원인을 분석하고 신중하게 접근한다",
  },
  "disc-q2": {
    A: "직접적으로 말하고 정리하려 한다",
    B: "분위기를 부드럽게 만들려 한다",
    C: "갈등을 피하려고 한다",
    D: "상황을 객관적으로 정리하려 한다",
  },
  "disc-q3": {
    A: "빠르게 결정하는 편이다",
    B: "사람들의 의견을 듣고 결정한다",
    C: "충분히 생각한 후 천천히 결정한다",
    D: "자료를 꼼꼼히 검토 후 결정한다",
  },
  "disc-q4": {
    A: "강하고 추진력 있는 사람",
    B: "밝고 활발한 사람",
    C: "편안하고 안정적인 사람",
    D: "신중하고 꼼꼼한 사람",
  },
  "disc-q5": {
    A: "짜증을 내거나 강하게 표현한다",
    B: "말을 많이 하며 감정을 풀려고 한다",
    C: "혼자 있고 싶어진다",
    D: "더 예민해지고 신중해진다",
  },
  "disc-q6": {
    A: "주도하는 편이다",
    B: "즐겁고 활기차게 만든다",
    C: "안정적으로 유지하려 한다",
    D: "정확하고 질서를 중요하게 생각한다",
  },
  "disc-q7": {
    A: "능력 인정받는 것이 좋다",
    B: "사람들에게 인정받는 것이 좋다",
    C: "편안함과 배려를 인정받는 것이 좋다",
    D: "정확함과 성실함을 인정받는 것이 좋다",
  },
  "disc-q8": {
    A: "빠르게 적응하고 주도한다",
    B: "먼저 사람들과 친해지려 한다",
    C: "천천히 적응한다",
    D: "관찰하며 신중하게 접근한다",
  },
  "disc-q9": {
    A: "핵심만 말하는 편이다",
    B: "재미있게 이야기하는 편이다",
    C: "상대를 배려하며 듣는 편이다",
    D: "정확하게 말하려 한다",
  },
  "disc-q10": {
    A: "결과 중심이다",
    B: "사람 중심이다",
    C: "안정 중심이다",
    D: "완벽 중심이다",
  },
};

const questionLabels = {
  participantName: "부부 이름 또는 닉네임",
  groupName: "조 / 소속",
  "a1-q1": "우리는 함께 웃는 시간이 있다",
  "a1-q2": "우리는 서로의 이야기를 잘 들어준다",
  "a1-q3": "나는 배우자에게 이해받고 있다고 느낀다",
  "a1-q4": "우리는 갈등이 있어도 대화로 풀려고 한다",
  "a1-q5": "나는 배우자에게 고마움을 표현한다",
  "a1-q6": "우리는 신앙적으로 함께하는 시간이 있다",
  "a1-q7": "나는 배우자와 있을 때 편안하다",
  "a1-weakness": "내가 가장 부족하다고 느낀 영역",
  "a1-expectation": "배우자에게 기대하는 것",
  "a2-love": "내가 가장 사랑받는다고 느낄 때",
  "a2-hurt": "내가 가장 서운했던 순간",
  "a2-hard": "내가 요즘 가장 힘든 것",
  "a2-request": "배우자가 이것만 해줘도 좋겠다고 느끼는 것",
  "a2-reflection": "느낀 점",
  "a3-self": "나는 스트레스를 받으면",
  "a3-partner": "배우자는 스트레스를 받으면",
  "a3-difference": "우리는 이렇게 다르다",
  "a3-change": "그래서 내가 바꿀 수 있는 한 가지",
  "a4-situation": "상황",
  "a4-roleplay": "상대 입장에서 말해보기",
  "a4-understood": "이해가 되었던 부분",
  "a4-discovered": "새롭게 알게 된 점",
  "a5-thanks": "감사한 점",
  "a5-sorry": "미안한 점",
  "a5-effort": "앞으로 노력하고 싶은 한 가지",
  "a5-blessing": "함께 읽기 문장 포함 여부",
  "disc-q1": "일이 잘 안 풀릴 때 나는",
  "disc-q2": "다른 사람과 갈등이 생기면",
  "disc-q3": "나는 결정을 할 때",
  "disc-q4": "다른 사람들이 나를 볼 때",
  "disc-q5": "스트레스를 받으면 나는",
  "disc-q6": "나는 관계에서",
  "disc-q7": "칭찬을 받을 때 나는",
  "disc-q8": "새로운 환경에 가면",
  "disc-q9": "대화를 할 때 나는",
  "disc-q10": "일을 할 때 나는",
  "disc-self-type": "나는 어떤 유형인가",
  "disc-partner-type": "배우자는 어떤 유형인가",
  "disc-difference": "서로 다른 점은 무엇인가",
  "disc-conflict": "그래서 갈등이 생겼던 순간은",
  "disc-understand": "앞으로 이해할 수 있는 한 가지는",
};

const likertLabels = {
  5: "매우 그렇다",
  4: "그렇다",
  3: "보통",
  2: "아니다",
  1: "전혀 아니다",
};

const detailSections = [
  {
    title: "활동지 1 · 우리 부부 지금 상태 점검",
    fields: [
      "a1-q1",
      "a1-q2",
      "a1-q3",
      "a1-q4",
      "a1-q5",
      "a1-q6",
      "a1-q7",
      "a1-weakness",
      "a1-expectation",
    ],
  },
  {
    title: "활동지 2 · 서로의 마음 듣기",
    fields: ["a2-love", "a2-hurt", "a2-hard", "a2-request", "a2-reflection"],
  },
  {
    title: "활동지 3 · 나는 어떤 사람인가?",
    fields: ["a3-self", "a3-partner", "a3-difference", "a3-change"],
  },
  {
    title: "활동지 4 · 역할 바꾸기 체험",
    fields: ["a4-situation", "a4-roleplay", "a4-understood", "a4-discovered"],
  },
  {
    title: "활동지 5 · 축복 선언",
    fields: ["a5-thanks", "a5-sorry", "a5-effort", "a5-blessing"],
  },
  {
    title: "DISC 검사 · 상황별 선택",
    fields: [
      "disc-q1",
      "disc-q2",
      "disc-q3",
      "disc-q4",
      "disc-q5",
      "disc-q6",
      "disc-q7",
      "disc-q8",
      "disc-q9",
      "disc-q10",
    ],
  },
  {
    title: "DISC 검사 · 부부 대화 질문",
    fields: [
      "disc-self-type",
      "disc-partner-type",
      "disc-difference",
      "disc-conflict",
      "disc-understand",
    ],
  },
];

const state = {
  passwordRequired: false,
  password: sessionStorage.getItem(ADMIN_SESSION_KEY) || "",
  submissions: [],
  filtered: [],
  selectedId: "",
};

function formatDateTime(value) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function getDiscProfile(responses) {
  const counts = { D: 0, I: 0, S: 0, C: 0 };

  Object.keys(discQuestionOptions).forEach((field) => {
    const answer = responses?.[field];
    const type = discChoiceToType[answer];
    if (type) {
      counts[type] += 1;
    }
  });

  const maxCount = Math.max(...Object.values(counts));
  const primaryTypes =
    maxCount > 0
      ? Object.entries(counts)
          .filter(([, count]) => count === maxCount)
          .map(([type]) => type)
      : [];

  return {
    counts,
    primaryTypes,
  };
}

function formatDiscPrimary(profile) {
  if (!profile.primaryTypes.length) {
    return "-";
  }

  if (profile.primaryTypes.length === 1) {
    const code = profile.primaryTypes[0];
    return `${code} (${discTypeLabels[code]})`;
  }

  return `복합형 (${profile.primaryTypes
    .map((code) => `${code} ${discTypeLabels[code]}`)
    .join(" / ")})`;
}

function setStatus(message) {
  document.getElementById("adminStatus").textContent = message;
}

function getHeaders() {
  const headers = {};
  if (state.passwordRequired && state.password) {
    headers["x-admin-password"] = state.password;
  }
  return headers;
}

async function fetchMeta() {
  const response = await fetch("/api/meta");
  const result = await response.json();

  state.passwordRequired = Boolean(result.adminPasswordRequired);
  document.getElementById("adminMode").textContent = state.passwordRequired
    ? "이 서버는 관리자 비밀번호 보호가 켜져 있습니다. 로그인 후 결과를 확인하세요."
    : "현재 로컬 데모 모드입니다. 비밀번호 없이 결과판을 열 수 있습니다. 실제 배포 시에는 ADMIN_PASSWORD 설정을 권장합니다.";
}

function showLogin(show) {
  document.getElementById("loginCard").hidden = !show;
  document.getElementById("dashboard").hidden = show;
}

function showStaticNotice(show) {
  const staticNotice = document.getElementById("staticNotice");
  if (staticNotice) {
    staticNotice.hidden = !show;
  }
}

async function loadSubmissions() {
  setStatus("제출 목록을 불러오는 중...");

  const response = await fetch("/api/admin/submissions", {
    headers: getHeaders(),
  });
  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "결과를 불러오지 못했습니다.");
  }

  state.submissions = result.submissions || [];
  state.filtered = [...state.submissions];

  if (!state.selectedId && state.filtered[0]) {
    state.selectedId = state.filtered[0].id;
  }

  if (state.selectedId && !state.filtered.some((item) => item.id === state.selectedId)) {
    state.selectedId = state.filtered[0]?.id || "";
  }

  renderMetrics(result.summary);
  renderList();
  renderDetail();
  setStatus(`총 ${state.submissions.length}개의 제출본을 불러왔습니다.`);
}

function renderMetrics(summary) {
  document.getElementById("metricTotal").textContent = String(summary.totalSubmissions || 0);
  document.getElementById("metricScore").textContent =
    summary.averageConnectionScore === null ? "-" : summary.averageConnectionScore.toFixed(1);
  document.getElementById("metricToday").textContent = String(summary.submittedToday || 0);
  document.getElementById("metricBlessing").textContent = String(summary.blessingCount || 0);
}

function filterSubmissions() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();

  if (!query) {
    state.filtered = [...state.submissions];
  } else {
    state.filtered = state.submissions.filter((submission) => {
      const name = submission.participant?.name?.toLowerCase() || "";
      const groupName = submission.participant?.groupName?.toLowerCase() || "";
      return name.includes(query) || groupName.includes(query);
    });
  }

  if (!state.filtered.some((item) => item.id === state.selectedId)) {
    state.selectedId = state.filtered[0]?.id || "";
  }

  renderList();
  renderDetail();
}

function renderList() {
  const container = document.getElementById("submissionList");
  container.innerHTML = "";

  if (state.filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-list";
    empty.textContent = "조건에 맞는 제출본이 아직 없습니다.";
    container.append(empty);
    return;
  }

  state.filtered.forEach((submission) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "submission-item";
    if (submission.id === state.selectedId) {
      item.classList.add("active");
    }

    const score = submission.derived?.connectionScore;
    const top = document.createElement("div");
    top.className = "submission-item-top";

    const title = document.createElement("h4");
    title.textContent = submission.participant?.name || "이름 없음";

    const pill = document.createElement("span");
    pill.className = score === null || score < 3 ? "pill warning" : "pill";
    pill.textContent = score === null ? "점수 없음" : `관계 온도 ${score.toFixed(1)}`;

    const meta = document.createElement("p");
    meta.className = "submission-item-meta";
    meta.textContent = [
      submission.participant?.groupName || "조/소속 없음",
      formatDateTime(submission.submittedAt),
      `${submission.derived?.completedActivities || 0}/${TOTAL_ACTIVITY_COUNT} 완료`,
    ].join(" · ");

    top.append(title, pill);
    item.append(top, meta);

    item.addEventListener("click", () => {
      state.selectedId = submission.id;
      renderList();
      renderDetail();
    });

    container.append(item);
  });
}

function getSelectedSubmission() {
  return state.submissions.find((submission) => submission.id === state.selectedId) || null;
}

function formatSpecialField(field, responses) {
  if (field.startsWith("a1-q")) {
    const value = responses[field];
    return value ? likertLabels[value] || value : "-";
  }

  if (field === "a3-self") {
    const selected = [
      responses["a3-self-talkative"] ? "말이 많아진다" : "",
      responses["a3-self-quiet"] ? "말을 안 하게 된다" : "",
      responses["a3-self-aggressive"] ? "공격적으로 반응한다" : "",
      responses["a3-self-alone"] ? "혼자 있고 싶어진다" : "",
    ].filter(Boolean);
    return selected.length ? selected.join(", ") : "-";
  }

  if (field === "a3-partner") {
    const selected = [
      responses["a3-partner-talkative"] ? "말이 많아진다" : "",
      responses["a3-partner-quiet"] ? "말을 안 하게 된다" : "",
      responses["a3-partner-sensitive"] ? "예민해진다" : "",
      responses["a3-partner-alone"] ? "혼자 있으려 한다" : "",
    ].filter(Boolean);
    return selected.length ? selected.join(", ") : "-";
  }

  if (field === "a5-blessing") {
    return responses[field] ? "예" : "아니오";
  }

  if (discQuestionOptions[field]) {
    const answer = responses[field];
    return answer ? `${answer}. ${discQuestionOptions[field][answer] || answer}` : "-";
  }

  return responses[field]?.trim?.() || responses[field] || "-";
}

function renderDetail() {
  const empty = document.getElementById("detailEmpty");
  const detail = document.getElementById("detailView");
  const meta = document.getElementById("detailMeta");
  const groups = document.getElementById("detailGroups");
  const submission = getSelectedSubmission();

  if (!submission) {
    empty.hidden = false;
    detail.hidden = true;
    return;
  }

  empty.hidden = true;
  detail.hidden = false;
  meta.innerHTML = "";
  groups.innerHTML = "";
  const discProfile = getDiscProfile(submission.responses || {});

  const metaRows = [
    { label: "부부 이름 또는 닉네임", value: submission.participant?.name || "-" },
    { label: "조 / 소속", value: submission.participant?.groupName || "-" },
    { label: "제출 시각", value: formatDateTime(submission.submittedAt) },
    {
      label: "관계 온도",
      value:
        submission.derived?.connectionScore === null
          ? "-"
          : `${submission.derived.connectionScore.toFixed(1)} / 5.0`,
    },
    { label: "DISC 기본 성향", value: formatDiscPrimary(discProfile) },
  ];

  metaRows.forEach((row) => {
    const block = document.createElement("div");
    block.className = "meta-block";
    const label = document.createElement("span");
    const value = document.createElement("strong");
    label.textContent = row.label;
    value.textContent = row.value;
    block.append(label, value);
    meta.append(block);
  });

  detailSections.forEach((section) => {
    const card = document.createElement("article");
    card.className = "detail-card";

    const heading = document.createElement("h4");
    heading.textContent = section.title;
    card.append(heading);

    section.fields.forEach((field) => {
      const answer = document.createElement("div");
      answer.className = "detail-answer";
      const label = document.createElement("strong");
      const value = document.createElement("p");
      label.textContent = questionLabels[field];
      value.textContent = formatSpecialField(field, submission.responses || {});
      answer.append(label, value);
      card.append(answer);
    });

    groups.append(card);
  });
}

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportJson() {
  downloadBlob(
    "couple-academy-submissions.json",
    JSON.stringify(state.submissions, null, 2),
    "application/json;charset=utf-8"
  );
}

function toCsvValue(value) {
  const normalized = String(value ?? "-").replaceAll('"', '""');
  return `"${normalized}"`;
}

function exportCsv() {
  const headers = [
    "제출ID",
    "제출시각",
    "부부이름",
    "조/소속",
    "관계온도",
    "활동완료수",
    "부족한영역",
    "배우자기대",
    "사랑받는순간",
    "서운했던순간",
    "요즘힘든것",
    "바라는한가지",
    "느낀점",
    "다름",
    "바꿀한가지",
    "갈등상황",
    "상대입장말하기",
    "이해된부분",
    "새롭게알게된점",
    "감사한점",
    "미안한점",
    "노력할한가지",
    "축복선언포함",
    "DISC유형",
    "DISC-D",
    "DISC-I",
    "DISC-S",
    "DISC-C",
    "나는어떤유형",
    "배우자는어떤유형",
    "서로다른점",
    "갈등이생겼던순간",
    "앞으로이해할한가지",
  ];

  const rows = state.submissions.map((submission) => {
    const responses = submission.responses || {};
    const discProfile = getDiscProfile(responses);
    return [
      submission.id,
      submission.submittedAt,
      submission.participant?.name || "",
      submission.participant?.groupName || "",
      submission.derived?.connectionScore ?? "",
      submission.derived?.completedActivities ?? "",
      responses["a1-weakness"] || "",
      responses["a1-expectation"] || "",
      responses["a2-love"] || "",
      responses["a2-hurt"] || "",
      responses["a2-hard"] || "",
      responses["a2-request"] || "",
      responses["a2-reflection"] || "",
      responses["a3-difference"] || "",
      responses["a3-change"] || "",
      responses["a4-situation"] || "",
      responses["a4-roleplay"] || "",
      responses["a4-understood"] || "",
      responses["a4-discovered"] || "",
      responses["a5-thanks"] || "",
      responses["a5-sorry"] || "",
      responses["a5-effort"] || "",
      responses["a5-blessing"] ? "예" : "아니오",
      formatDiscPrimary(discProfile),
      discProfile.counts.D,
      discProfile.counts.I,
      discProfile.counts.S,
      discProfile.counts.C,
      responses["disc-self-type"] || "",
      responses["disc-partner-type"] || "",
      responses["disc-difference"] || "",
      responses["disc-conflict"] || "",
      responses["disc-understand"] || "",
    ]
      .map(toCsvValue)
      .join(",");
  });

  const csv = [headers.map(toCsvValue).join(","), ...rows].join("\n");
  downloadBlob("couple-academy-submissions.csv", csv, "text/csv;charset=utf-8");
}

async function deleteSelectedSubmission() {
  const submission = getSelectedSubmission();
  if (!submission) {
    return;
  }

  const confirmed = window.confirm(
    `${submission.participant?.name || "선택한 제출본"}을(를) 삭제할까요? 이 작업은 되돌릴 수 없습니다.`
  );

  if (!confirmed) {
    return;
  }

  const response = await fetch(`/api/admin/submissions/${submission.id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.error || "삭제에 실패했습니다.");
  }

  state.selectedId = "";
  await loadSubmissions();
}

async function tryLogin() {
  const password = document.getElementById("adminPassword").value;
  state.password = password;
  document.getElementById("loginStatus").textContent = "비밀번호 확인 중...";

  try {
    await loadSubmissions();
    sessionStorage.setItem(ADMIN_SESSION_KEY, password);
    showLogin(false);
    document.getElementById("loginStatus").textContent = "비밀번호 확인 완료";
  } catch (error) {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    document.getElementById("loginStatus").textContent = error.message;
    throw error;
  }
}

function bindEvents() {
  document.getElementById("searchInput").addEventListener("input", filterSubmissions);
  document.getElementById("refreshButton").addEventListener("click", async () => {
    await loadSubmissions();
  });
  document.getElementById("exportJson").addEventListener("click", exportJson);
  document.getElementById("exportCsv").addEventListener("click", exportCsv);
  document.getElementById("deleteSubmission").addEventListener("click", async () => {
    try {
      await deleteSelectedSubmission();
    } catch (error) {
      window.alert(error.message);
    }
  });
  document.getElementById("loginButton").addEventListener("click", async () => {
    try {
      await tryLogin();
    } catch (error) {
      setStatus("비밀번호가 올바르지 않거나 서버 응답이 실패했습니다.");
    }
  });
  document.getElementById("adminPassword").addEventListener("keydown", async (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      try {
        await tryLogin();
      } catch (error) {
        setStatus("비밀번호가 올바르지 않거나 서버 응답이 실패했습니다.");
      }
    }
  });
}

async function init() {
  bindEvents();

  if (!SUPPORTS_ADMIN_API) {
    showLogin(false);
    showStaticNotice(true);
    document.getElementById("dashboard").hidden = true;
    document.getElementById("adminMode").textContent =
      "현재 GitHub Pages 정적 배포본입니다. 참가자 화면은 사용할 수 있지만, 운영자 결과판은 서버 API가 있는 버전에서만 동작합니다.";
    setStatus("정적 배포본에서는 운영자 결과판을 사용할 수 없습니다.");
    return;
  }

  await fetchMeta();

  if (state.passwordRequired && !state.password) {
    showLogin(true);
    showStaticNotice(false);
    setStatus("로그인이 필요합니다.");
    return;
  }

  try {
    await loadSubmissions();
    showLogin(false);
    showStaticNotice(false);
  } catch (error) {
    if (state.passwordRequired) {
      showLogin(true);
      showStaticNotice(false);
      document.getElementById("loginStatus").textContent = error.message;
      setStatus("로그인 후 다시 시도해 주세요.");
    } else {
      setStatus(error.message);
      throw error;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  init().catch((error) => {
    console.error(error);
    setStatus(error.message || "운영자 화면을 초기화하지 못했습니다.");
  });
});
