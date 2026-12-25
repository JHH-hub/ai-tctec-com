/* ==========================================================================
   深圳市亚森科技有限公司 · 企业级 AI 解决方案交互引擎
   ========================================================================== */

const MODULES_DATA = [
  {
    id: 'sales',
    num: '01',
    name: '营销与销售',
    value: '获客与增长',
    desc: '多语种文案/海报/短视频工作流、客户画像与精准投放辅助、线索评分、报价方案起草与 CRM 自动录入。',
    stdPrice: '¥1.5万 – 4万',
    stdRange: [1.5, 4],
    customPrice: '¥6万 – 15万',
    customRange: [6, 15],
    stdBar: 30,
    customBar: 45,
    cycle: '2 – 6 周',
    cycleRange: [2, 6],
    svgInput: '企微 / 线索 / 多语种需求',
    svgCore: 'AI 营销与线索评分引擎',
    svgOutput: '报价方案起草与 CRM 录入',
    defaultChecked: false,
  },
  {
    id: 'service',
    num: '02',
    name: '客户服务与体验',
    value: '留存与口碑',
    desc: '7×24 企微/网站/独立站智能客服、工单自动分类流转、通话/聊天自动质检、情绪识别与客户流失预警。',
    stdPrice: '¥1万 – 3万',
    stdRange: [1, 3],
    customPrice: '¥5万 – 12万',
    customRange: [5, 12],
    stdBar: 22,
    customBar: 38,
    cycle: '1 – 5 周',
    cycleRange: [1, 5],
    svgInput: '企微 / 独立站 / 工单流',
    svgCore: '7×24 智能客服与质检中枢',
    svgOutput: '工单自动流转与流失预警',
    defaultChecked: true,
  },
  {
    id: 'office',
    num: '03',
    name: '内部办公与知识',
    value: '组织提效',
    desc: '企业级私有知识库问答（制度/产品/历史项目）、会议纪要与文档助手、AI + RPA 跨系统单据与审批自动化。',
    stdPrice: '¥1.5万 – 4万',
    stdRange: [1.5, 4],
    customPrice: '¥6万 – 18万',
    customRange: [6, 18],
    stdBar: 30,
    customBar: 52,
    cycle: '2 – 6 周',
    cycleRange: [2, 6],
    svgInput: '制度文档 / 会议 / 审批单',
    svgCore: '私有知识库 + AI/RPA 引擎',
    svgOutput: '跨系统单据与问答闭环',
    defaultChecked: true,
  },
  {
    id: 'rd',
    num: '04',
    name: '产品研发与 IT',
    value: '技术创新',
    desc: 'AI 辅助编程与代码审查规范、内部代码/技术文档问答、自动化测试流水线、AIOps 日志异常检测与根因定位。',
    stdPrice: '¥2万 – 5万',
    stdRange: [2, 5],
    customPrice: '¥8万 – 20万+',
    customRange: [8, 20],
    stdBar: 38,
    customBar: 62,
    cycle: '3 – 8 周',
    cycleRange: [3, 8],
    svgInput: 'Git 仓库 / 文档 / 运行日志',
    svgCore: '研发助手与 AIOps 分析中枢',
    svgOutput: '代码审查与根因自动定位',
    defaultChecked: false,
  },
  {
    id: 'supply',
    num: '05',
    name: '供应链与生产制造',
    value: '降本增效',
    desc: '销量需求预测与智能排产、采购比价与招投标审核、工业视觉质检（硬件另计）、设备预测性维护与物流调度。',
    stdPrice: '¥3万 – 8万',
    stdRange: [3, 8],
    customPrice: '¥15万 – 50万+',
    customRange: [15, 50],
    stdBar: 55,
    customBar: 92,
    cycle: '1 – 3 个月',
    cycleRange: [4, 12],
    svgInput: 'ERP / MES / 产线传感器',
    svgCore: '排产预测与工业视觉引擎',
    svgOutput: '智能排产与设备维护预警',
    defaultChecked: false,
  },
  {
    id: 'finance',
    num: '06',
    name: '财务、法务与人力',
    value: '职能与风控',
    desc: '发票单据识别核验与自动对账、合同起草与条款风险审查、简历初筛匹配、AI 面试与销售实战陪练。',
    stdPrice: '¥1.5万 – 4万',
    stdRange: [1.5, 4],
    customPrice: '¥6万 – 15万',
    customRange: [6, 15],
    stdBar: 30,
    customBar: 45,
    cycle: '2 – 6 周',
    cycleRange: [2, 6],
    svgInput: '发票单据 / 合同 / 简历库',
    svgCore: '合规审查与智能对账中枢',
    svgOutput: '自动核验与风险条款标注',
    defaultChecked: false,
  },
  {
    id: 'bi',
    num: '07',
    name: '经营决策与数据',
    value: '管理赋能',
    desc: 'ChatBI 自然语言查数与经营归因、竞品动态追踪与行业研报汇总、动态定价与经营风险模拟预警。',
    stdPrice: '¥3万 – 6万',
    stdRange: [3, 6],
    customPrice: '¥10万 – 25万',
    customRange: [10, 25],
    stdBar: 45,
    customBar: 74,
    cycle: '4 – 8 周',
    cycleRange: [4, 8],
    svgInput: '经营数据库 / 研报 / 竞品',
    svgCore: 'ChatBI 归因与决策驾驶舱',
    svgOutput: '自然语言查数与风险预警',
    defaultChecked: false,
  },
  {
    id: 'geo',
    num: '08',
    name: 'GEO 生成式引擎优化',
    value: 'AI 搜索获客',
    desc: '面向跨境出海 B2B 与电商客户：ChatGPT / Perplexity / DeepSeek / 豆包多引擎可见度体检、llms.txt 与 JSON-LD 结构化改造、站内 Fact Sheet/FAQ 及站外高引用率喂料交付（联系可免费领首份 PDF 体检报告）。',
    stdPrice: '¥0.8万 – 2.5万',
    stdRange: [0.8, 2.5],
    customPrice: '¥4万 – 10万',
    customRange: [4, 10],
    stdBar: 20,
    customBar: 35,
    cycle: '1 – 3 周',
    cycleRange: [1, 3],
    svgInput: '官网 / 品牌资料 / 竞品词',
    svgCore: '多引擎 GEO 诊断与喂料引擎',
    svgOutput: 'llms.txt / Schema / 站外引流',
    defaultChecked: false,
  },
];

/* 1. Subtle Engineering Coordinate Grid on Hero Canvas */
function initHeroCanvas() {
  const canvas = document.getElementById('heroGridCanvas');
  if (!canvas) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  let rafId = null;
  let visible = true;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function render() {
    if (!visible) {
      rafId = null;
      return;
    }
    pointer.x += (pointer.tx - pointer.x) * 0.14;
    pointer.y += (pointer.ty - pointer.y) * 0.14;

    ctx.clearRect(0, 0, width, height);
    const step = 44;

    for (let x = 22; x < width; x += step) {
      for (let y = 22; y < height; y += step) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 130) {
          const factor = 1 - dist / 130;
          ctx.fillStyle = `rgba(200, 16, 46, ${0.15 + factor * 0.65})`;
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        } else {
          ctx.fillStyle = 'rgba(22, 22, 22, 0.10)';
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    }

    rafId = requestAnimationFrame(render);
  }

  const heroSection = canvas.parentElement;
  heroSection.addEventListener('pointermove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    pointer.tx = e.clientX - rect.left;
    pointer.ty = e.clientY - rect.top;
  });

  heroSection.addEventListener('pointerleave', () => {
    pointer.tx = -9999;
    pointer.ty = -9999;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !rafId) render();
    },
    { threshold: 0.01 }
  );
  observer.observe(heroSection);

  window.addEventListener('resize', resize);
  resize();
  render();
}

/* 2. Scroll Choreography: Progress Bar, Reveals & Subtle Image Parallax */
function initScrollChoreography() {
  const progressBar = document.getElementById('scrollProgressBar');
  const parallaxImg = document.getElementById('heroParallaxImg');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (parallaxImg && !reducedMotion && window.scrollY < 900) {
      const offset = Math.min(28, window.scrollY * 0.045);
      parallaxImg.style.transform = `translateY(${-offset}px)`;
    }
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const revealEls = document.querySelectorAll('.reveal-fade');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}

/* 3. 7-Module Interactive Workbench + Comparison Drawer */
function initModuleWorkbench() {
  const nav = document.getElementById('workbenchNav');
  const indicator = document.getElementById('workbenchIndicator');
  const stage = document.getElementById('workbenchStage');
  const tbody = document.getElementById('allModulesTbody');
  const drawer = document.getElementById('allModulesDrawer');
  const toggleAllBtn = document.getElementById('toggleAllModulesBtn');
  const addToEstBtn = document.getElementById('addToEstimatorBtn');

  if (!nav || !stage) return;

  let activeModuleId = MODULES_DATA[0].id;

  // Build left tab list
  MODULES_DATA.forEach((mod, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `wb-tab${idx === 0 ? ' active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.dataset.moduleId = mod.id;
    btn.innerHTML = `
      <span class="wb-tab-left">
        <span class="wb-tab-num">${mod.num}</span>
        <span class="wb-tab-title">${mod.name}</span>
      </span>
      <span class="wb-tab-tag">${mod.value}</span>
    `;
    btn.addEventListener('click', () => selectModule(mod.id, btn));
    nav.appendChild(btn);

    if (tbody) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${mod.num}. ${mod.name}</td>
        <td>${mod.value}</td>
        <td>${mod.desc}</td>
        <td class="mono">${mod.stdPrice}</td>
        <td class="mono">${mod.customPrice}</td>
        <td class="mono">${mod.cycle}</td>
      `;
      tbody.appendChild(tr);
    }
  });

  function moveIndicator(tabEl) {
    if (!indicator || !tabEl) return;
    indicator.style.transform = `translateY(${tabEl.offsetTop}px)`;
    indicator.style.height = `${tabEl.offsetHeight}px`;
  }

  function selectModule(id, tabEl) {
    const mod = MODULES_DATA.find((m) => m.id === id);
    if (!mod) return;
    activeModuleId = id;

    nav.querySelectorAll('.wb-tab').forEach((t) => {
      const isMatch = t.dataset.moduleId === id;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    moveIndicator(tabEl);

    stage.classList.add('is-switching');
    window.setTimeout(() => {
      document.getElementById('stageCode').textContent = `MODULE ${mod.num}`;
      document.getElementById('stageValue').textContent = mod.value;
      document.getElementById('stageTitle').textContent = mod.name;
      document.getElementById('stageCycle').textContent = mod.cycle;
      document.getElementById('stageDesc').textContent = mod.desc;
      document.getElementById('stageStdPrice').textContent = mod.stdPrice;
      document.getElementById('stageCustomPrice').textContent = mod.customPrice;
      document.getElementById('stageStdBar').style.width = `${mod.stdBar}%`;
      document.getElementById('stageCustomBar').style.width = `${mod.customBar}%`;
      document.getElementById('svgInput').textContent = mod.svgInput;
      document.getElementById('svgCore').textContent = mod.svgCore;
      document.getElementById('svgOutput').textContent = mod.svgOutput;
      stage.classList.remove('is-switching');
    }, 110);
  }

  // Initial indicator position
  const firstTab = nav.querySelector('.wb-tab');
  requestAnimationFrame(() => moveIndicator(firstTab));
  window.addEventListener('resize', () => {
    const activeTab = nav.querySelector('.wb-tab.active');
    moveIndicator(activeTab);
  });

  if (toggleAllBtn && drawer) {
    toggleAllBtn.addEventListener('click', () => {
      const isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        toggleAllBtn.setAttribute('aria-expanded', 'true');
        toggleAllBtn.textContent = '收起全部 8 项模块对比总表 ↑';
      } else {
        drawer.setAttribute('hidden', '');
        toggleAllBtn.setAttribute('aria-expanded', 'false');
        toggleAllBtn.textContent = '展开全部 8 项模块对比总表 ↓';
      }
    });
  }

  if (addToEstBtn) {
    addToEstBtn.addEventListener('click', () => {
      const checkbox = document.querySelector(`#estimatorModules input[value="${activeModuleId}"]`);
      if (checkbox && !checkbox.checked) {
        checkbox.checked = true;
        checkbox.dispatchEvent(new Event('change', { bubbles: true }));
      }
      document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* 4. Interactive Budget & ROI Estimator */
function initEstimator() {
  const modulesContainer = document.getElementById('estimatorModules');
  if (!modulesContainer) return;

  MODULES_DATA.forEach((mod) => {
    const label = document.createElement('label');
    label.className = 'check-item';
    label.innerHTML = `
      <input type="checkbox" value="${mod.id}" ${mod.defaultChecked ? 'checked' : ''} />
      <span class="check-box">
        <span class="check-box-left">
          <span class="check-indicator" aria-hidden="true"></span>
          <span>${mod.num} ${mod.name}</span>
        </span>
      </span>
    `;
    modulesContainer.appendChild(label);
  });

  const tierBadgeEl = document.getElementById('estTierBadge');
  const priceRangeEl = document.getElementById('estPriceRange');
  const cycleRangeEl = document.getElementById('estCycleRange');
  const paymentPlanEl = document.getElementById('estPaymentPlan');
  const hardwareNoteEl = document.getElementById('estHardwareNote');
  const selectedTextEl = document.getElementById('estSelectedText');
  const copyBtn = document.getElementById('copyEstimateBtn');
  const copyFeedback = document.getElementById('copyFeedback');

  let currentMin = 3.0;
  let currentMax = 8.0;
  let tweenRaf = null;

  function animatePrice(targetMin, targetMax) {
    if (tweenRaf) cancelAnimationFrame(tweenRaf);
    const startMin = currentMin;
    const startMax = currentMax;
    const startTime = performance.now();
    const duration = 320;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      currentMin = startMin + (targetMin - startMin) * ease;
      currentMax = startMax + (targetMax - startMax) * ease;
      priceRangeEl.textContent = `¥${currentMin.toFixed(1)}万 – ${currentMax.toFixed(1)}万`;
      if (t < 1) {
        tweenRaf = requestAnimationFrame(step);
      }
    }
    tweenRaf = requestAnimationFrame(step);
  }

  function calculate() {
    const scale = document.querySelector('input[name="companyScale"]:checked')?.value || 'medium';
    const deploy = document.querySelector('input[name="deployMode"]:checked')?.value || 'agent';
    const checkedIds = Array.from(modulesContainer.querySelectorAll('input:checked')).map((el) => el.value);
    const selectedMods = MODULES_DATA.filter((m) => checkedIds.includes(m.id));

    let tierName = '部门提效版（主推）';
    let minPrice = 0;
    let maxPrice = 0;
    let minWeeks = 3;
    let maxWeeks = 6;
    let paymentPlan = '5-4-1';

    if (scale === 'large' || deploy === 'private') {
      tierName = '私有化定制版';
      paymentPlan = '4-3-2-1';
      if (selectedMods.length === 0) {
        minPrice = 12;
        maxPrice = 35;
        minWeeks = 6;
        maxWeeks = 12;
      } else {
        selectedMods.forEach((m) => {
          minPrice += m.customRange[0];
          maxPrice += m.customRange[1];
        });
        // Multi-module bundle synergy adjustment
        if (selectedMods.length > 1) {
          minPrice = Math.max(12, minPrice * 0.88);
          maxPrice = Math.max(25, maxPrice * 0.9);
        } else {
          minPrice = Math.max(12, minPrice);
        }
        minWeeks = Math.min(10, 4 + selectedMods.length * 1.5);
        maxWeeks = Math.min(16, 6 + selectedMods.length * 2.5);
      }
    } else if (scale === 'small' && deploy === 'saas' && selectedMods.length <= 1) {
      tierName = '入门体验版';
      paymentPlan = '5-4-1';
      minPrice = 0.8;
      maxPrice = 2.0;
      minWeeks = 1;
      maxWeeks = 2;
    } else {
      tierName = '部门提效版（主推）';
      paymentPlan = '5-4-1';
      if (selectedMods.length === 0) {
        minPrice = 3;
        maxPrice = 8;
        minWeeks = 3;
        maxWeeks = 6;
      } else {
        selectedMods.forEach((m) => {
          minPrice += m.stdRange[0];
          maxPrice += m.stdRange[1];
        });
        if (deploy === 'agent') {
          minPrice = Math.max(3, minPrice * 0.95);
          maxPrice = Math.max(6, maxPrice * 1.05);
        }
        minWeeks = Math.max(2, Math.min(6, 1 + selectedMods.length));
        maxWeeks = Math.max(4, Math.min(10, 3 + selectedMods.length * 1.5));
      }
    }

    tierBadgeEl.textContent = tierName;
    animatePrice(minPrice, maxPrice);
    cycleRangeEl.textContent = `${Math.round(minWeeks)} – ${Math.round(maxWeeks)} 周`;
    paymentPlanEl.textContent = paymentPlan;

    if (deploy === 'private') {
      hardwareNoteEl.removeAttribute('hidden');
    } else {
      hardwareNoteEl.setAttribute('hidden', '');
    }

    if (selectedMods.length === 0) {
      selectedTextEl.textContent = '未勾选具体模块，当前按对应档位标准基准估算。';
    } else {
      selectedTextEl.textContent = `已选 ${selectedMods.length} 项模块：${selectedMods.map((m) => m.name).join('、')}`;
    }

    return {
      tierName,
      priceStr: `¥${minPrice.toFixed(1)}万 – ${maxPrice.toFixed(1)}万`,
      cycleStr: `${Math.round(minWeeks)} – ${Math.round(maxWeeks)} 周`,
      paymentPlan,
      modsText: selectedMods.map((m) => m.name).join('、') || '待调研确定',
      deploy,
      scale,
    };
  }

  document.getElementById('estimator')?.addEventListener('change', calculate);

  // Preset wiring from Tier cards
  document.querySelectorAll('.btn-tier[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      const scaleMap = { starter: 'small', department: 'medium', private: 'large' };
      const deployMap = { starter: 'saas', department: 'agent', private: 'private' };

      const scaleRadio = document.querySelector(`input[name="companyScale"][value="${scaleMap[preset]}"]`);
      const deployRadio = document.querySelector(`input[name="deployMode"][value="${deployMap[preset]}"]`);
      if (scaleRadio) scaleRadio.checked = true;
      if (deployRadio) deployRadio.checked = true;

      if (preset === 'starter') {
        modulesContainer.querySelectorAll('input[type="checkbox"]').forEach((cb, i) => {
          cb.checked = i === 2; // 内部办公与知识
        });
      }

      calculate();
      document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const res = calculate();
      const summary = [
        '【深圳市亚森科技有限公司 · 企业级 AI 需求测算摘要】',
        `推荐方案：${res.tierName}`,
        `软件实施参考：${res.priceStr}`,
        `预计交付周期：${res.cycleStr}`,
        `建议付款节点：${res.paymentPlan}`,
        `意向模块：${res.modsText}`,
        '联系顾问：13554704986 / 23073301@QQ.com',
      ].join('\n');

      try {
        await navigator.clipboard.writeText(summary);
        copyFeedback.textContent = '✓ 已复制测算摘要，可直接粘贴发送微信或邮件咨询';
        window.setTimeout(() => {
          copyFeedback.textContent = '';
        }, 3500);
      } catch {
        copyFeedback.textContent = '请手动截图或联系 13554704986 获取正式评估';
      }
    });
  }

  calculate();
}

/* 5. Spotlight Sheen on Dark Obsidian Delivery Grid */
function initSpotlightCards() {
  const grid = document.getElementById('spotlightGrid');
  if (!grid) return;

  grid.querySelectorAll('.delivery-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--mx', '-200px');
      card.style.setProperty('--my', '-200px');
    });
  });
}

/* 6. Mobile Navigation & Copy Contact Chips */
function initMobileAndContacts() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  document.querySelectorAll('.copy-chip').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = '已复制';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      } catch {
        btn.textContent = val;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroCanvas();
  initScrollChoreography();
  initModuleWorkbench();
  initEstimator();
  initSpotlightCards();
  initMobileAndContacts();
});
