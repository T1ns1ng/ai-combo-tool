const QUESTIONNAIRE = [
  {
    id:"task", title:"你要做什么？",
    options:[
      { id:"code",       label:"写代码 / 调试 / 复现算法", icon:"{ }" },
      { id:"document",   label:"写报告 / 做PPT / 写文档",  icon:"¶" },
      { id:"design",     label:"做设计 / 画图 / 生成视频", icon:"◈" },
      { id:"research",   label:"搜索研究 / 学新知识",      icon:"◎" },
      { id:"automation", label:"搭工作流 / 自动化 / Bot",  icon:"⚙" },
    ]
  },
  {
    id:"budget", title:"能接受付费吗？",
    options:[
      { id:"zero",   label:"只用免费工具",              icon:"0" },
      { id:"low",    label:"偶尔花小钱 (¥0-50/月)",     icon:"¥" },
      { id:"medium", label:"性价比优先 (¥50-200/月)",   icon:"★" },
      { id:"high",   label:"质量优先，不差钱",          icon:"◆" },
    ]
  },
  {
    id:"quality", title:"对质量的要求？",
    skipIf: (answers) => ['automation','research'].includes(answers.task),
    options:[
      { id:"basic", label:"够用就行，快最重要",        icon:"—" },
      { id:"good",  label:"中等偏上，别太差就行",      icon:"◉" },
      { id:"best",  label:"要到最好，经得起检验",      icon:"★" },
    ]
  }
];

// ========== QUESTIONNAIRE RULES ENGINE ==========
// 规则匹配：按顺序首次命中即返回。quality-specific 规则在前，agnostic 规则兜底 basic。
const QUESTION_RULES = [
  // === CODE ===
  // code + zero（全免费方案，quality 决定工具链的深度和覆盖面）
  { cond:{ task:"code", budget:"zero", quality:"best" },  scenarios:["daily-dev-free","open-source-study-free","cli-tool-dev"] },
  { cond:{ task:"code", budget:"zero", quality:"good" },  scenarios:["daily-dev-free","cli-tool-dev","open-source-study-free"] },
  { cond:{ task:"code", budget:"zero" },                   scenarios:["cli-tool-dev","daily-dev-free","open-source-study-free"] },
  // code + low（偶尔花钱，quality 决定是否引入付费工具）
  { cond:{ task:"code", budget:"low", quality:"best" },    scenarios:["daily-dev","design-to-code","open-source-study"] },
  { cond:{ task:"code", budget:"low", quality:"good" },    scenarios:["daily-dev","cli-tool-dev","design-to-code"] },
  { cond:{ task:"code", budget:"low" },                    scenarios:["daily-dev","cli-tool-dev","design-to-code"] },
  // code + medium（性价比优先，quality 决定是否上 Claude Code 级工具）
  { cond:{ task:"code", budget:"medium", quality:"best" }, scenarios:["algo-repro","daily-dev","design-to-code"] },
  { cond:{ task:"code", budget:"medium", quality:"good" }, scenarios:["daily-dev","open-source-study","algo-repro"] },
  { cond:{ task:"code", budget:"medium" },                 scenarios:["daily-dev","cli-tool-dev","algo-repro"] },
  // code + high（不差钱，quality 决定是实用导向还是极致追求）
  { cond:{ task:"code", budget:"high", quality:"best" },   scenarios:["algo-repro","startup-mvp","miniprogram-dev"] },
  { cond:{ task:"code", budget:"high", quality:"good" },   scenarios:["algo-repro","daily-dev","miniprogram-dev"] },
  { cond:{ task:"code", budget:"high" },                   scenarios:["algo-repro","daily-dev","miniprogram-dev","startup-mvp"] },

  // === DOCUMENT ===
  // document + zero（免费方案，quality 从快速出稿→深度分析）
  { cond:{ task:"document", budget:"zero", quality:"best" },   scenarios:["long-doc-analysis","report-ppt","daily-writing"] },
  { cond:{ task:"document", budget:"zero", quality:"good" },   scenarios:["report-ppt","rapid-ppt","long-doc-analysis"] },
  { cond:{ task:"document", budget:"zero" },                   scenarios:["report-ppt","rapid-ppt","long-doc-analysis"] },
  // document + low（偶尔花钱，quality 决定是否引入笔灵/千笔等付费写作工具）
  { cond:{ task:"document", budget:"low", quality:"best" },    scenarios:["paper-writing","long-doc-analysis","knowledge-base"] },
  { cond:{ task:"document", budget:"low", quality:"good" },    scenarios:["paper-writing","report-ppt","rapid-ppt"] },
  { cond:{ task:"document", budget:"low" },                    scenarios:["paper-writing","report-ppt","rapid-ppt"] },
  // document + medium（性价比优先）
  { cond:{ task:"document", budget:"medium", quality:"best" }, scenarios:["paper-writing","knowledge-base","long-doc-analysis"] },
  { cond:{ task:"document", budget:"medium", quality:"good" }, scenarios:["paper-writing","report-ppt","knowledge-base"] },
  { cond:{ task:"document", budget:"medium" },                 scenarios:["paper-writing","report-ppt","knowledge-base"] },
  // document + high（质量优先）
  { cond:{ task:"document", budget:"high", quality:"best" },   scenarios:["paper-writing","student-comprehensive","knowledge-base"] },
  { cond:{ task:"document", budget:"high", quality:"good" },   scenarios:["paper-writing","knowledge-base","student-comprehensive"] },
  { cond:{ task:"document", budget:"high" },                   scenarios:["paper-writing","report-ppt","knowledge-base","student-comprehensive"] },

  // === DESIGN ===
  // design + zero（免费方案，quality 从简单出图→视频级输出）
  { cond:{ task:"design", budget:"zero", quality:"best" },     scenarios:["short-video","poster-design","highquality-video"] },
  { cond:{ task:"design", budget:"zero", quality:"good" },     scenarios:["poster-design","short-video","guofeng-art"] },
  { cond:{ task:"design", budget:"zero" },                     scenarios:["poster-design","guofeng-art","short-video"] },
  // design + low（偶尔花钱）
  { cond:{ task:"design", budget:"low", quality:"best" },      scenarios:["short-video","highquality-video","anime-video"] },
  { cond:{ task:"design", budget:"low", quality:"good" },      scenarios:["poster-design","short-video","anime-video"] },
  { cond:{ task:"design", budget:"low" },                      scenarios:["poster-design","short-video","anime-video"] },
  // design + medium（性价比优先）
  { cond:{ task:"design", budget:"medium", quality:"best" },   scenarios:["professional-image","highquality-video","short-video"] },
  { cond:{ task:"design", budget:"medium", quality:"good" },   scenarios:["professional-image","highquality-video","poster-design"] },
  { cond:{ task:"design", budget:"medium" },                   scenarios:["professional-image","highquality-video","poster-design"] },
  // design + high（不差钱）
  { cond:{ task:"design", budget:"high", quality:"best" },     scenarios:["professional-image","highquality-video","short-video"] },
  { cond:{ task:"design", budget:"high", quality:"good" },     scenarios:["professional-image","highquality-video","poster-design"] },
  { cond:{ task:"design", budget:"high" },                     scenarios:["professional-image","highquality-video","short-video"] },

  // === RESEARCH（quality 问题已 skip，无需 quality 条件） ===
  { cond:{ task:"research", budget:"zero" },    scenarios:["industry-research","english-research"] },
  { cond:{ task:"research", budget:"low" },     scenarios:["industry-research","english-research","paper-writing"] },
  { cond:{ task:"research" },                    scenarios:["industry-research","english-research","paper-writing"] },

  // === AUTOMATION（quality 问题已 skip） ===
  { cond:{ task:"automation" },                  scenarios:["build-ai-bot","private-rag","meeting-minutes"] },

  // 默认兜底（无任何条件匹配时）
  { cond:{}, scenarios:["daily-dev","report-ppt","poster-design","industry-research","student-comprehensive"] },
];

// ========== QUESTIONNAIRE ENGINE ==========
function runQuestionnaire(answers) {
  const { task, budget, quality } = answers;

  // 精确匹配
  for (const rule of QUESTION_RULES) {
    const c = rule.cond;
    if (c.task && c.task !== task) continue;
    if (c.budget && c.budget !== budget) continue;
    if (c.quality && c.quality !== quality) continue;
    // 匹配：所有已指定的条件都命中
    const matchCount = (c.task?1:0) + (c.budget?1:0) + (c.quality?1:0);
    if (matchCount > 0) {
      return rule.scenarios.map(sid => SCENARIOS.find(s => s.id === sid)).filter(Boolean);
    }
  }

  // 兜底：返回默认场景
  const defaultIds = QUESTION_RULES[QUESTION_RULES.length - 1].scenarios;
  return defaultIds.map(sid => SCENARIOS.find(s => s.id === sid)).filter(Boolean);
}