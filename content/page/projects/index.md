---
title: "项目"
url: "/projects/"
eyebrow: "SELECTED WORK"
description: "从数据到系统，四个完整落地的项目。每个项目都从真实问题出发，做到可以运行、可以使用。"
---

<div class="projects-overview">
    <div class="overview-cell">
        <strong>4</strong>
        <span>完整落地项目</span>
    </div>
    <div class="overview-cell">
        <strong>2</strong>
        <span>开源仓库</span>
    </div>
    <div class="overview-cell">
        <strong>40万+</strong>
        <span>建模数据量</span>
    </div>
    <div class="overview-cell">
        <strong>117</strong>
        <span>单项目接口数</span>
    </div>
</div>

<div class="project-list">

<article class="project-item">
    <div class="project-item-head">
        <div class="project-item-title">
            <span class="project-item-no">01</span>
            <h2>智慧养老服务平台</h2>
        </div>
        <span class="project-item-period">2026.03 — 至今</span>
    </div>
    <p class="project-item-role">项目负责人 · 全栈开发</p>
    <p class="project-item-desc">从 0 到 1 完成需求分析、架构设计、编码、安全加固与部署运维，平台已部署在阿里云 ECS，提供养老服务的全流程线上化管理。</p>
    <ul class="project-item-points">
        <li>设计 20+ 张数据表、15+ 个业务模块的 RESTful API；</li>
        <li>实现 JWT 双 Token 认证 + RBAC 三角色权限、AES/GCM 敏感数据加密、接口限流与慢 SQL 监控；</li>
        <li>设计城市分级定价（150 城 / 3 级系数）、4 大类 62 项服务、110 题在线认证考试、信用分与订单竞价、资金托管机制。</li>
    </ul>
    <div class="project-item-foot">
        <div class="tag-row">
            <span>Python</span><span>Vue 3</span><span>MySQL</span><span>RESTful API</span>
        </div>
        <div class="project-item-links">
            <a class="text-link" href="/posts/smart-elderly-care/">项目复盘 →</a>
            <a class="text-link" href="http://123.57.87.68/" target="_blank" rel="noopener">在线访问 ↗</a>
        </div>
    </div>
</article>

<article class="project-item">
    <div class="project-item-head">
        <div class="project-item-title">
            <span class="project-item-no">02</span>
            <h2>二手车价格预测建模及实现</h2>
        </div>
        <span class="project-item-period">2024.11 — 2026.04</span>
    </div>
    <p class="project-item-role">项目负责人 · 机器学习</p>
    <p class="project-item-desc">基于 40 万+ 条真实交易数据构建二手车估价模型，并落地为可交互的在线估价系统。</p>
    <ul class="project-item-points">
        <li>设计正则表达式从非结构化发动机文本中提取排量、马力、气缸数等参数，准确率 96.3%；</li>
        <li>构建交叉特征与统计编码特征，经 GBDT 增益筛选保留 60 个核心特征；</li>
        <li>采用 LightGBM + CatBoost 等权融合，引入对数变换处理右偏价格分布，并与 6 个基线模型横向对比；</li>
        <li>基于 Flask 开发在线估价系统，支持品牌 / 车型联动、±15% 置信区间与价格影响因素可视化。</li>
    </ul>
    <div class="project-item-foot">
        <div class="tag-row">
            <span>Python</span><span>LightGBM</span><span>CatBoost</span><span>Flask</span>
        </div>
        <div class="project-item-links">
            <a class="text-link" href="/posts/used-car-price-prediction/">项目复盘 →</a>
        </div>
    </div>
</article>

<article class="project-item">
    <div class="project-item-head">
        <div class="project-item-title">
            <span class="project-item-no">03</span>
            <h2>知网 + 维普文献批量获取工具集</h2>
        </div>
        <span class="project-item-period">2026.05</span>
    </div>
    <p class="project-item-role">独立开发 · 自动化</p>
    <p class="project-item-desc">把文献调研中最重复的“检索、下载、重命名、整理题录”环节自动化，让长任务可以无人值守运行。</p>
    <ul class="project-item-points">
        <li>基于 DrissionPage 实现多关键词分类检索、PDF/CAJ 全文自动下载、无权限文献自动跳过与元数据 CSV 归档；</li>
        <li>实现滑块验证码自动识别与断点续爬，支持增量更新；</li>
        <li>累计稳定获取文献 1000+ 篇；批量处理 100 篇由手动约 5–6 小时缩短至约 30 分钟，效率提升 10 倍以上。</li>
    </ul>
    <div class="project-item-foot">
        <div class="tag-row">
            <span>Python</span><span>DrissionPage</span><span>Requests</span><span>CSV</span>
        </div>
        <div class="project-item-links">
            <a class="text-link" href="/posts/literature-spider/">项目复盘 →</a>
            <a class="text-link" href="https://github.com/Byte-emo/Cnki_spider" target="_blank" rel="noopener">Cnki_spider ↗</a>
            <a class="text-link" href="https://github.com/Byte-emo/Cqvip_spider" target="_blank" rel="noopener">Cqvip_spider ↗</a>
        </div>
    </div>
</article>

<article class="project-item">
    <div class="project-item-head">
        <div class="project-item-title">
            <span class="project-item-no">04</span>
            <h2>「明译快道」翻译服务平台</h2>
        </div>
        <span class="project-item-period">2026.05 — 2026.06</span>
    </div>
    <p class="project-item-role">项目负责人 · 全栈开发</p>
    <p class="project-item-desc">面向个人与企业的翻译服务平台，支持文本、文件、语音三类服务，包含微信小程序与运营管理后台。</p>
    <ul class="project-item-points">
        <li>后端基于 Spring Boot + MyBatis-Plus + MySQL，设计 15+ 张数据表，开发 117 个 RESTful API，覆盖 16 个业务模块；</li>
        <li>实现 JWT + Spring Security 角色权限、短信 / 微信双登录、BCrypt 加密，以及按字符、文件大小、时长的 3 种计费引擎；</li>
        <li>前端基于 uni-app 开发微信小程序，基于 Vue 3 + Element Plus 开发管理后台，并处理路径遍历、SQL 注入等安全防护。</li>
    </ul>
    <div class="project-item-foot">
        <div class="tag-row">
            <span>Spring Boot</span><span>MyBatis-Plus</span><span>MySQL</span><span>uni-app</span><span>Vue 3</span>
        </div>
        <div class="project-item-links">
            <a class="text-link" href="/posts/mingyi-translation-platform/">项目复盘 →</a>
        </div>
    </div>
</article>

</div>

<div class="projects-extra">
    <h3 class="projects-extra-title">校园与组织经历</h3>
    <div class="extra-grid">
        <div class="extra-card">
            <div class="extra-card-head">
                <h4>腾讯校园社群频道</h4>
                <span>频道主 · 2023.10</span>
            </div>
            <p>从 0 到 1 创建并运营至 1w+ 人的校园新生社群，搭建子频道矩阵，累计沉淀帖子 1.53 万条；基于后台数据优化搜索关键词布局与内容推送策略，近 30 日访问 14.27 万次、活跃率 69.51%。</p>
        </div>
        <div class="extra-card">
            <div class="extra-card-head">
                <h4>华为花粉俱乐部</h4>
                <span>高校部长 · 2026.06</span>
            </div>
            <p>负责校园花粉俱乐部运营管理，组织策划华为产品体验、技术分享、主题沙龙等线下活动 5 场，覆盖参与人次 2000+，搭建品牌与校园用户之间的沟通桥梁。</p>
        </div>
    </div>
</div>