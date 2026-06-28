# AI 搭档推荐助手 — 实现设计

> 日期：2026-06-28
> 状态：已确认，待实现
> 父文档：docs/specs/2026-06-27-ai-combo-tool-design.md

## 关键决策（头脑风暴产出）

| 决策点 | 选择 |
|--------|------|
| 数据覆盖 | 核心平台 80-90 个（全部11类），场景 20-25 个 |
| 问卷策略 | 规则引擎（10-15条规则），未命中降级到最接近规则 |
| 构建方式 | 一次成型，单文件 index.html |

## 架构

```
index.html（单文件）
├── CSS（<style>，约150行）
│   ├── 移动端优先（max-width: 640px 居中）
│   ├── 卡片式 + 大圆角
│   └── 三屏切换（首页 / 问卷 / 结果）
├── 数据层（<script>）
│   ├── PLATFORMS：~85个平台对象
│   ├── SCENARIOS：~25个场景对象
│   └── QUESTION_MAP：~15条规则
├── 引擎层（<script>）
│   ├── searchEngine(keyword) → 搜索结果
│   ├── questionnaireEngine(answers) → 场景列表
│   └── rankResults(results) → 排序后结果
└── UI层（<script>）
    ├── renderHome() / renderQuestionnaire() / renderResults()
    └── 事件处理 + 状态管理
```

## 实现顺序

1. HTML 骨架 + CSS 全局样式
2. 数据层（PLATFORMS + SCENARIOS + QUESTION_MAP）
3. 匹配引擎（搜索 + 问卷 + 排序）
4. UI 渲染（三屏切换 + 交互）
5. 移动端适配打磨
