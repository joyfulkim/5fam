const STORAGE_KEY = "couple-academy-our-marriage-workshop";

const likertChoices = [
  { value: "5", label: "매우 그렇다" },
  { value: "4", label: "그렇다" },
  { value: "3", label: "보통" },
  { value: "2", label: "아니다" },
  { value: "1", label: "전혀 아니다" },
];

const discChoiceToType = {
  A: "D",
  B: "I",
  C: "S",
  D: "C",
};

const discTypeMeta = {
  D: {
    title: "주도형",
    traits: "빠름, 결단력, 직설적",
    strength: "추진력",
    conflict: "강하게 보일 수 있음",
  },
  I: {
    title: "사교형",
    traits: "밝음, 표현력, 관계 중심",
    strength: "분위기 메이커",
    conflict: "감정 기복",
  },
  S: {
    title: "안정형",
    traits: "온화, 배려, 안정 추구",
    strength: "편안함",
    conflict: "표현 부족",
  },
  C: {
    title: "신중형",
    traits: "분석, 정확, 신중",
    strength: "체계적",
    conflict: "예민함",
  },
};

const discQuestions = [
  {
    name: "disc-q1",
    prompt: "일이 잘 안 풀릴 때 나는…",
    options: {
      A: "바로 해결하려고 밀어붙인다",
      B: "주변 사람들과 이야기하며 풀고 싶다",
      C: "조용히 참고 기다린다",
      D: "원인을 분석하고 신중하게 접근한다",
    },
  },
  {
    name: "disc-q2",
    prompt: "다른 사람과 갈등이 생기면…",
    options: {
      A: "직접적으로 말하고 정리하려 한다",
      B: "분위기를 부드럽게 만들려 한다",
      C: "갈등을 피하려고 한다",
      D: "상황을 객관적으로 정리하려 한다",
    },
  },
  {
    name: "disc-q3",
    prompt: "나는 결정을 할 때…",
    options: {
      A: "빠르게 결정하는 편이다",
      B: "사람들의 의견을 듣고 결정한다",
      C: "충분히 생각한 후 천천히 결정한다",
      D: "자료를 꼼꼼히 검토 후 결정한다",
    },
  },
  {
    name: "disc-q4",
    prompt: "다른 사람들이 나를 볼 때…",
    options: {
      A: "강하고 추진력 있는 사람",
      B: "밝고 활발한 사람",
      C: "편안하고 안정적인 사람",
      D: "신중하고 꼼꼼한 사람",
    },
  },
  {
    name: "disc-q5",
    prompt: "스트레스를 받으면 나는…",
    options: {
      A: "짜증을 내거나 강하게 표현한다",
      B: "말을 많이 하며 감정을 풀려고 한다",
      C: "혼자 있고 싶어진다",
      D: "더 예민해지고 신중해진다",
    },
  },
  {
    name: "disc-q6",
    prompt: "나는 관계에서…",
    options: {
      A: "주도하는 편이다",
      B: "즐겁고 활기차게 만든다",
      C: "안정적으로 유지하려 한다",
      D: "정확하고 질서를 중요하게 생각한다",
    },
  },
  {
    name: "disc-q7",
    prompt: "칭찬을 받을 때 나는…",
    options: {
      A: "능력 인정받는 것이 좋다",
      B: "사람들에게 인정받는 것이 좋다",
      C: "편안함과 배려를 인정받는 것이 좋다",
      D: "정확함과 성실함을 인정받는 것이 좋다",
    },
  },
  {
    name: "disc-q8",
    prompt: "새로운 환경에 가면…",
    options: {
      A: "빠르게 적응하고 주도한다",
      B: "먼저 사람들과 친해지려 한다",
      C: "천천히 적응한다",
      D: "관찰하며 신중하게 접근한다",
    },
  },
  {
    name: "disc-q9",
    prompt: "대화를 할 때 나는…",
    options: {
      A: "핵심만 말하는 편이다",
      B: "재미있게 이야기하는 편이다",
      C: "상대를 배려하며 듣는 편이다",
      D: "정확하게 말하려 한다",
    },
  },
  {
    name: "disc-q10",
    prompt: "일을 할 때 나는…",
    options: {
      A: "결과 중심이다",
      B: "사람 중심이다",
      C: "안정 중심이다",
      D: "완벽 중심이다",
    },
  },
];

const activities = [
  {
    id: "activity1",
    step: 1,
    shortLabel: "활동지 1",
    path: "./activity1.html",
    title: "우리 부부 지금 상태 점검",
    lead: "지금 우리 부부에게 가장 가까운 상태를 솔직하게 체크해 보세요.",
    description:
      "아래 문장을 읽고 현재 우리 부부에게 가장 가까운 응답을 골라 주세요.",
    groups: [
      { type: "radio", name: "a1-q1" },
      { type: "radio", name: "a1-q2" },
      { type: "radio", name: "a1-q3" },
      { type: "radio", name: "a1-q4" },
      { type: "radio", name: "a1-q5" },
      { type: "radio", name: "a1-q6" },
      { type: "radio", name: "a1-q7" },
      { type: "text", id: "a1-weakness" },
      { type: "text", id: "a1-expectation" },
    ],
  },
  {
    id: "activity2",
    step: 2,
    shortLabel: "활동지 2",
    path: "./activity2.html",
    title: "서로의 마음 듣기",
    lead: "중요한 건 반응보다 경청입니다. 끼어들지 않고 끝까지 들어 주세요.",
    description:
      "질문에 대해 차례로 이야기해 보세요. 중요한 원칙은 끼어들지 않고 끝까지 듣기입니다.",
    groups: [
      { type: "text", id: "a2-love" },
      { type: "text", id: "a2-hurt" },
      { type: "text", id: "a2-hard" },
      { type: "text", id: "a2-request" },
      { type: "text", id: "a2-reflection" },
    ],
  },
  {
    id: "activity3",
    step: 3,
    shortLabel: "활동지 3",
    path: "./activity3.html",
    title: "나는 어떤 사람인가?",
    lead: "스트레스 반응의 차이를 이해하면 오해 대신 해석이 시작됩니다.",
    description: "스트레스를 받을 때의 반응을 체크해 보세요. 여러 개를 선택해도 됩니다.",
    groups: [
      {
        type: "checkboxAny",
        ids: ["a3-self-talkative", "a3-self-quiet", "a3-self-aggressive", "a3-self-alone"],
      },
      {
        type: "checkboxAny",
        ids: [
          "a3-partner-talkative",
          "a3-partner-quiet",
          "a3-partner-sensitive",
          "a3-partner-alone",
        ],
      },
      { type: "text", id: "a3-difference" },
      { type: "text", id: "a3-change" },
    ],
  },
  {
    id: "activity4",
    step: 4,
    shortLabel: "활동지 4",
    path: "./activity4.html",
    title: "역할 바꾸기 체험",
    lead: "최근 갈등을 상대의 입장에서 다시 말하며 마음의 위치를 바꿔 봅니다.",
    description:
      "최근 있었던 갈등 하나를 떠올려 보고, 상대의 입장에서 다시 말해 보세요.",
    groups: [
      { type: "text", id: "a4-situation" },
      { type: "text", id: "a4-roleplay" },
      { type: "text", id: "a4-understood" },
      { type: "text", id: "a4-discovered" },
    ],
  },
  {
    id: "activity5",
    step: 5,
    shortLabel: "활동지 5",
    path: "./activity5.html",
    title: "축복 선언",
    lead: "감사와 미안함, 앞으로의 다짐을 직접 말하듯 적으며 마무리해 보세요.",
    description:
      "배우자에게 직접 말하듯 적어 보세요. 마지막 문장은 함께 읽기를 선택할 수 있습니다.",
    groups: [
      { type: "text", id: "a5-thanks" },
      { type: "text", id: "a5-sorry" },
      { type: "text", id: "a5-effort" },
    ],
  },
  {
    id: "disc",
    step: 6,
    shortLabel: "DISC 검사",
    path: "./disc.html",
    pageEyebrow: "DISC 검사",
    sectionLabel: "DISC 검사",
    title: "DISC 간이 검사",
    lead: "정답 없는 10문항 선택을 통해 나와 배우자의 기본 성향을 가볍게 살펴보세요.",
    description:
      "각 문항마다 나와 가장 가까운 선택지 하나를 직관적으로 골라 보세요. 가장 많이 나온 유형이 현재의 기본 성향입니다.",
    groups: discQuestions.map((question) => ({ type: "radio", name: question.name })),
  },
];

const totalActivities = activities.length;

const flowPages = [
  { id: "landing", shortLabel: "참가 정보", path: "./index.html" },
  ...activities.map((activity) => ({
    id: activity.id,
    shortLabel: activity.shortLabel,
    path: activity.path,
  })),
  { id: "summary", shortLabel: "제출", path: "./summary.html" },
];

const activityMap = Object.fromEntries(activities.map((activity) => [activity.id, activity]));
const scoreGroups = ["a1-q1", "a1-q2", "a1-q3", "a1-q4", "a1-q5", "a1-q6", "a1-q7"];
const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost"]);
const SUPPORTS_SERVER_SUBMIT = LOCAL_HOSTS.has(window.location.hostname);

const currentPageId = document.body.dataset.page || "landing";
let saveTimer = null;
let submitInFlight = false;

function createId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return `${prefix}-${window.crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getActivity(activityId) {
  return activityMap[activityId] || null;
}

function getFlowPage(pageId) {
  return flowPages.find((page) => page.id === pageId) || flowPages[0];
}

function getPageIndex(pageId) {
  return flowPages.findIndex((page) => page.id === pageId);
}

function getPrevPage(pageId) {
  const index = getPageIndex(pageId);
  return flowPages[Math.max(index - 1, 0)];
}

function getNextPage(pageId) {
  const index = getPageIndex(pageId);
  return flowPages[Math.min(index + 1, flowPages.length - 1)];
}

function formatDateTime(value, options = {}) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    ...options,
  }).format(new Date(value));
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function readSnapshot() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return normalizeSnapshot(null);
  }

  try {
    return normalizeSnapshot(JSON.parse(raw));
  } catch (error) {
    console.error("저장된 데이터를 읽지 못했습니다.", error);
    return normalizeSnapshot(null);
  }
}

function normalizeSnapshot(snapshot) {
  const responses =
    snapshot && snapshot.responses && typeof snapshot.responses === "object"
      ? snapshot.responses
      : {};

  return {
    draftId: snapshot?.draftId || createId("draft"),
    lastSubmissionId: snapshot?.lastSubmissionId || "",
    lastSubmittedAt: snapshot?.lastSubmittedAt || "",
    updatedAt: snapshot?.updatedAt || "",
    responses,
    derived: buildDerived(responses),
  };
}

function persistSnapshot(snapshot) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

function buildDerived(responses) {
  const metrics = getCompletionMetricsFromResponses(responses);
  return {
    connectionScore: computeConnectionScoreFromResponses(responses),
    activityStatuses: getActivityStatusesFromResponses(responses),
    ...metrics,
  };
}

function getAllFieldsOnPage() {
  return [...document.querySelectorAll("input, textarea")];
}

function collectPageResponses() {
  const responses = {};

  getAllFieldsOnPage().forEach((field) => {
    if (field.type === "radio") {
      if (field.checked) {
        responses[field.name] = field.value;
      }
      return;
    }

    if (field.type === "checkbox") {
      responses[field.id] = field.checked;
      return;
    }

    responses[field.id] = field.value;
  });

  return responses;
}

function buildCurrentSnapshot({ persist = false } = {}) {
  const base = readSnapshot();
  const responses = { ...base.responses, ...collectPageResponses() };
  const snapshot = normalizeSnapshot({
    ...base,
    responses,
    updatedAt: new Date().toISOString(),
  });

  if (persist) {
    persistSnapshot(snapshot);
  }

  return snapshot;
}

function restorePageInputs(responses) {
  getAllFieldsOnPage().forEach((field) => {
    if (field.type === "radio") {
      field.checked = responses[field.name] === field.value;
      return;
    }

    if (field.type === "checkbox") {
      field.checked = Boolean(responses[field.id]);
      return;
    }

    field.value = responses[field.id] ?? "";
  });
}

function isGroupAnsweredFromResponses(group, responses) {
  if (group.type === "text") {
    return Boolean(String(responses[group.id] || "").trim());
  }

  if (group.type === "radio") {
    return Boolean(responses[group.name]);
  }

  if (group.type === "checkboxAny") {
    return group.ids.some((id) => Boolean(responses[id]));
  }

  return false;
}

function getActivityStatusesFromResponses(responses) {
  return activities.map((activity) => {
    const answeredCount = activity.groups.filter((group) => {
      return isGroupAnsweredFromResponses(group, responses);
    }).length;

    if (answeredCount === 0) {
      return { id: activity.id, label: activity.title, state: "idle" };
    }

    if (answeredCount === activity.groups.length) {
      return { id: activity.id, label: activity.title, state: "complete" };
    }

    return { id: activity.id, label: activity.title, state: "progress" };
  });
}

function getCompletionMetricsFromResponses(responses) {
  const totalGroups = activities.reduce((sum, activity) => sum + activity.groups.length, 0);
  const answeredGroups = activities.reduce((sum, activity) => {
    return (
      sum +
      activity.groups.filter((group) => isGroupAnsweredFromResponses(group, responses)).length
    );
  }, 0);
  const completedActivities = activities.filter((activity) => {
    return activity.groups.every((group) => isGroupAnsweredFromResponses(group, responses));
  }).length;

  return {
    totalGroups,
    answeredGroups,
    completedActivities,
  };
}

function computeConnectionScoreFromResponses(responses) {
  const values = scoreGroups
    .map((name) => Number(responses[name]))
    .filter((value) => Number.isFinite(value) && value > 0);

  if (!values.length) {
    return null;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function getDiscProfileFromResponses(responses) {
  const counts = {
    D: 0,
    I: 0,
    S: 0,
    C: 0,
  };

  discQuestions.forEach((question) => {
    const answer = responses[question.name];
    const type = discChoiceToType[answer];
    if (type) {
      counts[type] += 1;
    }
  });

  const answered = discQuestions.filter((question) => Boolean(responses[question.name])).length;
  const maxCount = Math.max(...Object.values(counts));
  const primaryTypes =
    maxCount > 0
      ? Object.entries(counts)
          .filter(([, count]) => count === maxCount)
          .map(([type]) => type)
      : [];

  return {
    counts,
    answered,
    primaryTypes,
  };
}

function formatDiscPrimary(profile) {
  if (!profile.primaryTypes.length) {
    return "-";
  }

  if (profile.primaryTypes.length === 1) {
    const code = profile.primaryTypes[0];
    return `${code} (${discTypeMeta[code].title})`;
  }

  return `복합형 (${profile.primaryTypes
    .map((code) => `${code} ${discTypeMeta[code].title}`)
    .join(" / ")})`;
}

function canSubmitFromResponses(responses) {
  const hasName = Boolean(String(responses.participantName || "").trim());
  const allActivitiesComplete = activities.every((activity) => {
    return activity.groups.every((group) => isGroupAnsweredFromResponses(group, responses));
  });

  return hasName && allActivitiesComplete;
}

function getRecommendedPath(responses) {
  const nextActivity = activities.find((activity) => {
    return !activity.groups.every((group) => isGroupAnsweredFromResponses(group, responses));
  });

  return nextActivity ? nextActivity.path : "./summary.html";
}

function updateSaveStatus(message) {
  setText("saveStatus", message);
}

function updateServerStatus(message) {
  const finalMessage = SUPPORTS_SERVER_SUBMIT
    ? message
    : "GitHub Pages 배포본: 작성 내용은 이 브라우저에만 임시 저장됩니다.";
  setText("serverSyncStatus", finalMessage);
  setText("submitStatus", finalMessage);
}

function updateDeploymentModeHints() {
  const help = document.getElementById("serverModeHint");
  const adminLink = document.getElementById("adminLink");
  const adminNotice = document.getElementById("staticAdminNotice");

  if (help) {
    help.textContent = SUPPORTS_SERVER_SUBMIT
      ? "지금 작성 내용은 이 기기에 임시 저장되고, 마지막 제출 시 운영자 결과판에 반영됩니다."
      : "GitHub Pages 배포본에서는 작성 내용이 이 브라우저에만 임시 저장됩니다. 서버 제출과 운영자 결과판은 로컬 서버 버전에서 사용할 수 있어요.";
  }

  if (adminLink) {
    adminLink.hidden = !SUPPORTS_SERVER_SUBMIT;
  }

  if (adminNotice) {
    adminNotice.hidden = SUPPORTS_SERVER_SUBMIT;
  }
}

function progressMessage(progress) {
  if (progress === 0) {
    return "아직 시작 전이에요. 먼저 참가자 정보를 적고 활동지 1부터 시작해 보세요.";
  }

  if (progress < 40) {
    return "솔직한 답변이 쌓이고 있어요. 한 장씩 차분히 이어가 보세요.";
  }

  if (progress < 80) {
    return "좋아요. 서로를 이해하는 대화가 점점 더 선명해지고 있어요.";
  }

  if (progress < 100) {
    return "거의 다 왔어요. 마지막 활동과 제출 페이지만 남았습니다.";
  }

  return "모든 활동과 DISC 검사가 채워졌어요. 마지막 제출 페이지에서 운영자에게 전달해 보세요.";
}

function updateProgressArea(snapshot) {
  const { totalGroups, answeredGroups, completedActivities } = snapshot.derived;
  const progress = totalGroups === 0 ? 0 : Math.round((answeredGroups / totalGroups) * 100);

  setText("progressValue", `${progress}%`);
  setText("completionCount", `${completedActivities} / ${totalActivities} 활동 완료`);

  const progressBar = document.getElementById("progressBar");
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  setText("progressLabel", progressMessage(progress));
}

function updateScoreCard(snapshot) {
  const scoreElement = document.getElementById("connectionScore");
  const messageElement = document.getElementById("connectionMessage");

  if (!scoreElement || !messageElement) {
    return;
  }

  const average = snapshot.derived.connectionScore;

  if (average === null) {
    scoreElement.textContent = "-";
    messageElement.textContent =
      "활동지 1을 작성하면 현재 대화의 온도를 가볍게 확인할 수 있어요.";
    return;
  }

  scoreElement.textContent = average.toFixed(1);

  if (average >= 4.3) {
    messageElement.textContent = "따뜻한 연결감이 느껴져요. 오늘은 강점을 더 자주 말로 확인해 보세요.";
  } else if (average >= 3.3) {
    messageElement.textContent = "기본적인 신뢰가 보여요. 놓치고 있던 감정도 함께 살펴보면 더 좋아져요.";
  } else if (average >= 2.3) {
    messageElement.textContent = "대화의 틈이 보입니다. 활동지 2와 4가 특별히 도움이 될 수 있어요.";
  } else {
    messageElement.textContent = "지금은 점검이 꼭 필요한 시기일 수 있어요. 정답보다 솔직함에 집중해 보세요.";
  }
}

function updateActivityBadges(snapshot) {
  snapshot.derived.activityStatuses.forEach((activityStatus) => {
    const badge = document.querySelector(`[data-status-for="${activityStatus.id}"]`);

    if (!badge) {
      return;
    }

    badge.textContent =
      activityStatus.state === "idle"
        ? "시작 전"
        : activityStatus.state === "complete"
          ? "완료"
          : "진행 중";

    badge.classList.remove("status-progress", "status-complete");
    if (activityStatus.state === "progress") {
      badge.classList.add("status-progress");
    }
    if (activityStatus.state === "complete") {
      badge.classList.add("status-complete");
    }
  });
}

function updateBlessingCard(snapshot) {
  const blessingCard = document.getElementById("blessingCard");
  const blessingToggle = document.getElementById("a5-blessing");

  if (!blessingCard || !blessingToggle) {
    return;
  }

  blessingCard.hidden = !Boolean(snapshot.responses["a5-blessing"]);
}

function updateSummaryList(snapshot) {
  const list = document.getElementById("summaryList");
  if (!list) {
    return;
  }

  list.innerHTML = "";

  snapshot.derived.activityStatuses.forEach((activityStatus) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    const detail = document.createElement("span");

    title.textContent = `${activityMap[activityStatus.id].shortLabel} · ${activityStatus.label}`;
    detail.textContent =
      activityStatus.state === "idle"
        ? "시작 전"
        : activityStatus.state === "complete"
          ? "완료"
          : "진행 중";

    item.append(title, detail);
    list.append(item);
  });
}

function updateDiscInsights(snapshot) {
  const profile = getDiscProfileFromResponses(snapshot.responses);
  const primaryLabel = formatDiscPrimary(profile);

  setText("discPrimaryType", primaryLabel === "-" ? "아직 계산 전" : primaryLabel);
  setText("discCountD", String(profile.counts.D));
  setText("discCountI", String(profile.counts.I));
  setText("discCountS", String(profile.counts.S));
  setText("discCountC", String(profile.counts.C));
  setText("summaryDiscType", primaryLabel);

  const message =
    profile.answered === 0
      ? "10문항을 모두 선택하면 기본 성향이 자동으로 계산됩니다."
      : profile.answered < discQuestions.length
        ? `현재 ${profile.answered}개 문항이 선택되었어요. 남은 문항도 이어서 골라 보세요.`
        : profile.primaryTypes.length === 1
          ? `${primaryLabel} 경향이 가장 크게 나타났어요. 아래 설명과 대화 질문으로 서로를 더 이해해 보세요.`
          : `가장 높은 점수가 두 유형 이상으로 나왔어요. 여러 성향이 함께 나타나는 복합형으로 볼 수 있습니다.`;

  setText("discPrimarySummary", message);
  setText("summaryDiscHint", message);

  document.querySelectorAll("[data-disc-card]").forEach((card) => {
    card.classList.toggle("is-active", profile.primaryTypes.includes(card.dataset.discCard));
  });
}

function updateParticipantSummary(snapshot) {
  const name = String(snapshot.responses.participantName || "").trim();
  const group = String(snapshot.responses.groupName || "").trim();

  setText("participantDisplayName", name || "참가자 정보 미입력");
  setText("participantDisplayGroup", group || "조 / 소속 미입력");
  setText("summaryParticipantName", name || "참가자 정보 미입력");
  setText("summaryParticipantGroup", group || "조 / 소속 미입력");
}

function updateLandingControls(snapshot) {
  const startButton = document.getElementById("beginJourney");
  const hint = document.getElementById("landingStateHint");
  if (!startButton) {
    return;
  }

  const hasName = Boolean(String(snapshot.responses.participantName || "").trim());
  const nextPath = getRecommendedPath(snapshot.responses);
  startButton.href = nextPath;
  startButton.setAttribute("aria-disabled", hasName ? "false" : "true");
  startButton.classList.toggle("is-disabled", !hasName);
  startButton.textContent =
    snapshot.derived.completedActivities > 0 ? "이어서 진행하기" : "활동지 1 시작하기";
  startButton.dataset.nextPath = nextPath;

  if (hint) {
    if (!hasName) {
      hint.textContent = "이름을 입력하면 첫 활동지로 이동할 수 있어요.";
    } else if (snapshot.derived.completedActivities === 0) {
      hint.textContent = "좋아요. 이제 활동지 1부터 차분히 시작해 보세요.";
    } else {
      hint.textContent = `지금까지 ${snapshot.derived.completedActivities}개 활동을 마쳤어요. 이어서 진행할 수 있습니다.`;
    }
  }
}

function updateSubmissionArea(snapshot) {
  const submitButton = document.getElementById("submitSurvey");
  const submitHint = document.getElementById("submitHint");
  const submitStateLabel = document.getElementById("submitStateLabel");
  const lastSubmittedAt = document.getElementById("lastSubmittedAt");
  const lastSubmissionId = document.getElementById("lastSubmissionId");
  const hasName = Boolean(String(snapshot.responses.participantName || "").trim());
  const ready = canSubmitFromResponses(snapshot.responses);

  if (!SUPPORTS_SERVER_SUBMIT) {
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "GitHub Pages 배포본에서는 서버 제출 불가";
    }

    if (submitStateLabel) {
      if (!hasName) {
        submitStateLabel.textContent = "참가 정보 입력 대기";
      } else if (!ready) {
        submitStateLabel.textContent = "활동지 작성 진행 중";
      } else {
        submitStateLabel.textContent = "로컬 저장 완료";
      }
    }

    if (submitHint) {
      if (!hasName) {
        submitHint.textContent = "부부 이름 또는 닉네임을 먼저 입력해 주세요.";
      } else if (!ready) {
        submitHint.textContent =
          "모든 활동지와 DISC 검사를 채우면 이 브라우저에 완성본이 저장됩니다.";
      } else {
        submitHint.textContent =
          "현재 GitHub Pages 배포본에서는 서버 제출이 비활성화되어 있습니다. 대신 요약 복사나 인쇄 기능은 계속 사용할 수 있어요.";
      }
    }

    if (lastSubmittedAt) {
      lastSubmittedAt.textContent = "정적 배포본에서는 서버 제출 기록이 남지 않아요.";
    }

    if (lastSubmissionId) {
      lastSubmissionId.textContent = "-";
    }

    return;
  }

  if (submitButton) {
    submitButton.disabled = !ready || submitInFlight;
    submitButton.textContent = submitInFlight ? "제출 중..." : "운영자에게 제출하기";
  }

  if (submitStateLabel) {
    if (!hasName) {
      submitStateLabel.textContent = "참가 정보 입력 대기";
    } else if (!ready) {
      submitStateLabel.textContent = "활동지 작성 진행 중";
    } else if (snapshot.lastSubmittedAt) {
      submitStateLabel.textContent = "제출 준비 완료 / 재제출 가능";
    } else {
      submitStateLabel.textContent = "제출 준비 완료";
    }
  }

  if (submitHint) {
    if (!hasName) {
      submitHint.textContent = "부부 이름 또는 닉네임을 먼저 입력해 주세요.";
    } else if (!ready) {
      submitHint.textContent =
        "모든 활동지와 DISC 검사를 채우면 마지막 제출 버튼이 활성화됩니다.";
    } else {
      submitHint.textContent =
        "좋아요. 지금 제출하면 운영자 화면에 이 부부의 답변이 저장되고, 다시 제출하면 기존 기록이 갱신됩니다.";
    }
  }

  if (lastSubmittedAt) {
    lastSubmittedAt.textContent = snapshot.lastSubmittedAt
      ? formatDateTime(snapshot.lastSubmittedAt)
      : "아직 없음";
  }

  if (lastSubmissionId) {
    lastSubmissionId.textContent = snapshot.lastSubmissionId || "-";
  }
}

function renderStepNav(snapshot) {
  const nav = document.getElementById("stepNav");
  if (!nav) {
    return;
  }

  nav.innerHTML = flowPages
    .map((page) => {
      return `<a href="${page.path}" data-step-id="${page.id}" data-save-before-nav>${page.shortLabel}</a>`;
    })
    .join("");

  updateStepNav(snapshot);
}

function updateStepNav(snapshot) {
  const currentStatuses = Object.fromEntries(
    snapshot.derived.activityStatuses.map((activityStatus) => [activityStatus.id, activityStatus.state])
  );
  const participantReady = Boolean(String(snapshot.responses.participantName || "").trim());

  document.querySelectorAll("[data-step-id]").forEach((link) => {
    const stepId = link.dataset.stepId;
    link.classList.remove("is-current", "is-complete");
    link.removeAttribute("aria-current");

    if (stepId === currentPageId) {
      link.classList.add("is-current");
      link.setAttribute("aria-current", "page");
      return;
    }

    if (stepId === "landing" && participantReady) {
      link.classList.add("is-complete");
    }

    if (currentStatuses[stepId] === "complete") {
      link.classList.add("is-complete");
    }

    if (stepId === "summary" && canSubmitFromResponses(snapshot.responses)) {
      link.classList.add("is-complete");
    }
  });
}

function renderActivityPage() {
  const activity = getActivity(currentPageId);
  const mount = document.getElementById("activityMount");

  if (!activity || !mount) {
    return;
  }

  setText("pageEyebrow", activity.pageEyebrow || activity.sectionLabel || `활동지 ${activity.step}`);
  setText("pageTitle", activity.title);
  setText("pageLead", activity.lead);

  const prevPage = getPrevPage(currentPageId);
  const nextPage = getNextPage(currentPageId);

  document.querySelectorAll('[data-role="prev-step"]').forEach((link) => {
    link.href = prevPage.path;
    link.textContent = prevPage.id === "landing" ? "참가 정보로" : `${getFlowPage(prevPage.id).shortLabel}로`;
  });

  document.querySelectorAll('[data-role="next-step"]').forEach((link) => {
    link.href = nextPage.path;
    link.textContent = nextPage.id === "summary" ? "제출 페이지로" : `${getFlowPage(nextPage.id).shortLabel}로`;
  });

  setText(
    "pageActionTitle",
    nextPage.id === "summary" ? "마지막 제출 페이지만 남아 있어요" : `${nextPage.shortLabel}로 이어서 가기`
  );

  setText(
    "pageActionDescription",
    nextPage.id === "summary"
      ? "이제 모든 활동과 DISC 검사를 정리하고 운영자에게 제출할 차례입니다."
      : `${nextPage.shortLabel}에서 오늘의 대화를 한 걸음 더 깊게 이어가 보세요.`
  );

  mount.innerHTML = renderActivityMarkup(activity);
}

function renderActivityMarkup(activity) {
  if (activity.id === "activity1") {
    return renderActivityOne(activity);
  }

  if (activity.id === "activity2") {
    return renderActivityTwo(activity);
  }

  if (activity.id === "activity3") {
    return renderActivityThree(activity);
  }

  if (activity.id === "activity4") {
    return renderActivityFour(activity);
  }

  if (activity.id === "disc") {
    return renderDiscActivity(activity);
  }

  return renderActivityFive(activity);
}

function renderActivityHeader(activity) {
  return `
    <div class="activity-header">
      <div>
        <p class="section-kicker">${activity.sectionLabel || `활동지 ${activity.step}`}</p>
        <h2>${activity.title}</h2>
      </div>
      <span class="status-badge" data-status-for="${activity.id}">시작 전</span>
    </div>
    <p class="activity-description">${activity.description}</p>
  `;
}

function renderLikertRow(name, question) {
  return `
    <div class="likert-row">
      <div class="likert-question"><p>${question}</p></div>
      <div class="likert-options">
        ${likertChoices
          .map((choice) => {
            const inputId = `${name}-${choice.value}`;
            return `
              <input id="${inputId}" type="radio" name="${name}" value="${choice.value}" />
              <label for="${inputId}">${choice.label}</label>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderDiscOption(name, code, label) {
  const inputId = `${name}-${code}`;
  return `
    <input id="${inputId}" type="radio" name="${name}" value="${code}" />
    <label for="${inputId}">
      <strong>${code}</strong>
      <span>${label}</span>
    </label>
  `;
}

function renderDiscRow(question, index) {
  return `
    <div class="disc-row">
      <div class="likert-question">
        <p>${index + 1}. ${question.prompt}</p>
      </div>
      <div class="disc-options">
        ${Object.entries(question.options)
          .map(([code, label]) => renderDiscOption(question.name, code, label))
          .join("")}
      </div>
    </div>
  `;
}

function renderActivityOne(activity) {
  const questions = [
    { name: "a1-q1", label: "우리는 함께 웃는 시간이 있다" },
    { name: "a1-q2", label: "우리는 서로의 이야기를 잘 들어준다" },
    { name: "a1-q3", label: "나는 배우자에게 이해받고 있다고 느낀다" },
    { name: "a1-q4", label: "우리는 갈등이 있어도 대화로 풀려고 한다" },
    { name: "a1-q5", label: "나는 배우자에게 고마움을 표현한다" },
    { name: "a1-q6", label: "우리는 신앙적으로 함께하는 시간이 있다" },
    { name: "a1-q7", label: "나는 배우자와 있을 때 편안하다" },
  ];

  return `
    ${renderActivityHeader(activity)}
    <div class="likert-board" role="group" aria-label="부부 상태 점검 문항">
      ${questions.map((question) => renderLikertRow(question.name, question.label)).join("")}
    </div>
    <div class="reflection-grid">
      <label class="field">
        <span>내가 가장 부족하다고 느낀 영역은 무엇인가?</span>
        <textarea
          id="a1-weakness"
          rows="3"
          placeholder="예: 대화는 하지만 진심으로 들어주는 시간이 부족한 것 같아요."
        ></textarea>
      </label>
      <label class="field">
        <span>배우자에게 기대하는 것은 무엇인가?</span>
        <textarea
          id="a1-expectation"
          rows="3"
          placeholder="예: 해결보다 먼저 내 마음을 들어주면 좋겠어요."
        ></textarea>
      </label>
    </div>
  `;
}

function renderActivityTwo(activity) {
  return `
    ${renderActivityHeader(activity)}
    <div class="quote-strip">
      <div>“당신이 그렇게 느꼈다는 걸 이해해”</div>
      <div>“그동안 몰라줘서 미안해”</div>
    </div>
    <div class="stack-fields">
      <label class="field">
        <span>1. 내가 가장 사랑받는다고 느낄 때는 언제인가?</span>
        <textarea id="a2-love" rows="3"></textarea>
      </label>
      <label class="field">
        <span>2. 내가 가장 서운했던 순간은 언제인가?</span>
        <textarea id="a2-hurt" rows="3"></textarea>
      </label>
      <label class="field">
        <span>3. 내가 요즘 가장 힘든 것은 무엇인가?</span>
        <textarea id="a2-hard" rows="3"></textarea>
      </label>
      <label class="field">
        <span>4. 배우자가 이것만 해줘도 좋겠다고 느끼는 것은?</span>
        <textarea id="a2-request" rows="3"></textarea>
      </label>
      <label class="field">
        <span>느낀 점</span>
        <textarea
          id="a2-reflection"
          rows="4"
          placeholder="상대의 이야기를 들으며 어떤 감정이 들었는지 적어 보세요."
        ></textarea>
      </label>
    </div>
  `;
}

function renderCheckOption(id, name, label) {
  return `
    <label class="check-option">
      <input id="${id}" name="${name}" type="checkbox" />
      <span>${label}</span>
    </label>
  `;
}

function renderActivityThree(activity) {
  return `
    ${renderActivityHeader(activity)}
    <div class="choice-panels">
      <article class="choice-panel">
        <h3>나는 스트레스를 받으면…</h3>
        ${renderCheckOption("a3-self-talkative", "a3-self", "말이 많아진다")}
        ${renderCheckOption("a3-self-quiet", "a3-self", "말을 안 하게 된다")}
        ${renderCheckOption("a3-self-aggressive", "a3-self", "공격적으로 반응한다")}
        ${renderCheckOption("a3-self-alone", "a3-self", "혼자 있고 싶어진다")}
      </article>
      <article class="choice-panel">
        <h3>배우자는 스트레스를 받으면…</h3>
        ${renderCheckOption("a3-partner-talkative", "a3-partner", "말이 많아진다")}
        ${renderCheckOption("a3-partner-quiet", "a3-partner", "말을 안 하게 된다")}
        ${renderCheckOption("a3-partner-sensitive", "a3-partner", "예민해진다")}
        ${renderCheckOption("a3-partner-alone", "a3-partner", "혼자 있으려 한다")}
      </article>
    </div>
    <div class="reflection-grid">
      <label class="field">
        <span>우리는 이렇게 다르다</span>
        <textarea id="a3-difference" rows="4"></textarea>
      </label>
      <label class="field">
        <span>그래서 내가 바꿀 수 있는 한 가지는</span>
        <textarea id="a3-change" rows="4"></textarea>
      </label>
    </div>
  `;
}

function renderActivityFour(activity) {
  return `
    ${renderActivityHeader(activity)}
    <div class="stack-fields">
      <label class="field">
        <span>상황</span>
        <textarea id="a4-situation" rows="4"></textarea>
      </label>
      <label class="field">
        <span>상대 입장에서 말해보기</span>
        <textarea
          id="a4-roleplay"
          rows="5"
          placeholder="남편은 아내의 입장으로, 아내는 남편의 입장으로 말해 보세요."
        ></textarea>
      </label>
    </div>
    <div class="reflection-grid">
      <label class="field">
        <span>이해가 되었던 부분</span>
        <textarea id="a4-understood" rows="4"></textarea>
      </label>
      <label class="field">
        <span>새롭게 알게 된 점</span>
        <textarea id="a4-discovered" rows="4"></textarea>
      </label>
    </div>
  `;
}

function renderActivityFive(activity) {
  return `
    ${renderActivityHeader(activity)}
    <div class="stack-fields">
      <label class="field">
        <span>1. 내가 당신에게 감사한 점</span>
        <textarea id="a5-thanks" rows="3"></textarea>
      </label>
      <label class="field">
        <span>2. 내가 당신에게 미안한 점</span>
        <textarea id="a5-sorry" rows="3"></textarea>
      </label>
      <label class="field">
        <span>3. 앞으로 내가 노력하고 싶은 한 가지</span>
        <textarea id="a5-effort" rows="3"></textarea>
      </label>
    </div>
    <label class="blessing-toggle">
      <input id="a5-blessing" type="checkbox" />
      <span>함께 읽기 문장을 포함해서 마무리할래요</span>
    </label>
    <div class="blessing-card" id="blessingCard" hidden>
      <p class="section-kicker">함께 읽기</p>
      <p>“나는 당신을 하나님이 내게 주신 소중한 사람으로 다시 받아들입니다.”</p>
    </div>
  `;
}

function renderDiscActivity(activity) {
  return `
    ${renderActivityHeader(activity)}
    <div class="disc-intro-card">
      <strong>안내</strong>
      <p>아래 문항을 읽고 나와 가장 가까운 것 하나를 선택하세요. 정답은 없고, 직관적으로 고르면 됩니다.</p>
    </div>
    <div class="disc-board" role="group" aria-label="DISC 간이 검사 문항">
      ${discQuestions.map((question, index) => renderDiscRow(question, index)).join("")}
    </div>
    <div class="summary-grid disc-dashboard">
      <article class="summary-panel">
        <p class="section-kicker">현재 결과</p>
        <h3 id="discPrimaryType">아직 계산 전</h3>
        <p class="activity-description" id="discPrimarySummary">
          10문항을 모두 선택하면 기본 성향이 자동으로 계산됩니다.
        </p>
        <div class="disc-score-grid">
          <div><span>D</span><strong id="discCountD">0</strong></div>
          <div><span>I</span><strong id="discCountI">0</strong></div>
          <div><span>S</span><strong id="discCountS">0</strong></div>
          <div><span>C</span><strong id="discCountC">0</strong></div>
        </div>
      </article>
      <article class="summary-panel">
        <p class="section-kicker">점수 계산</p>
        <h3>A = D / B = I / C = S / D = C</h3>
        <p class="activity-description">
          선택지 개수를 세어 가장 많은 유형이 현재의 기본 성향입니다.
        </p>
      </article>
    </div>
    <div class="disc-type-grid">
      ${Object.entries(discTypeMeta)
        .map(([code, info]) => {
          return `
            <article class="disc-type-card" data-disc-card="${code}">
              <p class="section-kicker">${code}</p>
              <h3>${info.title}</h3>
              <p><strong>특징</strong> ${info.traits}</p>
              <p><strong>장점</strong> ${info.strength}</p>
              <p><strong>갈등 포인트</strong> ${info.conflict}</p>
            </article>
          `;
        })
        .join("")}
    </div>
    <div class="disc-dialogue-card">
      <div class="activity-header">
        <div>
          <p class="section-kicker">부부 대화 질문</p>
          <h2>서로 이야기해 보세요</h2>
        </div>
      </div>
      <div class="reflection-grid disc-dialogue-grid">
        <label class="field">
          <span>1. 나는 어떤 유형인가?</span>
          <textarea id="disc-self-type" rows="3" placeholder="예: 나는 D 성향이 강하고, 빨리 결론을 내고 싶어하는 편이에요."></textarea>
        </label>
        <label class="field">
          <span>2. 배우자는 어떤 유형인가?</span>
          <textarea id="disc-partner-type" rows="3"></textarea>
        </label>
        <label class="field">
          <span>3. 서로 다른 점은 무엇인가?</span>
          <textarea id="disc-difference" rows="3"></textarea>
        </label>
        <label class="field">
          <span>4. 그래서 갈등이 생겼던 순간은?</span>
          <textarea id="disc-conflict" rows="3"></textarea>
        </label>
        <label class="field">
          <span>5. 앞으로 이해할 수 있는 한 가지는?</span>
          <textarea id="disc-understand" rows="3"></textarea>
        </label>
      </div>
    </div>
  `;
}

function updatePage(snapshot) {
  updateProgressArea(snapshot);
  updateScoreCard(snapshot);
  updateActivityBadges(snapshot);
  updateBlessingCard(snapshot);
  updateSummaryList(snapshot);
  updateDiscInsights(snapshot);
  updateParticipantSummary(snapshot);
  updateDeploymentModeHints();
  updateLandingControls(snapshot);
  updateSubmissionArea(snapshot);
  updateStepNav(snapshot);

  if (snapshot.lastSubmittedAt) {
    updateServerStatus(`${formatDateTime(snapshot.lastSubmittedAt)} 제출 완료`);
  } else {
    updateServerStatus("아직 서버 제출 전");
  }
}

function saveState({ showMessage = true } = {}) {
  const snapshot = buildCurrentSnapshot({ persist: true });

  if (showMessage) {
    updateSaveStatus(
      `${formatDateTime(snapshot.updatedAt, { hour: "numeric", minute: "2-digit" })} 임시 저장됨`
    );
  }

  updatePage(snapshot);
  return snapshot;
}

function flushSave() {
  window.clearTimeout(saveTimer);
  return saveState({ showMessage: false });
}

function scheduleSave() {
  updateSaveStatus("입력 중… 임시 저장 준비");
  const snapshot = buildCurrentSnapshot({ persist: false });
  updatePage(snapshot);
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    saveState();
  }, 180);
}

function buildSubmissionPayload(snapshot) {
  return {
    draftId: snapshot.draftId,
    participantName: String(snapshot.responses.participantName || "").trim(),
    groupName: String(snapshot.responses.groupName || "").trim(),
    responses: snapshot.responses,
    derived: {
      connectionScore:
        snapshot.derived.connectionScore === null
          ? null
          : Number(snapshot.derived.connectionScore.toFixed(2)),
      activityStatuses: snapshot.derived.activityStatuses,
      totalGroups: snapshot.derived.totalGroups,
      answeredGroups: snapshot.derived.answeredGroups,
      completedActivities: snapshot.derived.completedActivities,
    },
  };
}

function syncSnapshotWithSubmission(snapshot, submission) {
  const nextSnapshot = normalizeSnapshot({
    ...snapshot,
    draftId: submission.draftId,
    lastSubmissionId: submission.id,
    lastSubmittedAt: submission.submittedAt,
    responses: snapshot.responses,
  });

  persistSnapshot(nextSnapshot);
  return nextSnapshot;
}

async function submitSurvey() {
  let snapshot = flushSave();

  if (!SUPPORTS_SERVER_SUBMIT) {
    window.alert(
      "이 GitHub Pages 배포본은 정적 사이트라서 서버 제출이 지원되지 않습니다. 작성 내용은 이 브라우저에 임시 저장되며, 요약 복사나 인쇄는 계속 사용할 수 있어요."
    );
    return;
  }

  if (!String(snapshot.responses.participantName || "").trim()) {
    window.alert("제출 전에 부부 이름 또는 닉네임을 입력해 주세요.");
    window.location.href = "./index.html";
    return;
  }

  if (!canSubmitFromResponses(snapshot.responses)) {
    window.alert("모든 활동지와 DISC 검사를 채운 뒤 제출해 주세요.");
    return;
  }

  submitInFlight = true;
  updateSubmissionArea(snapshot);
  updateServerStatus("서버에 제출 중...");

  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildSubmissionPayload(snapshot)),
    });

    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error(result.error || "제출에 실패했습니다.");
    }

    snapshot = syncSnapshotWithSubmission(snapshot, result.submission);
    updateSaveStatus("현재 작성본과 제출본이 동기화되었어요");
    updatePage(snapshot);
  } catch (error) {
    console.error("제출 실패", error);
    updateServerStatus("제출 실패: 서버 연결을 확인해 주세요");
    window.alert(error.message || "제출에 실패했습니다.");
  } finally {
    submitInFlight = false;
    updateSubmissionArea(readSnapshot());
  }
}

function compileSummaryText(snapshot) {
  const responses = snapshot.responses;
  const score = snapshot.derived.connectionScore;
  const discProfile = getDiscProfileFromResponses(responses);
  const discLabel = formatDiscPrimary(discProfile);

  return [
    "우리 부부 왜 이래? - 부부 아카데미 활동 요약",
    "",
    `부부 이름 또는 닉네임: ${String(responses.participantName || "").trim() || "-"}`,
    `조 / 소속: ${String(responses.groupName || "").trim() || "-"}`,
    "",
    `[활동지 1] 관계 온도: ${score === null ? "-" : score.toFixed(1)}/5.0`,
    `부족하다고 느낀 영역: ${String(responses["a1-weakness"] || "").trim() || "-"}`,
    `배우자에게 기대하는 것: ${String(responses["a1-expectation"] || "").trim() || "-"}`,
    "",
    "[활동지 2] 서로의 마음 듣기",
    `사랑받는 순간: ${String(responses["a2-love"] || "").trim() || "-"}`,
    `서운했던 순간: ${String(responses["a2-hurt"] || "").trim() || "-"}`,
    `요즘 힘든 것: ${String(responses["a2-hard"] || "").trim() || "-"}`,
    `배우자에게 바라는 한 가지: ${String(responses["a2-request"] || "").trim() || "-"}`,
    `느낀 점: ${String(responses["a2-reflection"] || "").trim() || "-"}`,
    "",
    "[활동지 3] 나는 어떤 사람인가?",
    `우리는 이렇게 다르다: ${String(responses["a3-difference"] || "").trim() || "-"}`,
    `내가 바꿀 수 있는 한 가지: ${String(responses["a3-change"] || "").trim() || "-"}`,
    "",
    "[활동지 4] 역할 바꾸기 체험",
    `상황: ${String(responses["a4-situation"] || "").trim() || "-"}`,
    `상대 입장에서 말해보기: ${String(responses["a4-roleplay"] || "").trim() || "-"}`,
    `이해가 되었던 부분: ${String(responses["a4-understood"] || "").trim() || "-"}`,
    `새롭게 알게 된 점: ${String(responses["a4-discovered"] || "").trim() || "-"}`,
    "",
    "[활동지 5] 축복 선언",
    `감사한 점: ${String(responses["a5-thanks"] || "").trim() || "-"}`,
    `미안한 점: ${String(responses["a5-sorry"] || "").trim() || "-"}`,
    `앞으로 노력할 한 가지: ${String(responses["a5-effort"] || "").trim() || "-"}`,
    responses["a5-blessing"] ? "함께 읽기 문장 포함: 예" : "함께 읽기 문장 포함: 아니오",
    "",
    "[DISC 검사]",
    `기본 성향: ${discLabel}`,
    `유형 개수: D ${discProfile.counts.D} / I ${discProfile.counts.I} / S ${discProfile.counts.S} / C ${discProfile.counts.C}`,
    `나는 어떤 유형인가: ${String(responses["disc-self-type"] || "").trim() || "-"}`,
    `배우자는 어떤 유형인가: ${String(responses["disc-partner-type"] || "").trim() || "-"}`,
    `서로 다른 점: ${String(responses["disc-difference"] || "").trim() || "-"}`,
    `갈등이 생겼던 순간: ${String(responses["disc-conflict"] || "").trim() || "-"}`,
    `앞으로 이해할 수 있는 한 가지: ${String(responses["disc-understand"] || "").trim() || "-"}`,
  ].join("\n");
}

async function copySummary() {
  try {
    const snapshot = flushSave();
    await navigator.clipboard.writeText(compileSummaryText(snapshot));
    updateSaveStatus("요약이 클립보드에 복사되었어요");
  } catch (error) {
    console.error("복사 실패", error);
    updateSaveStatus("복사 권한이 없어 수동 복사가 필요해요");
  }
}

function resetAll() {
  const confirmed = window.confirm(
    "지금까지 작성한 내용을 모두 지울까요? 이 작업은 되돌릴 수 없습니다."
  );

  if (!confirmed) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  const snapshot = normalizeSnapshot(null);
  persistSnapshot(snapshot);
  updateSaveStatus("모든 내용이 초기화되었어요");
  updateServerStatus("아직 서버 제출 전");
  window.location.href = "./index.html";
}

function handleBeginJourney(event) {
  const snapshot = flushSave();
  const name = String(snapshot.responses.participantName || "").trim();
  const nextPath = getRecommendedPath(snapshot.responses);
  event.currentTarget.setAttribute("href", nextPath);

  if (!name) {
    event.preventDefault();
    window.alert("먼저 부부 이름 또는 닉네임을 입력해 주세요.");
    document.getElementById("participantName")?.focus();
    return;
  }
}

function bindEvents() {
  getAllFieldsOnPage().forEach((field) => {
    const eventName = field.type === "radio" || field.type === "checkbox" ? "change" : "input";
    field.addEventListener(eventName, scheduleSave);
  });

  document.querySelectorAll("[data-save-before-nav]").forEach((link) => {
    link.addEventListener("click", () => {
      flushSave();
    });
  });

  const beginJourney = document.getElementById("beginJourney");
  if (beginJourney) {
    beginJourney.addEventListener("click", handleBeginJourney);
  }

  const submitButton = document.getElementById("submitSurvey");
  if (submitButton) {
    submitButton.addEventListener("click", submitSurvey);
  }

  const copyButton = document.getElementById("copySummary");
  if (copyButton) {
    copyButton.addEventListener("click", copySummary);
  }

  const printButton = document.getElementById("printPage");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  const resetButton = document.getElementById("resetForm");
  if (resetButton) {
    resetButton.addEventListener("click", resetAll);
  }

  window.addEventListener("pagehide", () => {
    if (getAllFieldsOnPage().length) {
      flushSave();
    }
  });
}

function init() {
  renderActivityPage();

  let snapshot = readSnapshot();
  const restoredAt = snapshot.updatedAt;
  persistSnapshot(snapshot);
  renderStepNav(snapshot);
  restorePageInputs(snapshot.responses);
  snapshot = buildCurrentSnapshot({ persist: false });

  if (restoredAt) {
    updateSaveStatus(`${formatDateTime(restoredAt)} 저장본 불러옴`);
  }

  updatePage(snapshot);
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
