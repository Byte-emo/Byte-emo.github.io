---
title: "简历"
url: "/resume/"
eyebrow: "RESUME"
description: "求职意向：数据分析 / 数据开发 / 全栈开发 / 鸿蒙客户端开发 · 2027 届本科应届生"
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
<h2 class="resume-section-title"><span>03</span>鸿蒙应用作品</h2>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>朝夕日记</h3>
<span class="resume-period">2026.10 — 至今</span>
</div>
<p class="resume-entry-role">独立开发　｜　1.0.14 已上架华为应用市场，1.0.15 审核中</p>
<ul class="resume-bullets">
<li>基于 ArkTS / ArkUI 独立开发本机优先的鸿蒙日记应用，支持文字、图片、手写、语音与端侧离线 AI 记，采用 RDB 与沙箱文件存储，并通过华为云空间自动备份加密快照。</li>
<li>实现 3D 朝夕树与人物星图、17 枚可 360° 查看的 3D 勋章、一页成书（导出 A4 PDF）、5 张桌面服务卡片，以及私密日记、应用锁、回收站与后台模糊遮挡。</li>
<li>完成 147 个 ArkTS 源文件、约 5.7 万行代码的工程交付，覆盖手机、平板与 PC 宽屏适配。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>一日一色 HueDay</h3>
<span class="resume-period">2026.12</span>
</div>
<p class="resume-entry-role">独立开发　｜　2.3.0 已提交审核</p>
<ul class="resume-bullets">
<li>围绕中国传统色设计「识色 / 玩色 / 藏色」三条主线，内置 166 种传统色、二十四节气与七十二候，提供今日配色、年度色历与壁纸工坊。</li>
<li>实现色镜取色与主体分割、多种色戏玩法、实时音频合成「色听」、色息呼吸与碰一碰传色卡；应用无网络权限、无账号、无广告、无第三方 SDK。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>记账搭子 · 订阅账本</h3>
<span class="resume-period">2026.11 — 至今</span>
</div>
<p class="resume-entry-role">独立开发　｜　HarmonyOS 1.2.1 + Flutter Android / iOS</p>
<ul class="resume-bullets">
<li>把订阅管理与日常记账放进一本账：支持本机 AI 一句话记账、多账本（日常 / 旅行 / 装修）、资产账户与对账、续费日历、预算、年度账单、情绪账单与订阅体检。</li>
<li>支持 CSV / TXT / XLSX 与截图导入、华为 Account Kit 登录、应用锁与桌面服务卡片；基于 Flutter 将同一套产品体验延伸到 Android / iOS。</li>
</ul>
</div>

<div class="resume-entry">
<div class="resume-entry-head">
<h3>Handwrite · 手写纸页</h3>
<span class="resume-period">2026.12</span>
</div>
<p class="resume-entry-role">独立开发　｜　1.2.1 审核中</p>
<ul class="resume-bullets">
<li>基于开源 handwrite-app 完成 HarmonyOS 原生复刻与扩展：使用 ArkGraphics2D 进行手写渲染，支持 41 款手写字体、24 种纸张版式、30 种材质、39 种墨色与 20 种笔型。</li>
<li>使用 PDFKit 提取文字、CoreVisionKit 本地 OCR 识别扫描件与图片，支持 20+ 格式导入，以及 PDF / JPG / PNG / 长图 / ZIP / TXT 多种格式导出。</li>
</ul>
</div>

<p class="resume-text"><strong>其他鸿蒙作品：</strong>一笔勾销（原创水墨动作肉鸽，18 门笔法 / 4 张画卷 / 60 fps，真机 31 项测试通过）、吹吸之间（十孔口琴实时音频合成，12 调式 / 12 并发 voice / WAV 导出）、博杯（双杯物理模拟与加速度传感掷筊，60 fps，1.0.1 已提审）、领地跑者（GPS 轨迹闭环检测与栅格化面积结算，工程编译通过）。</p>
</section>

<section class="resume-section">
<h2 class="resume-section-title"><span>04</span>荣誉奖项</h2>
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
<h2 class="resume-section-title"><span>05</span>校园 / 组织经历</h2>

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
<h2 class="resume-section-title"><span>06</span>专业技能</h2>
<div class="skill-grid">
<div class="skill-row">
<span class="skill-label">编程语言</span>
<p>Python（熟练）、SQL（熟练）、ArkTS、Java、JavaScript</p>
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
<span class="skill-label">鸿蒙与跨端</span>
<p>ArkTS / ArkUI、HarmonyOS API 26、沉浸光感与桌面卡片、PDF Kit / CoreVisionKit / Map Kit / AudioRenderer、Flutter；真机回归与 AGC 提审流程</p>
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
<h2 class="resume-section-title"><span>07</span>个人总结</h2>
<p class="resume-text">数据科学与大数据技术专业 2027 届本科生，具备数据采集 → 清洗 → 建模 → 可视化的全流程能力，也能独立完成从后端、数据库到前端与移动端的完整交付。主导或独立完成 12 个项目，包括 8 款 HarmonyOS 原生应用（「朝夕日记」1.0.14 已上架华为应用市场）以及智慧养老服务平台、明译快道翻译平台、二手车价格预测（40 万+ 条真实数据，LightGBM + CatBoost 融合，R² 0.90）与文献获取工具。获多项省级奖项与校级一等奖学金，并担任华为花粉俱乐部高校部长。</p>
</section>

</div>
