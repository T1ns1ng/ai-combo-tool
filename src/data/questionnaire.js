const QUESTIONNAIRE = [
  {
    id:"task", title:"你要做什么？",
    options:[
      { id:"code",       label:"写代码 / 调试 / 复现算法", icon:"💻" },
      { id:"document",   label:"写报告 / 做PPT / 写文档",  icon:"📊" },
      { id:"design",     label:"做设计 / 画图 / 生成视频", icon:"🎨" },
      { id:"research",   label:"搜索研究 / 学新知识",      icon:"🔍" },
      { id:"automation", label:"搭工作流 / 自动化 / Bot",  icon:"🤖" },
    ]
  },
  {
    id:"budget", title:"能接受付费吗？",
    options:[
      { id:"zero",   label:"只用免费工具",              icon:"🆓" },
      { id:"low",    label:"偶尔花小钱 (¥0-50/月)",     icon:"💰" },
      { id:"medium", label:"性价比优先 (¥50-200/月)",   icon:"⚖️" },
      { id:"high",   label:"质量优先，不差钱",          icon:"🎯" },
    ]
  },
  {
    id:"quality", title:"对质量的要求？",
    skipIf: (answers) => ['automation','research'].includes(answers.task),
    options:[
      { id:"basic", label:"够用就行，快最重要",        icon:"👍" },
      { id:"good",  label:"中等偏上，别太差就行",      icon:"✅" },
      { id:"best",  label:"要到最好，经得起检验",      icon:"🏆" },
    ]
  }
];

// ========== QUESTIONNAIRE RULES ENGINE ==========
const QUESTION_RULES = [
  // code + zero/low budget → 全免费方案
  { cond:{ task:"code", budget:"zero" },       scenarios:["cli-tool-dev","daily-dev-free","open-source-study-free"] },
  { cond:{ task:"code", budget:"low" },         scenarios:["daily-dev","cli-tool-dev","frontend-design-to-code"] },
  // code + medium + good/best → Claude Code混搭
  { cond:{ task:"code", budget:"medium", quality:"good" }, scenarios:["daily-dev","open-source-study","slam-paper"] },
  { cond:{ task:"code", budget:"medium", quality:"best" }, scenarios:["slam-paper","daily-dev","frontend-design-to-code"] },
  // code + high → 全付费顶级方案
  { cond:{ task:"code", budget:"high" },        scenarios:["slam-paper","daily-dev","wechat-miniprogram","startup-mvp"] },

  // document + zero → 免费方案
  { cond:{ task:"document", budget:"zero" },    scenarios:["report-ppt","rapid-ppt","long-doc-analysis"] },
  { cond:{ task:"document", budget:"low" },     scenarios:["paper-writing","report-ppt","rapid-ppt"] },
  { cond:{ task:"document", budget:"medium" },  scenarios:["paper-writing","report-ppt","knowledge-base"] },
  { cond:{ task:"document", budget:"high" },    scenarios:["paper-writing","report-ppt","knowledge-base","student-comprehensive"] },

  // design + zero → 免费方案
  { cond:{ task:"design", budget:"zero" },      scenarios:["poster-design","guofeng-art","short-video"] },
  { cond:{ task:"design", budget:"low" },       scenarios:["poster-design","short-video","anime-video"] },
  { cond:{ task:"design", budget:"medium" },    scenarios:["professional-image","highquality-video","poster-design"] },
  { cond:{ task:"design", budget:"high" },      scenarios:["professional-image","highquality-video","short-video"] },

  // research → 跨预算
  { cond:{ task:"research", budget:"zero" },    scenarios:["industry-research","english-research"] },
  { cond:{ task:"research", budget:"low" },     scenarios:["industry-research","english-research","paper-writing"] },
  { cond:{ task:"research" },                    scenarios:["industry-research","english-research","paper-writing"] },

  // automation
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