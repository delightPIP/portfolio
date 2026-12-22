// 케이스는 모두 같은 틀로 쓴다: 문제 → 내 역할과 판단(결정 기록) → 과정 → 결과 → 배운 점 → 링크
// 결정 기록 한 건: date, area(PO 역할 — 카드 배지), who(me|ai|dev), whoLabel(상세에서만 보임), title, why, rejected(고르지 않은 안), cost(남은 과제), basis(근거 종류), sources(결정할 때 원문 로그가 인용한 출처: label, href, note), support(결정 뒤에 찾아 원문과 대조한 뒷받침 자료, 같은 모양)
// 자료에 없는 숫자는 쓰지 않는다. 확인하지 못한 것은 todo 에 적고 화면에는 내보내지 않는다.

export const cases = [
  {
    slug: "grep",
    status: "done",
    title: "grep",
    summary: "저장해 둔 자료를 골라 AI 도구에 전달하는 서비스",
    kind: "캠프 팀 프로젝트",
    meta: "2인 팀의 PO, 2026.11.24 ~ 12.01",
    // 화면에 보이는 사실 칩. 모두 아래 글에 이미 있는 사실이다.
    facts: ["2026", "8일", "2인 팀(PO, 개발)", "웹 데모"],
    art: { src: "/art/grep-find.jpg", alt: "grep 웹 데모 사용법 영상의 한 장면. 최근 저장한 자료가 날짜, AI 요약과 함께 목록으로 보이고, 찾기를 입력하는 중이다." },
    logo: "/art/grep-icon.png",
    // 첫 화면 결정 줄에 보일 3건(decisions.items 의 순서). 역할 배지가 서로 다른 것으로 골랐다.
    home: [0, 1, 3],
    cardResult: "설문 12명의 답을 기반으로 먼저 만들 기능을 정하고, 8일 만에 데모를 발표했습니다.",
    cardDecisions: ["AI 도구와 경쟁하지 않는다", "인터뷰를 빼고 한계로 밝힌다", "“언제 저장했는지”로 찾기를 먼저"],
    problem: {
      lead: "AI에게 일을 맡기려는 순간 “전에 저장해 둔 자료가 있는데”라는 생각이 들지만, 자료가 스레드, 유튜브, 북마크, 캡처에 흩어져 있어 바로 모으기 어렵습니다. 결국 같은 검색을 반복하게 됩니다.",
      points: [
        "설문 응답자 12명 중 “검색하면 대체로 바로 찾는다”에 동의한 응답자는 2명이었습니다.",
        "저장한 자료를 찾지 못한 사례 8건 중 7건은 비슷한 자료를 새로 찾아 사용했습니다.",
        "한계: 응답자는 12명이며 인터뷰는 진행하지 않았습니다. 결과는 경향으로만 해석했습니다.",
      ],
      // grep STATE.md 7절 근거 레지스트리(E-19, E-05, E-01)에서 가져와 2026-12-22에 원문과 다시 대조했다.
      sourcesTitle: "문제를 정의할 때 참고한 연구",
      sources: [
        {
          label: "Park 외 (2023), arXiv 프리프린트",
          href: "https://arxiv.org/abs/2305.07930",
          note: "기술 기업 직원 36명 설문. 전원이 다시 찾는 데 필요한 세부를 잊은 경험이 있었고, 25%는 매일, 47%는 매주 겪었습니다.",
        },
        {
          label: "Bruce, Jones, Dumais (2004), Information Research",
          href: "https://informationr.net/ir/10-1/paper207.html",
          note: "214명 설문. 웹에서 찾은 정보를 보관하는 방법 13가지 중 평균 약 5가지를 주 1회 이상 썼습니다.",
        },
        {
          label: "Bergman, Whittaker, Schooler (2021), Journal of Librarianship and Information Science",
          href: "https://doi.org/10.1177/0961000620949652",
          note: "50명 실험. 참가자 대부분이 북마크를 만들었지만 다시 찾을 때는 거의 쓰지 않았습니다.",
        },
      ],
    },
    decisions: {
      lead: "개발자 1명과 함께 8일 안에 데모까지 진행해야 했습니다. PO로서 범위, 정책, 수용 기준(완성으로 판단하는 조건)을 담당했습니다. 8일 동안 기록한 결정 85건 중 방향을 바꾼 6건을 소개합니다.",
      total: "결정 기록 85건 중 6건",
      items: [
        {
          date: "11.24",
          area: "문제 정의",
          who: "ai",
          whoLabel: "AI 제안 수용",
          title: "원인 가설을 “분류를 하지 않아서”에서 “저장한 이유가 남지 않아서”로 전환했습니다",
          basis: "연구 (논문 2편)",
          why: "이메일과 파일 관련 연구에서는 미리 분류해 두어도 다시 찾는 일이 쉬워지지 않았습니다. 기획 에이전트가 이 점을 지적했고, 범위를 정하는 과정에서 확인한 뒤 반영했습니다.",
          rejected: "태그와 분류를 서비스의 중심에 두는 안",
          // 원문 결정 로그(grep STATE.md 12절)가 인용한 근거 E-10, E-11. 설명은 7절 근거 레지스트리의 교정본을 줄인 것이다.
          sources: [
            {
              label: "Whittaker 외 (2011), CHI",
              href: "https://research.ibm.com/publications/am-i-wasting-my-time-organizing-email-a-study-of-email-refinding",
              note: "345명의 이메일 다시 찾기 행동을 분석한 연구. 폴더를 미리 만들어 두는 노력은 다시 찾기 성공을 높이지 않았습니다.",
            },
            {
              label: "Bergman 외 (2013), JASIST",
              href: "https://econpapers.repec.org/RePEc:bla:jamist:v:64:y:2013:i:10:p:1995-2012",
              note: "이메일과 PC 파일에서 폴더와 태그를 비교한 연구. 태그로 찾을 때 성공률이 낮고 더 느렸습니다.",
            },
          ],
        },
        {
          date: "11.24",
          area: "범위",
          who: "me",
          whoLabel: "내 결정",
          title: "AI 도구와 경쟁하지 않는 방향으로 정했습니다",
          basis: "PO 판단",
          why: "사용자에게는 이미 사용하는 AI 도구가 있습니다. 그 도구에 넣을 자료를 골라 전달하는 역할까지만 담당합니다.",
          rejected: "앱 안에서 AI와 대화하는 기능",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조하고 다른 기사로 교차 확인한 자료.
          support: [
            {
              label: "과학기술정보통신부, 2025 인터넷이용실태조사 (2026)",
              href: "https://eiec.kdi.re.kr/policy/materialView.do?num=278744",
              note: "만 3세 이상 국민의 44.5%가 생성형 AI를 경험했습니다. 전년보다 11.2%p 늘었습니다.",
            },
            {
              label: "한국은행, AI 확산과 생산성 효과 (2026)",
              href: "https://eiec.kdi.re.kr/policy/domesticView.do?ac=0000208191",
              note: "근로자의 생성형 AI 업무용 활용률이 지난해 51.8%에서 올해 66.5%로 올랐습니다.",
            },
          ],
        },
        {
          date: "11.25",
          area: "일정과 출시",
          who: "me",
          whoLabel: "내 결정",
          title: "인터뷰와 일지 연구를 계획에서 제외했습니다",
          basis: "일정 제약",
          why: "발표 일정 안에 인터뷰를 진행할 시간이 없었습니다. 설문은 계속 진행했으며, 인터뷰로만 확인할 수 있는 내용은 발표에서 한계로 밝히기로 했습니다.",
          cost: "지표의 기준값을 확보하지 못했습니다.",
          support: [
            {
              label: "Rohrer (2022), Nielsen Norman Group",
              href: "https://www.nngroup.com/articles/which-ux-research-methods/",
              note: "양적 방법은 “얼마나”를 묻는 질문에, 질적 방법은 “왜”를 묻는 질문에 더 적합하다고 설명합니다.",
            },
            {
              label: "Budiu (2017), Nielsen Norman Group",
              href: "https://www.nngroup.com/articles/quant-vs-qual/",
              note: "적은 인원만 조사하면 전체 사용자를 대표하지 못할 가능성이 늘 있다고 설명합니다.",
            },
          ],
        },
        {
          date: "11.25",
          area: "우선순위",
          who: "me",
          whoLabel: "내 결정, 형태는 AI 제안",
          title: "“언제 저장했는지”로 찾는 기능을 최우선 개발 항목(P1)에 포함했습니다",
          basis: "자체 설문 (응답 12명)",
          why: "설문에서 찾지 못한 사례 8건 중 6건은 저장한 시점을 대략 기억하고 있었습니다. 하지만 날짜로 찾는 방법은 최신순으로 내려 보는 것뿐이었습니다. 반면 그때까지 핵심으로 본 가설(저장한 이유가 남지 않아서)은 약해졌습니다. 주제를 단서로 떠올린 사례는 8건 중 1건이었습니다.",
          rejected: "별도의 타임라인 화면. 개발 기간이 4일이었기 때문에 기존 목록에 시점을 표시하는 작은 형태로 정했습니다.",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Dumais 외 (2003), SIGIR",
              href: "https://www.microsoft.com/en-us/research/?p=145459",
              note: "사내 직원 230명 이상이 쓴 개인 정보 검색 도구의 초기 결과. 시간과 사람이 다시 찾기의 중요한 단서였습니다.",
            },
            {
              label: "Gonçalves, Jorge (2004), EHCI-DSVIS",
              href: "https://web.ist.utl.pt/~daniel.j.goncalves/publications/2004/tell_me_a_story_dsv-is_final.pdf",
              note: "20명이 자기 문서를 설명한 이야기 60건을 분석한 연구. 가장 자주 나온 요소의 첫째가 시간이었습니다.",
            },
          ],
        },
        {
          date: "11.26",
          area: "지표",
          who: "ai",
          whoLabel: "AI 제안 수용",
          title: "발표에서는 대표 지표와 짝 지표만 제시하기로 정했습니다",
          basis: "판단",
          why: "기준값이 없는 지표가 확정된 것처럼 보이지 않도록 하기 위해서입니다. 나머지 지표는 “제안”으로 표시했습니다.",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "영국 정부 서비스 매뉴얼 (2017), 성과 지표 정하기",
              href: "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
              note: "지표를 정할 때 지금 서비스가 어떻게 돌아가는지 기준값부터 잡으라고 안내합니다.",
            },
            {
              label: "Machmouchi 외 (2020), Microsoft 실험 플랫폼 팀",
              href: "https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/",
              note: "핵심 지표 묶음에는 해치면 안 되는 것을 지키는 가드레일 지표가 들어가야 한다고 설명합니다.",
            },
          ],
        },
        {
          date: "11.27",
          area: "정책",
          who: "me",
          whoLabel: "내 결정",
          title: "자료 전달에 성공하면 선택을 자동으로 해제하도록 정했습니다",
          basis: "PR 리뷰에서 확인한 결함",
          why: "PR(코드 변경 요청) 리뷰에서 문제를 확인했습니다. 선택이 남아 있으면 두 번째로 전달할 때 이전에 고른 자료까지 함께 전달되었습니다. 실패한 경우에는 다시 시도할 수 있도록 선택을 유지합니다.",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Shopify 개발자 문서, 일괄 작업",
              href: "https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/unstable-bulk-actions",
              note: "작업이 실패하면 다시 시도할 수 있도록 선택을 유지하고, 성공하거나 취소한 뒤에만 선택을 풀라고 안내합니다.",
            },
            {
              label: "Google, Material Design 선택 패턴",
              href: "https://m1.material.io/patterns/selection.html",
              note: "선택한 항목에 작업을 실행하면 선택 모드가 끝나는 것으로 정합니다.",
            },
          ],
        },
      ],
    },
    process: {
      ai: [
        "기획 문서와 발표 이야기의 초안 작성",
        "PO와 디자이너 역할의 에이전트가 기획의 빈칸을 찾고, 제가 결정해야 할 질문으로 정리 (5회 진행)",
        "결정 기록 85건 중 29건은 AI의 제안을 수용한 결정. 기록에 “AI 제안 수용”으로 구분하여 표기",
        "AI에게 맡긴 업무 158건을 기록으로 관리",
      ],
      me: [
        "무엇을 만들고 무엇을 제외할지, 어떤 순서로 만들지",
        "가설별 반증 조건 — “이 경우에는 가설이 틀린 것”",
        "AI가 추천했지만 선택하지 않은 결정 4건 — 이유와 함께 기록",
        "개발자가 제안한 정책 13건을 하나씩 검토",
      ],
      note: "결정 권한을 나누었습니다. 범위, 정책, 수용 기준은 PO가, 기술 선택과 구현은 개발자가 결정했습니다. 범위가 일정에 비해 크다는 검토 결과가 나왔을 때는 PR(코드 변경 요청)에서 데모 범위를 함께 조정했습니다.",
    },
    result: {
      numbers: [
        { value: "8일", label: "첫 작업에서 데모 발표(12/01)까지" },
        { value: "0건", label: "2차 QA(출시 전 검수)에서 데모를 막는 결함" },
        { value: "32건", label: "PO가 정하고 관리한 정책" },
      ],
      beforeAfter: {
        beforeLabel: "설문 전",
        afterLabel: "설문 후",
        before: "태그로 정리하여 찾는 방식",
        after: "저장한 날짜로 찾는 방식 — 기존 목록에 날짜 표시",
        why: "못 찾은 8건 중 6건이 저장 시점을 기억",
      },
      notDone: [
        "데모 성공 기준을 “자료를 찾아 AI 입력창에 붙여 넣기까지 1분 이내”로 정했지만, 실제 측정은 진행하지 못했습니다.",
        "실제 사용자 데이터는 아직 없습니다. 발표에서도 이 점을 그대로 밝혔습니다.",
      ],
    },
    learned: [
      "기준만 정하고 측정 담당과 시점을 정하지 않으면 측정으로 이어지지 않는다는 것을 알게 됐습니다. 다음에는 기준과 측정 담당을 함께 정합니다.",
      "저는 사용자 관점에서 원하는 흐름을 제시했고, 개발자는 구현 가능한 방법을 제시했습니다. 그 과정에서 범위를 함께 정했습니다.",
    ],
    links: [
      { label: "데모 (웹)", href: "https://grep-l7kv.onrender.com", note: "무료 서버를 사용하여 첫 화면이 열리기까지 30초~1분 정도 걸립니다" },
      { label: "GitHub", href: "https://github.com/delightPIP/grep" },
    ],
    todo: [
      "시연 영상 공개 주소 (파일은 workspace\\grep-promo\\out 에 있음)",
      "GitHub 저장소가 공개 상태인지",
      "발표 자료 링크를 넣을지",
    ],
  },
  {
    slug: "doday",
    status: "done",
    title: "DoDay",
    summary: "하루의 계획과 실제를 나란히 적는 기록 앱",
    kind: "개인 프로젝트",
    meta: "제품 책임자, 2026.11.16 ~ 현재",
    facts: ["2026", "16일 만에 App Store", "혼자, AI 에이전트", "iPhone, iPad, Mac"],
    art: { src: "/art/doday-dark.jpg", alt: "DoDay Mac 앱의 다크 화면. 시간대별로 왼쪽에 계획, 오른쪽에 실제로 한 일을 적는다." },
    logo: "/art/doday-logo.png",
    // 2026-12-21 본인 결정으로 “한 앱으로 출시”(11.17, 근거가 비어 있던 기록)를 뺐다. 5건.
    home: [0, 2, 3],
    cardResult: "결정 100건을 기록하며, 개인용으로 시작한 앱을 16일 만에 App Store에 공개했습니다.",
    cardDecisions: ["퍼센트와 취소선을 쓰지 않는다", "Windows와 브라우저 제공을 멈춘다", "개인용에서 App Store 공개로"],
    problem: {
      lead: "하루를 계획과 실제로 나누어 기록하려는 사용자가 있습니다. 종이 양식은 그때그때 기록하기 어렵고, 쌓인 기록을 모아 보기도 어렵습니다. 그 결과 기록이 끊기거나 다음 계획의 개선으로 이어지지 않습니다.",
      points: [
        "종이 양식 “From Dora”(사용 허락을 받았습니다)를 앱으로 옮기는 것에서 시작했습니다.",
        "한계: 사용자 조사 없이 종이 양식의 특성을 기반으로 문제를 추론했습니다. 원인으로 본 네 가지(입력 부담, 접근성, 모아 보기 없음, 다음 계획으로 이어지지 않음)는 문서에 “미검증 가설”로 기록했습니다.",
        "처음 대상은 이 양식으로 기록하려는 저 한 명이었습니다.",
      ],
    },
    decisions: {
      lead: "혼자서 제품 책임자를 맡고, 개발, 디자인, 마케팅, 기획 검토는 역할별 AI 에이전트에게 맡겼습니다. AI가 선택지와 추천을 제시하면 제가 직접 결정하는 방식으로, 한 달 동안 결정 100건을 기록했습니다. 그중 방향을 바꾼 5건을 소개합니다.",
      total: "결정 기록 100건 중 5건",
      items: [
        {
          date: "11.16",
          area: "정책",
          who: "ai",
          whoLabel: "AI 제안 수용",
          title: "퍼센트와 취소선을 화면 어디에도 사용하지 않기로 정했습니다",
          basis: "판단 (제품 원칙)",
          why: "하지 못한 일을 드러내는 표현은 기록을 그만두게 한다고 판단했습니다. 기록률과 같은 수치는 내부 측정에만 활용합니다. 같은 이유로 계획 이행률은 제품의 목표 지표에서 제외했습니다. 목표로 삼으면 사용자가 계획을 낮게 잡게 되기 때문입니다.",
          rejected: "하루를 마감할 때만 이행률을 보여 주는 안",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료. 셋 다 기록 앱을 직접 다룬 연구는 아니다(식사 기록, 소비자 행동 기록, 매장 매출 목표).
          support: [
            {
              label: "Cordeiro 외 (2015), CHI",
              href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4755274",
              note: "식사 기록자 141명 설문과 커뮤니티 글 5,526건을 분석한 연구. 평가받는 느낌을 주는 설계는 기록을 그만두게 할 수 있다고 보고합니다.",
            },
            {
              label: "Silverman, Barasch (2023), Journal of Consumer Research",
              href: "https://udspace.udel.edu/items/42ce576b-8e1f-429a-8541-e29e48dbcfbb",
              note: "실험 7건. 끊긴 연속 기록을 보여 줄 때보다 이어진 연속 기록을 보여 줄 때 그 행동을 더 이어 갔습니다.",
            },
            {
              label: "Anderson, Dekker, Sedatole (2010), Management Science",
              href: "https://ideas.repec.org/a/inm/ormnsc/v56y2010i1p90-109.html",
              note: "매장 61곳의 10분기 자료. 목표 달성에 보상을 걸고 관리자가 목표 설정에 참여하자 목표가 낮아졌습니다.",
            },
          ],
        },
        {
          date: "11.24",
          area: "범위",
          who: "me",
          whoLabel: "내 결정",
          title: "오늘 화면에서 “오늘 N개 했어요” 문장을 제외했습니다",
          basis: "직접 사용",
          why: "직접 사용해 보니 필요하지 않았습니다. 개수는 하루 마감 요약과 회고에서 이미 보여 주고 있습니다. 기록이 없는 날의 안내 문장은 유지했습니다.",
          rejected: "문장을 그대로 유지하는 안",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Nielsen (1994), 사용성 휴리스틱 8번",
              href: "https://www.nngroup.com/articles/ten-usability-heuristics/",
              note: "화면에는 관련이 없거나 드물게 필요한 정보를 두지 말라는 원칙입니다. 정보가 하나 늘 때마다 필요한 정보와 경쟁하게 됩니다.",
            },
          ],
        },
        {
          date: "11.28",
          area: "일정과 출시",
          who: "me",
          whoLabel: "내 결정",
          title: "개인용에서 App Store 공개로 범위를 전환했습니다",
          basis: "심사 전 점검 결과",
          why: "처음에 “개인용으로 시작하고 이후에 다시 정한다”고 미뤄 둔 결정입니다. 심사 전 점검 결과는 “조건부”였습니다. 임시로 넣어 둔 문구와 개인정보 안내의 불일치가 실패 항목으로 확인됐습니다.",
          rejected: "개인용과 TestFlight(시험 배포) 유지",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Apple, App Store 심사 지침 2.1, 2.3",
              href: "https://developer.apple.com/app-store/review/guidelines/",
              note: "임시 문구는 제출 전에 지워야 하고, 개인정보 안내를 포함한 앱 정보는 앱의 실제 동작을 정확히 반영해야 한다고 정합니다.",
            },
            {
              label: "Apple, App Store의 앱 개인정보 보호 세부 정보",
              href: "https://developer.apple.com/app-store/app-privacy-details/",
              note: "개인정보 관련 응답을 정확하고 최신으로 유지할 책임이 개발자에게 있다고 안내합니다.",
            },
          ],
        },
        {
          date: "12.03",
          area: "범위",
          who: "me",
          whoLabel: "내 결정",
          title: "Windows와 일반 브라우저 지원을 중단했습니다",
          basis: "직접 확인한 동작",
          why: "웹에서 작성한 기록과 Android 앱의 기록이 이어지지 않는다는 것을 확인했습니다. 이미 브라우저에 기록이 있는 사용자를 위해 “내 기록 내려받기”는 유지했습니다.",
          rejected: "기존처럼 웹과 Windows도 계속 지원하는 안. AI는 Android만 남기는 안을 제안했고, 저는 Apple 기기까지 남기는 것으로 정했습니다.",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Dearman, Pierce (2008), CHI",
              href: "https://www.dgp.toronto.edu/~dearman/papers/2008-MultiDeviceComp-CHI.pdf",
              note: "27명을 인터뷰한 연구. 참가자들은 여러 기기를 쓸 때 가장 어려운 점으로 기기 사이의 정보 관리를 꼽았습니다.",
            },
            {
              label: "Petrie, Selman (2015), Mozilla 사용자 조사",
              href: "https://blog.mozilla.org/ux/2015/04/task-continuity/",
              note: "미국 네 도시에서 16명을 현장 조사한 결과. 참가자들은 기기 사이에서 작업을 잇기 위해 문자와 화면 캡처 같은 임시 수단을 썼습니다.",
            },
          ],
        },
        {
          date: "12.03",
          area: "정책",
          who: "ai",
          whoLabel: "AI 제안 수용",
          title: "한 요일에 루틴 하나만 두는 규칙을 유지하고, 알림과 실행 취소를 추가했습니다",
          basis: "테스터 의견",
          why: "테스터가 “새 루틴을 만들면 기존 루틴에서 요일이 사라진다”는 의견을 주었습니다. 규칙은 유지하되, 어느 요일이 옮겨졌는지 모두 안내하고 되돌릴 수 있도록 했습니다.",
          rejected: "한 요일에 루틴 여러 개를 허용하는 안. 계산, 저장, 기기 간 동기화를 모두 변경해야 했습니다.",
          // 결정 뒤(2026-12-22)에 찾아 원문과 대조한 자료.
          support: [
            {
              label: "Nielsen (1994), 사용성 휴리스틱 1번, 3번",
              href: "https://www.nngroup.com/articles/ten-usability-heuristics/",
              note: "시스템은 지금 무슨 일이 일어나는지 알려야 하고, 사용자가 실수로 한 동작에서 쉽게 빠져나올 수 있어야 한다는 원칙입니다.",
            },
            {
              label: "Microsoft, 확인 창 설계 지침",
              href: "https://learn.microsoft.com/en-us/windows/win32/uxguide/mess-confirm",
              note: "되돌리기를 제공하라고 권하며, 사용자가 실수를 알아차리지 못하면 되돌리기만으로는 부족하다고 설명합니다.",
            },
          ],
        },
      ],
    },
    process: {
      ai: [
        "기획서(PRD)와 요구사항 20개의 초안",
        "결정이 필요한 항목마다 선택지와 추천을 표로 정리",
        "앱 구현과 테스트",
        "심사 전 점검 보고 — 실패 항목을 찾아냄",
      ],
      me: [
        "결정 표의 “결정 결과” 칸 — AI 추천을 받을지, 다른 안을 고를지",
        "직접 사용해 보고 낸 의견 (예: “오늘 2개 했어요는 필요 없을 듯”)",
        "공개 범위와 지원할 기기",
        "제외한 것: 결제, 공유와 소셜, AI 요약, 연속 일수 표시",
      ],
      note: "결정 기록은 하나의 표 형식으로 관리했습니다. 결정 항목, 선택지, AI 제안, 결정 결과, 날짜로 구성했습니다. 이후 결정을 변경할 때는 어떤 결정을 대체하는지 함께 기록했습니다.",
    },
    result: {
      numbers: [
        { value: "16일", label: "기획서 승인(11/16)에서 App Store 배포(12/02)까지" },
        { value: "3종", label: "공개한 기기 — iPhone, iPad, Mac" },
        { value: "100건", label: "한 달 동안 남긴 결정 기록" },
      ],
      beforeAfter: {
        beforeLabel: "처음 정한 범위 (11.16)",
        before: "나 혼자 쓰는 개인용. iPhone 먼저",
        afterLabel: "지금 (12.13)",
        after: "App Store 공개. iPhone, iPad, Mac 1.0.3",
        why: "개인용으로 시작하되 공개 여부는 다시 정하기로 했으며, 11.28에 공개로 결정",
      },
      notDone: [
        "대표 지표를 “한 주에 하루 마감을 끝낸 날 수”로 정했으며, 실제 값은 아직 측정하지 못했습니다.",
        "사용자 조사 없이 시작했습니다. 문제의 원인은 아직 가설 단계입니다.",
        "Android는 비공개 테스트 단계입니다. 테스터 12명을 모집하는 단계에 머물러 있습니다.",
      ],
    },
    learned: [
      "사용자 조사 없이 시작하여, 사용자가 있는지 확인하기 전에 범위가 iPad와 Mac까지 확장됐습니다.",
      "다음에는 “지금 종이로 주에 며칠 기록하는가”와 같은 기준값부터 확인합니다.",
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/kr/app/doday-%ED%95%98%EB%A3%A8-%EA%B3%84%ED%9A%8D%EA%B3%BC-%ED%95%9C-%EC%9D%BC-%EA%B8%B0%EB%A1%9D/id6835440331", note: "iPhone, iPad, Mac" },
    ],
    linksNote: "코드 저장소는 비공개입니다.",
    todo: [
      "시연 영상",
      "Threads 숫자(3,773명이 봄, 반응 150건)를 넣을지 — 저장소에 근거 자료 없음",
      "다운로드와 사용자 수",
      "11.16 퍼센트 금지 결정과 지표 결정을 누가 정했는지 (기록은 AI PO 제안 → 수용)",
    ],
  },
  {
    slug: "final",
    status: "locked",
    title: "최종 프로젝트",
    // 예고편 카드(2026-12-21 본인 요청): 키워드와 Coming Soon만 보여 준다. 문구는 본인 검수 대상.
    keyword: "AI와 인간",
    teaser: "Coming Soon",
    summary: "4차 최종 프로젝트",
    kind: "다음 프로젝트",
    meta: "4차",
    cardResult: "이 칸에 케이스로 공개합니다.",
  },
];

export const getCase = (slug) => cases.find((c) => c.slug === slug && c.status === "done");
