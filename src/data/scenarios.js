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
  // 补充场景
  {
    id:"daily-writing", scenario:"日常写作与文案创作",
    description:"写公众号文章、营销文案、社交媒体内容、工作邮件等日常写作需求",
    tags:["写作","文案","营销","公众号","邮件"],
    workflow:[
      { step:"初稿生成与灵感", toolId:"deepseek-web", reason:"免费·中文写作好·创意强" },
      { step:"润色与纠错", toolId:"volcano-writing", reason:"完全免费·纠错润色·主题生成·Chrome插件" },
      { step:"学术/专业级校对（如需）", toolId:"metaso-xiezuo", reason:"免费5000字/日·语法纠错95%+·20+文体" },
      { step:"英文内容润色（如需）", toolId:"deepl-write", reason:"有限免费·英文写作润色强" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"data-analysis", scenario:"数据分析与可视化",
    description:"处理数据集、写分析脚本、生成可视化图表、撰写数据分析报告",
    tags:["编程","数据分析","Python","可视化","报告"],
    workflow:[
      { step:"数据分析思路梳理", toolId:"deepseek-web", reason:"免费·推理顶尖·数学好" },
      { step:"写分析脚本（Python/SQL）", toolId:"tongyi-lingma", reason:"个人永久免费·Python优化·阿里云生态" },
      { step:"可视化代码生成", toolId:"deepseek-web", reason:"免费·代码能力强" },
      { step:"分析报告撰写", toolId:"volcano-writing", reason:"免费·主题生成·联网追踪" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"english-business", scenario:"英文商务沟通",
    description:"撰写英文邮件、商务提案、英文简历、跨国会议准备",
    tags:["写作","英文","商务","邮件","简历"],
    workflow:[
      { step:"英文初稿撰写", toolId:"deepseek-web", reason:"免费·中英双语好" },
      { step:"英文润色与地道表达", toolId:"deepl-write", reason:"有限免费·英文写作润色强" },
      { step:"商务术语检查", toolId:"perplexity", reason:"有限免费·英文搜索强·需VPN" },
      { step:"简历/提案排版（如需）", toolId:"canva-ai", reason:"有限免费·模板极丰富·中文支持好" },
    ],
    cost:"免费",
    alternatives:{ "perplexity":["metaso"] }
  },

  {
    id:"medical-ai", scenario:"医疗AI辅助诊断",
    description:"利用AI辅助医学文献检索、影像分析、诊断建议、患者沟通",
    tags:["医疗","文献","影像","诊断"],
    workflow:[
      { step:"医学文献检索与分析", toolId:"metaso", reason:"免费·中文搜索最强·结构化答案" },
      { step:"影像辅助分析", toolId:"sensechat", reason:"3月1000万tokens·多模态·视觉能力强" },
      { step:"诊断推理与鉴别", toolId:"deepseek-web", reason:"免费·推理顶尖·1M上下文" },
      { step:"患者沟通文书", toolId:"volcano-writing", reason:"免费·纠错润色·专业表达" },
    ],
    cost:"免费",
    alternatives:{ "sensechat":["baichuan"] }
  },
  {
    id:"legal-review", scenario:"法律文书审查",
    description:"审查合同条款、分析法律风险、检索判例法条",
    tags:["法律","合同","判例","审查"],
    workflow:[
      { step:"合同条款风险分析", toolId:"deepseek-web", reason:"免费·推理顶尖·长文本处理" },
      { step:"法律文献/判例检索", toolId:"metaso", reason:"免费·中文搜索最强·结构化引用" },
      { step:"法律术语专业解读", toolId:"baichuan", reason:"免费·法律垂直领域·专业知识库" },
      { step:"文书起草与校对", toolId:"metaso-xiezuo", reason:"免费5000字/日·语法纠错95%+" },
    ],
    cost:"免费",
    alternatives:{ "baichuan":["kimi"] }
  },
  {
    id:"financial-analysis", scenario:"金融数据分析报告",
    description:"分析金融数据、撰写行业研报、量化策略回测辅助",
    tags:["金融","数据分析","Python","报告","量化"],
    workflow:[
      { step:"数据获取与清洗脚本", toolId:"tongyi-lingma", reason:"个人永久免费·Python优化·阿里云生态" },
      { step:"量化策略逻辑分析", toolId:"deepseek-web", reason:"免费·数学推理顶尖·代码能力强" },
      { step:"金融信息搜集", toolId:"metaso", reason:"免费·中文搜索最强" },
      { step:"研报撰写", toolId:"volcano-writing", reason:"免费·主题生成·联网追踪" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"game-dev", scenario:"独立游戏开发",
    description:"从概念到原型的独立游戏开发：剧本、美术素材、代码、音效",
    tags:["编程","游戏","设计","美术","音效"],
    workflow:[
      { step:"游戏剧本与世界观", toolId:"deepseek-web", reason:"免费·创意写作好·1M上下文" },
      { step:"游戏美术素材生成", toolId:"jimeng", reason:"日送66积分·中文海报最好·Seedream3.0" },
      { step:"游戏逻辑代码", toolId:"claude-code", reason:"付费·最强Agent·迭代开发" },
      { step:"音效与配音", toolId:"jianying-subtitle", reason:"免费·音频处理" },
    ],
    cost:"¥50-200/月",
    alternatives:{ "claude-code":["cline","tongyi-lingma"] }
  },
  {
    id:"social-media", scenario:"社交媒体内容运营",
    description:"多平台社交媒体内容策划、创作、发布全流程",
    tags:["写作","设计","视频","运营","社交媒体"],
    workflow:[
      { step:"内容选题与策划", toolId:"metaso", reason:"免费·搜索热点趋势" },
      { step:"文案撰写（微信/小红书/抖音）", toolId:"volcano-writing", reason:"免费·纠错润色·多文体" },
      { step:"配图/封面制作", toolId:"jimeng", reason:"日送66积分·中文海报最好" },
      { step:"短视频剪辑", toolId:"jianying-ai", reason:"免费·智能字幕·AI剪辑·全链路" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"education-course", scenario:"在线课程/教案制作",
    description:"制作在线课程、编写教案、生成习题、录制讲解视频",
    tags:["教育","课程","PPT","视频","写作"],
    workflow:[
      { step:"课程大纲与教案设计", toolId:"deepseek-web", reason:"免费·推理好·结构化输出" },
      { step:"PPT课件制作", toolId:"tongyi-ppt", reason:"免费下载源文件·模板简约" },
      { step:"习题与试卷生成", toolId:"kimi", reason:"免费·长文处理·结构化生成" },
      { step:"课程视频录制与字幕", toolId:"jianying-ai", reason:"免费·智能字幕·AI剪辑" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"translation-localization", scenario:"翻译与本地化",
    description:"多语言翻译、软件/网站本地化、字幕翻译",
    tags:["翻译","本地化","多语言","字幕"],
    workflow:[
      { step:"初译与理解", toolId:"deepseek-web", reason:"免费·中英双语好·1M上下文" },
      { step:"专业润色（英文）", toolId:"deepl-write", reason:"有限免费·英文写作润色强" },
      { step:"字幕翻译与校对", toolId:"wangyi-jianwai", reason:"日约2小时·98.2%准确率·方言支持" },
      { step:"专业术语库管理", toolId:"ima-kb", reason:"免费·文档整理·DeepSeek驱动" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"api-dev", scenario:"API服务开发与集成",
    description:"开发和集成AI API服务，构建自己的AI应用后端",
    tags:["编程","API","后端","集成"],
    workflow:[
      { step:"API选型与架构设计", toolId:"deepseek-web", reason:"免费·推理好·技术方案设计" },
      { step:"代码编写（优先免费API）", toolId:"tongyi-lingma", reason:"个人永久免费·200+语言·阿里云生态" },
      { step:"API文档与测试", toolId:"deepseek-web", reason:"免费·代码生成·文档撰写" },
      { step:"部署与监控", toolId:"dify", reason:"开源免费·私有部署·可视化" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"uiux-design", scenario:"UI/UX 设计",
    description:"产品界面设计、交互原型、用户流程设计",
    tags:["设计","UI","UX","原型","产品"],
    workflow:[
      { step:"用户流程与信息架构", toolId:"deepseek-web", reason:"免费·结构思维好" },
      { step:"界面视觉设计", toolId:"jimeng", reason:"日送66积分·中文文字生成" },
      { step:"设计稿→代码原型", toolId:"trae", reason:"免费·AI原生IDE·多模态·前端快速" },
      { step:"设计规范文档", toolId:"canva-ai", reason:"有限免费·模板极丰富" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"devops-automation", scenario:"DevOps与运维自动化",
    description:"编写CI/CD脚本、自动化运维、日志分析、故障排查",
    tags:["编程","DevOps","运维","自动化","脚本"],
    workflow:[
      { step:"Shell/Python脚本生成", toolId:"iflow-cli", reason:"免费·终端AI助手·多模型" },
      { step:"CI/CD配置编写", toolId:"tongyi-lingma", reason:"个人永久免费·多语言" },
      { step:"日志分析与故障定位", toolId:"deepseek-web", reason:"免费·长文本分析·推理好" },
      { step:"运维文档与Runbook", toolId:"volcano-writing", reason:"免费·文档撰写" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"music-creation", scenario:"AI辅助音乐创作",
    description:"利用AI生成音乐灵感、编曲、配乐、音效设计",
    tags:["音乐","创作","编曲","配乐","音效"],
    workflow:[
      { step:"歌词/旋律创意", toolId:"deepseek-web", reason:"免费·创意写作好" },
      { step:"配乐/背景音乐生成", toolId:"jianying-ai", reason:"免费·音频处理·配乐库" },
      { step:"音效设计与合成", toolId:"iflytek-spark", reason:"免费·语音交互强·音频能力" },
    ],
    cost:"免费",
    alternatives:{}
  },
  {
    id:"personal-learning", scenario:"个人学习路径规划",
    description:"制定学习计划、找学习资源、总结笔记、自测评估",
    tags:["学习","规划","笔记","资源"],
    workflow:[
      { step:"学习路径规划", toolId:"deepseek-web", reason:"免费·推理好·结构化输出" },
      { step:"学习资源搜索", toolId:"metaso", reason:"免费·中文搜索最强" },
      { step:"笔记整理与总结", toolId:"kimi-doc", reason:"免费·20万字+·论文框架" },
      { step:"自测题生成与评估", toolId:"kimi", reason:"免费·长文处理·结构化生成" },
    ],
    cost:"免费",
    alternatives:{}
  },
];