---
permalink: /zh/
title: ""
excerpt: "董浩森的学术主页"
author_profile: true
---

<span class="anchor" id="about"></span>

<section class="intro-hero intro-hero--mech">
  <p class="intro-kicker">AGENTIC RL · MULTIMODAL INTELLIGENCE · 3D GENERATION</p>
  <h1>让智能体在真实世界中<br /><span>学会推理、行动与创造。</span></h1>
  <p class="intro-lead">我是董浩森，一名专注于大模型后训练与多模态智能体的算法研究者。</p>
  <div class="intro-actions">
    <a class="intro-button intro-button--primary" href="mailto:haosendong2004@gmail.com">与我联系</a>
    <a class="intro-button" href="https://github.com/Dhs2004">GitHub</a>
  </div>
  <div class="intro-facts">
    <span><strong>Research</strong> Agentic RL</span>
    <span><strong>中国科大</strong> 博士在读</span>
    <span><strong>蚂蚁技术研究院</strong> RSI</span>
  </div>
  <model-viewer class="hero-mech-trick" src="{{ site.baseurl }}/models/gundam-boxer.glb" alt="可交互的高达拳击机器人三维模型" camera-controls disable-pan auto-rotate auto-rotate-delay="900" rotation-per-second="10deg" interaction-prompt="none" shadow-intensity="1" shadow-softness=".85" exposure="1.05" tone-mapping="neutral" autoplay animation-name="idle" animation-crossfade-duration="180" data-idle-animation="idle" data-action-animation="boxing_combo" data-action-label="拳击连招" data-busy-label="连招中…">
    <button class="hero-mech-action" type="button" aria-label="播放拳击连招" hidden>拳击连招</button>
  </model-viewer>
</section>

## About Me

你好，我是 **董浩森（Haosen Dong）**，现为[中国科学技术大学计算机科学与技术学院](https://cs.ustc.edu.cn/)博士研究生，同时在**蚂蚁技术研究院**实习，研究大语言模型的递归自我改进（RSI）。

我本科就读于[武汉大学](https://www.whu.edu.cn/)计算机学院，获得计算机科学与技术专业工学学士学位，GPA **3.91/4.00（Top 5%）**。

我的研究兴趣集中在 **Agentic Reinforcement Learning、Multimodal Large Language Models 和 3D Generation**。我尤其关注稀疏奖励下的长程信用分配、外部技能内化、多模态推理一致性，以及如何构造真正符合人类偏好的奖励信号。

我正在寻找大模型后训练、Agent RL 与多模态方向的研究和工程机会。欢迎通过 [Email](mailto:haosendong2004@gmail.com) 与我交流，也可以查看我的 [GitHub](https://github.com/Dhs2004)。

<span class="anchor" id="news"></span>

## 🔥 News

- **2026.12** — [EGAS](#egas) 被 **ICLR 2027** 录用。
- **2026.12** — 加入**蚂蚁技术研究院**，研究大语言模型的递归自我改进（RSI）。
- **2026.12** — SkillG 被 **AAAI 2027** 录用。
- **2026.09** — 很荣幸担任 ICLR 2027 审稿人。
- **2026.08** — DEPPO 被 **EMNLP 2026** Main Conference 接收
- **2026.06** — 加入字节跳动抖音直播部门，开展 Image2Three.js 生成模型后训练，覆盖 SFT、质量建模、偏好优化与强化学习。
- **2025.10** — 获得 MARS2 2025 现实场景视觉定位（VG-RS）挑战赛第三名。
- **2025.08** — 加入 TeleAI 视觉理解研发中心实习，参与 TeleMM-2.0-Thinking 的训练迭代。
- **2025.05** — 低光图像恢复论文 DED-Net 发表于 *The Visual Computer*。
- **2024.10** — 获得国家奖学金。

<span class="anchor" id="research"></span>

## 📝 Selected Research

<small>* 共同第一作者 · † 通讯作者</small>

<div class="research-card has-figure" id="egas">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/egas-method.webp"><img src="{{ site.baseurl }}/images/egas-method.webp" alt="EGAS 利用经验池选择动作并训练策略的方法图" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">ICLR 2027</span><span>共同第一作者 · 已录用</span></div>
    <h3>Generate Multiple Actions, Execute One: Experience-Guided Action Selection for LLM Agent Reinforcement Learning</h3>
    <p>Jiaxin Guo<sup>*</sup>, <strong>Haosen Dong</strong><sup>*</sup>, Chenxu Zhang, Muyang Yan, Run Liu, Xielyu Ni, Xin Peng, Xiaoming Wu, Zhen Dong</p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>摘要</summary>
        <p>EGAS 根据历史经验判断何时需要生成更多候选动作。智能体只执行其中一个动作，同时从其余候选动作中构造偏好对来训练策略。与 GiGPO 相比，EGAS 在三个环境中的任务成功率提高了 <strong>1.7–7.9 个百分点</strong>，达到 GiGPO 最佳表现所需的训练轨迹减少了 <strong>7.3%–25.0%</strong>。</p>
        <div class="metric-row"><span>EGAS</span><span>ALFWorld</span><span>WebShop</span><span>Sokoban</span></div>
      </details>
      <a class="figure-link" href="{{ site.baseurl }}/images/egas-method.webp">方法图</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/skillg-method.png"><img src="{{ site.baseurl }}/images/skillg-method.png" alt="SkillG Skill-Gap 引导强化学习方法图" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">AAAI 2027</span><span>第一作者 · 已录用</span></div>
    <h3>SkillG: Skill-Gap Guided Reinforcement Learning for Skill-Free Long-Horizon Language Agents</h3>
    <p><strong>Haosen Dong</strong>, Muyang Yan, Jiaxin Guo, Bo Xv, Lei Gao, Pan Peng</p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>摘要</summary>
        <p>通过同一动作在有 Skill 与无 Skill 上下文中的 token-mean log-probability 差异度量 step-level 依赖，并结合正向 gap 信用分配与“预热—自适应削减—无技能冷却”课程学习，将技能引导探索迁移为无技能执行能力。</p>
        <div class="metric-row"><span>ALFWorld</span><span>Search-QA</span><span>WebShop</span><span>Skill-Free Evaluation</span></div>
      </details>
      <a class="figure-link" href="{{ site.baseurl }}/images/skillg-method.png">方法图</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/deppo-method.png"><img src="{{ site.baseurl }}/images/deppo-method.png" alt="DEPPO 双经验池策略优化方法总览图" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">EMNLP 2026 Main Conference</span><span>共同第一作者 · 已录用</span></div>
    <h3>DEPPO: Dual Experience Pool Policy Optimization for Long-Horizon Reinforcement Learning</h3>
    <p><strong>Haosen Dong</strong><sup>*</sup>, Jiaxin Guo<sup>*</sup>, Muyang Yan, Ye Yuan, Mengxi Jia<sup>†</sup>, Hao Sun<sup>†</sup></p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>摘要</summary>
        <p>提出成功/失败双经验池，在无需 Critic 或过程监督的情况下进行 step-level 信用分配。在 Qwen2.5-7B 上，ALFWorld 平均成功率达到 <strong>95.7%</strong>，WebShop Score/Success 达到 <strong>90.1/84.3</strong>。</p>
        <div class="metric-row"><span>ALFWorld 95.7</span><span>WebShop +9.1</span><span>OA 3.5 · Meta 3.5</span></div>
      </details>
      <a href="https://aclanthology.org/2026.emnlp-main.1333/">Paper</a>
      <a class="figure-link" href="{{ site.baseurl }}/images/deppo-method.png">方法图</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/ded-net-method.png"><img src="{{ site.baseurl }}/images/ded-net-method.png" alt="DED-Net 方法流程图" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge">The Visual Computer</span><span>共同第一作者 · 2025</span></div>
    <h3>DED-Net: Multi-Scale Fusion and Illumination-Guided Enhancement for Low-Light Image Restoration</h3>
    <p><strong>Haosen Dong</strong><sup>*</sup>, Shihao Cheng<sup>*</sup>, Tianyou Fang, Jin Chen, Zhigang Tu<sup>†</sup></p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>摘要</summary>
        <p>以多尺度图像特征增强模块估计光照信息，并通过照明引导恢复模块建模不同照明区域间的非局部交互，在控制计算成本的同时提升低光图像的细节恢复质量。</p>
        <div class="metric-row"><span>JCR Q2</span><span>IF 3.0</span><span>SCI 3区</span><span>LOLv1 PSNR 25.87</span></div>
      </details>
      <a href="https://doi.org/10.1007/s00371-025-03924-7">Paper</a> <a href="https://github.com/Dhs2004/DED-Net">Code</a>
      <a class="figure-link" href="{{ site.baseurl }}/images/ded-net-method.png">方法图</a>
    </div>
  </div>
</div>

<span class="anchor" id="experience"></span>

## 💻 Experience

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo"><img src="{{ site.baseurl }}/images/ant-research.png" alt="蚂蚁技术研究院" width="60" height="60" loading="lazy" /></div>
    <div class="experience-heading"><h3>蚂蚁集团 · 蚂蚁技术研究院</h3><p class="role">研究实习生</p></div>
    <div class="timeline-date">2026.12 — 至今</div>
  </div>
  <ul>
    <li>研究大语言模型的<strong>递归自我改进（Recursive Self-Improvement，RSI）</strong>。</li>
  </ul>
</div>

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo company-logo--bytedance"><img src="{{ site.baseurl }}/images/bytedance-logo.png" alt="字节跳动 ByteDance Logo" loading="lazy" /></div>
    <div class="experience-heading"><h3>字节跳动 · 抖音直播部门</h3><p class="role">大模型算法实习生 · 北京</p><p class="mentor">指导老师：邓诗弘老师</p></div>
    <div class="timeline-date">2026.06 — 2026.12</div>
  </div>
  <ul>
    <li><strong>Image2Three.js 数据与 SFT：</strong>设计 Agent 数据生产管线，规模化构建 10 万+高质量模组样本；基于 ms-swift 开展 MTP-SFT 训练，提升复杂模组的结构理解与生成路径规划能力。</li>
    <li><strong>质量建模与偏好优化：</strong>围绕悬浮断连、几何渲染、穿插嵌入及比例姿态四类问题，以 1,299 个模组构建 5,196 条正负均衡数据及有/无 CoT 版本；通过 GPT 评审能力蒸馏、LoRA 与全量 SFT 对比训练质量模型，并构建 2 万+偏好数据开展 RPO 训练。</li>
    <li><strong>强化学习与效率优化：</strong>设计路由长度奖惩机制，将结构质量奖励与生成路径成本联合纳入优化目标，在保持模组生成质量的同时减少冗余路由。</li>
    <li><strong>逆向 CoT 与课程蒸馏：</strong>基于优质模组代码沉淀垂域生成 Skill，逆向还原从 User Prompt 到目标模组的推理轨迹；对高复杂度任务进行难度降级和子任务分解，通过由易到难的课程蒸馏增强 Qwen3.6-35B-A3B 的复杂模组理解、规划与生成能力。</li>
  </ul>
</div>

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo company-logo--teleai"><img src="{{ site.baseurl }}/images/teleai-logo.jpg" alt="中国电信人工智能研究院 TeleAI Logo" loading="lazy" /></div>
    <div class="experience-heading"><h3>中国电信人工智能研究院（TeleAI）</h3><p class="role">VLM 算法实习生 · 视觉理解研发中心 · 上海</p><p class="mentor">指导老师：孙皓老师、贾梦溪老师</p></div>
    <div class="timeline-date">2025.08 — 2026.06</div>
  </div>
  <ul>
    <li><strong>TeleMM-2.0-Thinking：</strong>参与八个版本的 RL 训练迭代，实现 verl / ms-swift 训练支持和 VLMEvalKit 测评，构建 10 万条 RLVR 可验证数据。</li>
    <li><strong>视觉 Grounding：</strong>负责基于 GRPO 的训练实现，并为 DenseFusion-1M、LLaVA91M 构建细粒度区域—文本数据。</li>
    <li><strong>Agent 训练：</strong>将 ALFWorld、WebShop、Sokoban、AndroidWorld 等九类环境接入 slime，并提出 DEPPO。</li>
  </ul>
</div>

<span class="anchor" id="education"></span>

## 📖 Education

- **中国科学技术大学**，计算机科学与技术学院，博士在读（2026.09 — 至今）。
- **武汉大学**，计算机学院，计算机科学与技术专业，工学学士（2022.09 — 2026.06）。
  - 期间受到涂志刚老师的指导。
  - GPA 3.91/4.00，专业 Top 5%。
  - 国家奖学金、甲等奖学金、乙等奖学金、金山助学金。

<span class="anchor" id="patents"></span>

## 📜 Patents

1. **基于 GNSS 双频载波历元差无几何组合观测的改进相位平滑伪定位方法及装置**，CN118583160A，2024.09。
2. **在城市环境下的视觉惯性里程计辅助 PPP 定位方法及系统**，CN118363050B，2024.12。
3. **基于鱼眼相机的全天时 GNSS NLOS 识别方法及装置**，CN118938271A，2024.11。

## 🏆 Honors & Skills

- 国家奖学金、甲等奖学金、乙等奖学金、金山助学金，八项竞赛获奖。
- DED-Net 发表于 *The Visual Computer*（JCR 2 区，IF 3.0，SCI 3 区）。
- MARS2 2025 现实场景视觉定位（VG-RS）挑战赛第三名。
- **Post-training:** GRPO, DAPO, SPO, DPO, RLVR, SFT, LoRA.
- **Engineering:** PyTorch, verl, slime, ms-swift, VLMEvalKit, Three.js.

<div class="contact-panel">
  <div><strong>Let&apos;s build agents that learn.</strong><br />欢迎交流大模型后训练、Agent RL 与多模态研究。</div>
  <div><a href="mailto:haosendong2004@gmail.com">Email</a> · <a href="tel:15623287592">电话</a> · 微信同号：15623287592 · <a href="https://github.com/Dhs2004">GitHub</a></div>
</div>

<span class="anchor" id="support"></span>
<div class="support-row">
  <span class="page-view-counter"><span class="counter-dot" aria-hidden="true"></span> 总浏览次数 <strong class="unified-page-view-count">—</strong></span>
  <button class="tip-button" type="button" onclick="document.getElementById('tip-dialog').showModal()">打赏支持</button>
</div>

<dialog class="tip-dialog" id="tip-dialog">
  <button class="tip-close" type="button" aria-label="关闭" onclick="document.getElementById('tip-dialog').close()">×</button>
  <img src="{{ site.baseurl }}/images/wechat-tip.jpg" alt="微信支付打赏二维码" />
</dialog>

<script>
  (function () {
    var dialog = document.getElementById('tip-dialog');
    if (!dialog) return;
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  })();
</script>
