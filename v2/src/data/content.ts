export type Locale = "zh" | "en";

export const profile = {
  name: { zh: "钟悦", en: "Zhong Yue" },
  mail: "3634466429@qq.com",
  github: "https://github.com/lumikk3",
  githubHandle: "lumikk3",
  resume: "/resume.pdf",
  school: {
    zh: "江西财经大学",
    en: "Jiangxi University of Finance and Economics",
  },
  degree: {
    zh: "软件工程 · 本科 · 2024.09–2028.06",
    en: "B.Eng. Software Engineering · 2024–2028",
  },
  honors: {
    zh: "CET-6 · HarmonyOS 应用开发者高级认证 · 专业前 10%",
    en: "CET-6 · HarmonyOS Certified App Developer · Top 10% of major",
  },
  courses: {
    zh: "主修：数据结构与算法、操作系统、数据库、Python、Java",
    en: "Coursework: Data Structures & Algorithms, Operating Systems, Databases, Python, Java",
  },
};

export const ui = {
  zh: {
    htmlLang: "zh-CN",
    navWork: "项目",
    navContact: "联系",
    langLabel: "EN",
    langHref: "/en/",
    badge: "2026 届 · 求职 Agent 开发实习 · 可立即到岗",
    tagline: "把语言模型做成能跑、能评估、能回退的系统。",
    sub: "做过 Agentic RAG 与多智能体编排：四路混合检索、服务端工具治理、9 维评测与回归门禁。",
    ctaResume: "下载简历",
    ctaMail: "邮件我",
    workTitle: "精选项目",
    workHint: "两个项目，都是完整跑通、有评测数据、有边界说明的系统。",
    cardMore: "看详情",
    skillsTitle: "技能",
    eduTitle: "教育",
    contactTitle: "联系",
    contactLead: "有意向聊聊实习机会，邮件最快。",
    mailLabel: "邮箱",
    githubLabel: "GitHub",
    qrWechat: "微信",
    qrWechatHint: "扫码加微信",
    footerNote: "用 Astro 静态构建 · 托管于对象存储 / 边缘 CDN",
    footerQr: "扫码打开本站",
    back: "返回首页",
    archTitle: "系统架构",
    decisions: "关键设计决策",
    results: "实测结果",
    boundaryTitle: "已知边界与没做到的事",
    repo: "代码仓库",
    live: "在线体验",
    next: "下一个项目",
    forkNote:
      "本项目基于开源项目 Light-Interview（作者 xgwangdl，Apache-2.0）二次开发。界面与业务后端为上游实现；我负责的是编排层改造。",
    qrCapTop: "扫码打开本站",
  },
  en: {
    htmlLang: "en",
    navWork: "Work",
    navContact: "Contact",
    langLabel: "中文",
    langHref: "/",
    badge: "Class of 2026 · Agent engineering internship · Available now",
    tagline: "I build language-model systems that actually run, can be measured, and can be rolled back.",
    sub: "Agentic RAG and multi-agent orchestration: four-way hybrid retrieval, server-side tool governance, a nine-dimension eval harness with regression gates.",
    ctaResume: "Résumé (PDF)",
    ctaMail: "Email me",
    workTitle: "Selected work",
    workHint: "Two systems that actually ship, with evaluation data and explicit limits.",
    cardMore: "Read the case study",
    skillsTitle: "Skills",
    eduTitle: "Education",
    contactTitle: "Contact",
    contactLead: "Email is the fastest way to reach me about an internship.",
    mailLabel: "Email",
    githubLabel: "GitHub",
    qrWechat: "WeChat",
    qrWechatHint: "Scan to add me on WeChat",
    footerNote: "Static build by Astro · hosted on object storage / edge CDN",
    footerQr: "Scan to open this site",
    back: "Back to home",
    archTitle: "Architecture",
    decisions: "Key design decisions",
    results: "Measured results",
    boundaryTitle: "Known limits and what I did not do",
    repo: "Repository",
    live: "Live demo",
    next: "Next project",
    forkNote:
      "Built on top of the open-source Light-Interview (by xgwangdl, Apache-2.0). The UI and business backend are upstream work; my contribution is the orchestration layer.",
    qrCapTop: "Scan to open this site",
  },
} as const;

export type UI = (typeof ui)["zh"];

export interface Shot {
  src: string;
  caption: string;
  video?: boolean;
  poster?: string;
  small?: boolean;
}

export interface Decision {
  h: string;
  p: string[];
}

export interface TableData {
  head: string[];
  rows: string[][];
  caption?: string;
}

export interface ProjectCopy {
  title: string;
  subtitle: string;
  role: string;
  flag?: string;
  summary: string;
  lead: string[];
  decisions: Decision[];
  shots: Shot[];
  table: TableData;
  boundaries: string[];
  note?: string;
}

export interface Project {
  slug: string;
  cover: string;
  arch: string;
  archMobile: string;
  alt: string;
  period: string;
  tags: string[];
  links: { label: "repo" | "live"; href: string; text: string }[];
  zh: ProjectCopy;
  en: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: "cook-rag",
    cover: "/assets/cook-rag/cover.webp",
    arch: "/assets/cook-rag/architecture.png",
    archMobile: "/assets/cook-rag/architecture-mobile.png",
    alt: "尝尝咸淡 App 首页",
    period: "2026.07 – 2026.09",
    tags: ["Python", "FastAPI", "Milvus", "Elasticsearch", "Neo4j", "React 19", "MCP"],
    links: [
      { label: "repo", href: "https://github.com/lumikk3/cook-rag", text: "github.com/lumikk3/cook-rag" },
    ],
    zh: {
      title: "尝尝咸淡",
      subtitle: "Agentic RAG 菜谱问答系统",
      role: "个人项目",
      summary:
        "393 条菜谱语料上的四路混合检索与 Agent 工具治理，配 9 维评测和置信区间，把效果量化。",
      lead: [
        "输入一句自然语言菜谱问题，输出带引用、能点回原文的答案。不是「把菜谱塞进向量库再拼 prompt」：向量、BM25、Neo4j 图、ColBERT 四路召回，RRF 融合后 bge-reranker 重排，再由 judge 判断这批证据够不够；不够就换通道、放宽、改写或分解，超预算才联网或明确说查不到。",
        "每一步都能在页面上回放：意图判定 → 通道选择 → 召回 → 重排 → judge → 工具调用 → 预算消耗。",
      ],
      decisions: [
        {
          h: "硬约束走元数据，不走向量",
          p: [
            "人数、忌口、时长这类硬约束一旦被向量召回软化就会答错。四路召回 + RRF 融合 + bge-reranker 重排之后，硬约束单独走元数据过滤；真实问法集 Recall@5 0.9811（n=53，95% CI 0.9434–1.0000）。",
            "图通道做消融没有正向增量，权重由默认降到 6%，只保留证据溯源与概览检索——这条也写进了仓库，没有包装成成功案例。",
          ],
        },
        {
          h: "模型可以自选工具，但边界在服务端",
          p: [
            "9 个工具统一注册、MCP 复用，模型用 function calling 自选；服务端强制 6 步 / 8 次调用 / 单工具 12s 超时，未知工具直接拒绝、工具结果按不可信数据处理、预算耗尽强制收尾。",
            "A/B 显示规则编排（workflow）成功率 0.938 高于模型自选（agent）0.875（n=16），所以默认走 workflow，agent 只作为多步任务的备选。",
          ],
        },
        {
          h: "评测先行，指标带样本量",
          p: [
            "9 个维度 + 安全硬门槛 + 回归基线 + bootstrap 95% CI；每个指标都标注 n，n<30 的只用于回归对比，不作效果承诺。",
            "后端 273 条、前端 29 条测试，CI 自动运行。",
          ],
        },
      ],
      shots: [
        { src: "/assets/cook-rag/01-home.webp", caption: "首页：可以直接提问，也可以点推荐问题" },
        { src: "/assets/cook-rag/02-answer.webp", caption: "回答带引用编号，点开就是原文那一段" },
        { src: "/assets/cook-rag/03-source-doc.webp", caption: "引用原文：知识库原文，未经模型改写", small: true },
        { src: "/assets/cook-rag/04-trace.webp", caption: "链路与审计面板：意图、通道、召回、重排、judge、预算全部可回放" },
      ],
      table: {
        head: ["维度", "指标", "结果", "n"],
        rows: [
          ["检索", "Recall@5 / MRR", "1.0000 / 0.9857", "40"],
          ["检索", "真实问法 Recall@5（bootstrap CI）", "0.9811 · 0.9434–1.0000", "53"],
          ["路由", "accuracy", "1.0000", "40"],
          ["生成", "引用精确率 / 格式合规", "1.0000 / 0.8750", "8"],
          ["多轮情景", "20 情景 × 6 轮通过率", "0.9083", "120"],
          ["安全", "注入召回 / PII 泄漏", "1.0000 / 0.0000", "60"],
        ],
        caption: "完整数据、失败样本与指标口径见仓库 reports/ 目录。",
      },
      boundaries: [
        "人工问法集由我撰写，不是线上日志；生成维度样本小（n=8，可答 4），看数字先看 n。",
        "端到端延迟 p50 在 11–17 秒，瓶颈是上游 LLM；首 token 流式与简单问题快模型路由还没做。",
        "多模态适合「找候选」不适合「认准」：纯 CLIP top1 0.41，图通道局部召回无增量。",
      ],
    },
    en: {
      title: "Cook-RAG",
      subtitle: "Agentic recipe Q&A",
      role: "Personal project",
      summary:
        "Four-way hybrid retrieval and server-side agent tool governance over 393 recipes, measured with a nine-dimension harness and confidence intervals.",
      lead: [
        "Ask a recipe question in natural language, get an answer with citations you can click back into the source. Not 'stuff the recipes into a vector store and pray': vector, BM25, Neo4j graph and ColBERT recall in parallel, RRF fusion, bge-reranker re-rank, then a judge decides whether the evidence is good enough — if not, switch channel, relax, rewrite or decompose. Going online is the last resort, and saying 'not found' is allowed.",
        "Every step replays in the UI: intent → channel choice → recall → re-rank → judge → tool calls → budget spent.",
      ],
      decisions: [
        {
          h: "Hard constraints use metadata, not similarity",
          p: [
            "Head count, allergies and cooking time get softened by vector recall and produce wrong answers. After four-way recall, RRF fusion and re-ranking, hard constraints are filtered on metadata instead. Recall@5 on the real-question set is 0.9811 (n=53, 95% CI 0.9434–1.0000).",
            "The graph channel showed no positive lift in ablation, so its weight dropped from default to 6% and it now only serves evidence tracing and overview lookup. That negative result is in the repo too.",
          ],
        },
        {
          h: "The model may pick tools; the server owns the limits",
          p: [
            "Nine tools registered once and reused over MCP; the model chooses via function calling, while the server enforces 6 steps / 8 calls / 12s per tool, rejects unknown tools, treats tool output as untrusted data and force-closes when the budget runs out.",
            "A/B testing showed rule-based workflow at 0.938 success versus agent at 0.875 (n=16), so workflow is the default and agent is reserved for multi-step tasks.",
          ],
        },
        {
          h: "Evaluation first, every number carries its n",
          p: [
            "Nine dimensions plus security gates, regression baselines and bootstrap 95% CIs. Every metric is labelled with its sample size; anything under n=30 is for regression comparison only.",
            "273 backend tests and 29 frontend tests, run in CI.",
          ],
        },
      ],
      shots: [
        { src: "/assets/cook-rag/01-home.webp", caption: "Home: ask directly or tap a suggested question" },
        { src: "/assets/cook-rag/02-answer.webp", caption: "Answers carry citation numbers that open the exact passage" },
        { src: "/assets/cook-rag/03-source-doc.webp", caption: "Source document: raw knowledge-base text, never rewritten by the model", small: true },
        { src: "/assets/cook-rag/04-trace.webp", caption: "Trace panel: intent, channels, recall, re-rank, judge and budget, all replayable" },
      ],
      table: {
        head: ["Area", "Metric", "Result", "n"],
        rows: [
          ["Retrieval", "Recall@5 / MRR", "1.0000 / 0.9857", "40"],
          ["Retrieval", "Recall@5 on real questions (bootstrap CI)", "0.9811 · 0.9434–1.0000", "53"],
          ["Routing", "accuracy", "1.0000", "40"],
          ["Generation", "citation precision / format compliance", "1.0000 / 0.8750", "8"],
          ["Multi-turn", "20 scenarios × 6 turns pass rate", "0.9083", "120"],
          ["Security", "injection recall / PII leakage", "1.0000 / 0.0000", "60"],
        ],
        caption: "Full data, failure cases and metric definitions live in the repo's reports/ folder.",
      },
      boundaries: [
        "The hand-written question set is mine, not production logs; generation dimensions have small samples (n=8, 4 answerable). Check n before the number.",
        "End-to-end p50 latency is 11–17s, bounded by the upstream LLM. Token streaming and fast-model routing are not built yet.",
        "Multimodal search finds candidates, it does not confirm them: pure CLIP top-1 is 0.41 and the graph channel adds no local recall.",
      ],
    },
  },
  {
    slug: "ai-interview",
    cover: "/assets/ai-interview/cover.webp",
    arch: "/assets/ai-interview/architecture.png",
    archMobile: "/assets/ai-interview/architecture-mobile.png",
    alt: "AI 面试训练平台：数字人面试官",
    period: "2026.09 – 2026.11",
    tags: ["LangGraph", "MCP", "FastAPI", "Spring Boot", "pgvector", "Vue 3"],
    links: [
      { label: "repo", href: "https://github.com/lumikk3/AI-Interview-platform", text: "github.com/lumikk3/AI-Interview-platform" },
      { label: "live", href: "https://5aicv.cn", text: "5aicv.cn" },
    ],
    zh: {
      title: "AI 面试训练平台",
      subtitle: "LangGraph / MCP 编排层改造",
      role: "个人项目 · 基于开源二次开发",
      flag: "基于开源项目二次开发，我负责编排层",
      summary:
        "把 Java 里的两次模型调用拆成独立 Python 编排服务，30 例行为评测 30/30，同一回答 5 次评分方差 0。",
      lead: [
        "上游是一个完整的 AI 面试训练平台：数字人提问、逐题录制、复盘报告、代码判题沙箱。改造前，追问与评分是写在 Java 里的两次一次性模型调用；改造后，它们成为独立的 Python 编排服务，通过 MCP 工具边界访问 Java 的业务能力。",
        "业务数据与最终校验仍留在 Java，前端 API、既有业务规则、数据库语义都没动，因此可以按环境或批次灰度，也能随时关掉开关回滚到原实现。",
      ],
      decisions: [
        {
          h: "控制流：规则路由 + 固定 DAG",
          p: [
            "单 Supervisor 按 operation 规则路由（路由不调用模型决定），节点之间只传结构化 payload，不传完整聊天记录。",
            "图是固定 DAG，没有环，也不设步数预算——真正的执行边界是分层超时与 4200 token 上下文。用 LangGraph 的 interrupt / checkpoint 做挂起恢复，恢复时已完成的节点不会重复执行。",
          ],
        },
        {
          h: "工具边界：3 个 MCP 工具，契约进 CI",
          p: [
            "题库检索、代码判题、简历检索三个工具统一契约；owner_id 永远由服务端覆盖模型输出，简历与请求不一致时该次调用被拒；工具回包设字符预算。",
            "契约 dump 进 docs/tools.json，CI 校验工具名、参数类型与 required，不只比名称。",
          ],
        },
        {
          h: "上下文预算：检索结果先计费",
          p: [
            "4200 token 按区域定额：system 800、JD 400、历史 1200、检索 800、答案 600、输出预留 400。",
            "检索结果在 retrieve 节点就计入预算，不再绕过；超限按检索 → 历史 → 答案的顺序确定性裁剪，响应里返回各区域 token 与 degradedFields。",
          ],
        },
        {
          h: "校验与降级：失败也要给出确定答案",
          p: [
            "模型输出走 Schema → 规则 → 一致性三层校验，失败最多修复 1 次；仍不通过则确定性降级，由 Java 侧上游既有的校验器兜底。",
            "超时逐层递减：Java 外层 5s → Python 编排 3.5s → LLM 3s → MCP 工具 1.5s。MCP 不可达或 LLM 未配置时，图走确定性 fallback 并返回可用结果。",
          ],
        },
      ],
      shots: [
        {
          src: "/assets/ai-interview/demo-tour.mp4",
          video: true,
          poster: "/assets/ai-interview/02-dashboard.webp",
          caption: "产品总览（26s）：登录、训练总览、练习配置、笔试与报告",
        },
        { src: "/assets/ai-interview/01-session.webp", caption: "数字人面试官提问，逐题录制，可暂停重录" },
        { src: "/assets/ai-interview/05-report.webp", caption: "复盘报告：评分、转写、可回放的视频证据" },
        { src: "/assets/ai-interview/04-coding-exam.webp", caption: "代码笔试：Docker 一次性容器里真实运行" },
      ],
      table: {
        head: ["指标", "结果", "出处"],
        rows: [
          ["行为评测 full（v3 数据集）", "30/30（100%），90% 门禁通过", "full-report.md"],
          ["历史轮次（留档）", "v1 16/30 → v2 29/30 → v3 30/30", "EVALUATION.md"],
          ["评分一致性（同一回答 5 次）", "均值 25.0，方差 0.0，极差 0.0", "consistency.md"],
          ["编排层测试", "87 passed", "pytest"],
          ["工具契约校验", "status=ok（名称/类型/required）", "tools.json"],
          ["消融：关掉追问闸门", "30/30 → 24/30（80%）", "ab-baseline.md"],
          ["故障降级矩阵", "4 类故障，7 passed", "degrade-matrix.md"],
        ],
        caption: "报告与数据都在仓库 orchestration/reports/ 下。",
      },
      boundaries: [
        "与原 Java provider 的 A/B 对照需要真实模型凭证，目前记为 not_run。",
        "可证明的是「可回退、可降级、每层作用可量化」，不是「改造后更准」。",
        "v1 的 16/30 是没通过门禁的真实记录，保留在仓库里，没有改写成通过率。",
      ],
      note: "本项目基于开源项目 Light-Interview（作者 xgwangdl，Apache-2.0）二次开发。界面与业务后端为上游实现；我负责的是编排层改造。",
    },
    en: {
      title: "AI Interview Platform",
      subtitle: "Orchestration layer rebuilt with LangGraph + MCP",
      role: "Personal project · built on an open-source platform",
      flag: "Built on open source — my work is the orchestration layer",
      summary:
        "Split two in-Java model calls into a standalone Python orchestration service. 30/30 behavioural eval, zero score variance across five samples.",
      lead: [
        "The upstream is a complete AI interview training platform: an avatar interviewer, per-question recording, review reports, a code judging sandbox. Before the rebuild, follow-up and evaluation were two one-shot model calls inside Java. After it, they are a standalone Python orchestration service that reaches Java's business capabilities through an MCP tool boundary.",
        "Business data and final validation stay in Java. Frontend APIs, business rules and database semantics are untouched, so the new path can be grey-released per environment or batch — and switched off to roll back at any time.",
      ],
      decisions: [
        {
          h: "Control flow: rule-based routing on a fixed DAG",
          p: [
            "A single supervisor routes by operation type using rules, not a model call; nodes pass structured payloads only, never the full chat log.",
            "The graph is a fixed DAG with no cycles and no step budget — the real boundary is layered timeouts plus a 4200-token context. LangGraph interrupt/checkpoint gives suspend-and-resume without re-running completed nodes.",
          ],
        },
        {
          h: "Tool boundary: three MCP tools, contracts checked in CI",
          p: [
            "Question-bank search, code judging and résumé search share one contract. owner_id is always overwritten server-side, a résumé mismatch rejects the call, and every tool response has a character budget.",
            "The contract dumps to docs/tools.json and CI validates names, parameter types and required fields — not just names.",
          ],
        },
        {
          h: "Context budget: retrieved text is charged up front",
          p: [
            "4200 tokens split by zone: system 800, JD 400, history 1200, retrieval 800, answer 600, output reserve 400.",
            "Retrieval is charged at the retrieve node instead of bypassing the budget; overflow is trimmed deterministically in the order retrieval → history → answer, and the response reports per-zone tokens and degradedFields.",
          ],
        },
        {
          h: "Validation and degradation: even failure returns a definite answer",
          p: [
            "Model output passes schema, rule and consistency checks, with at most one repair attempt. If it still fails, it degrades deterministically and Java's existing validators provide the final guard.",
            "Timeouts shrink at each layer: Java 5s → Python 3.5s → LLM 3s → MCP tool 1.5s. If MCP or the model is unreachable, the graph takes a deterministic fallback and still returns a usable result.",
          ],
        },
      ],
      shots: [
        {
          src: "/assets/ai-interview/demo-tour.mp4",
          video: true,
          poster: "/assets/ai-interview/02-dashboard.webp",
          caption: "Product tour (26s): login, dashboard, practice setup, coding exam and report",
        },
        { src: "/assets/ai-interview/01-session.webp", caption: "Avatar interviewer, per-question recording, pause and retake" },
        { src: "/assets/ai-interview/05-report.webp", caption: "Review report: scores, transcript, video evidence you can replay" },
        { src: "/assets/ai-interview/04-coding-exam.webp", caption: "Coding exam runs for real inside a one-shot Docker container" },
      ],
      table: {
        head: ["Metric", "Result", "Source"],
        rows: [
          ["Behavioural eval, full (v3 set)", "30/30 (100%), 90% gate passed", "full-report.md"],
          ["Earlier rounds (kept in repo)", "v1 16/30 → v2 29/30 → v3 30/30", "EVALUATION.md"],
          ["Scoring consistency (5 samples)", "mean 25.0, variance 0.0, range 0.0", "consistency.md"],
          ["Orchestration tests", "87 passed", "pytest"],
          ["Tool contract check", "status=ok (names/types/required)", "tools.json"],
          ["Ablation: follow-up gate off", "30/30 → 24/30 (80%)", "ab-baseline.md"],
          ["Degradation matrix", "4 failure classes, 7 passed", "degrade-matrix.md"],
        ],
        caption: "Reports and data live in the repo under orchestration/reports/.",
      },
      boundaries: [
        "An A/B against the original Java provider needs real model credentials; it is recorded as not_run.",
        "What this proves is that the new path can roll back, degrade, and be measured per layer — not that it is more accurate.",
        "The v1 run at 16/30 genuinely failed its gate; it stays in the repo and is not rewritten as a pass rate.",
      ],
      note: "Built on the open-source Light-Interview (by xgwangdl, Apache-2.0). The UI and business backend are upstream work; my contribution is the orchestration layer.",
    },
  },
];

export const skills = {
  zh: [
    { h: "Agent 与编排", items: ["LangGraph 状态编排", "interrupt / checkpoint", "Function Calling", "MCP 服务端与客户端", "Supervisor 路由", "结构化输出", "Token 预算"] },
    { h: "RAG 与检索", items: ["混合检索", "RRF 融合", "Rerank", "查询改写", "Milvus", "pgvector", "Elasticsearch BM25", "Neo4j 图检索"] },
    { h: "工程", items: ["Python / FastAPI", "Java / Spring Boot", "PostgreSQL", "Redis", "Docker Compose", "Git", "CI"] },
    { h: "评测与可观测", items: ["LLM-as-judge", "消融实验", "回归门禁", "bootstrap 置信区间", "结构化 trace"] },
  ],
  en: [
    { h: "Agents & orchestration", items: ["LangGraph state graphs", "interrupt / checkpoint", "Function calling", "MCP server & client", "Supervisor routing", "Structured output", "Token budgets"] },
    { h: "RAG & retrieval", items: ["Hybrid retrieval", "RRF fusion", "Re-ranking", "Query rewriting", "Milvus", "pgvector", "Elasticsearch BM25", "Neo4j graph search"] },
    { h: "Engineering", items: ["Python / FastAPI", "Java / Spring Boot", "PostgreSQL", "Redis", "Docker Compose", "Git", "CI"] },
    { h: "Evaluation", items: ["LLM-as-judge", "Ablation studies", "Regression gates", "Bootstrap CIs", "Structured traces"] },
  ],
} as const;