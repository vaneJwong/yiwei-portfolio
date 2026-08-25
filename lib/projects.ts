export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  category: string;
  summary: string;
  problem: string;
  keyFinding: string;
  accent: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  caseStudy?: {
    dataset: string[];
    methodology: string[];
    results: string[];
    limitations: string[];
    recommendations: string[];
    futureDirections: string[];
  };
  sections: {
    title: string;
    body: string[];
  }[];
};

export const projects: Project[] = [
  {
    slug: "ai-search-trends-analysis",
    title: "AI Search Trends and Market Interest Analysis",
    year: "2026",
    role: "Market Intelligence",
    category: "Market Trends",
    summary:
      "用 Google Trends 比较 ChatGPT、Claude、Gemini 和 Perplexity 的关注度变化，分析 AI 工具市场兴趣如何迁移。",
    problem:
      "当 AI 产品更新速度很快时，团队往往很难快速判断哪些工具的用户关注正在上升，哪些已经进入平台化竞争阶段。",
    keyFinding:
      "搜索兴趣并不只是一起上涨，而是会在产品更新、地区偏好和使用场景之间发生分化，这让“谁更热门”变成了一个需要按时间和市场拆开的分析问题。",
    accent:
      "linear-gradient(135deg, rgba(117, 149, 255, 0.95), rgba(73, 95, 206, 0.9) 54%, rgba(18, 27, 72, 1))",
    tags: ["Google Trends", "Time Series", "Market Research", "Visualization"],
    metrics: [
      { label: "Tools Compared", value: "4 AI products" },
      { label: "Primary Source", value: "Google Trends" },
      { label: "Core Output", value: "Market interest case study" },
    ],
    caseStudy: {
      dataset: [
        "Google Trends search-interest data comparing ChatGPT, Claude, Gemini, and Perplexity.",
        "Primary scope: Worldwide, Web Search, with both a 12-month view for longer-term movement and a 90-day view for more detailed short-term signals.",
        "The dataset is relative-index based, which means values show normalized interest rather than absolute search volume.",
      ],
      methodology: [
        "Compare normalized search interest across four AI tools over time to identify sustained leaders, volatility, and possible momentum shifts.",
        "Break the trend into shorter windows to detect event-driven changes that may be hidden in a longer aggregated view.",
        "Supplement the time series with geography and related-query views to distinguish broad market leadership from local spikes or temporary curiosity.",
      ],
      results: [
        "The analysis framework is designed to separate long-run platform attention from short-run release-driven spikes.",
        "A relative-index view makes it easier to discuss momentum, but it requires caution because a rise for one tool can lower the apparent share of others without meaning their raw demand collapsed.",
        "This project is strongest when interpreted as an attention and positioning tracker, not a literal measure of usage or revenue.",
      ],
      limitations: [
        "Google Trends reports relative search interest, not actual user counts, active users, or paid conversions.",
        "Different tools may attract different search behavior; stronger brand familiarity can reduce the need to search even when usage is high.",
        "Trend shifts should be interpreted alongside product launches, media coverage, and geography, rather than as standalone proof of market share.",
      ],
      recommendations: [
        "Use search-interest tracking as an early signal for changes in competitive attention, especially around launches, feature releases, and model announcements.",
        "Pair the trend view with related queries to understand whether user attention is driven by curiosity, comparison, practical use cases, or switching behavior.",
        "For a company monitoring the AI market, a lightweight monthly trend tracker could support messaging, content priorities, and partnership research.",
      ],
      futureDirections: [
        "Add an event timeline that maps major product launches and announcements to sharp changes in search interest.",
        "Extend the analysis by region to compare whether specific markets over-index for certain tools.",
        "Combine trend data with news volume or social signals to build a more complete market-attention dashboard.",
      ],
    },
    sections: [
      {
        title: "Project Framing",
        body: [
          "这个项目会把 AI 工具搜索热度当成一个市场信号，核心目标不是简单比较谁更火，而是分析用户注意力如何在不同工具之间迁移。",
          "相比传统 Kaggle 题目，这个方向更像真实的市场洞察或增长分析，因为数据会持续变化，结论也必须建立在明确的时间窗口和地区范围上。",
        ],
      },
      {
        title: "Business Questions",
        body: [
          "哪些 AI 工具在最近一段时间获得了更稳定的市场关注，哪些只是在特定事件后出现短期峰值？",
          "如果一个团队想判断内容投放、合作研究或竞品监控的重点对象，搜索兴趣能不能作为一个前置信号？",
        ],
      },
      {
        title: "Analytical Plan",
        body: [
          "第一步会比较 ChatGPT、Claude、Gemini 和 Perplexity 的整体搜索趋势，再拆到地区、时间节点和相关主题。",
          "第二步会把热度变化和产品发布节奏联系起来，形成一版更接近商业解读的分析，而不只是画折线图。",
        ],
      },
      {
        title: "Execution Roadmap",
        body: [
          "GitHub 版本会包含原始导出数据、清洗后的分析表、可复现图表脚本，以及一份能被招聘方快速读懂的 README。",
          "作品集页面会展示浓缩后的商业问题、方法、主要发现和建议，而完整的数据处理细节放在仓库中，形成“网站讲故事 + GitHub 展示过程”的结构。",
        ],
      },
      {
        title: "Portfolio Value",
        body: [
          "这个项目能体现你对新产品和数字市场的敏感度，也很适合在面试里讲‘如何把一个开放数据源转成可执行洞察’。",
          "它还能自然延伸成 dashboard、时间序列分析、甚至内容策略或 SEO 方向的后续项目。",
        ],
      },
    ],
  },
  {
    slug: "online-retail-retention",
    title: "Customer Retention, Segmentation, and Churn Prediction",
    year: "2026",
    role: "Analytics Case Study",
    category: "Economics & Finance",
    summary:
      "围绕在线零售业务的留存、RFM 分群和流失预测，做出一套从清洗到业务建议的完整分析案例。",
    problem:
      "电商业务需要更清楚地识别高价值客户、流失风险人群，以及最值得优先投入的留存动作。",
    keyFinding:
      "购买频次和最近一次购买时间能够明显拉开高价值客户与高流失风险客户，为定向召回优先级提供了直接依据。",
    accent:
      "linear-gradient(135deg, rgba(249, 174, 88, 0.95), rgba(163, 83, 43, 0.82) 58%, rgba(46, 20, 11, 0.95))",
    tags: ["Python", "Pandas", "Retention", "RFM", "Logistic Regression"],
    metrics: [
      { label: "Dataset", value: "Online Retail II" },
      { label: "Output", value: "Retention + Churn" },
      { label: "Narrative", value: "Hiring-ready" },
    ],
    sections: [
      {
        title: "Project Framing",
        body: [
          "这个项目来自现有的 online_retail_portfolio 分析脚本，核心问题是哪些客户最有价值、哪些客户更可能流失，以及业务应该先做什么。",
          "相比只展示 notebook，这里把问题定义、分析链路和业务动作串成一个完整故事，更适合作品集呈现。",
        ],
      },
      {
        title: "Method",
        body: [
          "分析流程覆盖数据清洗、cohort retention、RFM segmentation、churn labeling 和 logistic regression baseline。",
          "这样的结构既能体现基础分析能力，也能展示从描述性分析走向简单建模的能力跨度。",
        ],
      },
      {
        title: "Why It Matters",
        body: [
          "招聘方通常不是只看你会不会写代码，而是看你能不能把业务问题拆开、做判断、再提建议。",
          "这个案例页就是为那件事服务的：让项目更像决策支持，而不是练习题。",
        ],
      },
    ],
  },
  {
    slug: "hotel-cancellation-analysis",
    title: "Hotel Booking Cancellation Analysis",
    year: "2026",
    role: "Business Analytics",
    category: "Data Visualization",
    summary:
      "通过取消率模式分析识别订单风险来源，帮助酒店团队优化渠道策略和预订政策。",
    problem:
      "酒店预订取消会直接影响入住率预测、收入规划和运营排班，需要识别最关键的取消驱动因素。",
    keyFinding:
      "预订提前期、房型选择和渠道来源往往会共同影响取消风险，说明简单统一的取消政策可能并不高效。",
    accent:
      "linear-gradient(135deg, rgba(129, 172, 255, 0.95), rgba(55, 84, 170, 0.9) 58%, rgba(17, 27, 60, 1))",
    tags: ["EDA", "Business Metrics", "Visualization", "Cancellation"],
    metrics: [
      { label: "Focus", value: "Revenue Risk" },
      { label: "Lens", value: "Booking Behavior" },
      { label: "Use", value: "Ops Decisions" },
    ],
    sections: [
      {
        title: "Business Context",
        body: [
          "取消率分析很适合作品集，因为它和收入、排班、库存管理都直接相关。",
          "这个案例可以突出你如何从一个常见业务指标入手，追到更具体的运营解释。",
        ],
      },
      {
        title: "Analytical Angle",
        body: [
          "如果你后续补上图表，可以重点展示渠道分布、提前期分组、价格区间和取消率之间的差异。",
          "这种结构会让页面既像案例复盘，也像一份浓缩版业务报告。",
        ],
      },
    ],
  },
  {
    slug: "customer-journey-exploration",
    title: "Customer Journey Exploration",
    year: "2026",
    role: "Product / Growth Analytics",
    category: "Machine Learning",
    summary:
      "围绕客户旅程样本数据梳理行为路径，展示如何从漏斗和阶段转化角度发现增长机会。",
    problem:
      "当团队只看到最终转化结果时，往往难以知道用户到底卡在哪个阶段。",
    keyFinding:
      "如果把旅程按阶段拆开，优化空间通常不在最后一步，而在前中段的流失与停滞位置。",
    accent:
      "linear-gradient(135deg, rgba(133, 246, 201, 0.95), rgba(26, 119, 99, 0.88) 58%, rgba(5, 41, 36, 1))",
    tags: ["Funnel", "Journey", "Product Analytics", "Behavior"],
    metrics: [
      { label: "Focus", value: "Journey Stages" },
      { label: "Output", value: "Drop-off Insight" },
      { label: "Decision", value: "Growth Priorities" },
    ],
    sections: [
      {
        title: "Portfolio Value",
        body: [
          "这类项目能补足你在电商和运营以外的产品分析表达，显示你也能处理行为漏斗类问题。",
          "即使当前还是基础数据集，也很适合包装成一个对增长团队友好的案例。",
        ],
      },
      {
        title: "How To Extend",
        body: [
          "下一步可以加入分群漏斗、渠道差异和阶段间转化对比，让页面更接近真实工作场景。",
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
