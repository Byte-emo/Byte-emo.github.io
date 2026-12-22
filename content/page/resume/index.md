---
title: "简历"
url: "/resume/"
eyebrow: "RESUME"
description: "求职意向：数据分析师 / 数据开发工程师 · 2027 届本科应届生"
---
<div class="resume-toolbar">
<div class="resume-contact">
<a href="mailto:1037979687@qq.com">1037979687@qq.com</a>
<a href="https://github.com/Byte-emo" target="_blank" rel="noopener">github.com/Byte-emo</a>
</div>
<a class="btn btn-primary btn-small" href="/files/resume.pdf" target="_blank" rel="noopener">
下载 PDF 简历
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
</a>
</div>

<div class="resume">

<section class="resume-section">
<h2 class="resume-section-title"><span>01</span>教育背景</h2>
<div class="resume-entry">
<div class="resume-entry-head">
<h3>北方民族大学</h3>
<span class="resume-period">2023.09 — 2027.06</span>
</div>
<p class="resume-entry-role">数据科学与大数据技术 · 本科</p>
<p class="resume-text"><strong>主修课程：</strong>Python 程序设计、数据结构与算法、机器学习、深度学习、数据可视化、数学建模</p>
</div>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>02</span>项目经历</h2>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>智慧养老服务平台</h3>
<span class="resume-period">2026.03 — 至今</span>
</div>
<p class="resume-entry-role">项目负责人　｜　线上地址：<a href="http://123.57.87.68/" target="_blank" rel="noopener">http://123.57.87.68/</a></p>
<ul class="resume-bullets">
<li>从 0 到 1 开发并部署智慧养老服务平台（阿里云 ECS）：设计 20+ 张数据表、15+ 个业务模块的 RESTful API，实现 JWT 双 Token 认证 + RBAC 三角色权限、AES/GCM 敏感数据加密、接口限流（120 次 / 60 秒）与慢 SQL 监控。</li>
<li>设计城市分级定价引擎（150 城 / 3 级系数）、4 大类 62 项服务、110 题在线考试认证、信用分系统、订单竞价与资金托管（10 万保额 / 单）。</li>
<li>完成需求分析 → 架构设计 → 编码 → 安全加固 → 部署运维的全流程交付。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>二手车价格预测建模及实现</h3>
<span class="resume-period">2024.11 — 2026.04</span>
</div>
<p class="resume-entry-role">项目负责人</p>
<ul class="resume-bullets">
<li>基于 40 万+ 条真实交易数据完成清洗与特征工程；设计正则表达式从非结构化发动机文本中提取排量、马力、气缸数等参数（准确率 96.3%），构建交叉特征与统计编码特征，并经 GBDT 增益筛选保留 60 个核心特征。</li>
<li>采用 LightGBM + CatBoost 等权融合策略，引入对数变换处理右偏价格分布，与线性回归、随机森林、XGBoost 等 6 个基线模型横向对比；测试集 R² = 0.90、MAE 12,600 元。</li>
<li>基于 Flask 搭建 RESTful API，开发品牌 / 车型联动、±15% 置信区间及价格影响因素可视化的在线估价系统。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>知网 + 维普文献批量获取工具集</h3>
<span class="resume-period">2026.05</span>
</div>
<p class="resume-entry-role">独立开发　｜　GitHub：<a href="https://github.com/Byte-emo/Cnki_spider" target="_blank" rel="noopener">Cnki_spider</a>、<a href="https://github.com/Byte-emo/Cqvip_spider" target="_blank" rel="noopener">Cqvip_spider</a></p>
<ul class="resume-bullets">
<li>基于 DrissionPage 实现多关键词分类检索、PDF/CAJ 全文自动下载、无权限文献自动识别跳过、元数据 CSV 自动归档，并实现滑块验证码自动识别与断点续爬，保障长任务无人值守运行。</li>
<li>累计稳定获取文献 1000+ 篇；单篇处理约 15 秒，批量处理 100 篇由手动约 5–6 小时缩短至约 30 分钟，效率提升 10 倍以上；支持断点续爬与增量更新。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>「明译快道」翻译服务平台</h3>
<span class="resume-period">2026.05 — 2026.06</span>
</div>
<p class="resume-entry-role">项目负责人</p>
<ul class="resume-bullets">
<li>后端基于 Spring Boot + MyBatis-Plus + MySQL 设计 15+ 张数据表，开发 117 个 RESTful API，覆盖用户、订单、定价、退款、术语库、调度、文件、系统日志等 16 个业务模块。</li>
<li>实现 JWT 认证 + Spring Security 角色权限、短信 / 微信双登录、BCrypt 加密；设计按字符、文件大小、时长的 3 种计费引擎与订单状态机制。</li>
<li>前端基于 uni-app 开发微信小程序（登录、上传、下单、订单列表、结果下载、退款），基于 Vue 3 + Element Plus 开发管理后台；支持文本、文件、语音 3 类翻译服务，并实现路径遍历防护、SQL 注入防护与用户隐私保护。</li>
</ul>
</div>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>03</span>荣誉奖项</h2>
<ul class="award-list">
<li>
<span class="award-name">中国国际大学生创新创业大赛</span>
<span class="award-level">省级银奖</span>
<span class="award-meta">2025 · 项目负责人</span>
</li>
<li>
<span class="award-name">大学生数学建模竞赛</span>
<span class="award-level">省级三等奖</span>
<span class="award-meta">2025 · 项目负责人 · 负责数据预处理与模型构建</span>
</li>
<li>
<span class="award-name">大学生统计建模大赛</span>
<span class="award-level">宁夏赛区省级三等奖</span>
<span class="award-meta">2024 · 项目负责人 · 负责数据清洗与建模分析</span>
</li>
<li>
<span class="award-name">大学生市场调查与分析大赛</span>
<span class="award-level">省级三等奖</span>
<span class="award-meta">2024 · 项目负责人 · 负责数据统计分析与调研报告可视化</span>
</li>
<li>
<span class="award-name">校级一等奖学金</span>
<span class="award-level">校级</span>
<span class="award-meta">2024–2025 学年</span>
</li>
</ul>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>04</span>校园 / 组织经历</h2>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>腾讯校园社群频道</h3>
<span class="resume-period">2023.10</span>
</div>
<p class="resume-entry-role">频道主</p>
<ul class="resume-bullets">
<li>从 0 到 1 创建并运营至 1w+ 人的校园新生社群，搭建子频道矩阵，累计沉淀帖子 1.53 万条。</li>
<li>基于后台数据优化运营策略：77.85% 新成员来自搜索自然流量，消息列表贡献 93.59% 访问，据此优化搜索关键词布局与内容推送策略。</li>
<li>近 30 日访问 14.27 万次（环比 +44.84%）、浏览量 34.86 万（+49.35%）、活跃率 69.51%（+3.74%）、人均访问时长 19.01 分钟（+43.27%）；接入腾讯校园网官方应用，应用区近 30 日曝光 5.68 万次（+34.47%）。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>华为花粉俱乐部</h3>
<span class="resume-period">2026.06</span>
</div>
<p class="resume-entry-role">高校部长</p>
<ul class="resume-bullets">
<li>负责校园花粉俱乐部运营管理，组织策划华为产品体验、技术分享、主题沙龙等线下活动 5 场，覆盖参与人次 2000+，搭建华为品牌与校园用户之间的沟通桥梁。</li>
</ul>
</div>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>05</span>专业技能</h2>
<div class="skill-grid">
<div class="skill-row">
<span class="skill-label">编程语言</span>
<p>Python（熟练）、SQL（熟练）</p>
</div>
<div class="skill-row">
<span class="skill-label">机器学习</span>
<p>LightGBM、CatBoost、XGBoost、Scikit-learn、特征工程、模型融合</p>
</div>
<div class="skill-row">
<span class="skill-label">数据处理与可视化</span>
<p>Pandas、NumPy、Matplotlib</p>
</div>
<div class="skill-row">
<span class="skill-label">数据库与后端</span>
<p>MySQL、Django、Flask、RESTful API、Vue 3</p>
</div>
<div class="skill-row">
<span class="skill-label">爬虫与自动化</span>
<p>DrissionPage、Requests（滑块验证码识别、断点续爬）</p>
</div>
<div class="skill-row">
<span class="skill-label">工具与其他</span>
<p>Git、Jupyter Notebook；大学英语四级（CET-4），可阅读英文技术文档</p>
</div>
</div>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>06</span>个人总结</h2>
<p class="resume-text">数据科学与大数据技术专业 2027 届本科生，具备数据采集 → 清洗 → 建模 → 可视化的全流程能力。主导 5 人团队完成二手车价格预测项目（40 万+ 条真实数据，LightGBM + CatBoost 融合），牵头或独立完成文献获取工具、翻译服务平台、智慧养老平台等 4 个落地项目，覆盖 Python / Java 双栈、全栈开发与机器学习建模。获多项省级奖项与校级一等奖学金，并担任华为花粉俱乐部高校部长。</p>
</section>

</div>
