export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  keyFinding: string;
  accent: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  sections: {
    title: string;
    body: string[];
  }[];
};

export const projects: Project[] = [
  {
    slug: "online-retail-retention",
    title: "Customer Retention, Segmentation, and Churn Prediction",
    year: "2026",
    role: "Analytics Case Study",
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
