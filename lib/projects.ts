import type { Language } from "@/components/language-context";

export type LocalizedText = {
  en: string;
  zh: string;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  year: string;
  role: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  keyFinding: LocalizedText;
  accent: string;
  tags: string[];
  metrics: { label: LocalizedText; value: LocalizedText }[];
  caseStudy?: {
    dataset: LocalizedText[];
    methodology: LocalizedText[];
    results: LocalizedText[];
    limitations: LocalizedText[];
    recommendations: LocalizedText[];
    futureDirections: LocalizedText[];
  };
  sections: {
    title: LocalizedText;
    body: LocalizedText[];
  }[];
};

function text(en: string, zh: string): LocalizedText {
  return { en, zh };
}

export function getLocalizedText<T extends LocalizedText | LocalizedText[]>(
  value: T,
  language: Language,
): T extends LocalizedText[] ? string[] : string {
  if (Array.isArray(value)) {
    return value.map((item) => item[language]) as T extends LocalizedText[] ? string[] : string;
  }

  return value[language] as T extends LocalizedText[] ? string[] : string;
}

export const projects: Project[] = [
  {
    slug: "image-matching-kaggle-silver",
    title: text(
      "Kaggle Silver Medal: Image Matching Challenge 2022",
      "Kaggle 银牌：Image Matching Challenge 2022",
    ),
    year: "2022",
    role: text("Computer Vision / Competition Project", "计算机视觉 / 竞赛项目"),
    category: text("Machine Learning", "机器学习"),
    summary: text(
      "Built on top of a LoFTR image matching baseline, then improved inference flow and geometric verification parameters to push the Kaggle Image Matching Challenge 2022 score to 0.726 and earn a silver medal.",
      "基于 LoFTR 图像匹配 baseline 继续优化推理流程和几何验证参数，在 Kaggle Image Matching Challenge 2022 中将分数推进到 0.726，并获得银牌。",
    ),
    problem: text(
      "The competition required robust image matching and camera-geometry reasoning across large viewpoint changes, lighting variation, occlusion, and repeated structures.",
      "比赛要求在不同视角、光照和场景条件下完成图像匹配与相机位姿估计，这类任务容易受到重复纹理、遮挡和视角变化影响。",
    ),
    keyFinding: text(
      "The performance gain did not come from swapping in a new model, but from stabilizing and tuning the full LoFTR pipeline: image resizing, grayscale input, MAGSAC parameters, and submission logic.",
      "真正带来提升的不是单一模型替换，而是对完整 LoFTR matching pipeline 的工程化优化，包括图像缩放、灰度输入、MAGSAC 参数和提交流程的稳定化。",
    ),
    accent:
      "linear-gradient(135deg, rgba(101, 154, 255, 0.95), rgba(40, 81, 170, 0.92) 56%, rgba(15, 22, 46, 1))",
    tags: ["Computer Vision", "Kaggle", "Image Matching", "SfM", "Pose Estimation"],
    metrics: [
      { label: text("Competition", "竞赛"), value: text("Image Matching 2022", "Image Matching 2022") },
      { label: text("Placement", "排名"), value: text("40 / 642 teams", "40 / 642 队") },
      { label: text("Best Score", "最佳分数"), value: text("0.726", "0.726") },
      { label: text("Core Stack", "核心技术"), value: text("LoFTR + MAGSAC", "LoFTR + MAGSAC") },
    ],
    caseStudy: {
      dataset: [
        text(
          "Competition-provided multi-view image pairs from the Kaggle Image Matching Challenge 2022 test set.",
          "数据来自 Kaggle Image Matching Challenge 2022 提供的多视角图像对测试集。",
        ),
        text(
          "The task centered on predicting a valid fundamental matrix for each sample under challenging conditions such as viewpoint change, repeated structure, and visually ambiguous scenes.",
          "任务目标是在视角变化、重复结构和视觉歧义较强的场景下，为每个样本预测有效的 fundamental matrix。",
        ),
        text(
          "The implemented notebook operated on Kaggle-hosted competition files and processed pairs one sample at a time for submission generation.",
          "这份 notebook 直接基于 Kaggle 托管的竞赛文件运行，并按样本逐对处理图像生成提交结果。",
        ),
      ],
      methodology: [
        text(
          "Use a pretrained outdoor LoFTR matcher from Kornia to generate dense correspondences between image pairs.",
          "使用 Kornia 的 pretrained outdoor LoFTR matcher，为图像对生成稠密对应点。",
        ),
        text(
          "Resize each image so the maximum side becomes 840 pixels, convert to grayscale, and run inference on GPU for the matching stage.",
          "将图像最长边缩放到 840 像素，转成灰度图，并在 GPU 上完成匹配推理。",
        ),
        text(
          "Estimate the fundamental matrix using OpenCV USAC_MAGSAC, then tune threshold, confidence, and iteration settings through a small parametric study.",
          "使用 OpenCV 的 USAC_MAGSAC 估计 fundamental matrix，并通过小规模参数研究调整 threshold、confidence 和 iteration 设置。",
        ),
      ],
      results: [
        text("The final Kaggle notebook reached a score of 0.726.", "最终 Kaggle notebook 分数达到 0.726。"),
        text(
          "The team placed 40th out of 642 teams and earned a silver medal.",
          "队伍最终排名 642 支队伍中的第 40 名，获得银牌。",
        ),
        text(
          "The clearest gain documented in the notebook came from MAGSAC parameter tuning, where the best tested setting improved the score beyond the baseline 0.723 configuration.",
          "从 notebook 记录来看，最明显的提升来自 MAGSAC 参数调优，最佳设置将分数从大约 0.723 推进到 0.726。",
        ),
      ],
      limitations: [
        text(
          "This notebook was built on top of an existing LoFTR baseline rather than from a blank slate, so the portfolio framing should emphasize optimization, adaptation, and experimentation.",
          "这份 notebook 是基于现有 LoFTR baseline 继续优化，而不是从零写起，因此作品集表达上应强调优化、适配和实验能力。",
        ),
        text(
          "The current notebook is competition-focused and not yet packaged like a clean production repository.",
          "当前 notebook 更偏竞赛提交风格，还没有整理成结构清晰、适合工程展示的仓库形式。",
        ),
        text(
          "The existing version documents inference and tuning, but it would benefit from additional visual examples and a clearer ablation-style summary.",
          "现有版本已经展示了推理和调参，但如果补充更多可视化例子和更清晰的 ablation summary，会更适合作品集。",
        ),
      ],
      recommendations: [
        text(
          "Present the project as a strong example of taking an advanced baseline, understanding its moving parts, and improving leaderboard performance through systematic tuning.",
          "把这个项目包装成“快速理解先进 baseline、掌握其关键模块，并通过系统调优提升 leaderboard 成绩”的案例会最有说服力。",
        ),
        text(
          "Add one pipeline diagram and a short explanation of where LoFTR ends and geometric verification begins, so the method is easier to understand for recruiters.",
          "建议补一张 pipeline diagram，并简要解释 LoFTR 匹配和几何验证分别负责什么，这样招聘方更容易理解你的方法。",
        ),
        text(
          "Include qualitative match visualizations to show how inlier filtering improves correspondence quality in difficult scenes.",
          "再加一些匹配可视化图，展示 inlier filtering 如何在困难场景中提升对应点质量，会非常加分。",
        ),
      ],
      futureDirections: [
        text(
          "Repackage the original Kaggle notebook into a cleaner repository with organized scripts, assets, and reproducible settings.",
          "把原始 Kaggle notebook 重构成更清晰的仓库，整理脚本、资源文件和可复现实验设置。",
        ),
        text(
          "Add a post-competition visual analysis comparing raw LoFTR matches versus inliers retained after MAGSAC filtering.",
          "补一个赛后分析，对比原始 LoFTR 匹配结果和经过 MAGSAC 过滤后的 inlier 效果。",
        ),
        text(
          "Extend the project with a short comparison against another matching approach to show broader experimentation beyond one baseline.",
          "如果再补一个与其他 matching 方法的对比实验，就能更好体现你在 baseline 之外的探索能力。",
        ),
      ],
    },
    sections: [
      {
        title: text("Why This Project Matters", "为什么这个项目重要"),
        body: [
          text(
            "This project carries strong external proof. A Kaggle silver medal and a 40 / 642 finish show not just model usage, but the ability to tune, validate, and improve under real leaderboard pressure.",
            "这个项目和普通练习题不一样，因为它本身已经有非常强的外部证明力。Kaggle 银牌和 40 / 642 的排名说明你不仅能运行模型，还能在真实竞赛环境下持续调参、验证和优化。",
          ),
          text(
            "For the portfolio, it works best as a high-technical-depth case study that proves comfort with complex computer vision workflows.",
            "对作品集来说，它最适合被包装成一个高技术含量项目，用来证明你有处理复杂计算机视觉问题的能力。",
          ),
        ],
      },
      {
        title: text("Technical Approach", "技术方法"),
        body: [
          text(
            "The notebook centers on Kornia's pretrained LoFTR for correspondence generation, followed by OpenCV USAC_MAGSAC to estimate the fundamental matrix.",
            "从 notebook 看，这个方案的核心是使用 Kornia 的 pretrained LoFTR 生成对应点，然后用 OpenCV 的 USAC_MAGSAC 估计 fundamental matrix。",
          ),
          text(
            "You also ran a compact parameter study across threshold, confidence, and iteration settings, ultimately pushing the score to 0.726.",
            "你还做了一个小型参数研究，比较不同的阈值、置信度和迭代次数设置，并最终把成绩推进到 0.726。",
          ),
        ],
      },
      {
        title: text("How To Present It Honestly And Strongly", "如何真实又有力地表达"),
        body: [
          text(
            "The strongest framing is not to claim a from-scratch invention, but to show that you took a strong LoFTR baseline, understood it quickly, and improved it effectively with real results.",
            "这个项目最好的包装方式不是说‘我从零发明了一套新方法’，而是清楚说明你基于 LoFTR baseline 做了有效优化，并且拿到了实打实的竞赛结果。",
          ),
          text(
            "That framing actually feels more like real work and better demonstrates the ability to understand existing systems, refine a pipeline, and move performance meaningfully.",
            "这种写法反而更像真实工作场景，也更能体现你快速理解现有方案、改进 pipeline、并把结果推高的能力。",
          ),
        ],
      },
    ],
  },
  {
    slug: "hospital-readmission-risk",
    title: text(
      "Predicting 30-Day Hospital Readmission Risk",
      "30 天医院再入院风险预测",
    ),
    year: "2026",
    role: text("Healthcare Analytics / Case Study", "医疗健康分析 / 案例研究"),
    category: text("Healthcare Analytics", "医疗健康分析"),
    summary: text(
      "Using 101,766 de-identified inpatient encounters, this project identifies which patients are most likely to be readmitted within 30 days of discharge, and builds a recall-first risk model to flag them before they leave the hospital.",
      "基于 101,766 条脱敏住院记录，识别出院后 30 天内最可能再入院的患者，并构建一个以召回率优先的风险模型，在患者出院前就把他们标记出来。",
    ),
    problem: text(
      "Roughly one in eleven patients is back in the hospital within 30 days of discharge. Readmissions are costly for hospitals, disruptive for patients, and financially penalized when they exceed expected rates — but follow-up resources are limited, so care teams cannot call every discharged patient and need a defensible way to prioritize.",
      "大约每 11 位患者中就有 1 位在出院后 30 天内再次入院。再入院对医院成本高、对患者负担大，超标时还会被罚款；但随访资源有限，护理团队不可能给每位出院患者都打电话，需要一套站得住脚的优先级排序方法。",
    ),
    keyFinding: text(
      "Prior inpatient use is the strongest risk gradient: readmission rises from 8.0% for patients with no prior inpatient visits to 22.7% for those with three, and patients discharged to a rehab facility readmit at 26.3% versus 6.9% for those sent home — while the primary diagnosis chapter barely moves the rate (8–11%).",
      "既往住院次数是最强的风险梯度：再入院率从无既往住院的 8.0% 一路升到住院 3 次的 22.7%；出院去康复机构的患者再入院率 26.3%，而回家休养的只有 6.9%——相比之下，主要诊断类别对再入院率的影响很小（8–11%）。",
    ),
    accent:
      "linear-gradient(135deg, rgba(56, 189, 248, 0.95), rgba(3, 105, 161, 0.9) 56%, rgba(6, 24, 44, 1))",
    tags: ["Python", "SQL", "Scikit-learn", "Healthcare", "Logistic Regression"],
    metrics: [
      { label: text("Dataset", "数据集"), value: text("101,766 encounters", "101,766 条住院记录") },
      { label: text("Cohort", "分析队列"), value: text("71,518 patients", "71,518 名患者") },
      { label: text("Readmission Rate", "再入院率"), value: text("8.8%", "8.8%") },
      { label: text("Model", "模型"), value: text("Logistic AUC 0.62 · Recall 50%", "逻辑回归 AUC 0.62 · 召回率 50%") },
    ],
    caseStudy: {
      dataset: [
        text(
          "UCI Diabetes 130-US Hospitals dataset: 101,766 de-identified inpatient encounters from 130 U.S. hospitals (1999–2008), covering 71,518 unique patients. Public, de-identified data — no PHI.",
          "UCI Diabetes 130-US Hospitals 数据集：来自美国 130 家医院的 101,766 条脱敏住院记录（1999–2008 年），覆盖 71,518 名患者。公开脱敏数据，不含个人健康信息。",
        ),
        text(
          "To avoid double-counting frequent patients, the modeling cohort uses each patient's first encounter only (71,518 patients). The outcome is any readmission within 30 days of discharge.",
          "为避免高频患者被重复计数，建模队列只取每位患者的首次住院记录（71,518 人），结局变量为出院后 30 天内是否再入院。",
        ),
      ],
      methodology: [
        text(
          "Features describe utilization history (prior inpatient, emergency, and outpatient visits), the index stay (length of stay, lab procedures, medication count, diagnoses), discharge disposition, primary diagnosis chapter, and diabetes treatment (insulin regimen, A1C testing).",
          "特征包括既往利用史（住院、急诊、门诊次数）、本次住院信息（住院时长、化验次数、用药数量、诊断数量）、出院去向、主要诊断类别和糖尿病治疗方案（胰岛素方案、A1C 检测）。",
        ),
        text(
          "Two models were compared — logistic regression and random forest. Because a missed readmission costs far more than an extra follow-up call, models are judged primarily on recall, with AUC and precision reported for context.",
          "对比了逻辑回归和随机森林两个模型。由于漏掉一位会再入院的患者，代价远高于多打一通随访电话，模型评估以召回率为主，AUC 和精确率作为参考一并报告。",
        ),
        text(
          "All headline cuts were produced in Python (pandas, scikit-learn) and replicated in SQL, so the same questions can be answered from either a notebook or a warehouse table.",
          "所有核心切分都用 Python（pandas、scikit-learn）完成，并用 SQL 复现了一遍，同一批问题既能在 notebook 里回答，也能在数仓表上回答。",
        ),
      ],
      results: [
        text(
          "The overall 30-day readmission rate is 8.8%.",
          "整体 30 天再入院率为 8.8%。",
        ),
        text(
          "Readmission rises monotonically with prior inpatient visits: 0 visits → 8.0%, 1 → 12.5%, 2 → 18.1%, 3 → 22.7%. A patient with any prior admission is a different risk class, not a slightly worse one.",
          "再入院率随既往住院次数单调上升：0 次 → 8.0%，1 次 → 12.5%，2 次 → 18.1%，3 次 → 22.7%。有过住院史的患者是另一个风险等级，而不是略差一点。",
        ),
        text(
          "Discharge disposition matters: patients discharged to a rehab facility readmitted at 26.3% and to another inpatient institution at 20.6%, versus 6.9% for patients discharged home and 9.5% with home-health services.",
          "出院去向影响明显：去康复机构的患者再入院率 26.3%，转其他住院机构的 20.6%，而回家休养的只有 6.9%，居家护理服务的为 9.5%。",
        ),
        text(
          "Readmitted patients stay longer and take more medications (median stay 4 vs. 3 days; mean 16.6 vs. 15.6 medications), while readmission rates by primary diagnosis chapter are comparatively flat (8–11%) — complexity, not one specific condition, drives the risk.",
          "再入院患者住院更久、用药更多（中位住院 4 天 vs 3 天；平均用药 16.6 种 vs 15.6 种），而各主要诊断类别的再入院率相对平坦（8–11%）——驱动风险的是整体病情复杂度，而不是某一种病。",
        ),
        text(
          "Model comparison: logistic regression reached AUC 0.620 with 50.2% recall and 12.4% precision; random forest reached AUC 0.647 with 33.4% recall and 17.5% precision. The logistic model is the primary choice because the triage use case needs recall. Top predictors: lab procedure count, medication count, discharge disposition, length of stay, and diagnosis count.",
          "模型对比：逻辑回归 AUC 0.620、召回率 50.2%、精确率 12.4%；随机森林 AUC 0.647、召回率 33.4%、精确率 17.5%。因为分诊场景更需要召回率，最终以逻辑回归为主模型。最重要的预测变量：化验次数、用药数量、出院去向、住院时长、诊断数量。",
        ),
      ],
      limitations: [
        text(
          "The data are from 1999–2008 and diabetes-focused; coding and practice patterns have changed since.",
          "数据来自 1999–2008 年且以糖尿病为主，此后编码和临床实践都已变化。",
        ),
        text(
          "The dataset has no cost fields and limited clinical granularity, and discrimination is modest (AUC 0.62) — typical for encounter-level data without clinical detail. The model is a triage aid for prioritizing follow-up, not a decision-maker.",
          "数据集没有费用字段，临床细节有限，模型区分度不高（AUC 0.62）——这在缺少临床细节的就诊级数据里很常见。因此模型定位是辅助分诊、排随访优先级，而不是替人做决定。",
        ),
        text(
          "Findings are directional — a demonstration of method (cohort definition, leakage-aware cohort construction, recall-first evaluation) rather than a deployable clinical tool.",
          "结论是方向性的——展示的是方法（队列定义、防泄漏的队列构建、召回优先的评估方式），而不是一个可直接上线的临床工具。",
        ),
      ],
      recommendations: [
        text(
          "Prioritize follow-up calls using two simple flags first — any prior inpatient visit, and discharge to a facility rather than home. These two rules alone separate the highest-risk patients before any model is involved.",
          "随访电话先按两个简单标记排优先级：有既往住院史、出院去向是机构而非家庭。不用模型，这两条规则就能先把最高风险的患者分出来。",
        ),
        text(
          "Concentrate post-discharge support on rehab and inter-facility discharges, where readmission runs three to four times the home-discharge rate.",
          "把出院后支持集中在康复机构和转院出院的患者身上——他们的再入院率是回家休养患者的三到四倍。",
        ),
        text(
          "Use the model score as a ranked call list for the follow-up team, and review false negatives regularly to see which risk patterns the features still miss.",
          "把模型分数当作随访团队的排序电话清单，并定期复盘漏检案例，看现有特征还漏掉了哪些风险模式。",
        ),
      ],
      futureDirections: [
        text(
          "Test calibration and fairness of the risk score across age, sex, and race groups before any operational use.",
          "在任何实际使用前，先检验风险分数在不同年龄、性别、族裔群体中的校准度和公平性。",
        ),
        text(
          "Add outpatient and pharmacy data to capture post-discharge adherence signals the encounter record cannot see.",
          "加入门诊和药房数据，捕捉就诊记录看不到的出院后依从性信号。",
        ),
        text(
          "Package the model as a small scoring tool: enter discharge-time features, get a risk flag with the top contributing factors.",
          "把模型做成一个小评分工具：输入出院时特征，输出风险标记和最主要的贡献因素。",
        ),
        text(
          "Validate the prior-utilization gradient on a more recent dataset to check it still holds under current practice patterns.",
          "在更新的数据集上验证既往利用史这个梯度在当前临床实践下是否依然成立。",
        ),
      ],
    },
    sections: [
      {
        title: text("Project Framing", "项目定义"),
        body: [
          text(
            "The question is deliberately operational: not 'what correlates with readmission?' but 'who should the follow-up team call first on Monday morning?' That framing drives every later choice — the first-encounter cohort, the recall-first evaluation, and the plain-language risk flags.",
            "这个问题从一开始就定得很实际：不是“什么和再入院相关”，而是“周一早上随访团队应该先给谁打电话”。这个定位决定了后面每一步——首次住院队列、召回优先的评估方式、以及能直接落地的风险标记。",
          ),
          text(
            "The cohort construction matters as much as the model: using only each patient's first encounter prevents frequent patients from dominating the training data and keeps the prediction honest — at discharge time, you only know the past, never the future.",
            "队列构建和模型本身一样重要：只取每位患者的首次住院，避免高频患者主导训练数据，也保证预测是诚实的——出院那一刻，你只知道过去，不知道未来。",
          ),
        ],
      },
      {
        title: text("Why Recall Comes First", "为什么召回率优先"),
        body: [
          text(
            "Most textbook evaluations optimize accuracy or AUC. Here the costs are asymmetric: a false alarm costs one phone call, while a missed readmission can cost a patient a serious setback and a hospital a penalty. So the model is tuned and judged on how many eventual readmissions it catches — about half — with precision reported honestly alongside.",
            "多数教科书式评估优化的是准确率或 AUC。但这里的代价是不对称的：误报只多打一通电话，漏检可能让患者病情反复、让医院被罚款。所以模型按“能抓住多少最终会再入院的人”来调和评判——大约一半——同时把精确率如实摆在一边。",
          ),
        ],
      },
      {
        title: text("What I Would Tell the Care Team", "我会怎么跟护理团队汇报"),
        body: [
          text(
            "The deliverable is not the model — it is a short, ranked call list and two rules anyone can apply without one: call patients with prior admissions first, and watch facility discharges three times as closely as home discharges. The analysis only earns its place if it changes how the team spends its Monday.",
            "真正的交付物不是模型，而是一份排好序的电话清单，加上两条不用模型也能执行的规则：先打有住院史的电话，对机构出院患者的关注度要是家庭出院的三倍。分析只有改变了团队周一的工作方式，才算有价值。",
          ),
        ],
      },
    ],
  },
  {
    slug: "chatdb-natural-language-query",
    title: text(
      "ChatDB: Natural-Language Database Query System",
      "ChatDB：自然语言数据库查询系统",
    ),
    year: "2024",
    role: text("Database Systems / Course Project", "数据库系统 / 课程项目"),
    category: text("Data Engineering", "数据工程"),
    summary: text(
      "A command-line system that translates plain-English requests into executable MySQL and MongoDB queries over the same product datasets — filtering, sorting, aggregation, and multi-table joins — and shows the generated query alongside its results.",
      "一个命令行系统，把英文自然语言请求翻译成可执行的 MySQL 和 MongoDB 查询，在同一批产品数据上完成筛选、排序、聚合和多表连接，并把生成的查询和结果一起展示出来。",
    ),
    problem: text(
      "Plenty of people need answers from a database but cannot write SQL — and even those who can must switch syntax entirely when the same data also lives in MongoDB. ChatDB asks whether one plain-English interface can drive both a relational and a document database without hiding what it actually ran.",
      "很多人需要从数据库里查东西，却不会写 SQL；就算会写，当同一批数据还存在 MongoDB 里时，语法又要完全换一套。ChatDB 要回答的问题是：能不能用一个英文自然语言界面同时驱动关系型和文档型两个数据库，而且不隐藏它到底执行了什么查询。",
    ),
    keyFinding: text(
      "A deliberately constrained command grammar covers the analytical operations people actually use — filter, sort, limit, aggregate, group, and join — across both database paradigms, as long as parsing is kept separate from execution: the same sentence becomes a MySQL query through one handler and a MongoDB query through the other.",
      "一套刻意收紧的命令语法，就能覆盖人们真正用到的分析操作——筛选、排序、限制、聚合、分组、连接——而且能同时跑在两种数据库范式上；前提是把“解析”和“执行”分开：同一句话，经 SQL 处理器变成 MySQL 查询，经 NoSQL 处理器变成 MongoDB 查询。",
    ),
    accent:
      "linear-gradient(135deg, rgba(167, 139, 250, 0.95), rgba(91, 33, 182, 0.9) 56%, rgba(24, 10, 46, 1))",
    tags: ["Python", "MySQL", "MongoDB", "Query Parsing", "CLI"],
    metrics: [
      { label: text("Backends", "后端"), value: text("MySQL + MongoDB", "MySQL + MongoDB") },
      { label: text("Data", "数据"), value: text("3 datasets · ~11,600 products", "3 个数据集 · 约 11,600 件商品") },
      { label: text("Operations", "支持操作"), value: text("Filter · Sort · Aggregate · Join", "筛选 · 排序 · 聚合 · 连接") },
      { label: text("Origin", "来源"), value: text("USC DSCI 551 · Fall 2024", "USC DSCI 551 · 2024 秋") },
    ],
    caseStudy: {
      dataset: [
        text(
          "Three e-commerce product datasets — appliances (9,576 records), air conditioners (720), and car & motorbike products (1,272) — with fields for category, subcategory, rating, review count, discounted price, and list price.",
          "三个电商产品数据集：家电（9,576 条）、空调（720 条）、汽车与摩托车用品（1,272 条），字段包括类目、子类目、评分、评论数、折扣价和原价。",
        ),
        text(
          "The same data is loaded into both systems — CSV import into MySQL tables, JSON documents into MongoDB — so one request can be run against either backend and the results compared.",
          "同一批数据同时装进两个系统——CSV 导入 MySQL 表、JSON 文档存入 MongoDB——这样同一句请求可以在任意一个后端上执行并对比结果。",
        ),
      ],
      methodology: [
        text(
          "A pattern-based parser (not a language model) extracts the dataset, filter conditions (rating, review count, price range, discount), sort order, limit, aggregation, and grouping from the sentence, using a documented command grammar.",
          "解析器基于规则模式（不是语言模型），按一套有文档的命令语法，从句子里提取数据集、筛选条件（评分、评论数、价格区间、折扣）、排序、条数限制、聚合和分组。",
        ),
        text(
          "Join intent is expressed in plain words and mapped to join types: 'related to / matching / combined with' become INNER JOIN, 'including / along with' become LEFT JOIN, and 'together with … connected to' builds a three-table join, using predefined category relationships between the tables.",
          "连接意图用日常词表达并映射到连接类型：“related to / matching / combined with”是 INNER JOIN，“including / along with”是 LEFT JOIN，“together with … connected to”构建三表连接，连接键是表之间预定义的类目关系。",
        ),
        text(
          "Separate handlers generate and execute the MySQL query or the MongoDB query, and the interface prints the generated query together with the formatted results, so the user can always verify what ran.",
          "SQL 和 NoSQL 各有独立的处理器负责生成并执行查询；界面会把生成的查询和格式化结果一起打印出来，用户随时能核对到底跑了什么。",
        ),
      ],
      results: [
        text(
          "One interface drives both backends: the same English request — for example 'show me appliances with price greater than 30000 and rating greater than 4.5 in descending price limit 10 records' — executes on MySQL or MongoDB depending on the mode selected at startup.",
          "一个界面驱动两个后端：同一句英文请求——比如“show me appliances with price greater than 30000 and rating greater than 4.5 in descending price limit 10 records”——会根据启动时选的模式在 MySQL 或 MongoDB 上执行。",
        ),
        text(
          "The grammar supports compound conditions, price ranges, discount filters, sorting, limits, count/average/price-range aggregations, group-by-category analysis, and two- and three-table joins combined with conditions and grouping.",
          "这套语法支持复合条件、价格区间、折扣筛选、排序、条数限制、计数/均价/价格区间聚合、按类目分组分析，以及带条件和分组的二表、三表连接。",
        ),
        text(
          "A documented command guide ships with the project, covering basic, price-based, discount, rating, popularity, aggregation, and join queries for both backends.",
          "项目附带一份完整的命令指南，覆盖基础、价格、折扣、评分、热度、聚合和连接等各类查询，两个后端都有示例。",
        ),
      ],
      limitations: [
        text(
          "The parser is pattern-based, not a general-purpose language model: only the documented grammar works, and phrasing outside it is not understood. That is a deliberate trade — reliability and predictable behavior over open-ended flexibility.",
          "解析器是基于模式的，不是通用语言模型：只有文档里的语法能被理解，超出范围的说法不行。这是刻意的取舍——用可靠和可预期换开放式灵活性。",
        ),
        text(
          "The application expects the documented CSV column structure and filenames, and requires MySQL and MongoDB services to already be running locally.",
          "程序要求固定的 CSV 列结构和文件名，并且需要 MySQL 和 MongoDB 服务预先在本地运行。",
        ),
        text(
          "Built as a USC DSCI 551 (Fall 2024) course project, so the scope is a learning tool rather than a production system.",
          "这是 USC DSCI 551（2024 年秋）的课程项目，定位是学习工具，不是生产系统。",
        ),
      ],
      recommendations: [
        text(
          "When one interface must serve multiple data stores, keep parsing and execution separate — the grammar stays stable while each backend gets its own handler.",
          "当一个界面要服务多个数据存储时，把解析和执行分开——语法保持稳定，每个后端有自己的处理器。",
        ),
        text(
          "Always show the generated query next to the results. It is the trust mechanism that lets a non-expert verify what the system did — a pattern modern LLM text-to-SQL tools still rely on.",
          "永远把生成的查询和结果一起展示。这是让非专业用户核对系统行为的信任机制——今天的 LLM text-to-SQL 工具依然在用同一招。",
        ),
        text(
          "Constrain the input grammar on purpose: a smaller, documented set of requests that always works beats open-ended input that fails unpredictably.",
          "刻意收紧输入语法：一套小而全、永远可用的文档化请求，比开放输入但失败不可预测要好。",
        ),
      ],
      futureDirections: [
        text(
          "Add an LLM fallback for out-of-grammar requests, keeping the rule that the generated query is shown and confirmed before execution.",
          "为语法之外的请求加一个 LLM 兜底，但保留“生成查询先展示确认、再执行”的规则。",
        ),
        text(
          "Support arbitrary CSV schemas through a column-mapping step instead of fixed filenames and columns.",
          "通过列映射支持任意 CSV 结构，不再绑定固定文件名和列。",
        ),
        text(
          "Wrap the CLI in a small web interface so non-technical users can pick a backend and type a request without a terminal.",
          "给命令行套一个小网页界面，让非技术用户不用终端也能选后端、输请求。",
        ),
      ],
    },
    sections: [
      {
        title: text("Project Framing", "项目定义"),
        body: [
          text(
            "ChatDB comes from a databases course, so its real subject is not the chat interface — it is the contrast between the relational and document models. Running one sentence through both engines makes the contrast concrete: joins become explicit in SQL, while MongoDB leans on document structure and aggregation.",
            "ChatDB 出自一门数据库课程，所以它真正的主角不是聊天界面，而是关系模型和文档模型之间的对照。让同一句话在两个引擎上各跑一遍，对照就具体了：连接在 SQL 里是显式的，而 MongoDB 更依赖文档结构和聚合管道。",
          ),
          text(
            "The portfolio value is the full path — data modeling in two systems, a parser, query generation, execution, and presentation — built end to end rather than as a notebook exercise.",
            "它在作品集里的价值是链路完整——两个系统里的数据建模、解析器、查询生成、执行和展示——是端到端做出来的，而不是一个 notebook 练习。",
          ),
        ],
      },
      {
        title: text("How It Works", "工作原理"),
        body: [
          text(
            "A request flows through four steps: parse the sentence into a structured intent, generate the backend-specific query, execute it against MySQL or MongoDB, and display the query and the results table together. Each step is a separate module, so the SQL and NoSQL paths share the parser and the terminal formatting but nothing else.",
            "一句请求走四步：把句子解析成结构化意图、生成对应后端的查询、在 MySQL 或 MongoDB 上执行、把查询和结果表一起展示。每一步都是独立模块，SQL 和 NoSQL 两条路径只共享解析器和终端格式化，其余互不干扰。",
          ),
        ],
      },
      {
        title: text("A Design Choice Worth Noting", "一个值得一提的设计选择"),
        body: [
          text(
            "ChatDB predates the current wave of LLM text-to-SQL tools, and it makes the opposite bet: a fixed grammar that never hallucinates a column or invents a join. Its limits are honest ones — it says no to anything outside the grammar instead of guessing — and its habit of showing the generated query is exactly the safeguard the newer tools had to rediscover.",
            "ChatDB 出现在这波 LLM text-to-SQL 热潮之前，它下的是相反的注：一套固定语法，永远不会臆造列名或编造连接。它的局限很诚实——语法之外的请求直接拒绝，而不是猜——而它“展示生成查询”的习惯，正是后来那些新工具不得不重新发现的安全措施。",
          ),
        ],
      },
    ],
  },
  {
    slug: "ai-search-trends-analysis",
    title: text("AI Search Trends and Market Interest Analysis", "AI 搜索趋势与市场关注度分析"),
    year: "2026",
    role: text("Market Intelligence", "市场洞察"),
    category: text("Market Trends", "市场趋势"),
    summary: text(
      "Use Google Trends to compare ChatGPT, Claude, Gemini, and Perplexity, then analyze how market attention shifts across AI tools.",
      "用 Google Trends 比较 ChatGPT、Claude、Gemini 和 Perplexity 的关注度变化，分析 AI 工具市场兴趣如何迁移。",
    ),
    problem: text(
      "When AI products evolve quickly, teams often struggle to tell which tools are gaining attention and which have entered a more stable platform competition phase.",
      "当 AI 产品更新速度很快时，团队往往很难快速判断哪些工具的用户关注正在上升，哪些已经进入平台化竞争阶段。",
    ),
    keyFinding: text(
      "Search interest does not move up together. It splits across launches, regions, and use cases, which turns “who is hottest” into a time- and market-specific question.",
      "搜索兴趣并不只是一起上涨，而是会在产品更新、地区偏好和使用场景之间发生分化，这让“谁更热门”变成了一个需要按时间和市场拆开的分析问题。",
    ),
    accent:
      "linear-gradient(135deg, rgba(117, 149, 255, 0.95), rgba(73, 95, 206, 0.9) 54%, rgba(18, 27, 72, 1))",
    tags: ["Google Trends", "Time Series", "Market Research", "Visualization"],
    metrics: [
      { label: text("Tools Compared", "对比工具"), value: text("4 AI products", "4 个 AI 产品") },
      { label: text("Primary Source", "主要数据源"), value: text("Google Trends", "Google Trends") },
      { label: text("Core Output", "核心产出"), value: text("Market interest case study", "市场关注度案例分析") },
    ],
    caseStudy: {
      dataset: [
        text("Google Trends search-interest data comparing ChatGPT, Claude, Gemini, and Perplexity.", "Google Trends 搜索热度数据，对比 ChatGPT、Claude、Gemini 和 Perplexity。"),
        text("Primary scope: Worldwide, Web Search, with both a 12-month view for longer-term movement and a 90-day view for more detailed short-term signals.", "主要范围：Worldwide、Web Search，同时保留 12 个月长期趋势和 90 天短期变化两个时间窗口。"),
        text("The dataset is relative-index based, which means values show normalized interest rather than absolute search volume.", "数据是相对指数，不是绝对搜索量，因此更适合看相对变化和注意力迁移。"),
      ],
      methodology: [
        text("Compare normalized search interest across four AI tools over time to identify sustained leaders, volatility, and possible momentum shifts.", "比较 4 个 AI 工具随时间变化的标准化搜索热度，识别长期领先者、波动性和潜在动量变化。"),
        text("Break the trend into shorter windows to detect event-driven changes that may be hidden in a longer aggregated view.", "把长期趋势进一步拆成更短的时间窗口，以识别在长周期视图中可能被掩盖的事件驱动变化。"),
        text("Supplement the time series with geography and related-query views to distinguish broad market leadership from local spikes or temporary curiosity.", "结合地区和 related queries 视图，区分广泛的市场领先地位与局部短期峰值。"),
      ],
      results: [
        text("The analysis framework is designed to separate long-run platform attention from short-run release-driven spikes.", "这套分析框架的重点是把长期平台关注度与短期发布带来的峰值区分开。"),
        text("A relative-index view makes it easier to discuss momentum, but it requires caution because a rise for one tool can lower the apparent share of others without meaning their raw demand collapsed.", "相对指数有利于讨论动量变化，但也要小心解读，因为某个工具上升时，其他工具的相对占比会下降，并不代表它们的真实需求一定崩塌。"),
        text("This project is strongest when interpreted as an attention and positioning tracker, not a literal measure of usage or revenue.", "这个项目最适合被视为注意力和市场定位的追踪工具，而不是直接衡量真实使用量或收入。"),
      ],
      limitations: [
        text("Google Trends reports relative search interest, not actual user counts, active users, or paid conversions.", "Google Trends 提供的是相对搜索热度，不是实际用户数、活跃用户或付费转化。"),
        text("Different tools may attract different search behavior; stronger brand familiarity can reduce the need to search even when usage is high.", "不同工具会带来不同的搜索行为；品牌越熟悉，用户越可能直接使用而不是搜索。"),
        text("Trend shifts should be interpreted alongside product launches, media coverage, and geography, rather than as standalone proof of market share.", "趋势变化需要结合产品发布、媒体讨论和地区因素一起解读，不能单独当作市场份额证明。"),
      ],
      recommendations: [
        text("Use search-interest tracking as an early signal for changes in competitive attention, especially around launches, feature releases, and model announcements.", "可以把搜索热度追踪当成竞争注意力变化的前置信号，尤其适合观察产品发布、功能上线和模型更新前后。"),
        text("Pair the trend view with related queries to understand whether user attention is driven by curiosity, comparison, practical use cases, or switching behavior.", "把趋势图和 related queries 结合起来，更容易判断用户注意力究竟来自好奇、对比、实际使用场景还是迁移行为。"),
        text("For a company monitoring the AI market, a lightweight monthly trend tracker could support messaging, content priorities, and partnership research.", "如果面向公司级市场研究，这类轻量级月度趋势追踪器可以支持品牌信息、内容优先级和合作方向判断。"),
      ],
      futureDirections: [
        text("Add an event timeline that maps major product launches and announcements to sharp changes in search interest.", "下一步可以加入事件时间线，把产品发布和模型更新与搜索热度峰值联系起来。"),
        text("Extend the analysis by region to compare whether specific markets over-index for certain tools.", "还可以按地区扩展分析，比较不同市场是否对某些工具有明显偏好。"),
        text("Combine trend data with news volume or social signals to build a more complete market-attention dashboard.", "进一步结合新闻量或社交信号，可以把它扩展成更完整的市场注意力 dashboard。"),
      ],
    },
    sections: [
      {
        title: text("Project Framing", "项目定义"),
        body: [
          text("This project treats AI search interest as a market signal. The goal is not just to decide who is hottest, but to see how attention shifts between tools.", "这个项目会把 AI 工具搜索热度当成一个市场信号，核心目标不是简单比较谁更火，而是分析用户注意力如何在不同工具之间迁移。"),
          text("Compared with a standard static dataset project, this feels closer to real market intelligence because the data changes over time and conclusions depend on clear time windows and scope.", "相比传统 Kaggle 题目，这个方向更像真实的市场洞察或增长分析，因为数据会持续变化，结论也必须建立在明确的时间窗口和地区范围上。"),
        ],
      },
      {
        title: text("Business Questions", "业务问题"),
        body: [
          text("Which AI tools are gaining stable market attention, and which only spike after specific events?", "哪些 AI 工具在最近一段时间获得了更稳定的市场关注，哪些只是在特定事件后出现短期峰值？"),
          text("If a team wants to decide where to focus content, partnership research, or competitive monitoring, can search interest act as an early signal?", "如果一个团队想判断内容投放、合作研究或竞品监控的重点对象，搜索兴趣能不能作为一个前置信号？"),
        ],
      },
      {
        title: text("Analytical Plan", "分析计划"),
        body: [
          text("The first step is to compare overall trend movement for ChatGPT, Claude, Gemini, and Perplexity, then break the view down by geography, timing, and related topics.", "第一步会比较 ChatGPT、Claude、Gemini 和 Perplexity 的整体搜索趋势，再拆到地区、时间节点和相关主题。"),
          text("The second step is to connect attention shifts to product launches and announcements, so the final output reads like business interpretation rather than only a line chart.", "第二步会把热度变化和产品发布节奏联系起来，形成一版更接近商业解读的分析，而不只是画折线图。"),
        ],
      },
      {
        title: text("Execution Roadmap", "执行路径"),
        body: [
          text("The GitHub version will include raw exports, cleaned analysis tables, reproducible chart scripts, and a README that recruiters can scan quickly.", "GitHub 版本会包含原始导出数据、清洗后的分析表、可复现图表脚本，以及一份能被招聘方快速读懂的 README。"),
          text("The portfolio page will present a distilled business problem, method, findings, and recommendations, while the repository shows the process in detail.", "作品集页面会展示浓缩后的商业问题、方法、主要发现和建议，而完整的数据处理细节放在仓库中，形成“网站讲故事 + GitHub 展示过程”的结构。"),
        ],
      },
      {
        title: text("Portfolio Value", "作品集价值"),
        body: [
          text("This project shows sensitivity to new products and digital markets, and it works well in interviews when discussing how an open data source can become practical insight.", "这个项目能体现你对新产品和数字市场的敏感度，也很适合在面试里讲‘如何把一个开放数据源转成可执行洞察’。"),
          text("It can also naturally extend into a dashboard, time-series study, content strategy project, or SEO-style market tracker.", "它还能自然延伸成 dashboard、时间序列分析、甚至内容策略或 SEO 方向的后续项目。"),
        ],
      },
    ],
  },
  {
    slug: "online-retail-retention",
    title: text(
      "Customer Retention, Segmentation, and Churn Prediction",
      "客户留存、分群与流失预测",
    ),
    year: "2026",
    role: text("Analytics Case Study", "分析案例"),
    category: text("Economics & Finance", "经济与金融"),
    summary: text(
      "A complete online retail case study spanning retention analysis, RFM segmentation, and churn prediction from data cleaning through business recommendations.",
      "围绕在线零售业务的留存、RFM 分群和流失预测，做出一套从清洗到业务建议的完整分析案例。",
    ),
    problem: text(
      "E-commerce teams need a clearer way to identify high-value customers, churn-risk groups, and the retention actions worth prioritizing.",
      "电商业务需要更清楚地识别高价值客户、流失风险人群，以及最值得优先投入的留存动作。",
    ),
    keyFinding: text(
      "Purchase frequency and recency sharply separate high-value customers from high-risk churn segments, which makes retention prioritization more actionable.",
      "购买频次和最近一次购买时间能够明显拉开高价值客户与高流失风险客户，为定向召回优先级提供了直接依据。",
    ),
    accent:
      "linear-gradient(135deg, rgba(249, 174, 88, 0.95), rgba(163, 83, 43, 0.82) 58%, rgba(46, 20, 11, 0.95))",
    tags: ["Python", "Pandas", "Retention", "RFM", "Logistic Regression"],
    metrics: [
      { label: text("Dataset", "数据集"), value: text("Online Retail II", "Online Retail II") },
      { label: text("Output", "产出"), value: text("Retention + Churn", "留存 + 流失预测") },
      { label: text("Narrative", "表达方式"), value: text("Hiring-ready", "适合求职展示") },
    ],
    sections: [
      {
        title: text("Project Framing", "项目定义"),
        body: [
          text(
            "This project grows out of an existing online retail analysis script. The core questions are which customers are most valuable, which are most likely to churn, and which actions deserve business focus first.",
            "这个项目来自现有的 online_retail_portfolio 分析脚本，核心问题是哪些客户最有价值、哪些客户更可能流失，以及业务应该先做什么。",
          ),
          text(
            "Instead of showing only a notebook, the portfolio version turns the problem definition, analysis chain, and business actions into a coherent story.",
            "相比只展示 notebook，这里把问题定义、分析链路和业务动作串成一个完整故事，更适合作品集呈现。",
          ),
        ],
      },
      {
        title: text("Method", "方法"),
        body: [
          text(
            "The workflow covers cleaning, cohort retention analysis, RFM segmentation, churn labeling, and a logistic-regression baseline.",
            "分析流程覆盖数据清洗、cohort retention、RFM segmentation、churn labeling 和 logistic regression baseline。",
          ),
          text(
            "This structure demonstrates both core analytical thinking and the ability to move from descriptive analysis into simple modeling.",
            "这样的结构既能体现基础分析能力，也能展示从描述性分析走向简单建模的能力跨度。",
          ),
        ],
      },
      {
        title: text("Why It Matters", "为什么重要"),
        body: [
          text(
            "Hiring teams are rarely only looking for code. They want to see whether you can break down a business problem, make judgments, and recommend actions.",
            "招聘方通常不是只看你会不会写代码，而是看你能不能把业务问题拆开、做判断、再提建议。",
          ),
          text(
            "That is the purpose of this case-study page: to make the project read more like decision support than a classroom exercise.",
            "这个案例页就是为那件事服务的：让项目更像决策支持，而不是练习题。",
          ),
        ],
      },
    ],
  },
  {
    slug: "hotel-cancellation-analysis",
    title: text("Hotel Booking Cancellation Analysis", "酒店预订取消率分析"),
    year: "2026",
    role: text("Business Analytics", "商业分析"),
    category: text("Data Visualization", "数据可视化"),
    summary: text(
      "Identify booking-risk patterns through cancellation analysis to help hotel teams improve channel strategy and reservation policy.",
      "通过取消率模式分析识别订单风险来源，帮助酒店团队优化渠道策略和预订政策。",
    ),
    problem: text(
      "Hotel cancellations directly affect occupancy forecasting, revenue planning, and staffing decisions, so the main drivers of cancellation need to be identified clearly.",
      "酒店预订取消会直接影响入住率预测、收入规划和运营排班，需要识别最关键的取消驱动因素。",
    ),
    keyFinding: text(
      "Lead time, room choice, and booking channel often combine to shape cancellation risk, which means a single uniform cancellation policy may be inefficient.",
      "预订提前期、房型选择和渠道来源往往会共同影响取消风险，说明简单统一的取消政策可能并不高效。",
    ),
    accent:
      "linear-gradient(135deg, rgba(129, 172, 255, 0.95), rgba(55, 84, 170, 0.9) 58%, rgba(17, 27, 60, 1))",
    tags: ["EDA", "Business Metrics", "Visualization", "Cancellation"],
    metrics: [
      { label: text("Focus", "关注点"), value: text("Revenue Risk", "收入风险") },
      { label: text("Lens", "分析视角"), value: text("Booking Behavior", "预订行为") },
      { label: text("Use", "业务用途"), value: text("Ops Decisions", "运营决策") },
    ],
    sections: [
      {
        title: text("Business Context", "业务背景"),
        body: [
          text(
            "Cancellation analysis works well in a portfolio because it ties directly to revenue, staffing, and inventory management.",
            "取消率分析很适合作品集，因为它和收入、排班、库存管理都直接相关。",
          ),
          text(
            "This case can show how you start with a common business metric and trace it into a more specific operational explanation.",
            "这个案例可以突出你如何从一个常见业务指标入手，追到更具体的运营解释。",
          ),
        ],
      },
      {
        title: text("Analytical Angle", "分析角度"),
        body: [
          text(
            "If you add charts later, the strongest views will likely compare channel mix, lead-time groups, price bands, and cancellation rates.",
            "如果你后续补上图表，可以重点展示渠道分布、提前期分组、价格区间和取消率之间的差异。",
          ),
          text(
            "That structure makes the page read partly like a project retrospective and partly like a compressed business report.",
            "这种结构会让页面既像案例复盘，也像一份浓缩版业务报告。",
          ),
        ],
      },
    ],
  },
  {
    slug: "customer-journey-exploration",
    title: text("Customer Journey Exploration", "客户旅程探索"),
    year: "2026",
    role: text("Product / Growth Analytics", "产品 / 增长分析"),
    category: text("Machine Learning", "机器学习"),
    summary: text(
      "Use sample customer journey data to map behavior paths and show how funnel and stage-conversion analysis can reveal growth opportunities.",
      "围绕客户旅程样本数据梳理行为路径，展示如何从漏斗和阶段转化角度发现增长机会。",
    ),
    problem: text(
      "When teams only see the final conversion result, it becomes difficult to tell where users are actually getting stuck.",
      "当团队只看到最终转化结果时，往往难以知道用户到底卡在哪个阶段。",
    ),
    keyFinding: text(
      "Once the journey is broken into stages, the biggest opportunities often appear before the final step, especially in earlier drop-off and stagnation points.",
      "如果把旅程按阶段拆开，优化空间通常不在最后一步，而在前中段的流失与停滞位置。",
    ),
    accent:
      "linear-gradient(135deg, rgba(133, 246, 201, 0.95), rgba(26, 119, 99, 0.88) 58%, rgba(5, 41, 36, 1))",
    tags: ["Funnel", "Journey", "Product Analytics", "Behavior"],
    metrics: [
      { label: text("Focus", "关注点"), value: text("Journey Stages", "旅程阶段") },
      { label: text("Output", "产出"), value: text("Drop-off Insight", "流失洞察") },
      { label: text("Decision", "业务决策"), value: text("Growth Priorities", "增长优先级") },
    ],
    sections: [
      {
        title: text("Portfolio Value", "作品集价值"),
        body: [
          text(
            "This type of project broadens your portfolio beyond e-commerce and operations, showing that you can also work on behavior-funnel and product-growth questions.",
            "这类项目能补足你在电商和运营以外的产品分析表达，显示你也能处理行为漏斗类问题。",
          ),
          text(
            "Even if the current dataset is simple, it can still be packaged into a case that feels relevant to growth teams.",
            "即使当前还是基础数据集，也很适合包装成一个对增长团队友好的案例。",
          ),
        ],
      },
      {
        title: text("How To Extend", "如何扩展"),
        body: [
          text(
            "The next step would be to add segmented funnels, channel differences, and stage-to-stage conversion comparisons so the page feels closer to real work.",
            "下一步可以加入分群漏斗、渠道差异和阶段间转化对比，让页面更接近真实工作场景。",
          ),
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
