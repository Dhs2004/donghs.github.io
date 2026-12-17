---
permalink: /
title: ""
excerpt: "Haosen Dong's academic homepage"
author_profile: true
author: haosen_en
lang: en
redirect_from:
  - /en/
  - /about/
  - /about.html
---

<span class="anchor" id="about"></span>

<section class="intro-hero intro-hero--mech">
  <p class="intro-kicker">AGENTIC RL · MULTIMODAL INTELLIGENCE · 3D GENERATION</p>
  <h1>Building agents that can<br /><span>reason, act, and create.</span></h1>
  <p class="intro-lead">I am Haosen Dong, an AI researcher focused on large-model post-training and multimodal agents.</p>
  <div class="intro-actions">
    <a class="intro-button intro-button--primary" href="mailto:haosendong2004@gmail.com">Contact Me</a>
    <a class="intro-button" href="https://github.com/Dhs2004">GitHub</a>
  </div>
  <div class="intro-facts">
    <span><strong>Research</strong> Agentic RL</span>
    <span><strong>USTC</strong> Ph.D. Student</span>
    <span><strong>Ant Research</strong> RSI</span>
  </div>
  <model-viewer class="hero-mech-trick" src="{{ site.baseurl }}/models/gundam-boxer.glb" alt="Interactive 3D Gundam boxing robot" camera-controls disable-pan auto-rotate auto-rotate-delay="900" rotation-per-second="10deg" interaction-prompt="none" shadow-intensity="1" shadow-softness=".85" exposure="1.05" tone-mapping="neutral" autoplay animation-name="idle" animation-crossfade-duration="180" data-idle-animation="idle" data-action-animation="boxing_combo" data-action-label="Boxing combo" data-busy-label="Punching…">
    <button class="hero-mech-action" type="button" aria-label="Play the boxing combo" hidden>Boxing combo</button>
  </model-viewer>
</section>

## About Me

I am **Haosen Dong**, a Ph.D. student in the [School of Computer Science and Technology](https://cs.ustc.edu.cn/) at the University of Science and Technology of China (USTC). I also work as a research intern at **Ant Research**, where I study recursive self-improvement (RSI) in large language models.

I received my B.Eng. in Computer Science and Technology from the School of Computer Science at [Wuhan University](https://www.whu.edu.cn/), with a GPA of **3.91/4.00 (Top 5%)**.

My research interests include **Agentic Reinforcement Learning, Multimodal Large Language Models, and 3D Generation**. I am particularly interested in long-horizon credit assignment under sparse rewards, external-skill internalization, consistent multimodal reasoning, and reward signals that better reflect human preferences.

I am open to research and engineering collaborations in post-training, Agent RL, and multimodal intelligence. Feel free to reach out via [Email](mailto:haosendong2004@gmail.com) or visit my [GitHub](https://github.com/Dhs2004).

<span class="anchor" id="news"></span>

## 🔥 News

- **2026.12** — [EGAS](#egas) was accepted to **ICLR 2027**.
- **2026.12** — Joined **Ant Research** as a research intern working on recursive self-improvement (RSI).
- **2026.12** — SkillG was accepted to **AAAI 2027**.
- **2026.09** — Honored to serve as a reviewer for ICLR 2027.
- **2026.08** — DEPPO was accepted to the **EMNLP 2026** Main Conference.
- **2026.06** — Joined Douyin Live at ByteDance to work on post-training for Image2Three.js generation, including SFT, reward modeling, preference optimization, and reinforcement learning.
- **2025.10** — Placed third in the MARS2 2025 Visual Geo-localization in Real-world Scenarios Challenge.
- **2025.08** — Joined the Visual Understanding R&amp;D Center at TeleAI and contributed to TeleMM-2.0-Thinking training iterations.
- **2025.05** — DED-Net was published in *The Visual Computer*.
- **2024.10** — Received the National Scholarship.

<span class="anchor" id="research"></span>

## 📝 Selected Research

<small>* Equal contribution · † Corresponding author</small>

<div class="research-card has-figure" id="egas">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/egas-method.webp"><img src="{{ site.baseurl }}/images/egas-method.webp" alt="EGAS action selection and policy learning with a shared experience pool" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">ICLR 2027</span><span>Co-first Author · Accepted</span></div>
    <h3>Generate Multiple Actions, Execute One: Experience-Guided Action Selection for LLM Agent Reinforcement Learning</h3>
    <p>Jiaxin Guo<sup>*</sup>, <strong>Haosen Dong</strong><sup>*</sup>, Chenxu Zhang, Muyang Yan, Run Liu, Xielyu Ni, Xin Peng, Xiaoming Wu, Zhen Dong</p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>Abstract</summary>
        <p>EGAS uses past outcomes to decide when to generate more candidate actions. The agent executes only one and learns from the others through pairwise preferences. Across ALFWorld, WebShop, and Sokoban, EGAS improved success rates by <strong>1.7–7.9 percentage points</strong> over GiGPO and matched its best observed performance with <strong>7.3–25.0% fewer training trajectories</strong>.</p>
        <div class="metric-row"><span>EGAS</span><span>ALFWorld</span><span>WebShop</span><span>Sokoban</span></div>
      </details>
      <a class="figure-link" href="{{ site.baseurl }}/images/egas-method.webp">Figure</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/skillg-method.png"><img src="{{ site.baseurl }}/images/skillg-method.png" alt="SkillG method overview" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">AAAI 2027</span><span>First Author · Accepted</span></div>
    <h3>SkillG: Skill-Gap Guided Reinforcement Learning for Skill-Free Long-Horizon Language Agents</h3>
    <p><strong>Haosen Dong</strong>, Muyang Yan, Jiaxin Guo, Bo Xv, Lei Gao, Pan Peng</p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>Abstract</summary>
        <p>SkillG measures step-level dependence using the token-mean log-probability gap between skill-conditioned and skill-free contexts. Positive-gap credit assignment and a warmup–adaptive reduction–cooldown curriculum transfer guided exploration into skill-free execution.</p>
        <div class="metric-row"><span>ALFWorld</span><span>Search-QA</span><span>WebShop</span><span>Skill-Free Evaluation</span></div>
      </details>
      <a class="figure-link" href="{{ site.baseurl }}/images/skillg-method.png">Figure</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/deppo-method.png"><img src="{{ site.baseurl }}/images/deppo-method.png" alt="DEPPO method overview" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge venue-badge--accepted">EMNLP 2026 Main Conference</span><span>Co-first Author · Accepted</span></div>
    <h3>DEPPO: Dual Experience Pool Policy Optimization for Long-Horizon Reinforcement Learning</h3>
    <p><strong>Haosen Dong</strong><sup>*</sup>, Jiaxin Guo<sup>*</sup>, Muyang Yan, Ye Yuan, Mengxi Jia<sup>†</sup>, Hao Sun<sup>†</sup></p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>Abstract</summary>
        <p>DEPPO introduces dual successful and failed experience pools for step-level credit assignment without a critic or process supervision. With Qwen2.5-7B, it reaches <strong>95.7%</strong> average success on ALFWorld and <strong>90.1/84.3</strong> score/success on WebShop.</p>
        <div class="metric-row"><span>ALFWorld 95.7</span><span>WebShop +9.1</span><span>OA 3.5 · Meta 3.5</span></div>
      </details>
      <a href="https://aclanthology.org/2026.emnlp-main.1333/">Paper</a>
      <a class="figure-link" href="{{ site.baseurl }}/images/deppo-method.png">Figure</a>
    </div>
  </div>
</div>

<div class="research-card has-figure">
  <div class="research-figure"><a href="{{ site.baseurl }}/images/ded-net-method.png"><img src="{{ site.baseurl }}/images/ded-net-method.png" alt="DED-Net method overview" loading="lazy" /></a></div>
  <div class="research-header">
    <div class="publication-meta"><span class="venue-badge">The Visual Computer</span><span>Co-first Author · 2025</span></div>
    <h3>DED-Net: Multi-Scale Fusion and Illumination-Guided Enhancement for Low-Light Image Restoration</h3>
    <p><strong>Haosen Dong</strong><sup>*</sup>, Shihao Cheng<sup>*</sup>, Tianyou Fang, Jin Chen, Zhigang Tu<sup>†</sup></p>
    <div class="research-actions">
      <details class="research-copy">
        <summary>Abstract</summary>
        <p>DED-Net estimates illumination through multi-scale feature enhancement and models non-local interactions across differently illuminated regions, improving detail restoration while maintaining practical computational cost.</p>
        <div class="metric-row"><span>JCR Q2</span><span>IF 3.0</span><span>SCI Q3</span><span>LOLv1 PSNR 25.87</span></div>
      </details>
      <a href="https://doi.org/10.1007/s00371-025-03924-7">Paper</a> <a href="https://github.com/Dhs2004/DED-Net">Code</a>
      <a class="figure-link" href="{{ site.baseurl }}/images/ded-net-method.png">Figure</a>
    </div>
  </div>
</div>

<span class="anchor" id="experience"></span>

## 💻 Experience

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo"><img src="{{ site.baseurl }}/images/ant-research.png" alt="Ant Research" width="60" height="60" loading="lazy" /></div>
    <div class="experience-heading"><h3>Ant Group · Ant Research</h3><p class="role">Research Intern</p></div>
    <div class="timeline-date">Dec 2026 — Present</div>
  </div>
  <ul>
    <li>Studying <strong>recursive self-improvement (RSI)</strong> in large language models.</li>
  </ul>
</div>

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo company-logo--bytedance"><img src="{{ site.baseurl }}/images/bytedance-logo.png" alt="ByteDance logo" loading="lazy" /></div>
    <div class="experience-heading"><h3>ByteDance · Douyin Live</h3><p class="role">Large Language Model Algorithm Intern · Beijing</p><p class="mentor">Mentor: Shihong Deng</p></div>
    <div class="timeline-date">Jun 2026 — Dec 2026</div>
  </div>
  <ul>
    <li><strong>Image2Three.js data and SFT:</strong> designed an agent-driven data pipeline and produced 100K+ high-quality module examples; conducted MTP-SFT with ms-swift to improve complex structural reasoning and generation-path planning.</li>
    <li><strong>Quality modeling and preference optimization:</strong> built 5,196 balanced samples from 1,299 modules across floating disconnections, rendering defects, geometric intersections, and scale/pose issues, with both chain-of-thought and direct-answer variants; distilled GPT-based evaluation into quality models through LoRA and full-parameter SFT, then constructed 20K+ preference pairs for RPO.</li>
    <li><strong>Reinforcement learning and efficiency:</strong> designed route-length reward shaping that jointly optimizes structural quality and generation-path cost, reducing redundant routing while preserving module quality.</li>
    <li><strong>Reverse CoT and curriculum distillation:</strong> distilled a domain-specific generation skill from high-quality module code and used it to reconstruct reasoning trajectories from user prompts to target modules; introduced task simplification, decomposition, and easy-to-hard curricula to strengthen Qwen3.6-35B-A3B on complex module understanding, planning, and generation.</li>
  </ul>
</div>

<div class="timeline-item">
  <div class="experience-header">
    <div class="company-logo company-logo--teleai"><img src="{{ site.baseurl }}/images/teleai-logo.jpg" alt="TeleAI logo" loading="lazy" /></div>
    <div class="experience-heading"><h3>TeleAI · Visual Understanding R&amp;D Center</h3><p class="role">VLM Algorithm Intern · Shanghai</p><p class="mentor">Mentors: Hao Sun and Mengxi Jia</p></div>
    <div class="timeline-date">Aug 2025 — Jun 2026</div>
  </div>
  <ul>
    <li><strong>TeleMM-2.0-Thinking:</strong> contributed to eight RL training iterations, implemented verl/ms-swift support and VLMEvalKit evaluation, and built 100K verifiable RLVR samples.</li>
    <li><strong>Visual grounding:</strong> implemented GRPO-based training and built fine-grained region–text data from DenseFusion-1M and LLaVA91M.</li>
    <li><strong>Agent training:</strong> integrated nine environments, including ALFWorld, WebShop, Sokoban, and AndroidWorld, into slime and proposed DEPPO.</li>
  </ul>
</div>

<span class="anchor" id="education"></span>

## 📖 Education

- **University of Science and Technology of China (USTC)**, School of Computer Science and Technology, Ph.D. student, Sep 2026 — Present.
- **Wuhan University**, School of Computer Science, B.Eng. in Computer Science and Technology, Sep 2022 — Jun 2026, Wuhan.
  - Mentored by Prof. Zhigang Tu.
  - GPA 3.91/4.00, Top 5%.
  - National Scholarship, First-Class Scholarship, Second-Class Scholarship, and Kingsoft Scholarship.

<span class="anchor" id="patents"></span>

## 📜 Patents

1. **Improved phase-smoothed pseudorange positioning method and apparatus based on geometry-free epoch-differenced GNSS dual-frequency carrier observations**, CN118583160A, Sep 2024.
2. **Visual-inertial-odometry-assisted PPP positioning method and system for urban environments**, CN118363050B, Dec 2024.
3. **All-weather GNSS NLOS identification method and apparatus based on a fisheye camera**, CN118938271A, Nov 2024.

## 🏆 Honors & Skills

- National Scholarship, First-Class Scholarship, Second-Class Scholarship, Kingsoft Scholarship, and eight competition awards.
- DED-Net published in *The Visual Computer* (JCR Q2, IF 3.0, SCI Q3).
- Third place in the MARS2 2025 Visual Geo-localization in Real-world Scenarios Challenge.
- **Post-training:** GRPO, DAPO, SPO, DPO, RLVR, SFT, LoRA.
- **Engineering:** PyTorch, verl, slime, ms-swift, VLMEvalKit, Three.js.

<div class="contact-panel">
  <div><strong>Let&apos;s build agents that learn.</strong><br />Open to conversations about post-training, Agent RL, and multimodal research.</div>
  <div><a href="mailto:haosendong2004@gmail.com">Email</a> · <a href="tel:15623287592">Phone</a> · WeChat: 15623287592 · <a href="https://github.com/Dhs2004">GitHub</a></div>
</div>

<span class="anchor" id="support"></span>
<div class="support-row">
  <span class="page-view-counter"><span class="counter-dot" aria-hidden="true"></span> Total views <strong class="unified-page-view-count">—</strong></span>
  <button class="tip-button" type="button" onclick="document.getElementById('tip-dialog-en').showModal()">Support My Work</button>
</div>

<dialog class="tip-dialog" id="tip-dialog-en">
  <button class="tip-close" type="button" aria-label="Close" onclick="document.getElementById('tip-dialog-en').close()">×</button>
  <img src="{{ site.baseurl }}/images/wechat-tip.jpg" alt="WeChat Pay support QR code" />
</dialog>

<script>
  (function () {
    var dialog = document.getElementById('tip-dialog-en');
    if (!dialog) return;
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  })();
</script>
