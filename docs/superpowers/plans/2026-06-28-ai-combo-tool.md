# AI 搭档推荐助手 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建单文件 HTML AI 搭档推荐助手，帮助用户从 80+ 平台中按场景找到最优搭配方案。

**Architecture:** 单文件 `index.html`，内嵌 CSS + 数据层（PLATFORMS/SCENARIOS/QUESTION_RULES）+ 匹配引擎 + UI 渲染。三屏切换架构（首页/问卷/结果），纯静态无依赖。

**Tech Stack:** HTML5 + CSS3（移动端优先 max-width 640px）+ Vanilla JS（ES6+），零外部依赖。

---

## 文件结构

```
agent-select/
├── index.html          ← 最终产物（所有代码集中于此）
└── ...                 ← 现有文件不动
```

---

### Task 1: HTML 骨架 + 全局 CSS 样式

**Files:**
- Create: `index.html`

- [ ] **Step 1: 写入 HTML 骨架与全局 CSS**

写入 `index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI 搭档推荐助手</title>
<style>
/* ========== Reset & Variables ========== */
:root {
  --blue: #2563eb;
  --blue-light: #eff6ff;
  --green: #16a34a;
  --green-light: #f0fdf4;
  --orange: #ea580c;
  --orange-light: #fff7ed;
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-500: #6b7280;
  --gray-700: #374151;
  --gray-900: #111827;
  --radius: 12px;
  --radius-lg: 16px;
  --shadow: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.06);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,.07), 0 2px 4px -2px rgba(0,0,0,.05);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
  background: var(--gray-50);
  color: var(--gray-900);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.app-container {
  max-width: 640px;
  margin: 0 auto;
  padding: 16px;
  min-height: 100vh;
}

/* ========== Header ========== */
.app-header {
  text-align: center;
  padding: 24px 0 16px;
}
.app-header h1 { font-size: 1.5rem; font-weight: 700; }
.app-header p { color: var(--gray-500); font-size: .875rem; margin-top: 4px; }

/* ========== Search Box ========== */
.search-box {
  position: relative;
  margin-bottom: 16px;
}
.search-box input {
  width: 100%;
  padding: 14px 48px 14px 16px;
  border: 2px solid var(--gray-200);
  border-radius: var(--radius-lg);
  font-size: 1rem;
  outline: none;
  transition: border-color .15s;
  background: #fff;
}
.search-box input:focus { border-color: var(--blue); }
.search-box .search-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.25rem;
  color: var(--gray-500);
  pointer-events: none;
}

/* ========== Quick Tags ========== */
.quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}
.quick-tag {
  padding: 8px 16px;
  border-radius: 100px;
  background: #fff;
  border: 1px solid var(--gray-200);
  font-size: .875rem;
  cursor: pointer;
  transition: all .15s;
  white-space: nowrap;
}
.quick-tag:hover { border-color: var(--blue); color: var(--blue); }
.quick-tag:active { background: var(--blue-light); }

/* ========== Divider ========== */
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;
  color: var(--gray-300);
  font-size: .75rem;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--gray-200);
}

/* ========== Cards ========== */
.card {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 20px;
  box-shadow: var(--shadow);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all .15s;
}
.card:hover { box-shadow: var(--shadow-md); }
.card.selected {
  border-color: var(--blue);
  background: var(--blue-light);
}

/* ========== Questionnaire Entry ========== */
.questionnaire-entry {
  text-align: center;
}
.questionnaire-entry .card {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
  font-size: 1rem;
  font-weight: 500;
}

/* ========== Step Indicator ========== */
.step-indicator {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
}
.step-dot {
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--gray-200);
  transition: background .15s;
}
.step-dot.active { background: var(--blue); }
.step-dot.done { background: var(--green); }

/* ========== Questionnaire Options ========== */
.questionnaire-title {
  font-size: 1.125rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 16px;
}
.options-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.option-card {
  display: flex;
  align-items: center;
  gap: 12px;
}
.option-card .icon { font-size: 1.5rem; }
.option-card .label { font-weight: 500; }

/* ========== Results ========== */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--gray-500);
  font-size: .875rem;
  cursor: pointer;
  margin-bottom: 16px;
  border: none;
  background: none;
  padding: 4px 0;
}
.back-link:hover { color: var(--blue); }

.result-header { margin-bottom: 20px; }
.result-header h2 { font-size: 1.25rem; }
.result-header .cost-badge {
  display: inline-block;
  margin-top: 4px;
  padding: 4px 12px;
  border-radius: 100px;
  font-size: .875rem;
  font-weight: 500;
  background: var(--blue-light);
  color: var(--blue);
}

.workflow-card {
  background: #fff;
  border-radius: var(--radius);
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: var(--shadow);
  border-left: 4px solid var(--blue);
}
.workflow-card .step-num {
  font-size: .75rem;
  color: var(--gray-500);
  font-weight: 600;
  text-transform: uppercase;
}
.workflow-card .step-desc {
  font-weight: 600;
  margin: 4px 0;
}
.workflow-card .tool-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .875rem;
  color: var(--blue);
}
.workflow-card .reason {
  font-size: .8125rem;
  color: var(--gray-500);
  margin-top: 4px;
}

/* ========== Badges ========== */
.badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 100px;
  font-size: .75rem;
  font-weight: 500;
}
.badge-free { background: var(--green-light); color: var(--green); }
.badge-paid { background: var(--blue-light); color: var(--blue); }
.badge-vpn  { background: var(--orange-light); color: var(--orange); }

/* ========== Buttons ========== */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: var(--radius);
  font-size: .875rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all .15s;
}
.btn-primary { background: var(--blue); color: #fff; }
.btn-primary:hover { opacity: .9; }
.btn-outline {
  background: #fff;
  color: var(--blue);
  border: 1px solid var(--blue);
}
.btn-outline:hover { background: var(--blue-light); }
.btn-group { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }

/* ========== Alternatives ========== */
.alt-section { margin-top: 20px; }
.alt-toggle {
  width: 100%;
  padding: 12px;
  background: var(--gray-50);
  border: 1px dashed var(--gray-300);
  border-radius: var(--radius);
  cursor: pointer;
  font-size: .875rem;
  color: var(--gray-500);
  text-align: center;
}
.alt-toggle:hover { border-color: var(--blue); color: var(--blue); }
.alt-content { display: none; margin-top: 12px; }
.alt-content.open { display: block; }
.alt-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  margin-bottom: 8px;
  font-size: .875rem;
}

/* ========== Also Useful ========== */
.also-useful { margin-top: 24px; }
.also-useful h3 { font-size: .9375rem; margin-bottom: 10px; color: var(--gray-700); }
.also-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  -webkit-overflow-scrolling: touch;
}
.also-card {
  flex: 0 0 auto;
  min-width: 160px;
  background: #fff;
  padding: 14px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
.also-card .tool-name { font-weight: 600; font-size: .875rem; }
.also-card .tool-desc { font-size: .75rem; color: var(--gray-500); margin-top: 4px; }

/* ========== Toast ========== */
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--gray-900);
  color: #fff;
  padding: 10px 24px;
  border-radius: 100px;
  font-size: .875rem;
  opacity: 0;
  transition: opacity .2s;
  pointer-events: none;
  z-index: 100;
}
.toast.show { opacity: 1; }

/* ========== Empty / No Results ========== */
.empty-state {
  text-align: center;
  padding: 48px 16px;
  color: var(--gray-500);
}
.empty-state .empty-icon { font-size: 3rem; margin-bottom: 12px; }
.empty-state p { margin-bottom: 16px; }

/* ========== Utility ========== */
.hidden { display: none !important; }
.section-title { font-size: 1rem; font-weight: 600; margin-bottom: 12px; }

/* ========== Scenario List (for partial match) ========== */
.scenario-list { display: flex; flex-direction: column; gap: 8px; }
.scenario-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  cursor: pointer;
}
.scenario-item:hover { box-shadow: var(--shadow-md); }
.scenario-item .scenario-name { font-weight: 500; }
.scenario-item .scenario-tags { font-size: .75rem; color: var(--gray-500); }

/* ========== Responsive ========== */
@media (max-width: 480px) {
  .app-container { padding: 12px; }
  .app-header { padding: 16px 0 12px; }
  .app-header h1 { font-size: 1.25rem; }
}
</style>
</head>
<body>
<div class="app-container" id="app">
  <!-- Views will be rendered here by JS -->
</div>

<div class="toast" id="toast"></div>

<script>
// ========== App Shell ==========
const app = document.getElementById('app');
const toast = document.getElementById('toast');

function showToast(msg) { /* implement later */ }
</script>
</body>
</html>
```

- [ ] **Step 2: 安装 live-server 并预览骨架**

运行：`npx live-server "d:/vibe coding/agent-select" --port=3000 --open`
预期：浏览器打开，看到空白页面（待填充内容）

---

### Task 2: 平台数据层（85+ 平台）

**Files:**
- Modify: `index.html` → 在 `<script>` 标签中写入 PLATFORMS 数组

- [ ] **Step 1: 写入 PLATFORMS 数据（通用对话类）**

在 `index.html` 的 `<script>` 中，`// ========== App Shell ==========` 之前插入：

```html
<script>
// ========== DATA LAYER ==========
const PLATFORMS = [
  // === 通用对话 / 聊天 ===
  { id:"deepseek-web", name:"DeepSeek 网页版", vendor:"深度求索", category:"通用对话",
    free:"免费（每日限次）", strengths:["推理顶尖","1M上下文","中文好","代码强"],
    tags:["编程","写作","阅读","数学","推理"], cost:"free", access:"direct",
    url:"https://chat.deepseek.com" },
  { id:"doubao", name:"豆包", vendor:"字节跳动", category:"通用对话",
    free:"完全免费无限次", strengths:["表达自然","30+模板","多模态","网感强"],
    tags:["日常对话","内容创作","轻量办公","多模态"], cost:"free", access:"direct",
    url:"https://www.doubao.com" },
  { id:"kimi", name:"Kimi", vendor:"月之暗面", category:"通用对话",
    free:"免费（单文档≤5万字）", strengths:["超长上下文","论文处理","文档分析"],
    tags:["阅读","论文","长文","文献综述"], cost:"free", access:"direct",
    url:"https://kimi.moonshot.cn" },
  { id:"tongyi-qwen", name:"通义千问", vendor:"阿里云", category:"通用对话",
    free:"免费（日5000万tokens API）", strengths:["千万字文档","代码能力强","阿里生态"],
    tags:["编程","文档处理","电商"], cost:"free", access:"direct",
    url:"https://tongyi.aliyun.com" },
  { id:"ernie-bot", name:"文心一言", vendor:"百度", category:"通用对话",
    free:"免费（ERNIE-Speed）", strengths:["搜索增强","事实性强","百度生态"],
    tags:["知识问答","搜索","中文创作"], cost:"free", access:"direct",
    url:"https://yiyan.baidu.com" },
  { id:"zhipu-glm", name:"智谱清言", vendor:"智谱AI", category:"通用对话",
    free:"GLM-4-Flash完全免费", strengths:["联网搜索","可微调","学术背景"],
    tags:["客服","内容生成","研究"], cost:"free", access:"direct",
    url:"https://chatglm.cn" },
  { id:"hunyuan", name:"腾讯混元", vendor:"腾讯", category:"通用对话",
    free:"免费（日300万tokens API）", strengths:["微信生态","多模态"],
    tags:["社交","多模态","微信"], cost:"free", access:"direct",
    url:"https://hunyuan.tencent.com" },
  { id:"iflytek-spark", name:"讯飞星火", vendor:"科大讯飞", category:"通用对话",
    free:"免费（Token不限量）", strengths:["语音交互强","教育场景深"],
    tags:["教育","办公","语音"], cost:"free", access:"direct",
    url:"https://xinghuo.xfyun.cn" },
  { id:"baichuan", name:"百川智能", vendor:"百川智能", category:"通用对话",
    free:"免费（API免费额度）", strengths:["医疗","法律垂直领域"],
    tags:["医疗","法律","垂直行业"], cost:"free", access:"direct",
    url:"https://www.baichuan-ai.com" },
  { id:"yi-01", name:"零一万物 Yi", vendor:"零一万物", category:"通用对话",
    free:"免费（API免费额度）", strengths:["开源模型性能好"],
    tags:["研究","开源"], cost:"free", access:"direct",
    url:"https://www.lingyiwanwu.com" },
  { id:"nano-ai", name:"纳米AI", vendor:"360", category:"通用对话",
    free:"免费（日10次搜索）", strengths:["多模型聚合","可切换模型"],
    tags:["多模型","轻量"], cost:"free", access:"direct",
    url:"https://www.nano.cn" },
  { id:"sensechat", name:"商量 SenseChat", vendor:"商汤科技", category:"通用对话",
    free:"3月1000万tokens", strengths:["多模态","视觉能力强"],
    tags:["图文理解","视觉问答"], cost:"free", access:"direct",
    url:"https://chat.sensetime.com" },
  { id:"tencent-yuanbao", name:"腾讯元宝", vendor:"腾讯", category:"通用对话",
    free:"免费", strengths:["一站式","微信生态深度","搜索+文档+PPT"],
    tags:["搜索","文档","PPT","微信"], cost:"free", access:"direct",
    url:"https://yuanbao.tencent.com" },
  { id:"quark-ai", name:"夸克 AI", vendor:"阿里", category:"通用对话",
    free:"免费（下载有限额）", strengths:["AI超级框","搜索+PPT+翻译+生图一体"],
    tags:["搜索","PPT","翻译","生图"], cost:"free", access:"direct",
    url:"https://quark.cn" },
];
</script>
```

- [ ] **Step 2: 追加 AI 搜索 / 研究类平台**

在 PLATFORMS 数组末尾追加：

```javascript
  // === AI 搜索 / 研究 ===
  { id:"metaso", name:"秘塔AI 搜索", vendor:"秘塔科技", category:"AI搜索",
    free:"免费", strengths:["中文搜索最强","无广告","结构化答案","引用来源"],
    tags:["搜索","调研","学术","法律"], cost:"free", access:"direct",
    url:"https://metaso.cn" },
  { id:"quark-search", name:"夸克 AI 搜索", vendor:"阿里", category:"AI搜索",
    free:"免费", strengths:["MAU1.48亿","学术搜索","知网/维普接入"],
    tags:["搜索","学术"], cost:"free", access:"direct",
    url:"https://quark.cn" },
  { id:"tiangong-ai", name:"天工AI", vendor:"昆仑万维", category:"AI搜索",
    free:"免费（几乎耗尽积分）", strengths:["三种搜索模式","图文并茂"],
    tags:["搜索","深度搜索"], cost:"free", access:"direct",
    url:"https://www.tiangong.cn" },
  { id:"yuanbao-search", name:"腾讯元宝 搜索", vendor:"腾讯", category:"AI搜索",
    free:"免费", strengths:["独家搜索微信公众号/视频号","知乎"],
    tags:["搜索","微信","知乎"], cost:"free", access:"direct",
    url:"https://yuanbao.tencent.com" },
  { id:"zhihu-zhida", name:"知乎直答", vendor:"知乎", category:"AI搜索",
    free:"免费", strengths:["知乎社区内容深度搜索"],
    tags:["搜索","知识问答","社区"], cost:"free", access:"direct",
    url:"https://www.zhihu.com" },
  { id:"baidu-ai-search", name:"百度 AI 搜索", vendor:"百度", category:"AI搜索",
    free:"免费", strengths:["传统搜索升级","PC端全量AI"],
    tags:["搜索","综合"], cost:"free", access:"direct",
    url:"https://www.baidu.com" },
  { id:"perplexity", name:"Perplexity", vendor:"海外", category:"AI搜索",
    free:"5次/4h Pro", strengths:["英文搜索强","带引用"],
    tags:["搜索","英文","学术"], cost:"free", access:"vpn",
    url:"https://www.perplexity.ai" },
  { id:"ima-kb", name:"IMA 知识库", vendor:"腾讯", category:"AI搜索",
    free:"免费", strengths:["文档整理分类","DeepSeek驱动","共享知识库"],
    tags:["知识管理","文档","团队"], cost:"free", access:"direct",
    url:"https://ima.qq.com" },
```

- [ ] **Step 3: 追加 AI 编程类平台**

```javascript
  // === AI 编程 / 代码 Agent ===
  { id:"codebuddy", name:"CodeBuddy", vendor:"腾讯云", category:"AI编程",
    free:"永久免费", strengths:["Craft智能体","20+文件工程级生成","微信生态"],
    tags:["编程","微信开发","小程序"], cost:"free", access:"direct",
    url:"https://codebuddy.tencent.com" },
  { id:"tongyi-lingma", name:"通义灵码", vendor:"阿里云", category:"AI编程",
    free:"个人永久免费", strengths:["2000万+下载","200+语言","阿里云生态"],
    tags:["编程","阿里云","多语言"], cost:"free", access:"direct",
    url:"https://tongyi.aliyun.com/lingma" },
  { id:"comate", name:"文心快码 Comate", vendor:"百度", category:"AI编程",
    free:"免费试用30天", strengths:["Figma→代码","中文提示词精度92%"],
    tags:["编程","前端","设计稿转代码"], cost:"free", access:"direct",
    url:"https://comate.baidu.com" },
  { id:"trae", name:"Trae", vendor:"字节跳动", category:"AI编程",
    free:"完全免费", strengths:["AI原生IDE","Builder模式","多模态"],
    tags:["编程","前端","需求驱动"], cost:"free", access:"direct",
    url:"https://www.trae.ai" },
  { id:"marscode", name:"豆包 MarsCode", vendor:"字节跳动", category:"AI编程",
    free:"免费版", strengths:["云IDE","100+语言","飞书生态"],
    tags:["编程","轻量","飞书"], cost:"free", access:"direct",
    url:"https://www.marscode.cn" },
  { id:"iflycode", name:"iFlyCode", vendor:"科大讯飞", category:"AI编程",
    free:"个人版免费", strengths:["中文提示词精准","语音→代码"],
    tags:["编程","语音"], cost:"free", access:"direct",
    url:"https://iflycode.xfyun.cn" },
  { id:"codearts", name:"华为 CodeArts", vendor:"华为云", category:"AI编程",
    free:"个人版免费基础", strengths:["鸿蒙适配","嵌入式代码生成92%"],
    tags:["编程","鸿蒙","嵌入式"], cost:"free", access:"direct",
    url:"https://www.huaweicloud.com" },
  { id:"codegeex", name:"CodeGeeX", vendor:"智谱AI", category:"AI编程",
    free:"开源免费 Apache2.0", strengths:["130+语言互译","本地部署","内存低至2GB"],
    tags:["编程","本地部署","隐私"], cost:"free", access:"direct",
    url:"https://codegeex.cn" },
  { id:"aixcoder", name:"aiXcoder", vendor:"aiXcoder", category:"AI编程",
    free:"个人版免费", strengths:["Java/Python/Go优化","响应<0.5秒"],
    tags:["编程","Java","Python","Go"], cost:"free", access:"direct",
    url:"https://www.aixcoder.com" },
  { id:"iflow-cli", name:"iFlow CLI", vendor:"星流AI", category:"AI编程",
    free:"完全免费", strengths:["终端AI助手","Kimi K2/Qwen Coder/GLM多模型"],
    tags:["编程","CLI","终端"], cost:"free", access:"direct",
    url:"https://iflow.cn" },
  { id:"claude-code", name:"Claude Code", vendor:"Anthropic", category:"AI编程",
    free:"需订阅/API付费", strengths:["最强Agent框架","代码库导航","终端操作","Skills生态"],
    tags:["编程","Agent","重构","工程"], cost:"high", access:"proxy",
    url:"https://claude.ai" },
  { id:"cursor", name:"Cursor", vendor:"Cursor Inc", category:"AI编程",
    free:"免费版有限/订阅$20/月", strengths:["AI原生编辑器","Tab补全","Agent模式"],
    tags:["编程","编辑器","中大型项目"], cost:"medium", access:"proxy",
    url:"https://cursor.sh" },
  { id:"github-copilot", name:"GitHub Copilot", vendor:"Microsoft", category:"AI编程",
    free:"免费版有限/订阅$10/月", strengths:["最大用户基数","多IDE","GitHub生态"],
    tags:["编程","通用","PR"], cost:"cheap", access:"direct",
    url:"https://github.com/features/copilot" },
  { id:"windsurf", name:"Windsurf", vendor:"Codeium", category:"AI编程",
    free:"免费版有限", strengths:["Cascade模式","多文件上下文感知"],
    tags:["编程","多文件编辑"], cost:"free", access:"proxy",
    url:"https://windsurf.com" },
  { id:"cline", name:"Cline", vendor:"开源社区", category:"AI编程",
    free:"开源免费", strengths:["VS Code插件","接入任意API","成本控制"],
    tags:["编程","自定义模型","开源"], cost:"free", access:"direct",
    url:"https://cline.bot" },
```

- [ ] **Step 4: 追加 AI 办公 / PPT 类平台**

```javascript
  // === AI 办公 / PPT ===
  { id:"tongyi-ppt", name:"通义千问 PPT", vendor:"阿里", category:"PPT生成",
    free:"免费下载源文件", strengths:["一句话生成","模板简约欧美风"],
    tags:["PPT","快速生成"], cost:"free", access:"direct",
    url:"https://tongyi.aliyun.com" },
  { id:"zhipu-ppt", name:"智谱清言 PPT", vendor:"智谱AI", category:"PPT生成",
    free:"免费下载", strengths:["公众号链接→PPT","文件→PPT","内容填充质量高"],
    tags:["PPT","文章转PPT"], cost:"free", access:"direct",
    url:"https://chatglm.cn" },
  { id:"coze-ppt", name:"扣子空间 PPT", vendor:"字节跳动", category:"PPT生成",
    free:"免费下载", strengths:["设计+代码双模式","支持10个附件"],
    tags:["PPT","多源材料"], cost:"free", access:"direct",
    url:"https://www.coze.cn" },
  { id:"kimi-ppt", name:"Kimi PPT 助手", vendor:"月之暗面", category:"PPT生成",
    free:"免费下载", strengths:["30秒大纲","1分钟PPT","100+模板"],
    tags:["PPT","快速生成"], cost:"free", access:"direct",
    url:"https://kimi.moonshot.cn" },
  { id:"iflytek-zhiwen", name:"讯飞智文", vendor:"科大讯飞", category:"PPT生成",
    free:"免费生成（下载付费）", strengths:["生成速度快","排版配图完成度高"],
    tags:["PPT","初稿"], cost:"cheap", access:"direct",
    url:"https://zhiwen.xfyun.cn" },
  { id:"gamma", name:"Gamma.ai", vendor:"海外", category:"PPT生成",
    free:"400 AI credits免费", strengths:["AI原生PPT","设计感强","可导出PPTX"],
    tags:["PPT","设计感","西式"], cost:"free", access:"vpn",
    url:"https://gamma.app" },
  { id:"quark-ppt", name:"夸克 PPT", vendor:"阿里", category:"PPT生成",
    free:"10次免费下载", strengths:["与夸克搜索/文档联动"],
    tags:["PPT","综合办公"], cost:"free", access:"direct",
    url:"https://quark.cn" },
  { id:"wps-ai", name:"WPS AI", vendor:"金山", category:"PPT生成",
    free:"有限免费体验", strengths:["WPS深度集成","中文模板丰富"],
    tags:["PPT","WPS"], cost:"free", access:"direct",
    url:"https://www.wps.cn" },
  { id:"islide-ai", name:"iSlide AI", vendor:"iSlide", category:"PPT生成",
    free:"有限免费", strengths:["PPT插件","海量模板"],
    tags:["PPT","PowerPoint"], cost:"free", access:"direct",
    url:"https://www.islide.cc" },
  { id:"canva-ai", name:"Canva AI", vendor:"海外", category:"PPT生成",
    free:"有限免费", strengths:["模板极丰富","中文支持好"],
    tags:["PPT","设计","平面设计"], cost:"free", access:"direct",
    url:"https://www.canva.cn" },
  // 文档处理
  { id:"kimi-doc", name:"Kimi 长文档", vendor:"月之暗面", category:"文档处理",
    free:"免费", strengths:["20万字+长文档解析","论文框架","提取参考文献"],
    tags:["文档","论文","阅读"], cost:"free", access:"direct",
    url:"https://kimi.moonshot.cn" },
  { id:"tongyi-doc", name:"通义千问 文档", vendor:"阿里云", category:"文档处理",
    free:"免费", strengths:["千万字超长文档"],
    tags:["文档","超长文档"], cost:"free", access:"direct",
    url:"https://tongyi.aliyun.com" },
  { id:"yuanbao-doc", name:"腾讯元宝 文档", vendor:"腾讯", category:"文档处理",
    free:"免费", strengths:["多文档对比","一键转PPT","微信内容整合"],
    tags:["文档","对比","微信"], cost:"free", access:"direct",
    url:"https://yuanbao.tencent.com" },
```

- [ ] **Step 5: 追加 AI 写作 / 润色类平台**

```javascript
  // === AI 写作 / 润色 ===
  { id:"volcano-writing", name:"火山写作", vendor:"字节跳动", category:"AI写作",
    free:"完全免费", strengths:["纠错润色","主题生成","联网追踪","Chrome插件"],
    tags:["写作","职场","文案"], cost:"free", access:"direct",
    url:"https://www.volcano-write.com" },
  { id:"metaso-xiezuo", name:"秘塔写作猫", vendor:"秘塔科技", category:"AI写作",
    free:"5000字/日", strengths:["智能续写","语法纠错95%+","20+文体","降重"],
    tags:["写作","润色","论文","降重"], cost:"free", access:"direct",
    url:"https://xiezuocat.com" },
  { id:"biling-ai", name:"笔灵AI", vendor:"笔灵", category:"AI写作",
    free:"免费有限（高级¥129/月）", strengths:["710学科","6000-40000字长文","降AI痕迹"],
    tags:["写作","学术","长文","降重"], cost:"medium", access:"direct",
    url:"https://www.bilingai.com" },
  { id:"qianbi-ai", name:"千笔AI", vendor:"千笔", category:"AI写作",
    free:"免费大纲", strengths:["10-30分钟出论文初稿","图表/公式/代码","40篇真实参考文献"],
    tags:["写作","论文","学术"], cost:"cheap", access:"direct",
    url:"https://www.qianbi.ai" },
  { id:"effidit", name:"Effidit", vendor:"腾讯", category:"AI写作",
    free:"免费", strengths:["智能补全","学术润色"],
    tags:["写作","学术","英文"], cost:"free", access:"direct",
    url:"https://effidit.qq.com" },
  { id:"deepl-write", name:"DeepL Write", vendor:"DeepL", category:"AI写作",
    free:"有限免费", strengths:["多语言润色","英语写作强"],
    tags:["写作","英文","润色"], cost:"free", access:"vpn",
    url:"https://www.deepl.com/write" },
```

- [ ] **Step 6: 追加工作流 / Bot + 图像 / 设计 + 视频 + 音视频类平台**

```javascript
  // === AI 工作流 / Bot 搭建 ===
  { id:"coze", name:"扣子 Coze", vendor:"字节跳动", category:"工作流Bot",
    free:"日3000次请求", strengths:["多模型聚合","插件丰富","多渠道发布"],
    tags:["Bot","自动化","工作流"], cost:"free", access:"direct",
    url:"https://www.coze.cn" },
  { id:"dify", name:"Dify", vendor:"开源社区", category:"工作流Bot",
    free:"开源免费+云端免费版", strengths:["开源可私有部署","RAG Pipeline","可视化工作流"],
    tags:["Bot","私有化","RAG","工作流"], cost:"free", access:"direct",
    url:"https://dify.ai" },
  { id:"bailian", name:"百炼", vendor:"阿里云", category:"工作流Bot",
    free:"免费额度", strengths:["阿里云AI Agent平台","企业级"],
    tags:["Agent","阿里云","企业"], cost:"free", access:"direct",
    url:"https://bailian.aliyun.com" },
  { id:"wenxin-agent", name:"文心智能体", vendor:"百度", category:"工作流Bot",
    free:"免费", strengths:["百度生态Agent"],
    tags:["Agent","百度"], cost:"free", access:"direct",
    url:"https://agents.baidu.com" },
  { id:"yuanqi", name:"腾讯元器", vendor:"腾讯", category:"工作流Bot",
    free:"免费", strengths:["微信/企微整合Agent"],
    tags:["Agent","微信","企微"], cost:"free", access:"direct",
    url:"https://yuanqi.tencent.com" },

  // === AI 图像 / 设计 ===
  { id:"jimeng", name:"即梦AI", vendor:"字节跳动", category:"AI图像",
    free:"日送66积分", strengths:["中文文字生成最好","Seedream3.0","剪映生态","月活5400万"],
    tags:["生图","中文海报","封面","短视频配图"], cost:"free", access:"direct",
    url:"https://jimeng.jianying.com" },
  { id:"doubao-draw", name:"豆包绘图", vendor:"字节跳动", category:"AI图像",
    free:"无限免费", strengths:["免费无限制","入门友好"],
    tags:["生图","入门"], cost:"free", access:"direct",
    url:"https://www.doubao.com" },
  { id:"tongyi-wanxiang", name:"通义万相", vendor:"阿里云", category:"AI图像",
    free:"新用户免费额度", strengths:["国风强","中文提示词精准","WAN模型开源"],
    tags:["生图","国风","古风"], cost:"free", access:"direct",
    url:"https://tongyi.aliyun.com/wanxiang" },
  { id:"wxyg", name:"文心一格", vendor:"百度", category:"AI图像",
    free:"完全免费", strengths:["国风/二次元风格丰富"],
    tags:["生图","国风","二次元"], cost:"free", access:"direct",
    url:"https://yige.baidu.com" },
  { id:"liblibai", name:"LiblibAI", vendor:"奇点星宇", category:"AI图像",
    free:"有限免费", strengths:["国内最大AI图像模型社区","10万+原创模型","基于SD"],
    tags:["生图","SD","模型社区","专业"], cost:"free", access:"direct",
    url:"https://www.liblib.art" },
  { id:"kling-img", name:"可灵AI 图片", vendor:"快手", category:"AI图像",
    free:"月赠灵感值", strengths:["DiT架构","1080p","与视频联动"],
    tags:["生图","高清","视频联动"], cost:"free", access:"direct",
    url:"https://kling.kuaishou.com" },
  { id:"midjourney", name:"Midjourney", vendor:"海外", category:"AI图像",
    free:"付费 $10+/月", strengths:["图像质量天花板"],
    tags:["生图","专业","高品质"], cost:"high", access:"vpn",
    url:"https://www.midjourney.com" },

  // === AI 视频生成 ===
  { id:"kling", name:"可灵AI", vendor:"快手", category:"AI视频",
    free:"月赠灵感值", strengths:["DiT架构","2分钟1080p30fps","运动笔刷","全球4500万用户"],
    tags:["视频","长视频","高品质"], cost:"free", access:"direct",
    url:"https://kling.kuaishou.com" },
  { id:"jimeng-video", name:"即梦AI 视频", vendor:"字节跳动", category:"AI视频",
    free:"日送66积分", strengths:["文生视频/图生视频","运镜控制","剪映生态"],
    tags:["视频","短视频","抖音"], cost:"free", access:"direct",
    url:"https://jimeng.jianying.com" },
  { id:"vidu", name:"Vidu", vendor:"清华&生数科技", category:"AI视频",
    free:"有限免费", strengths:["类Sora架构","16秒1080p","中国文化理解好"],
    tags:["视频","创意"], cost:"free", access:"direct",
    url:"https://www.vidu.com" },
  { id:"pixverse", name:"PixVerse", vendor:"爱诗科技", category:"AI视频",
    free:"免费额度高", strengths:["早于Sora发布","动漫风格出色","APP月活2300万"],
    tags:["视频","动漫","二次元"], cost:"free", access:"direct",
    url:"https://www.pixverse.ai" },
  { id:"jianying-ai", name:"剪映 AI", vendor:"字节跳动", category:"AI视频",
    free:"免费", strengths:["智能字幕","AI剪辑","即梦联动","生成→剪辑→发布全链路"],
    tags:["视频","剪辑","字幕","全流程"], cost:"free", access:"direct",
    url:"https://www.jianying.com" },

  // === AI 音视频 / 转录 ===
  { id:"jianying-subtitle", name:"剪映 字幕", vendor:"字节跳动", category:"音视频转录",
    free:"完全免费无限时", strengths:["智能字幕","实时转写<1秒","中文准确率顶级"],
    tags:["字幕","转写","剪辑"], cost:"free", access:"direct",
    url:"https://www.jianying.com" },
  { id:"wangyi-jianwai", name:"网易见外", vendor:"网易", category:"音视频转录",
    free:"日约2小时", strengths:["中文字幕98.2%准确率","粤语/四川话","字幕硬烧"],
    tags:["字幕","翻译","方言"], cost:"free", access:"direct",
    url:"https://jianwai.netease.com" },
  { id:"iflyrec", name:"讯飞听见", vendor:"科大讯飞", category:"音视频转录",
    free:"日约1小时（App）", strengths:["中文准确率顶尖","少数民族语言","方言"],
    tags:["转写","高精度","方言"], cost:"cheap", access:"direct",
    url:"https://www.iflyrec.com" },
  { id:"feishu-miaoji", name:"飞书妙记", vendor:"字节跳动", category:"音视频转录",
    free:"免费", strengths:["会议录音→纪要","跨平台"],
    tags:["会议","记录"], cost:"free", access:"direct",
    url:"https://www.feishu.cn" },
  { id:"whisper", name:"Whisper 开源", vendor:"OpenAI", category:"音视频转录",
    free:"开源免费无限次", strengths:["多语言高精度","可离线部署"],
    tags:["转写","开源","隐私","多语言"], cost:"free", access:"direct",
    url:"https://github.com/openai/whisper" },
  { id:"funclip", name:"FunClip", vendor:"阿里", category:"音视频转录",
    free:"免费", strengths:["语义优化","关键词片段提取","基于大模型"],
    tags:["剪辑","会议","视频"], cost:"free", access:"direct",
    url:"https://github.com/alibaba-damo-academy/FunClip" },
];
</script>
```

---

### Task 3: 场景数据层（25 个场景）

**Files:**
- Modify: `index.html` → 在 PLATFORMS 之后写入 SCENARIOS 数组

- [ ] **Step 1: 写入 SCENARIOS 数据（编程类场景）**

在 `</script>` 标签之前（PLATFORMS 数据之后）追加：

```javascript
// ========== SCENARIOS ==========
const SCENARIOS = [
  // === 编程类 ===
  {
    id:"slam-paper", scenario:"SLAM算法复现",
    description:"复现一篇机器人/SLAM论文的算法，需要理解理论、搜代码、调试、写脚本",
    tags:["编程","算法","机器人","论文","C++","Python"],
    workflow:[
      { step:"理解算法理论", toolId:"deepseek-web", reason:"免费·1M上下文读论文·推理顶尖" },
      { step:"搜索论文/开源实现", toolId:"metaso", reason:"免费·中文搜索最强·引用来源" },
      { step:"代码阅读与调试", toolId:"claude-code", reason:"最强Agent·代码库导航·迭代重构" },
      { step:"写实验脚本与可视化", toolId:"deepseek-web", reason:"免费·代码能力强·数学推理好" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["tongyi-lingma","codebuddy","cline"] }
  },
  {
    id:"wechat-miniprogram", scenario:"微信小程序开发",
    description:"从零开发一个微信小程序，涉及前端/后端/云开发/调试",
    tags:["编程","小程序","微信","前端","后端"],
    workflow:[
      { step:"需求分析与UI设计", toolId:"trae", reason:"免费·Builder模式自动拆解需求·多模态" },
      { step:"编写小程序前端代码", toolId:"codebuddy", reason:"永久免费·微信生态100%覆盖·20+文件工程级" },
      { step:"后端接口开发", toolId:"tongyi-lingma", reason:"个人免费·200+语言·阿里云生态" },
      { step:"代码审查与调试", toolId:"claude-code", reason:"付费·最强Agent·代码库级审查" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","tongyi-lingma"], "trae":["codebuddy"] }
  },
  {
    id:"daily-dev", scenario:"日常全栈开发",
    description:"日常的全栈开发工作，涉及前后端、数据库、API调试",
    tags:["编程","全栈","前端","后端","API"],
    workflow:[
      { step:"IDE智能补全与生成", toolId:"tongyi-lingma", reason:"个人永久免费·200+语言·响应快" },
      { step:"复杂逻辑与重构", toolId:"claude-code", reason:"付费·最强Agent·多文件重构能力" },
      { step:"搜索技术文档/方案", toolId:"metaso", reason:"免费·中文搜索最强" },
      { step:"写单元测试与文档", toolId:"deepseek-web", reason:"免费·代码能力强·推理好" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","cursor"], "tongyi-lingma":["codebuddy","comate"] }
  },
  {
    id:"open-source-study", scenario:"开源项目学习与贡献",
    description:"阅读大型开源项目源码，理解架构，提交PR",
    tags:["编程","开源","阅读","PR","架构"],
    workflow:[
      { step:"项目架构理解", toolId:"deepseek-web", reason:"免费·1M上下文·读大量代码" },
      { step:"代码搜索与导航", toolId:"claude-code", reason:"付费·代码库级导航·Agent操作" },
      { step:"文档与Issue翻译", toolId:"kimi", reason:"免费·超长上下文·论文/文档处理" },
      { step:"编写PR描述与注释", toolId:"deepseek-web", reason:"免费·中文写作好" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","cursor","github-copilot"] }
  },
  {
    id:"cli-tool-dev", scenario:"CLI工具/脚本开发",
    description:"开发命令行工具、自动化脚本、数据处理",
    tags:["编程","CLI","脚本","自动化","Python","Shell"],
    workflow:[
      { step:"终端代码生成", toolId:"iflow-cli", reason:"免费·终端AI助手·多模型支持" },
      { step:"复杂逻辑实现", toolId:"deepseek-web", reason:"免费·代码能力强·推理顶尖" },
      { step:"搜索类似工具实现", toolId:"metaso", reason:"免费·中文搜索最强" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"frontend-design-to-code", scenario:"设计稿转前端页面",
    description:"将Figma/PSD设计稿转为高质量前端代码",
    tags:["编程","前端","设计稿","Figma","HTML","CSS"],
    workflow:[
      { step:"设计稿→代码初步转换", toolId:"comate", reason:"试用·Figma设计稿→代码·中文提示词精度92%" },
      { step:"前端页面精细化调整", toolId:"trae", reason:"免费·AI原生IDE·多模态·前端快速开发" },
      { step:"交互逻辑实现", toolId:"claude-code", reason:"付费·最强Agent·复杂交互逻辑" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","cursor"], "comate":["trae"] }
  },
```

- [ ] **Step 2: 追加文档/学术类场景**

```javascript
  // === 文档/学术类 ===
  {
    id:"paper-writing", scenario:"学术论文写作",
    description:"从选题到投稿的完整论文写作流程：文献综述、大纲、正文、参考文献、降重",
    tags:["论文","写作","学术","降重","文献"],
    workflow:[
      { step:"文献搜集与综述", toolId:"metaso", reason:"免费·中文搜索最强·结构化引用来源" },
      { step:"论文大纲与初稿", toolId:"qianbi-ai", reason:"付费·10-30分钟出初稿·40篇真实参考文献" },
      { step:"正文撰写与润色", toolId:"biling-ai", reason:"付费·710学科·6000-40000字长文·降AI痕迹" },
      { step:"语法校对与降重", toolId:"metaso-xiezuo", reason:"免费5000字/日·语法纠错95%+·降重" },
      { step:"英文摘要润色", toolId:"deepl-write", reason:"有限免费·英文写作润色强" },
    ],
    cost:"¥0-50/月",
    alternatives:{ "biling-ai":["volcano-writing","deepseek-web"], "qianbi-ai":["kimi"] }
  },
  {
    id:"report-ppt", scenario:"行业报告+PPT制作",
    description:"调研某个行业/话题，产出分析报告并制作为演示PPT",
    tags:["报告","PPT","调研","演示","写作"],
    workflow:[
      { step:"行业信息搜集", toolId:"metaso", reason:"免费·中文搜索最强·结构化答案" },
      { step:"深度分析与报告撰写", toolId:"deepseek-web", reason:"免费·推理顶尖·1M上下文·写作好" },
      { step:"报告→PPT转换", toolId:"zhipu-ppt", reason:"免费下载·文件→PPT·内容填充质量高" },
      { step:"PPT美化排版（可选）", toolId:"gamma", reason:"400credits免费·AI原生PPT·设计感强·需VPN" },
    ],
    cost:"免费",
    alternatives:{ "zhipu-ppt":["tongyi-ppt","kimi-ppt"], "gamma":["canva-ai"] }
  },
  {
    id:"rapid-ppt", scenario:"快速生成演示PPT",
    description:"明天就要汇报，需要快速出一版能用的PPT",
    tags:["PPT","演示","快速","汇报"],
    workflow:[
      { step:"一句话生成PPT大纲", toolId:"kimi-ppt", reason:"免费·30秒大纲·1分钟PPT·100+模板" },
      { step:"下载与微调", toolId:"tongyi-ppt", reason:"免费下载源文件·模板简约" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"long-doc-analysis", scenario:"超长文档/合同分析",
    description:"分析几十万字的PDF文档、合同条款、法律文件",
    tags:["文档","合同","法律","阅读","分析"],
    workflow:[
      { step:"文档上传与解析", toolId:"tongyi-doc", reason:"免费·千万字超长文档·阿里生态" },
      { step:"关键条款提取与分析", toolId:"kimi-doc", reason:"免费·20万字+·论文框架·参考文献提取" },
      { step:"法律术语解释", toolId:"deepseek-web", reason:"免费·推理顶尖·中文好" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"knowledge-base", scenario:"团队知识库搭建",
    description:"整理团队文档、建立可共享的知识管理体系",
    tags:["知识管理","文档","团队","共享"],
    workflow:[
      { step:"文档批量导入分类", toolId:"ima-kb", reason:"免费·文档整理分类·DeepSeek驱动" },
      { step:"知识检索与问答", toolId:"deepseek-web", reason:"免费·1M上下文·推理强" },
      { step:"共享知识库管理", toolId:"ima-kb", reason:"免费·共享知识库·团队协作" },
    ],
    cost:"免费",
    alternatives:{}
  },
```

- [ ] **Step 3: 追加设计/视频/搜索/综合类场景**

```javascript
  // === 设计/创意类 ===
  {
    id:"poster-design", scenario:"中文海报/封面设计",
    description:"设计中文营销海报、公众号封面、活动banner",
    tags:["设计","海报","封面","中文","营销"],
    workflow:[
      { step:"AI生成海报", toolId:"jimeng", reason:"日送66积分·中文文字生成最好·Seedream3.0" },
      { step:"免费补充生成", toolId:"doubao-draw", reason:"无限免费·入门友好·多模态" },
      { step:"排版设计（如需）", toolId:"canva-ai", reason:"有限免费·模板极丰富·中文支持好" },
    ],
    cost:"免费",
    alternatives:{ "jimeng":["tongyi-wanxiang","wxyg"] }
  },
  {
    id:"guofeng-art", scenario:"国风/古风艺术创作",
    description:"生成国风插画、古风场景、中国传统文化视觉内容",
    tags:["设计","国风","古风","插画","艺术"],
    workflow:[
      { step:"国风图像生成", toolId:"tongyi-wanxiang", reason:"新用户免费·国风强·中文提示词精准" },
      { step:"二次元风格补充", toolId:"wxyg", reason:"完全免费·二次元风格丰富" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"professional-image", scenario:"专业级商业图像",
    description:"需要顶级质量的商业摄影级图像用于品牌/广告",
    tags:["设计","商业","摄影","品牌","高品质"],
    workflow:[
      { step:"概念草图与参考", toolId:"jimeng", reason:"免费额度·快速出参考图" },
      { step:"精修级出图", toolId:"midjourney", reason:"付费$10+/月·图像质量天花板·需VPN" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "midjourney":["liblibai","tongyi-wanxiang"] }
  },
  {
    id:"short-video", scenario:"短视频全流程制作",
    description:"从创意到发布的短视频制作：脚本、配音、画面、字幕、剪辑",
    tags:["视频","短视频","抖音","剪辑","字幕"],
    workflow:[
      { step:"视频脚本撰写", toolId:"deepseek-web", reason:"免费·中文写作好·创意强" },
      { step:"AI视频画面生成", toolId:"jimeng-video", reason:"日送66积分·运镜控制·剪映生态" },
      { step:"智能字幕+剪辑", toolId:"jianying-ai", reason:"免费·智能字幕·AI剪辑·全链路" },
    ],
    cost:"免费",
    alternatives:{ "jimeng-video":["kling"] }
  },
  {
    id:"highquality-video", scenario:"高品质长视频制作",
    description:"制作2分钟以上高品质视频，需要专业运镜和画面质量",
    tags:["视频","长视频","高品质","专业"],
    workflow:[
      { step:"剧本与分镜", toolId:"deepseek-web", reason:"免费·1M上下文·长篇写作" },
      { step:"高品质视频生成", toolId:"kling", reason:"月赠灵感值·2分钟1080p30fps·运动笔刷" },
      { step:"专业剪辑与调色", toolId:"jianying-ai", reason:"免费·AI剪辑·即梦联动" },
    ],
    cost:"免费",
    alternatives:{ "kling":["vidu","pixverse"] }
  },
  {
    id:"anime-video", scenario:"动漫/二次元视频",
    description:"制作动漫风格短视频、二次元角色动画",
    tags:["视频","动漫","二次元","动画"],
    workflow:[
      { step:"角色/场景概念设定", toolId:"wxyg", reason:"完全免费·二次元风格丰富" },
      { step:"动漫视频生成", toolId:"pixverse", reason:"免费额度高·动漫风格出色·APP月活2300万" },
      { step:"字幕与后期", toolId:"jianying-ai", reason:"免费·智能字幕" },
    ],
    cost:"免费",
    alternatives:{}
  },

  // === 搜索/研究类 ===
  {
    id:"industry-research", scenario:"行业深度调研",
    description:"深入调研某个行业：市场规模、竞争格局、趋势分析",
    tags:["搜索","调研","行业","分析","报告"],
    workflow:[
      { step:"多渠道信息搜集", toolId:"metaso", reason:"免费·中文搜索最强·结构化答案+引用来源" },
      { step:"微信/知乎独家内容", toolId:"yuanbao-search", reason:"免费·独家搜索微信公众号/视频号/知乎" },
      { step:"数据整理与分析", toolId:"deepseek-web", reason:"免费·推理顶尖·数据提取分析" },
      { step:"报告撰写", toolId:"volcano-writing", reason:"免费·主题生成·联网追踪" },
    ],
    cost:"免费",
    alternatives:{ "metaso":["quark-search","tiangong-ai"] }
  },
  {
    id:"english-research", scenario:"英文学术文献研究",
    description:"查找和分析英文论文、国际前沿研究",
    tags:["搜索","英文","学术","论文","国际"],
    workflow:[
      { step:"英文论文搜索", toolId:"perplexity", reason:"有限免费·英文搜索强·带引用·需VPN" },
      { step:"论文精读与翻译", toolId:"kimi-doc", reason:"免费·20万字+·论文框架提取" },
      { step:"关键发现总结", toolId:"deepseek-web", reason:"免费·推理顶尖·中英双语好" },
    ],
    cost:"免费",
    alternatives:{ "perplexity":["metaso"] }
  },

  // === 工作流/自动化类 ===
  {
    id:"build-ai-bot", scenario:"搭建AI客服/问答Bot",
    description:"搭建一个面向用户的AI客服或FAQ问答机器人",
    tags:["Bot","客服","自动化","工作流"],
    workflow:[
      { step:"Bot逻辑设计", toolId:"deepseek-web", reason:"免费·推理好·设计对话流程" },
      { step:"Bot搭建与发布", toolId:"coze", reason:"日3000次请求·插件丰富·多渠道发布" },
      { step:"知识库构建（RAG）", toolId:"dify", reason:"开源免费·RAG Pipeline·可视化工作流" },
    ],
    cost:"免费",
    alternatives:{ "coze":["yuanqi","wenxin-agent"] }
  },
  {
    id:"private-rag", scenario:"企业私有化知识库问答",
    description:"在企业内网搭建私有化的文档知识库问答系统",
    tags:["Bot","私有化","RAG","企业","知识库"],
    workflow:[
      { step:"知识库架构设计", toolId:"deepseek-web", reason:"免费·推理设计" },
      { step:"RAG Pipeline搭建", toolId:"dify", reason:"开源免费·可私有部署·RAG Pipeline·可视化" },
      { step:"模型接入（本地/API）", toolId:"codegeex", reason:"开源免费·本地部署·内存低至2GB" },
    ],
    cost:"免费（自部署）",
    alternatives:{}
  },

  // === 音视频/会议类 ===
  {
    id:"meeting-minutes", scenario:"会议记录与纪要整理",
    description:"会议录音自动转文字、生成纪要、提取待办事项",
    tags:["会议","记录","转写","纪要"],
    workflow:[
      { step:"会议录音转文字", toolId:"feishu-miaoji", reason:"免费·会议录音→纪要·跨平台" },
      { step:"高精度转写（如需）", toolId:"iflyrec", reason:"日约1小时·中文准确率顶尖·方言" },
      { step:"纪要提炼与待办", toolId:"deepseek-web", reason:"免费·总结能力强" },
    ],
    cost:"免费",
    alternatives:{ "feishu-miaoji":["jianying-subtitle"] }
  },
  {
    id:"video-subtitle", scenario:"视频字幕制作",
    description:"为视频添加精准字幕，支持多语言翻译字幕",
    tags:["字幕","视频","翻译","多语言"],
    workflow:[
      { step:"智能字幕生成", toolId:"jianying-subtitle", reason:"完全免费无限时·实时转写<1秒" },
      { step:"多语言翻译字幕", toolId:"wangyi-jianwai", reason:"日约2小时·98.2%准确率·支持方言" },
      { step:"离线/隐私字幕（如需）", toolId:"whisper", reason:"开源免费·多语言·可离线部署" },
    ],
    cost:"免费",
    alternatives:{}
  },

  // === 综合/混合类 ===
  {
    id:"startup-mvp", scenario:"创业MVP快速验证",
    description:"从零验证一个创业想法：市场调研→原型设计→MVP开发→宣传物料",
    tags:["创业","MVP","全栈","设计","调研"],
    workflow:[
      { step:"市场调研与竞品分析", toolId:"metaso", reason:"免费·中文搜索最强·结构化引用" },
      { step:"产品原型与UI设计", toolId:"trae", reason:"免费·AI原生IDE·多模态·前端快速" },
      { step:"MVP全栈开发", toolId:"claude-code", reason:"付费·最强Agent·迭代开发·代码库管理" },
      { step:"宣传海报/视频", toolId:"jimeng", reason:"免费额度·中文海报最好·短视频配图" },
      { step:"文档与PRD撰写", toolId:"deepseek-web", reason:"免费·写作好·逻辑强" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","cursor"], "jimeng":["tongyi-wanxiang"] }
  },
  {
    id:"student-comprehensive", scenario:"学生综合学习工具包",
    description:"大学生的完整AI学习辅助：查资料、写论文、做PPT、学编程",
    tags:["学习","论文","PPT","编程","学生"],
    workflow:[
      { step:"查文献与知识获取", toolId:"metaso", reason:"免费·中文搜索最强" },
      { step:"论文写作与降重", toolId:"metaso-xiezuo", reason:"免费5000字/日·语法纠错·降重" },
      { step:"编程学习与作业", toolId:"deepseek-web", reason:"免费·代码能力强·推理好" },
      { step:"PPT/汇报制作", toolId:"kimi-ppt", reason:"免费·快速生成" },
      { step:"长文档/教材阅读", toolId:"kimi-doc", reason:"免费·20万字+·论文框架提取" },
    ],
    cost:"免费",
    alternatives:{}
  },
];
```

---

### Task 4: 问卷规则引擎

**Files:**
- Modify: `index.html` → 在 SCENARIOS 之后写入 QUESTIONNAIRE 和 QUESTION_RULES

- [ ] **Step 1: 写入问卷结构与规则引擎**

```javascript
// ========== QUESTIONNAIRE ==========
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
    options:[
      { id:"basic", label:"够用就行，快最重要",        icon:"👍" },
      { id:"good",  label:"中等偏上，别太差就行",      icon:"✅" },
      { id:"best",  label:"要到最好，经得起检验",      icon:"🏆" },
    ]
  }
];

// ========== QUESTIONNAIRE RULES ENGINE ==========
// 规则：{ task, budget?, quality? } → [scenarioId, ...]
// 未命中 → 按 task 降级查找默认场景集合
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
```

---

### Task 5: 搜索匹配引擎

**Files:**
- Modify: `index.html` → 在问卷引擎之后写入搜索引擎

- [ ] **Step 1: 写入搜索匹配引擎**

```javascript
// ========== SEARCH ENGINE ==========
function searchEngine(keyword) {
  const kw = keyword.trim().toLowerCase();
  if (!kw) return { type:"empty" };

  // ① 精确匹配 scenario 名称
  const exactMatch = SCENARIOS.filter(s =>
    s.scenario.toLowerCase().includes(kw) ||
    s.tags.some(t => t.toLowerCase() === kw)
  );
  if (exactMatch.length === 1) {
    return { type:"exact", scenarios:exactMatch };
  }
  if (exactMatch.length > 1) {
    return { type:"scenario-list", scenarios:exactMatch };
  }

  // ② 模糊匹配 tags + strengths（场景优先）
  const tagMatches = SCENARIOS.filter(s =>
    s.tags.some(t => t.toLowerCase().includes(kw)) ||
    s.description.toLowerCase().includes(kw)
  );
  if (tagMatches.length > 0) {
    return { type:"scenario-list", scenarios:tagMatches, fuzzy:true };
  }

  // ③ 匹配平台 name/vendor/tags
  const platformMatches = PLATFORMS.filter(p =>
    p.name.toLowerCase().includes(kw) ||
    p.vendor.toLowerCase().includes(kw) ||
    p.tags.some(t => t.toLowerCase().includes(kw)) ||
    p.category.toLowerCase().includes(kw)
  );
  if (platformMatches.length > 0) {
    return { type:"platform-list", platforms:platformMatches.slice(0, 10) };
  }

  // ④ 兜底
  return { type:"no-match" };
}

// 生成"你可能也会用"的平台推荐（基于场景标签推荐补充平台）
function getAlsoUseful(scenario) {
  const existingIds = new Set(scenario.workflow.map(w => w.toolId));
  const related = PLATFORMS.filter(p =>
    !existingIds.has(p.id) &&
    p.tags.some(t => scenario.tags.includes(t))
  );
  return related.slice(0, 8);
}
```

---

### Task 6: UI 渲染 — 首页

**Files:**
- Modify: `index.html` → 在引擎之后写入 UI 层代码

- [ ] **Step 1: 写入首页渲染与事件处理**

```javascript
// ========== UI LAYER ==========
let currentView = 'home';
let questionnaireStep = 0;
let questionnaireAnswers = {};

// ========== RENDER HOME ==========
function renderHome() {
  currentView = 'home';
  questionnaireStep = 0;
  questionnaireAnswers = {};

  const quickTagsHTML = [
    { label:"做报告PPT", kw:"PPT" },
    { label:"代码复现",  kw:"算法复现" },
    { label:"论文写作",  kw:"论文" },
    { label:"设计出图",  kw:"海报" },
    { label:"视频制作",  kw:"视频" },
    { label:"搜索研究",  kw:"调研" },
  ].map(t => `<span class="quick-tag" data-kw="${t.kw}">${t.label}</span>`).join('');

  app.innerHTML = `
    <div class="app-header">
      <h1>🤖 AI 搭档推荐助手</h1>
      <p>80+ 平台，找到最高性价比的 AI 搭配方案</p>
    </div>
    <div class="search-box">
      <input type="text" id="searchInput" placeholder="🔍 输入你的工作场景..." autocomplete="off">
    </div>
    <div class="quick-tags" id="quickTags">
      ${quickTagsHTML}
    </div>
    <div class="divider">或者</div>
    <div class="questionnaire-entry">
      <div class="card" id="startQuestionnaire">
        <span style="font-size:1.5rem">🧭</span>
        <div>
          <div style="font-weight:600">不知道选什么？</div>
          <div style="font-size:.8125rem;color:var(--gray-500)">3 步帮你精准匹配</div>
        </div>
      </div>
    </div>
  `;

  // Event: search
  document.getElementById('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSearch(e.target.value);
  });

  // Event: quick tags
  document.getElementById('quickTags').addEventListener('click', e => {
    const tag = e.target.closest('.quick-tag');
    if (tag) handleSearch(tag.dataset.kw);
  });

  // Event: questionnaire entry
  document.getElementById('startQuestionnaire').addEventListener('click', () => {
    renderQuestionnaire();
  });
}

// ========== HANDLE SEARCH ==========
function handleSearch(keyword) {
  const result = searchEngine(keyword);

  if (result.type === 'empty') return;

  if (result.type === 'exact') {
    renderResults(result.scenarios[0]);
  } else if (result.type === 'scenario-list') {
    renderScenarioList(result.scenarios, result.fuzzy ? '模糊匹配到以下场景：' : '找到以下场景：');
  } else if (result.type === 'platform-list') {
    renderPlatformList(result.platforms);
  } else if (result.type === 'no-match') {
    renderNoMatch(keyword);
  }
}
```

---

### Task 7: UI 渲染 — 场景列表 / 平台列表 / 无匹配兜底

**Files:**
- Modify: `index.html` → 在 handleSearch 之后追加

- [ ] **Step 1: 写入列表页与兜底页渲染**

```javascript
// ========== RENDER SCENARIO LIST ==========
function renderScenarioList(scenarios, title) {
  currentView = 'scenario-list';

  const items = scenarios.map(s => `
    <div class="scenario-item" data-id="${s.id}">
      <div>
        <div class="scenario-name">${s.scenario}</div>
        <div class="scenario-tags">${s.tags.slice(0,4).join(' · ')} · ${s.cost}</div>
      </div>
      <span style="color:var(--gray-300)">→</span>
    </div>
  `).join('');

  app.innerHTML = `
    <button class="back-link" id="backHome">← 返回首页</button>
    <div class="section-title">${title}（${scenarios.length} 个）</div>
    <div class="scenario-list" id="scenarioList">${items}</div>
  `;

  document.getElementById('backHome').addEventListener('click', renderHome);
  document.getElementById('scenarioList').addEventListener('click', e => {
    const item = e.target.closest('.scenario-item');
    if (item) {
      const scenario = SCENARIOS.find(s => s.id === item.dataset.id);
      if (scenario) renderResults(scenario);
    }
  });
}

// ========== RENDER PLATFORM LIST ==========
function renderPlatformList(platforms) {
  currentView = 'platform-list';

  const items = platforms.map(p => {
    const badgeClass = p.cost === 'free' ? 'badge-free' : (p.cost === 'high' ? 'badge-paid' : 'badge-paid');
    const badgeText = p.access === 'vpn' ? '🌐需VPN' : (p.cost === 'free' ? '🆓免费' : '💰付费');
    const badgeCls = p.access === 'vpn' ? 'badge-vpn' : badgeClass;
    return `
      <div class="card" style="cursor:default;margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div style="font-weight:600">${p.name}</div>
          <span class="badge ${badgeCls}">${badgeText}</span>
        </div>
        <div style="font-size:.8125rem;color:var(--gray-500);margin-top:4px">${p.vendor} · ${p.category}</div>
        <div style="font-size:.8125rem;margin-top:6px">${p.strengths.slice(0,4).join(' · ')}</div>
        <div style="font-size:.75rem;color:var(--gray-500);margin-top:4px">${p.free}</div>
      </div>
    `;
  }).join('');

  app.innerHTML = `
    <button class="back-link" id="backHome">← 返回首页</button>
    <div class="section-title">找到 ${platforms.length} 个相关平台</div>
    ${items}
    <div style="text-align:center;margin-top:20px;color:var(--gray-500);font-size:.875rem">
      没找到想要的？<a id="tryQuestionnaire" style="color:var(--blue);cursor:pointer">试试问卷模式 →</a>
    </div>
  `;

  document.getElementById('backHome').addEventListener('click', renderHome);
  document.getElementById('tryQuestionnaire')?.addEventListener('click', () => renderQuestionnaire());
}

// ========== RENDER NO MATCH ==========
function renderNoMatch(keyword) {
  currentView = 'no-match';
  app.innerHTML = `
    <button class="back-link" id="backHome">← 返回首页</button>
    <div class="empty-state">
      <div class="empty-icon">🔍</div>
      <p>没有找到与"${escapeHtml(keyword)}"相关的结果</p>
      <p style="font-size:.875rem">试试换个关键词，或使用问卷精准匹配</p>
      <button class="btn btn-primary" id="gotoQuestionnaire">🧭 3 步精准匹配</button>
    </div>
    <div class="section-title" style="margin-top:20px">你可能感兴趣的场景：</div>
    <div class="scenario-list" id="fallbackScenarios">
      ${SCENARIOS.slice(0, 5).map(s => `
        <div class="scenario-item" data-id="${s.id}">
          <div>
            <div class="scenario-name">${s.scenario}</div>
            <div class="scenario-tags">${s.tags.slice(0,4).join(' · ')}</div>
          </div>
          <span style="color:var(--gray-300)">→</span>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('backHome').addEventListener('click', renderHome);
  document.getElementById('gotoQuestionnaire')?.addEventListener('click', () => renderQuestionnaire());
  document.getElementById('fallbackScenarios')?.addEventListener('click', e => {
    const item = e.target.closest('.scenario-item');
    if (item) {
      const scenario = SCENARIOS.find(s => s.id === item.dataset.id);
      if (scenario) renderResults(scenario);
    }
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
```

---

### Task 8: UI 渲染 — 问卷

**Files:**
- Modify: `index.html` → 在列表渲染之后追加

- [ ] **Step 1: 写入问卷渲染逻辑**

```javascript
// ========== RENDER QUESTIONNAIRE ==========
function renderQuestionnaire() {
  currentView = 'questionnaire';
  questionnaireStep = 0;
  questionnaireAnswers = {};
  renderQuestionStep();
}

function renderQuestionStep() {
  const q = QUESTIONNAIRE[questionnaireStep];

  const dots = QUESTIONNAIRE.map((_, i) => {
    let cls = 'step-dot';
    if (i < questionnaireStep) cls += ' done';
    if (i === questionnaireStep) cls += ' active';
    return `<span class="${cls}"></span>`;
  }).join('');

  const options = q.options.map(opt => `
    <div class="card option-card" data-answer="${opt.id}">
      <span class="icon">${opt.icon}</span>
      <span class="label">${opt.label}</span>
    </div>
  `).join('');

  app.innerHTML = `
    <button class="back-link" id="backHome">← 返回首页</button>
    <div class="step-indicator">${dots}</div>
    <div class="questionnaire-title">${q.title}</div>
    <div class="options-grid" id="optionsGrid">${options}</div>
    <div style="text-align:center;margin-top:16px">
      <span style="font-size:.75rem;color:var(--gray-500)">步骤 ${questionnaireStep + 1} / ${QUESTIONNAIRE.length}</span>
    </div>
  `;

  document.getElementById('backHome').addEventListener('click', renderHome);
  document.getElementById('optionsGrid').addEventListener('click', e => {
    const card = e.target.closest('.option-card');
    if (!card) return;

    // Visual selection
    document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    const answer = card.dataset.answer;
    questionnaireAnswers[QUESTIONNAIRE[questionnaireStep].id] = answer;

    // Delay to show selection feedback then advance
    setTimeout(() => {
      if (questionnaireStep < QUESTIONNAIRE.length - 1) {
        questionnaireStep++;
        renderQuestionStep();
      } else {
        // Done — run engine
        const scenarios = runQuestionnaire(questionnaireAnswers);
        if (scenarios.length === 1) {
          renderResults(scenarios[0], true);
        } else {
          renderScenarioList(scenarios, '根据你的选择，推荐以下场景：');
        }
      }
    }, 200);
  });
}
```

---

### Task 9: UI 渲染 — 结果页

**Files:**
- Modify: `index.html` → 在问卷渲染之后追加

- [ ] **Step 1: 写入结果页渲染逻辑**

```javascript
// ========== RENDER RESULTS ==========
function renderResults(scenario, fromQuestionnaire) {
  currentView = 'results';

  const costBadgeClass = scenario.cost.includes('免费') ? 'badge-free' :
    scenario.cost.includes('200') ? 'badge-paid' : 'badge-paid';

  const workflowHTML = scenario.workflow.map((w, i) => {
    const tool = PLATFORMS.find(p => p.id === w.toolId);
    if (!tool) return '';
    const badgeCls = tool.access === 'vpn' ? 'badge-vpn' :
      tool.cost === 'free' ? 'badge-free' : 'badge-paid';
    const badgeTxt = tool.access === 'vpn' ? '🌐需VPN' :
      tool.cost === 'free' ? '🆓免费' : '💰付费';
    return `
      <div class="workflow-card" style="border-left-color:${tool.access==='vpn'?'var(--orange)':(tool.cost==='free'?'var(--green)':'var(--blue)')}">
        <div class="step-num">步骤 ${i+1}</div>
        <div class="step-desc">${w.step}</div>
        <div class="tool-name">
          <strong>${tool.name}</strong>
          <span class="badge ${badgeCls}">${badgeTxt}</span>
        </div>
        <div class="reason">💡 ${w.reason}</div>
      </div>
    `;
  }).join('');

  // Alternatives
  const altKeys = Object.keys(scenario.alternatives || {});
  const hasAlternatives = altKeys.length > 0;
  let altHTML = '';
  if (hasAlternatives) {
    altHTML = altKeys.map(toolId => {
      const original = PLATFORMS.find(p => p.id === toolId);
      const altIds = scenario.alternatives[toolId];
      const alts = altIds.map(aid => PLATFORMS.find(p => p.id === aid)).filter(Boolean);
      return alts.map(alt => `
        <div class="alt-item">
          <div>
            <span style="text-decoration:line-through;color:var(--gray-500);margin-right:8px">${original?.name||toolId}</span>
            <span>→</span>
            <strong style="margin-left:8px">${alt.name}</strong>
            <span class="badge ${alt.cost==='free'?'badge-free':'badge-paid'}">${alt.cost==='free'?'🆓免费':'💰付费'}</span>
          </div>
          <span style="font-size:.75rem;color:var(--gray-500)">${alt.strengths[0]}</span>
        </div>
      `).join('');
    }).join('');
  }

  // Also useful
  const alsoUseful = getAlsoUseful(scenario);
  const alsoHTML = alsoUseful.map(p => `
    <div class="also-card">
      <div class="tool-name">${p.name}</div>
      <div class="tool-desc">${p.strengths.slice(0,2).join(' · ')}</div>
      <span class="badge ${p.cost==='free'?'badge-free':(p.access==='vpn'?'badge-vpn':'badge-paid')}" style="margin-top:6px">
        ${p.access==='vpn'?'🌐需VPN':(p.cost==='free'?'🆓':p.cost==='high'?'💰💰':'💰')}
      </span>
    </div>
  `).join('');

  // Build copy text
  const copyText = `【AI 搭档推荐】${scenario.scenario} — ${scenario.cost}\n\n` +
    scenario.workflow.map((w,i) => {
      const tool = PLATFORMS.find(p => p.id === w.toolId);
      return `${i+1}. ${w.step}\n   平台：${tool?.name||w.toolId} (${tool?.url||''})\n   理由：${w.reason}`;
    }).join('\n\n');

  app.innerHTML = `
    <button class="back-link" id="backHome">← 返回首页</button>
    <div class="result-header">
      <h2>${fromQuestionnaire ? '🧭 ' : ''}${scenario.scenario}</h2>
      <div style="font-size:.8125rem;color:var(--gray-500);margin-top:4px">${scenario.description}</div>
      <span class="cost-badge">💰 预估成本：${scenario.cost}</span>
    </div>

    <div class="section-title">📋 推荐工作流</div>
    ${workflowHTML}

    <div class="btn-group">
      <button class="btn btn-primary" id="copyBtn">📋 复制方案</button>
      ${fromQuestionnaire ? `<button class="btn btn-outline" id="retryQuestionnaire">🔄 重新选择</button>` : ''}
    </div>

    ${hasAlternatives ? `
    <div class="alt-section">
      <div class="alt-toggle" id="altToggle">🔀 查看替代方案</div>
      <div class="alt-content" id="altContent">${altHTML}</div>
    </div>
    ` : ''}

    ${alsoUseful.length > 0 ? `
    <div class="also-useful">
      <h3>🔧 你可能也会用到的工具</h3>
      <div class="also-scroll">${alsoHTML}</div>
    </div>
    ` : ''}
  `;

  // Events
  document.getElementById('backHome').addEventListener('click', renderHome);
  document.getElementById('copyBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(copyText).then(() => {
      showToast('✅ 方案已复制到剪贴板');
    }).catch(() => {
      showToast('⚠️ 复制失败，请手动选择');
    });
  });
  document.getElementById('retryQuestionnaire')?.addEventListener('click', () => renderQuestionnaire());

  const altToggle = document.getElementById('altToggle');
  const altContent = document.getElementById('altContent');
  if (altToggle && altContent) {
    altToggle.addEventListener('click', () => {
      const isOpen = altContent.classList.toggle('open');
      altToggle.textContent = isOpen ? '🔀 收起替代方案' : '🔀 查看替代方案';
    });
  }
}
```

---

### Task 10: Toast + 初始化 + 最终打磨

**Files:**
- Modify: `index.html` → 完善初始化逻辑

- [ ] **Step 1: 写入 Toast 函数与 App 启动逻辑**

在 UI 层代码末尾追加：

```javascript
// ========== TOAST ==========
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

// ========== INIT ==========
renderHome();
```

- [ ] **Step 2: 浏览器打开 index.html 验证功能**

启动本地服务器：`npx live-server "d:/vibe coding/agent-select" --port=3000`

手动验证：
1. 首页显示搜索框 + 快捷标签 + 问卷入口
2. 点击快捷标签"做报告PPT" → 跳转场景列表
3. 点击场景 → 显示完整工作流结果
4. 点击"复制方案" → Toast 提示
5. 点击问卷入口 → 三步选择 → 出结果
6. 搜索"论文" → 匹配到论文写作场景
7. 搜索"不存在的关键词" → 显示兜底页
8. 移动端（Chrome DevTools 手机模拟） → 布局正常

---

### Task 11: 补充缺失场景映射（"daily-dev-free" / "open-source-study-free"）

**Files:**
- Modify: `index.html` → SCENARIOS 数组

- [ ] **Step 1: 在 SCENARIOS 中补充问卷规则引用的免费版场景**

问卷规则引用了 `daily-dev-free` 和 `open-source-study-free`，需要在 SCENARIOS 中补充。在 `cli-tool-dev` 场景之后插入：

```javascript
  {
    id:"daily-dev-free", scenario:"日常全栈开发（全免费方案）",
    description:"使用完全免费的工具完成日常全栈开发工作",
    tags:["编程","全栈","免费","前端","后端"],
    workflow:[
      { step:"IDE智能补全与生成", toolId:"tongyi-lingma", reason:"个人永久免费·200+语言·响应快" },
      { step:"终端命令与脚本", toolId:"iflow-cli", reason:"免费·终端AI助手·多模型" },
      { step:"搜索技术文档", toolId:"metaso", reason:"免费·中文搜索最强" },
      { step:"复杂代码实现", toolId:"deepseek-web", reason:"免费·代码能力强·推理好" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"open-source-study-free", scenario:"开源项目学习（全免费方案）",
    description:"使用免费工具阅读和学习大型开源项目",
    tags:["编程","开源","阅读","免费","架构"],
    workflow:[
      { step:"项目架构理解", toolId:"deepseek-web", reason:"免费·1M上下文·读大量代码" },
      { step:"代码搜索与理解", toolId:"tongyi-lingma", reason:"个人永久免费·200+语言" },
      { step:"文档翻译与解读", toolId:"kimi", reason:"免费·超长上下文·论文/文档处理" },
      { step:"笔记与总结", toolId:"deepseek-web", reason:"免费·中文写作好" },
    ],
    cost:"免费",
    alternatives:{}
  },
```
