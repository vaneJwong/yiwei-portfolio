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
    slug: "image-matching-kaggle-silver",
    title: "Kaggle Silver Medal: Image Matching Challenge 2022",
    year: "2022",
    role: "Computer Vision / Competition Project",
    category: "Machine Learning",
    summary:
      "基于 LoFTR 图像匹配 baseline 继续优化推理流程和几何验证参数，在 Kaggle Image Matching Challenge 2022 中将分数推进到 0.726，并获得银牌。",
    problem:
      "比赛要求在不同视角、光照和场景条件下完成图像匹配与相机位姿估计，这类任务容易受到重复纹理、遮挡和视角变化影响。",
    keyFinding:
      "真正带来提升的不是单一模型替换，而是对完整 LoFTR matching pipeline 的工程化优化，包括图像缩放、灰度输入、MAGSAC 参数和提交流程的稳定化。",
    accent:
      "linear-gradient(135deg, rgba(101, 154, 255, 0.95), rgba(40, 81, 170, 0.92) 56%, rgba(15, 22, 46, 1))",
    tags: ["Computer Vision", "Kaggle", "Image Matching", "SfM", "Pose Estimation"],
    metrics: [
      { label: "Competition", value: "Image Matching 2022" },
      { label: "Placement", value: "40 / 642 teams" },
      { label: "Best Score", value: "0.726" },
      { label: "Core Stack", value: "LoFTR + MAGSAC" },
    ],
    caseStudy: {
      dataset: [
        "Competition-provided multi-view image pairs from the Kaggle Image Matching Challenge 2022 test set.",
        "The task centered on predicting a valid fundamental matrix for each sample under challenging conditions such as viewpoint change, repeated structure, and visually ambiguous scenes.",
        "The implemented notebook operated on Kaggle-hosted competition files and processed pairs one sample at a time for submission generation.",
      ],
      methodology: [
        "Use a pretrained outdoor LoFTR matcher from Kornia to generate dense correspondences between image pairs.",
        "Resize each image so the maximum side becomes 840 pixels, convert to grayscale, and run inference on GPU for the matching stage.",
        "Estimate the fundamental matrix using OpenCV USAC_MAGSAC, then tune threshold, confidence, and iteration settings through a small parametric study.",
      ],
      results: [
        "The final Kaggle notebook reached a score of 0.726.",
        "The team placed 40th out of 642 teams and earned a silver medal.",
        "The strongest gain documented in the notebook came from MAGSAC parameter tuning, where the best tested setting improved the score over the baseline 0.723 configuration.",
      ],
      limitations: [
        "This notebook was built on top of an existing LoFTR baseline rather than from a blank slate, so the portfolio framing should emphasize optimization, adaptation, and experimentation.",
        "The current notebook is competition-focused and not yet packaged like a clean production repository.",
        "The existing version documents inference and tuning, but it would benefit from additional visual examples and a clearer ablation-style summary.",
      ],
      recommendations: [
        "Present the project as a strong example of taking an advanced baseline, understanding its moving parts, and improving leaderboard performance through systematic tuning.",
        "Add one pipeline diagram and a short explanation of where LoFTR ends and geometric verification begins, so the method is easier to understand for recruiters.",
        "Include qualitative match visualizations to show how inlier filtering improves correspondence quality in difficult scenes.",
      ],
      futureDirections: [
        "Repackage the original Kaggle notebook into a cleaner repository with organized scripts, assets, and reproducible settings.",
        "Add a post-competition visual analysis comparing raw LoFTR matches versus inliers retained after MAGSAC filtering.",
        "Extend the project with a short comparison against another matching approach to show broader experimentation beyond one baseline.",
      ],
    },
    sections: [
      {
        title: "Why This Project Matters",
        body: [
          "这个项目和普通练习题不一样，因为它本身已经有非常强的外部证明力。Kaggle 银牌和 40 / 642 的排名说明你不仅能运行模型，还能在真实竞赛环境下持续调参、验证和优化。",
          "对作品集来说，它最适合被包装成一个高技术含量项目，用来证明你有处理复杂计算机视觉问题的能力。",
        ],
      },
      {
        title: "Technical Approach",
        body: [
          "从 notebook 看，这个方案的核心是使用 Kornia 的 pretrained LoFTR 生成对应点，然后用 OpenCV 的 USAC_MAGSAC 估计 fundamental matrix。",
          "你还做了一个小型参数研究，比较不同的阈值、置信度和迭代次数设置，并最终把成绩推进到 0.726。",
        ],
      },
      {
        title: "How To Present It Honestly And Strongly",
        body: [
          "这个项目最好的包装方式不是说‘我从零发明了一套新方法’，而是清楚说明你基于 LoFTR baseline 做了有效优化，并且拿到了实打实的竞赛结果。",
          "这种写法反而更像真实工作场景，也更能体现你快速理解现有方案、改进 pipeline、并把结果推高的能力。",
        ],
      },
    ],
  },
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
