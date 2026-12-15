// ─────────────────────────────────────────────────────────────
// 论文列表 · 只修改引号里的内容，改完刷新页面即可。
// 作者一律写成 "First author"，不出现任何人名。
//
// 每条可用字段（不需要的留空 "" 或 []，卡片上会自动隐藏）：
//   id        锚点用的短名（Research 区的卡片用 papers.html#id 直接指向它）
//   title / authors / venue / year / tags / abstract / links
//   links 写成 [["PDF", "works/文件名.pdf"], ["Code", "https://…"]]
// ─────────────────────────────────────────────────────────────
window.papersData = {
  intro: "Four manuscripts under review, grouped by where they were submitted. Other work lives in Research and Writing. Every author is listed as First author.",
  groups: [
    {
      id: "review",
      label: "Under review",
      blurb: "Submitted and awaiting a decision. Author lists follow the submitted version; here every entry reads First author.",
      items: [
        {
          id: "adgalign",
          title: "Detecting Implicit Assumption Mismatches via Artifact Dependency Graphs",
          authors: "First author",
          venue: "Submitted to FSE 2027",
          year: "2027",
          tags: ["Software engineering", "CI", "Repository scale"],
          abstract: "ADGAlign models requirements, code, tests and CI outcomes as typed nodes and their interface contracts as edges, so an implicit assumption mismatch becomes a violated edge. At repository scale it shortlists candidates for a code model, which then localises more accurately while reading an order of magnitude fewer files."
        },
        {
          id: "metropolis",
          title: "Model Metropolis: A Digital-Twin Contextual Bandit for Difficulty-Aware LLM Routing",
          authors: "First author",
          venue: "Under review at ICLR 2027",
          year: "2027",
          tags: ["LLM routing", "Contextual bandits", "Cost"],
          abstract: "Routing decisions are grounded in time-decayed evidence of what each model has actually delivered at each difficulty. On a production gateway of 30 models, hard-query delivery rises from 73% to 91% at 0.44× the cost of always calling the strongest model."
        },
        {
          id: "hrb",
          title: "Defeating Knowledge-Poisoning Attacks by Limiting Claim Establishment through Retrieval History",
          authors: "First author",
          venue: "Submitted to The Web Conference (WWW)",
          year: "2026",
          tags: ["RAG security", "Knowledge poisoning", "Retrieval history"],
          abstract: "Historical Retrieval Blocks record a page's retrieval history before reranking, and Secure Historical Reranking checks whether a claim had support before the page appeared. Across four corpora, attacker pages in the Top-5 drop from 0.302 to 0.091."
        },
        {
          id: "sag",
          title: "Stable and Efficient Anomaly Detection in Streaming Graphs",
          authors: "First author",
          venue: "Submitted to PVLDB",
          year: "2027",
          tags: ["Graph mining", "Streaming", "Anomaly detection"],
          abstract: "SAG tracks anomaly risk through bounded node states updated locally, so evidence accumulates without repeated graph-wide computation. The bounds are proved independent of node degree, activity and graph size, and a Neo4j deployment lowers query latency and memory."
        }
      ]
    }
  ]
}
