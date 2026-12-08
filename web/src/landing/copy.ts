// Bilingual copy for the landing. English is the source text; the Chinese
// column is written, not machine-translated, so the two stay equally short.
// Nothing here may claim more than `official-facts.json` does.

export type Locale = "en" | "zh";

export const DOCS = "https://docs.culva.dev";
export const APP = "https://app.culva.dev";
export const FACTS = "https://culva.dev/official-facts";

export const copy = {
  en: {
    lang: "en",
    langLabel: "EN",
    otherLang: "zh",
    otherLangLabel: "中文",
    otherHref: "/zh/",
    nav: [
      { id: "law", label: "The law" },
      { id: "memory", label: "Memory" },
      { id: "evidence", label: "Evidence" },
      { id: "continuity", label: "Continuity" },
      { id: "install", label: "Install" },
    ],
    skip: "Skip to content",
    badge: "Culva Ledger · 1.1.0rc3 · self-hosted release candidate",
    title: ["A false memory is worse", "than no memory."],
    lede: "Your agent forgets the repository every session. Culva gives it memory that survives the session, an evidence gate that answers with the source or refuses with a reason, and a handoff envelope so the next agent starts from what the last one proved.",
    ctaPrimary: "Try it locally",
    ctaSecondary: "Read the docs",
    heroNote: "No account, no telemetry. Postgres and a local embedding model on your own machine.",
    gateVerdict: "gate: pass / refuse",
    gateCaption: "Supported candidates pass. The rest fall out with a reason instead of a guess.",

    lawTitle: "Memory is cheap now. What is expensive is knowing which memory to trust.",
    lawLede: "Every agent framework ships a memory store. Culva's product is the layer above it, in the order you actually need it.",
    law: [
      {
        n: "01",
        name: "Memory",
        claim: "The agent stops forgetting the work.",
        body: "Decisions, constraints and corrections survive the session, scoped to the repository or partition you choose.",
      },
      {
        n: "02",
        name: "Evidence",
        claim: "It knows what the claim rests on.",
        body: "Every answer binds to a stored source version. When nothing supports the question the gate returns UNKNOWN and injects nothing.",
      },
      {
        n: "03",
        name: "Continuity",
        claim: "Another agent picks the work up.",
        body: "A sealed handoff envelope carries the decisions, the failed attempts and the evidence, so the next session starts where this one stopped.",
      },
    ],

    memoryTitle: "Continuity, without the re-reading.",
    memoryBody: "Recall is a fenced retrieval path, not a prompt dump: candidates come from vector and lexical search, are narrowed over at most three selection rounds, and are delivered as a compressed context block with each item still traceable to its source.",
    memoryPoints: [
      ["Bounded work", "Selection rounds are capped, so recall cost does not grow with the store."],
      ["No extra model call", "The hot path stays deterministic; distillation can be local rules or your own model."],
      ["Partitioned by default", "The checkout path or git remote is hashed into a partition, so two repositories never mix."],
    ],
    memoryFooter: "Deleting a source removes what was derived from it, and leaves a signed record of what went.",

    evidenceTitle: "The gate fails closed.",
    evidenceBody: "Admission checks the tenant, the namespace, the scope, the provenance and the evidence rules before an item may reach a model. A refusal is a first-class answer, not an error page.",
    evidenceTableHead: ["Gate reason", "What it means"],
    evidenceRows: [
      ["passed", "The stored evidence supports the question. The answer carries its source id."],
      ["no_candidate", "The partition holds nothing to start from."],
      ["no_semantic_support", "Candidates exist but none binds to the question."],
      ["UNKNOWN", "Nothing survived admission. The caller escalates instead of confabulating."],
    ],
    evidenceFooter: "The gate can refuse a memory. It cannot guarantee the upstream model's prose — only what the model was given.",

    continuityTitle: "Handoff is a document, not a summary.",
    continuityBody: "A case envelope seals the state of the work at a version: artifacts, failed attempts, the decisions taken and the evidence behind each one. Anyone who opens it sees the same bytes, and an offline verifier can check the hash without the service.",
    continuityPoints: [
      ["Versioned", "Every envelope is issued against a case version; a stale request gets 409 instead of the wrong state."],
      ["Portable", "The bundle leaves the service and verifies offline, so an auditor needs no account."],
      ["Gated", "A completion claim with no artifact cannot pass verification."],
    ],

    dontTitle: "What we do not claim.",
    dontItems: [
      ["Not general availability.", "1.1.0rc3 is a release candidate. Interfaces still move and there is no uptime commitment."],
      ["Not a recall score.", "The earlier published accuracy figures are withdrawn until a rerun satisfies the republication gate."],
      ["Not a context-window change.", "External memory extends continuity. It does not enlarge the provider's window."],
    ],

    installTitle: "Three ways in, one of them needs nothing.",
    installLede: "Everything below runs on your machine or against the hosted alpha. The first path is the one to try today.",
    installs: [
      {
        tag: "Self-hosted",
        title: "Culva Personal",
        body: "The whole memory plane in compose: Postgres with pgvector, a local embedding model, loopback only. No account.",
        code: "git clone https://github.com/culva-dev/culva-lite && cd culva-lite\nbin/culva-local init && bin/culva-local up\nbin/culva-local demo",
        note: "Needs Docker, 8 GB RAM, 20 GB disk.",
      },
      {
        tag: "MCP",
        title: "Point a coding agent at it",
        body: "The MCP package recalls before the agent starts and refuses when the repository has nothing to offer.",
        code: "npx -y @spmos/spm-mcp@0.3.3 init",
        note: "Published as @spmos/spm-mcp while npm receives the rename.",
      },
      {
        tag: "Proxy",
        title: "Keep the provider key",
        body: "A loopback proxy holds the upstream credential on your machine and adds memory to ordinary client calls.",
        code: "npm install --global @spmos/local-proxy\nculva",
        note: "Node 22.15 or newer.",
      },
    ],

    statusTitle: "Status",
    statusBody: "Self-hosting is the path that works end to end today and is exercised on a clean machine by the acceptance script in culva-lite. The hosted service runs a private alpha.",
    statusItems: [
      ["Source", "Proprietary core, Community licence for the self-hosted edition."],
      ["Platforms", "amd64 and arm64 images. A Raspberry Pi has not been run yet."],
      ["Release", "Culva Ledger 1.1.0rc3, self-hosted release candidate."],
    ],

    factsTitle: "Official identity",
    facts: [
      ["Culva", "The brand and the system: governed long-term memory for AI agents."],
      ["Culva Ledger", "The product: memory, a failing-closed evidence gate, portable evidence, handoff."],
      ["Culva OS", "StellarPath Memory Operating System, the formal long name."],
      ["culva.dev", "The official website and canonical public source."],
    ],
    factsNote: "Culva — never an abbreviation; Culva Ledger — never an abbreviation either. SPM is the retired abbreviation of the formal name.",
    factsLinks: ["Machine-readable facts", "Source map", "Security"],

    footerRights: "© 2026 Veridical Tech, Inc. All rights reserved.",
    footerCols: [
      { head: "Product", links: ["Memory", "Evidence", "Continuity"] },
      { head: "Build", links: ["Docs", "Self-host", "MCP package"] },
      { head: "Company", links: ["Official facts", "Media kit", "Contact"] },
    ],
  },

  zh: {
    lang: "zh-Hans",
    langLabel: "中文",
    otherLang: "en",
    otherLangLabel: "EN",
    otherHref: "/",
    nav: [
      { id: "law", label: "原则" },
      { id: "memory", label: "记忆" },
      { id: "evidence", label: "证据" },
      { id: "continuity", label: "交接" },
      { id: "install", label: "安装" },
    ],
    skip: "跳到正文",
    badge: "Culva Ledger · 1.1.0rc3 · 自部署候选版",
    title: ["错误的记忆，", "比没有记忆更糟。"],
    lede: "Agent 每到新会话就把仓库忘干净。Culva 给它的记忆能跨过会话：有据可依时给出出处，无据可依时给出理由，还留一份交接信封，让下一个 Agent 从上一个已经验证过的地方接着做。",
    ctaPrimary: "在本机试用",
    ctaSecondary: "读文档",
    heroNote: "不要账号，不上报遥测。Postgres 和本地嵌入模型都跑在你自己机器上。",
    gateVerdict: "闸门：通过 / 拒绝",
    gateCaption: "有据的候选穿闸通过，其余带着理由落下，而不是猜一个。",

    lawTitle: "记忆已经不稀缺了。稀缺的是知道哪条记忆可信。",
    lawLede: "每个 Agent 框架都自带记忆存储。Culva 做的是它上面那层，按你真正需要的顺序排。",
    law: [
      {
        n: "01",
        name: "记忆",
        claim: "Agent 不再忘记手上的活。",
        body: "决策、约束和修正都能跨过会话，范围限定在你选的仓库或分区里。",
      },
      {
        n: "02",
        name: "证据",
        claim: "它知道结论压在什么上。",
        body: "每个答案绑定到具体的来源版本。没有任何东西支撑时，闸门返回 UNKNOWN，一条都不注入。",
      },
      {
        n: "03",
        name: "交接",
        claim: "换一个 Agent 也能接手。",
        body: "封存的交接信封带着决策、失败尝试和证据，下一个会话从这个会话停下的地方开始。",
      },
    ],

    memoryTitle: "要连续性，不要重读一遍。",
    memoryBody: "召回是一条有围栏的检索路径，不是把记忆塞进提示词：候选来自向量与词法两路检索，最多三轮择优收窄，最后以压缩后的上下文块交付，每一条仍能追回它的来源。",
    memoryPoints: [
      ["工作量有上限", "择优轮数封顶，召回成本不随库存增长。"],
      ["不多一次模型调用", "热路径保持确定性；蒸馏可以用本地规则，也可以接你自己的模型。"],
      ["默认按分区隔离", "检出路径或 git remote 会被哈希成分区，两个仓库永远不混。"],
    ],
    memoryFooter: "删除一个来源，会删掉由它派生的内容，并留下一条签名的删除记录。",

    evidenceTitle: "闸门失手就关。",
    evidenceBody: "任何一条记忆到达模型之前，都要过租户、命名空间、作用域、来源和证据规则的准入。拒绝是一种正式答案，不是错误页。",
    evidenceTableHead: ["闸门理由", "含义"],
    evidenceRows: [
      ["passed", "库存证据支撑这个问题。答案带着来源 id。"],
      ["no_candidate", "这个分区里没有可以起步的东西。"],
      ["no_semantic_support", "有候选，但没有一条绑得上问题。"],
      ["UNKNOWN", "没有一条通过准入。调用方去升级，而不是编造。"],
    ],
    evidenceFooter: "闸门能拦下一条记忆，但保证不了上游模型的措辞——只能保证它拿到了什么。",

    continuityTitle: "交接是一份文书，不是一段摘要。",
    continuityBody: "案卷信封把工作状态按版本封存：工件、失败尝试、做过的决定，以及每个决定背后的证据。谁打开看到的都是同一串字节，离线校验器不用连服务也能验哈希。",
    continuityPoints: [
      ["按版本", "每个信封都对某个案卷版本签发；过期的请求拿到 409，而不是错的状态。"],
      ["可携带", "包能离开服务离线校验，审计方不需要账号。"],
      ["有门禁", "没有工件的完成声明过不了验证。"],
    ],

    dontTitle: "我们不说的话。",
    dontItems: [
      ["还不是 GA。", "1.1.0rc3 是候选版，接口还会动，也没有可用性承诺。"],
      ["不报召回分。", "此前公布的准确率数字已撤回，直到重跑满足重发门槛。"],
      ["不改上下文窗口。", "外部记忆延长的是连续性，不是供应商的窗口。"],
    ],

    installTitle: "三条路，其中一条什么都不用。",
    installLede: "下面都在你自己的机器上跑，或者对托管 alpha 跑。今天请走第一条。",
    installs: [
      {
        tag: "自部署",
        title: "Culva Personal",
        body: "整套记忆平面跑在 compose 里：Postgres 加 pgvector、本地嵌入模型、只监听回环。不要账号。",
        code: "git clone https://github.com/culva-dev/culva-lite && cd culva-lite\nbin/culva-local init && bin/culva-local up\nbin/culva-local demo",
        note: "需要 Docker、8 GB 内存、20 GB 磁盘。",
      },
      {
        tag: "MCP",
        title: "把编码 Agent 接上来",
        body: "MCP 包会在 Agent 开工前召回，仓库里没东西可给时就拒绝。",
        code: "npx -y @spmos/spm-mcp@0.3.3 init",
        note: "改名期间以 @spmos/spm-mcp 发布，npm 上还没有 @culva 名。",
      },
      {
        tag: "代理",
        title: "保留自己的 provider key",
        body: "回环代理把上游凭据留在你机器上，给普通客户端调用加上记忆。",
        code: "npm install --global @spmos/local-proxy\nculva",
        note: "需要 Node 22.15 以上。",
      },
    ],

    statusTitle: "状态",
    statusBody: "自部署是今天唯一能端到端跑通的路径，culva-lite 的验收脚本会在干净机器上跑一遍。托管服务处于私有 alpha。",
    statusItems: [
      ["源码", "内核闭源；自部署版按社区许可发布。"],
      ["平台", "有 amd64 和 arm64 镜像，树莓派还没跑过。"],
      ["版本", "Culva Ledger 1.1.0rc3，自部署候选版。"],
    ],

    factsTitle: "正式称谓",
    facts: [
      ["Culva", "品牌与系统本身：给 Agent 的受治理长期记忆。"],
      ["Culva Ledger", "产品：记忆、失手即关的证据闸门、可携带的证据、交接。"],
      ["Culva OS", "StellarPath Memory Operating System，系统的正式全名。"],
      ["culva.dev", "官方网站与正式公开来源。"],
    ],
    factsNote: "Culva 不是缩写，Culva Ledger 也不是。SPM 是那个正式名的退役缩写。",
    factsLinks: ["机器可读事实", "来源清单", "安全"],

    footerRights: "© 2026 Veridical Tech, Inc. 保留所有权利。",
    footerCols: [
      { head: "产品", links: ["记忆", "证据", "交接"] },
      { head: "构建", links: ["文档", "自部署", "MCP 包"] },
      { head: "公司", links: ["正式事实", "媒体包", "联系"] },
    ],
  },
} as const;

export type Copy = typeof copy.en;
