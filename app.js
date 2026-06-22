const reportDateInput = document.querySelector("#reportDate");
const apiKeyInput = document.querySelector("#apiKeyInput");
const saveApiKeyButton = document.querySelector("#saveApiKeyButton");
const deleteApiKeyButton = document.querySelector("#deleteApiKeyButton");
const apiKeyStatus = document.querySelector("#apiKeyStatus");
const messengerInput = document.querySelector("#messengerInput");
const jiraInput = document.querySelector("#jiraInput");
const loadSampleButton = document.querySelector("#loadSampleButton");
const localSampleButton = document.querySelector("#localSampleButton");
const aiGenerateButton = document.querySelector("#aiGenerateButton");
const copyButton = document.querySelector("#copyButton");
const downloadButton = document.querySelector("#downloadButton");
const resetButton = document.querySelector("#resetButton");
const reportSummaryContainer = document.querySelector("#reportSummaryContainer");
const reportOutput = document.querySelector("#reportOutput");
const generatedAt = document.querySelector("#generatedAt");
const toast = document.querySelector("#toast");

const apiKeyStorageName = "securex_api_key";
const MODEL_NAME = "gpt-4o-mini";
const defaultReportMessage = "로컬 샘플 보고서 생성 또는 AI 보고서 생성 버튼을 누르면 이곳에 일일 업무보고서 초안이 표시됩니다.";

const sampleFiles = {
  messenger: "messenger_chat_sample.txt",
  jira: "jira_task_sample.csv"
};

const sampleData = {
  messenger: `# messenger_chat_sample.txt
# 용도: 모듈3 일일 업무보고서 자동 생성기 실습용 메신저 대화 샘플
# 주의: 모든 내용은 교육용 가상 데이터입니다. 실제 고객명, 계정, IP, 내부 URL, 장애 로그 원문은 포함하지 않았습니다.

============================================================
[SecureX 기술지원팀 메신저 대화 샘플]
일자: 2026-05-27
채널: #securex-support-daily
============================================================

09:05 박민준(기술지원)
어제 접수된 NAC 인증 실패 건 확인했습니다. 고객사 A 본사 일부 사용자에게만 발생했고, CWP 화면이 반복 표시된다고 합니다. 사용자 그룹 정책 변경 이력이 있어서 정책 매핑부터 확인하겠습니다.

09:12 이서연(보안분석)
EDR 위협 탐지 알림 건도 확인 필요합니다. 탐지 파일은 sample_tool.exe이고 ML 기반 탐지로 보입니다. 아직 다수 단말 확산은 확인되지 않았습니다. 오탐 가능성도 열어두고 파일 해시와 반복 발생 여부 확인하겠습니다.

09:20 김도윤(인프라)
지점 B의 Agent Offline 건은 방화벽 정책 변경 이후 발생한 것으로 보입니다. 현재 18대 정도 Agent 상태가 회색으로 표시됩니다. 네트워크 구간 차단 여부를 우선 확인하고 있습니다.

09:35 정하린(고객대응)
고객사 A 담당자에게 추가 확인 정보 요청 메일 보냈습니다. 사용자 ID, 발생 시각, CWP 화면 캡처, 동일 증상 사용자 수를 요청했습니다. 회신 오면 인증 로그와 정책 적용 상태를 같이 확인하겠습니다.

10:10 박민준(기술지원)
NAC 인증 실패 건은 외부 인증 서버 장애는 아닌 것으로 보입니다. 특정 부서 그룹에 신규 정책이 적용되면서 일부 사용자 그룹 매핑이 누락된 가능성이 있습니다.

10:25 이서연(보안분석)
EDR 탐지 건은 현재 단일 단말에서만 발생했습니다. 파일 해시는 내부 평판 DB에 등록되어 있지 않습니다. 고객에게 파일 경로, 발생 시각, 반복 발생 여부를 추가 요청하는 것이 좋겠습니다.

11:00 김도윤(인프라)
Agent Offline 건은 지점 B 방화벽에서 Policy Server 방향 통신 일부가 차단된 것으로 의심됩니다. 방화벽 정책 담당자에게 확인 요청했습니다. 오후 2시 전까지 1차 회신 예정입니다.

11:30 정하린(고객대응)
SSL 인증서 경고 문의도 들어왔습니다. 관리 콘솔 접속 시 Chrome과 Edge에서 모두 인증서 신뢰 경고가 보인다고 합니다. 최근 인증서 교체 작업 여부를 고객에게 확인 요청했습니다.

13:15 박민준(기술지원)
정책 미적용 건은 변경정책적용 누락 가능성이 있습니다. 관리 콘솔에서 정책 저장은 되었지만 일부 단말에 반영되지 않았습니다. Agent Offline 단말과 정책 미적용 단말이 겹치는지도 확인 중입니다.

14:05 이서연(보안분석)
EDR 탐지 건은 sample_tool.exe가 개발팀 빌드 도구에서 생성된 임시 실행 파일일 가능성이 있습니다. 바로 예외 처리하지 말고, 파일 해시와 배포 경로, 사용 부서 확인 후 검토해야 합니다.

14:40 김도윤(인프라)
지점 B 방화벽 정책 확인 결과, Agent KeepAlive 관련 통신이 일부 차단된 것으로 확인됐습니다. 방화벽 정책 수정 요청했고, 반영 후 Agent 상태가 정상으로 돌아오는지 모니터링하겠습니다.

15:10 정하린(고객대응)
고객사 A에서 인증 실패 사용자 목록을 전달했습니다. 비밀번호 정보는 포함하지 않았고, 사용자 ID와 발생 시간만 공유받았습니다. 민감정보는 마스킹 처리되어 있습니다.

15:45 박민준(기술지원)
인증 실패 건은 사용자 그룹 매핑 오류 가능성이 높습니다. 오늘 중 정책 그룹 조건 수정안을 정리하고, 내일 오전 고객과 함께 적용 여부를 확인할 예정입니다.

16:20 이서연(보안분석)
EDR 탐지 건은 아직 추가 탐지 없습니다. 오늘은 Low~Medium 수준으로 보고, 내일 오전까지 반복 탐지 여부를 모니터링하겠습니다.

16:45 김도윤(인프라)
Agent Offline 건은 방화벽 정책 반영 후 12대가 정상으로 돌아왔고, 6대는 아직 Offline입니다. 남은 단말은 Agent 서비스 상태와 로컬 방화벽 설정을 추가 확인해야 합니다.

17:20 정하린(고객대응)
오늘 고객 회신 필요한 항목 정리했습니다.
1. NAC 인증 실패: 추가 분석 중, 그룹 매핑 확인 예정
2. Agent Offline: 방화벽 정책 일부 수정 완료, 잔여 단말 확인 중
3. EDR 탐지: 단일 단말 탐지, 반복 여부 모니터링 중
4. SSL 인증서 경고: 인증서 교체 여부 확인 대기

17:45 박민준(기술지원)
내일 오전 우선순위는 NAC 정책 그룹 매핑 확인, Agent Offline 잔여 단말 점검, EDR 탐지 반복 여부 확인입니다. 업무보고서에는 고객 회신 완료/진행 중/이슈/내일 계획으로 정리하면 될 것 같습니다.`,
  jira: `ticket_id,task_type,title,owner,status,priority,due_date,customer,related_system,progress,issue_summary,next_action
SX-101,Incident,NAC 인증 실패 원인 분석,박민준,진행 중,High,2026-05-28,고객사 A,SecureX NAC,70%,사용자 그룹 매핑 오류 가능성 확인,정책 그룹 조건 재검토 후 고객과 적용 여부 확인
SX-102,Incident,지점 B Agent Offline 확인,김도윤,진행 중,High,2026-05-28,고객사 B,SecureX NAC Agent,80%,방화벽 정책 수정 후 일부 단말만 정상화,잔여 6대 Agent 서비스 및 로컬 방화벽 확인
SX-103,Security Review,EDR ML 탐지 이벤트 분석,이서연,모니터링,Medium,2026-05-29,고객사 C,SecureX EDR,60%,"단일 단말 ML 탐지, 오탐 가능성 존재",파일 해시와 반복 탐지 여부 모니터링
SX-104,Support,SSL 인증서 경고 문의 대응,정하린,대기,Medium,2026-05-28,고객사 D,SecureX Console,30%,인증서 교체 여부 확인 필요,고객 회신 수신 후 인증서 만료일 및 체인 확인
SX-105,Change,정책 미적용 단말 점검,박민준,진행 중,Medium,2026-05-29,고객사 A,SecureX Policy,50%,정책 저장 후 일부 단말에 반영 안 됨,변경정책적용 여부와 Agent 상태 비교
SX-106,Documentation,고객 회신용 1차 답변 정리,정하린,완료,Low,2026-05-27,공통,Customer Support,100%,고객별 진행 상황 정리 완료,내일 오전 업데이트 사항 반영
SX-107,Monitoring,EDR 탐지 반복 여부 모니터링,이서연,진행 중,Low,2026-05-28,고객사 C,SecureX EDR,40%,"추가 탐지 없음, 추적 필요",내일 오전 이벤트 재확인
SX-108,Infrastructure,방화벽 정책 변경 영향 확인,김도윤,완료,High,2026-05-27,고객사 B,Network,100%,Agent KeepAlive 관련 통신 일부 차단 확인,수정 후 잔여 단말 상태 모니터링
SX-109,Internal,일일 업무보고서 작성,정하린,진행 중,Low,2026-05-27,내부,Reporting,60%,각 담당자 진행상황 취합 중,메신저 대화와 티켓 상태 기반 보고서 초안 작성
SX-110,Follow-up,NAC 인증 실패 고객 미팅 준비,박민준,예정,Medium,2026-05-28,고객사 A,SecureX NAC,10%,내일 오전 고객과 정책 적용 결과 확인 예정,확인 항목 및 예상 질문 정리`
};

// 실습 화면을 열었을 때 작성일 기본값을 오늘 날짜로 설정합니다.
function setToday() {
  const today = new Date();
  const timezoneOffset = today.getTimezoneOffset() * 60000;
  reportDateInput.value = new Date(today - timezoneOffset).toISOString().slice(0, 10);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function getSavedApiKey() {
  return localStorage.getItem(apiKeyStorageName) || "";
}

function updateApiKeyStatus() {
  const hasApiKey = Boolean(getSavedApiKey());

  apiKeyStatus.textContent = hasApiKey ? "API Key 설정됨" : "API Key 미설정";
  apiKeyStatus.classList.toggle("is-empty", !hasApiKey);
}

function saveApiKey() {
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    showToast("저장할 API Key를 입력해 주세요.");
    return;
  }

  localStorage.setItem(apiKeyStorageName, apiKey);
  apiKeyInput.value = "";
  updateApiKeyStatus();
  showToast("API Key를 저장했습니다.");
}

function deleteApiKey() {
  localStorage.removeItem(apiKeyStorageName);
  apiKeyInput.value = "";
  updateApiKeyStatus();
  showToast("API Key를 삭제했습니다.");
}

async function readSampleFile(fileName) {
  const response = await fetch(fileName);

  if (!response.ok) {
    throw new Error(`${fileName} 파일을 불러오지 못했습니다.`);
  }

  return response.text();
}

async function loadSampleData() {
  let messengerText = sampleData.messenger;
  let jiraText = sampleData.jira;
  let loadedFromFile = false;

  try {
    [messengerText, jiraText] = await Promise.all([
      readSampleFile(sampleFiles.messenger),
      readSampleFile(sampleFiles.jira)
    ]);
    loadedFromFile = true;
  } catch (error) {
    loadedFromFile = false;
  }

  messengerInput.value = messengerText.trim();
  jiraInput.value = jiraText.trim();

  const detectedDate = messengerText.match(/일자:\s*(\d{4}-\d{2}-\d{2})/);
  if (detectedDate) {
    reportDateInput.value = detectedDate[1];
  }

  showToast(loadedFromFile
    ? "샘플 파일 내용을 입력 영역에 불러왔습니다."
    : "브라우저 파일 접근 제한으로 내장 샘플 데이터를 불러왔습니다.");
}

// CSV 큰따옴표 안의 쉼표를 보존하면서 한 줄을 업무 항목 배열로 변환합니다.
function parseCsvLine(line) {
  const cells = [];
  let currentCell = "";
  let insideQuote = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const nextChar = line[index + 1];

    if (char === "\"" && nextChar === "\"") {
      currentCell += "\"";
      index += 1;
    } else if (char === "\"") {
      insideQuote = !insideQuote;
    } else if (char === "," && !insideQuote) {
      cells.push(currentCell.trim());
      currentCell = "";
    } else {
      currentCell += char;
    }
  }

  cells.push(currentCell.trim());
  return cells;
}

function parseJiraTasks(csvText) {
  const lines = csvText
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce((task, header, index) => {
      task[header] = values[index] || "";
      return task;
    }, {});
  });
}

function countMessengerMessages(text) {
  const matches = text.match(/\n\d{2}:\d{2}\s/g);
  return matches ? matches.length : 0;
}

function groupTasksByStatus(tasks) {
  return tasks.reduce((grouped, task) => {
    const status = task.status || "상태 미지정";
    grouped[status] = (grouped[status] || 0) + 1;
    return grouped;
  }, {});
}

function formatStatusSummary(tasks) {
  const grouped = groupTasksByStatus(tasks);
  const entries = Object.entries(grouped);

  if (!entries.length) {
    return "- JIRA 업무 데이터가 입력되지 않았습니다.";
  }

  return entries
    .map(([status, count]) => `- ${status}: ${count}건`)
    .join("\n");
}

function formatPriorityTasks(tasks) {
  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityA = priorityOrder[a.priority] || 9;
    const priorityB = priorityOrder[b.priority] || 9;
    return priorityA - priorityB;
  });

  return sortedTasks
    .slice(0, 6)
    .map((task) => {
      return `- [${task.priority || "미지정"}] ${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"} / 담당: ${task.owner || "미지정"} / 상태: ${task.status || "미지정"} / 진행률: ${task.progress || "미입력"}`;
    })
    .join("\n") || "- 정리할 업무 항목이 없습니다.";
}

function formatIssues(tasks) {
  const issueTasks = tasks.filter((task) => task.issue_summary);

  return issueTasks
    .slice(0, 5)
    .map((task) => `- ${task.ticket_id || "티켓 없음"}: ${task.issue_summary}`)
    .join("\n") || "- 별도 이슈가 입력되지 않았습니다.";
}

function formatNextActions(tasks) {
  const nextActionTasks = tasks.filter((task) => task.next_action && task.status !== "완료");

  return nextActionTasks
    .slice(0, 6)
    .map((task) => `- ${task.ticket_id || "티켓 없음"}: ${task.next_action}`)
    .join("\n") || "- 후속 조치 항목이 없습니다.";
}

function formatLocalTask(task) {
  return `- ${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"} / 담당: ${task.owner || "미지정"} / 우선순위: ${task.priority || "미지정"} / 진행률: ${task.progress || "미입력"}`;
}

function formatLocalTaskList(tasks, emptyMessage) {
  return tasks.length
    ? tasks.map(formatLocalTask).join("\n")
    : `- ${emptyMessage}`;
}

function formatLocalIssueList(tasks) {
  return tasks.length
    ? tasks.map((task) => {
      const issueText = task.issue_summary || "상세 이슈 확인 필요";
      return `- ${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"}: ${issueText}`;
    }).join("\n")
    : "- 지연 또는 이슈로 분류된 업무가 없습니다.";
}

function formatLocalNextActionList(tasks) {
  return tasks.length
    ? tasks.map((task) => `- ${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"}: ${task.next_action || "내일 진행 상황 확인"}`).join("\n")
    : "- 내일 확인할 업무가 없습니다.";
}

function findMessengerMemo(text, keyword) {
  const lines = text.split(/\r?\n/);
  const index = lines.findIndex((line) => line.includes(keyword));

  if (index === -1) {
    return "";
  }

  return lines.slice(index, index + 6).join("\n").trim();
}

function buildLocalSampleReport() {
  const reportDate = reportDateInput.value || "작성일 미입력";
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();
  const tasks = parseJiraTasks(jiraText);
  const completedTasks = tasks.filter((task) => task.status === "완료");
  const waitingOrIssueTasks = tasks.filter((task) => {
    const status = task.status || "";
    const issue = task.issue_summary || "";
    return status.includes("대기") || issue.includes("오류") || issue.includes("차단") || issue.includes("필요") || issue.includes("안 됨");
  });
  const inProgressTasks = tasks.filter((task) => {
    const status = task.status || "";
    return status !== "완료" && !status.includes("대기");
  });
  const highPriorityTasks = tasks.filter((task) => task.priority === "High" && task.status !== "완료");
  const tomorrowTasks = tasks.filter((task) => task.status !== "완료" && task.next_action);
  const customerReplyMemo = findMessengerMemo(messengerText, "오늘 고객 회신 필요한 항목");
  const tomorrowPriorityMemo = findMessengerMemo(messengerText, "내일 오전 우선순위");
  const messageCount = countMessengerMessages(messengerText);

  return [
    "보고서 생성 방식: 로컬 샘플 생성",
    "안내: 이 로컬 샘플 보고서는 OpenAI API를 호출하지 않으며 API Key 없이 실행 가능합니다.",
    "",
    `[일일 업무 요약]`,
    `- 작성일: ${reportDate}`,
    `- 메신저 대화 ${messageCount}건과 JIRA 업무 ${tasks.length}건을 기준으로 임시 업무보고서를 생성했습니다.`,
    `- 완료 ${completedTasks.length}건, 진행 중 ${inProgressTasks.length}건, 대기 또는 이슈 ${waitingOrIssueTasks.length}건, High 우선순위 미완료 ${highPriorityTasks.length}건을 확인했습니다.`,
    "",
    `[주요 완료 업무]`,
    formatLocalTaskList(completedTasks, "완료로 표시된 업무가 없습니다."),
    "",
    `[진행 중 업무]`,
    formatLocalTaskList(inProgressTasks, "진행 중 업무가 없습니다."),
    "",
    `[지연/이슈 사항]`,
    formatLocalIssueList(waitingOrIssueTasks),
    "",
    `[내일 예정 업무]`,
    formatLocalNextActionList(tomorrowTasks),
    "",
    `[지원 필요 사항]`,
    highPriorityTasks.length
      ? highPriorityTasks.map((task) => `- ${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"}: High 우선순위 업무로 담당자 ${task.owner || "미지정"}의 진행 상황 확인이 필요합니다.`).join("\n")
      : "- 즉시 지원이 필요한 High 우선순위 미완료 업무가 없습니다.",
    "",
    `[내부 공유 메모]`,
    customerReplyMemo ? customerReplyMemo : "- 고객 회신 정리 메모가 입력 데이터에서 확인되지 않았습니다.",
    tomorrowPriorityMemo ? `\n${tomorrowPriorityMemo}` : "",
    "- 본 결과는 로컬 규칙 기반 샘플이며, 실제 보고서 확정 전 담당자 확인이 필요합니다."
  ].filter((line) => line !== "").join("\n");
}

function generateLocalSampleReport() {
  if (!messengerInput.value.trim() && !jiraInput.value.trim()) {
    messengerInput.value = sampleData.messenger.trim();
    jiraInput.value = sampleData.jira.trim();
    reportDateInput.value = "2026-05-27";
    showToast("입력 데이터가 없어 내장 샘플 데이터로 로컬 보고서를 생성했습니다.");
  } else {
    showToast("로컬 샘플 보고서를 생성했습니다.");
  }

  const summaryRows = buildReportSummaryRows();
  renderReportSummary(summaryRows);
  reportOutput.textContent = buildLocalSampleReport();
  renderGeneratedAt();
}

function buildAiPrompt() {
  const reportDate = reportDateInput.value || "작성일 미입력";

  return [
    "SecureX 기술지원팀의 일일 업무보고서를 한국어로 작성해 주세요.",
    "팀장님께 공유할 수 있는 전문적이고 명확한 업무보고서 톤으로 작성해 주세요.",
    "아래 출력 구조를 반드시 지켜 주세요.",
    "",
    "[일일 업무 요약]",
    "[주요 완료 업무]",
    "[진행 중 업무]",
    "[지연/이슈 사항]",
    "[내일 예정 업무]",
    "[지원 필요 사항]",
    "[내부 공유 메모]",
    "",
    "작성 지침:",
    "- 입력된 메신저 대화 내용과 JIRA 업무 데이터를 함께 종합해서 보고서를 작성하세요.",
    "- 사실관계가 입력 데이터에 없는 내용은 추측하지 말고 '추가 확인 필요'라고 표시하세요.",
    "- 고객명, 계정, IP, 내부 URL, API Key와 같은 민감정보는 그대로 노출하지 말고 '마스킹 필요'로 표시하세요.",
    "- 가능한 한 간결하고 명확하게 정리하세요.",
    "",
    `작성일: ${reportDate}`,
    "",
    "[메신저 대화 내용]",
    messengerInput.value.trim() || "입력된 메신저 대화 내용 없음",
    "",
    "[JIRA 업무 데이터]",
    jiraInput.value.trim() || "입력된 JIRA 업무 데이터 없음"
  ].join("\n");
}

function extractAiText(data) {
  if (data.output_text) {
    return data.output_text;
  }

  if (!Array.isArray(data.output)) {
    return "";
  }

  return data.output
    .flatMap((item) => item.content || [])
    .map((content) => content.text || "")
    .filter(Boolean)
    .join("\n");
}

function getOpenAiErrorMessage(status) {
  if (status === 401) {
    return "API Key가 유효하지 않습니다.";
  }
  if (status === 429) {
    return "API 호출 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.";
  }
  if (status >= 500 && status < 600) {
    return "OpenAI 서버 오류입니다. 잠시 후 다시 시도해 주세요.";
  }
  return "보고서 생성 중 문제가 발생했습니다. 입력값과 API Key를 확인해 주세요.";
}

async function requestAiReport(apiKey) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: MODEL_NAME,
      reasoning: { effort: "low" },
      instructions: "당신은 보안회사 SecureX 기술지원팀의 일일 업무보고서를 작성하는 전문 어시스턴트입니다. 과장하지 말고 입력 데이터에 근거해 간결한 업무 보고 형식으로 작성하세요.",
      input: buildAiPrompt()
    })
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data.error?.message || getOpenAiErrorMessage(response.status);
    throw new Error(message);
  }

  return extractAiText(data);
}

function normalizeStatus(status) {
  const lower = (status || "").toLowerCase();

  if (lower.includes("완료")) return "완료";
  if (lower.includes("진행")) return "진행 중";
  if (lower.includes("대기")) return "대기";
  if (lower.includes("모니터")) return "모니터링";
  if (lower.includes("예정")) return "예정";
  if (lower.includes("추가") || lower.includes("확인")) return "추가 확인 필요";
  return "추가 확인 필요";
}

function normalizePriority(priority) {
  const value = (priority || "").toLowerCase();
  if (value === "high") return "High";
  if (value === "medium") return "Medium";
  if (value === "low") return "Low";
  return "추가 확인 필요";
}

function extractMessengerInsights(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const insights = {
    completed: [],
    inProgress: [],
    issue: [],
    tomorrow: [],
    support: []
  };

  lines.forEach((line) => {
    const lower = line.toLowerCase();

    if (lower.match(/완료|정리 완료|정상화/)) {
      insights.completed.push(line);
    }
    if (lower.match(/진행 중|진행중|확인 중|확인중|검토 중|검토중|모니터링/)) {
      insights.inProgress.push(line);
    }
    if (lower.match(/차단|오류|지연|문제|대기|확인 요청|요청 메일|추가 요청/)) {
      insights.issue.push(line);
    }
    if (lower.match(/내일|다음날|오전|예정|계획/)) {
      insights.tomorrow.push(line);
    }
    if (lower.match(/지원 요청|지원 필요|추가 요청|확인 요청|협조/)) {
      insights.support.push(line);
    }
  });

  return insights;
}

function buildReportSummaryRows() {
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();
  const tasks = parseJiraTasks(jiraText);
  const messengerInsights = extractMessengerInsights(messengerText);
  const rows = [];

  const completedTasks = tasks.filter((task) => normalizeStatus(task.status) === "완료");
  const inProgressTasks = tasks.filter((task) => normalizeStatus(task.status) === "진행 중");
  const waitingTasks = tasks.filter((task) => normalizeStatus(task.status) === "대기" || normalizeStatus(task.status) === "추가 확인 필요");
  const monitoringTasks = tasks.filter((task) => normalizeStatus(task.status) === "모니터링");
  const scheduledTasks = tasks.filter((task) => normalizeStatus(task.status) === "예정");

  const summaryGroup = [
    { type: "완료 업무", tasks: completedTasks, notes: messengerInsights.completed },
    { type: "진행 중 업무", tasks: inProgressTasks, notes: messengerInsights.inProgress },
    { type: "지연/이슈 업무", tasks: [...waitingTasks, ...monitoringTasks], notes: messengerInsights.issue },
    { type: "내일 예정 업무", tasks: scheduledTasks, notes: messengerInsights.tomorrow },
    { type: "지원 필요 업무", tasks: tasks.filter((task) => normalizePriority(task.priority) === "High" && normalizeStatus(task.status) !== "완료"), notes: messengerInsights.support }
  ];

  summaryGroup.forEach((group) => {
    if (!group.tasks.length && !group.notes.length) {
      rows.push({
        type: group.type,
        content: "요약 가능한 업무가 없습니다.",
        owner: "-",
        status: group.type === "완료 업무" ? "완료" : group.type === "내일 예정 업무" ? "예정" : "추가 확인 필요",
        priority: "추가 확인 필요",
        nextAction: "-"
      });
      return;
    }

    group.tasks.slice(0, 3).forEach((task) => {
      rows.push({
        type: group.type,
        content: `${task.ticket_id || "티켓 없음"} ${task.title || "제목 없음"}`,
        owner: task.owner || "미지정",
        status: normalizeStatus(task.status),
        priority: normalizePriority(task.priority),
        nextAction: task.next_action || "추가 확인 필요"
      });
    });

    group.notes.slice(0, 2).forEach((note) => {
      rows.push({
        type: group.type,
        content: note,
        owner: "메신저",
        status: group.type === "완료 업무" ? "완료" : group.type === "내일 예정 업무" ? "예정" : "추가 확인 필요",
        priority: "추가 확인 필요",
        nextAction: "추가 확인 필요"
      });
    });
  });

  return rows;
}

function renderReportSummary(rows) {
  if (!rows || !rows.length) {
    reportSummaryContainer.innerHTML = "<p>요약표를 생성하려면 메신저 또는 JIRA 데이터를 입력하고 보고서를 생성하세요.</p>";
    return;
  }

  const tableRows = rows.map((row) => {
    const highlightClass = row.priority === "High" ? "high-priority" : "";
    const statusClass = {
      "완료": "status-complete",
      "진행 중": "status-in-progress",
      "대기": "status-pending",
      "모니터링": "status-monitoring",
      "예정": "status-scheduled",
      "추가 확인 필요": "status-check"
    }[row.status] || "";

    return `
      <tr class="${highlightClass}">
        <td>${row.type}</td>
        <td>${row.content}</td>
        <td>${row.owner}</td>
        <td class="${statusClass}">${row.status}</td>
        <td>${row.priority}</td>
        <td>${row.nextAction}</td>
      </tr>`;
  }).join("");

  reportSummaryContainer.innerHTML = `
    <div class="summary-title">
      <p class="eyebrow">업무 현황 요약표</p>
      <h3>주요 업무 요약</h3>
    </div>
    <table class="summary-table">
      <thead>
        <tr>
          <th>구분</th>
          <th>주요 내용</th>
          <th>담당자</th>
          <th>상태</th>
          <th>우선순위</th>
          <th>다음 조치</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
  `;
}

function buildDownloadText(summaryRows, reportBody) {
  const date = reportDateInput.value || new Date().toISOString().slice(0, 10);
  const header = `SecureX 일일 업무보고서 - 작성일: ${date}\n\n`;
  const tableHeader = `구분\t주요 내용\t담당자\t상태\t우선순위\t다음 조치\n`;
  const tableLines = summaryRows.map((row) => `${row.type}\t${row.content}\t${row.owner}\t${row.status}\t${row.priority}\t${row.nextAction}`).join("\n");

  return `${header}${tableHeader}${tableLines}\n\n${reportBody}`;
}

function getDownloadFileName() {
  const date = reportDateInput.value || new Date().toISOString().slice(0, 10);
  return `securex_daily_report_${date}.txt`;
}

function renderGeneratedAt() {
  const now = new Date();
  const formatted = now.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  generatedAt.textContent = `보고서 생성 시각: ${formatted}`;
}

async function generateAiReport() {
  const apiKey = getSavedApiKey();

  if (!apiKey) {
    const message = "API Key가 설정되지 않았습니다. 먼저 API Key를 입력해 주세요.";
    reportOutput.textContent = message;
    showToast(message);
    return;
  }

  if (!messengerInput.value.trim() && !jiraInput.value.trim()) {
    showToast("메신저 대화 또는 JIRA 업무 데이터를 먼저 입력해 주세요.");
    return;
  }

  aiGenerateButton.disabled = true;
  reportOutput.textContent = "AI 보고서를 생성 중입니다...";

  try {
    const aiReport = await requestAiReport(apiKey);
    const summaryRows = buildReportSummaryRows();
    renderReportSummary(summaryRows);
    const reportTitle = `SecureX 기술지원팀 일일 업무보고서\n작성일: ${reportDateInput.value || "작성일 미입력"}`;
    reportOutput.textContent = [
      reportTitle,
      "",
      "보고서 생성 방식: AI 보고서 생성",
      "",
      aiReport || "AI 응답에서 보고서 본문을 찾지 못했습니다."
    ].join("\n");
    renderGeneratedAt();
    showToast("AI 보고서를 생성했습니다.");
  } catch (error) {
    const errorMessage = error?.message || "보고서 생성 중 문제가 발생했습니다. 입력값과 API Key를 확인해 주세요.";
    reportOutput.textContent = `AI 보고서 생성 중 오류가 발생했습니다.\n\n${errorMessage}`;
    showToast(errorMessage);
  } finally {
    aiGenerateButton.disabled = false;
  }
}

async function copyReport() {
  const reportText = reportOutput.textContent.trim();
  const summaryRows = buildReportSummaryRows();

  if (!reportText || reportText === defaultReportMessage) {
    showToast("복사할 보고서가 없습니다.");
    return;
  }

  const tableText = summaryRows.map((row) => `${row.type}\t${row.content}\t${row.owner}\t${row.status}\t${row.priority}\t${row.nextAction}`).join("\n");
  const fullText = `업무 현황 요약표\n구분\t주요 내용\t담당자\t상태\t우선순위\t다음 조치\n${tableText}\n\n${reportText}`;

  try {
    await navigator.clipboard.writeText(fullText);
    showToast("보고서와 요약표를 복사했습니다.");
  } catch (error) {
    showToast("브라우저 권한 때문에 복사하지 못했습니다.");
  }
}

function resetForm() {
  messengerInput.value = "";
  jiraInput.value = "";
  reportSummaryContainer.innerHTML = "";
  reportOutput.textContent = defaultReportMessage;
  generatedAt.textContent = "";
  setToday();
  showToast("입력값과 보고서를 초기화했습니다.");
}

function downloadReport() {
  const reportText = reportOutput.textContent.trim();
  const summaryRows = buildReportSummaryRows();

  if (!reportText || reportText === defaultReportMessage) {
    showToast("다운로드할 보고서가 없습니다.");
    return;
  }

  const downloadText = buildDownloadText(summaryRows, reportText);
  const blob = new Blob([downloadText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = getDownloadFileName();
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast("보고서를 TXT 파일로 다운로드했습니다.");
}

function buildReport() {
  const reportDate = reportDateInput.value || "작성일 미입력";
  const messengerText = messengerInput.value.trim();
  const jiraText = jiraInput.value.trim();
  const tasks = parseJiraTasks(jiraText);
  const messageCount = countMessengerMessages(messengerText);

  return [
    `# SecureX 기술지원팀 일일 업무보고서`,
    ``,
    `작성일: ${reportDate}`,
    `보고서 유형: 일일 업무보고 초안`,
    ``,
    `## 1. 금일 업무 요약`,
    `- 메신저 대화 기준 주요 논의 ${messageCount}건을 검토했습니다.`,
    `- JIRA 기준 업무 ${tasks.length}건을 취합했습니다.`,
    `- 고객 장애, 보안 탐지, 인프라 정책 변경, 인증서 문의 항목을 중심으로 진행 상황을 정리했습니다.`,
    ``,
    `## 2. JIRA 상태 현황`,
    formatStatusSummary(tasks),
    ``,
    `## 3. 우선순위 업무`,
    formatPriorityTasks(tasks),
    ``,
    `## 4. 주요 이슈`,
    formatIssues(tasks),
    ``,
    `## 5. 내일 후속 조치`,
    formatNextActions(tasks),
    ``,
    `## 6. 메신저 원문 참고`,
    messengerText ? `- 입력된 메신저 대화 내용을 기반으로 상세 맥락을 확인했습니다.` : `- 메신저 대화 내용이 입력되지 않았습니다.`,
    ``,
    `※ 이 보고서는 OpenAI API 연결 전 단계의 로컬 규칙 기반 초안입니다.`
  ].join("\n");
}

function generateReport() {
  if (!messengerInput.value.trim() && !jiraInput.value.trim()) {
    showToast("메신저 대화 또는 JIRA 업무 데이터를 먼저 입력해주세요.");
    return;
  }

  const summaryRows = buildReportSummaryRows();
  renderReportSummary(summaryRows);
  reportOutput.textContent = buildReport();
  renderGeneratedAt();
  showToast("보고서 초안을 생성했습니다.");
}

loadSampleButton.addEventListener("click", loadSampleData);
localSampleButton.addEventListener("click", generateLocalSampleReport);
aiGenerateButton.addEventListener("click", generateAiReport);
saveApiKeyButton.addEventListener("click", saveApiKey);
deleteApiKeyButton.addEventListener("click", deleteApiKey);
copyButton.addEventListener("click", copyReport);
downloadButton.addEventListener("click", downloadReport);
resetButton.addEventListener("click", resetForm);

setToday();
updateApiKeyStatus();
