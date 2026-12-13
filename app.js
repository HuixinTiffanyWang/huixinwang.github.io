document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'en';
  let activeTopicTag = null;
  let activeCategory = 'all';

  // =========================================================================
  // 1. INTERACTIVE RESEARCH NETWORK ANALYSIS (SVG GRAPH)
  // =========================================================================
  const nodes = [
    // Left Hemisphere: AI-Driven Language Teaching Design (Cluster: ai)
    {
      id: 'ai-design',
      cluster: 'ai',
      hub: true,
      x: 245,
      y: 235,
      r: 44,
      en: ['AI-Driven Language', 'Teaching Design'],
      zh: ['AI 驱动的', '语言教学设计'],
      titleEn: 'Cluster I Hub: AI-Driven Language Teaching Design',
      titleZh: '核心板块 I：AI 驱动的语言教学设计',
      descEn: 'Designing human-centred GenAI learning systems, multimodal storytelling environments, and automated L2 assessment grounded in second language pedagogy.',
      descZh: '立足二语教学法，设计以人为本的生成式 AI 学习系统、多模态互动叙事环境与自动化语言测评工具。'
    },
    {
      id: 'multimodal-genai',
      cluster: 'ai',
      hub: false,
      x: 135,
      y: 82,
      r: 29,
      en: ['Multimodal', 'GenAI Systems'],
      zh: ['多模态生成式', 'AI 系统'],
      titleEn: 'Multimodal Generative AI Systems',
      titleZh: '多模态生成式人工智能学习系统',
      descEn: 'Integrating text, visual, and interactive modalities in GenAI environments to stimulate sustained learner engagement (Technology, Pedagogy and Education; ACM IDC ’26).',
      descZh: '融合文本、视觉与动手交互模态的生成式 AI 环境，激发学习者的持续投入（发表于 Technology, Pedagogy and Education；ACM IDC ’26）。'
    },
    {
      id: 'agentic-ai',
      cluster: 'ai',
      hub: false,
      x: 340,
      y: 96,
      r: 29,
      en: ['Agentic AI &', 'L2 Speaking ITS'],
      zh: ['智能体 AI 与', '口语导师系统'],
      titleEn: 'Agentic AI & Co-Constructed Intelligent Tutoring Systems',
      titleZh: '智能体 AI（Agentic AI）与协同构建口语智能导师系统',
      descEn: 'Transitioning from passive GenAI tools to proactive agentic AI partners that scaffold L2 speaking strategies and learner autonomy (BJET; System; Oxford & Cambridge Invited Talks).',
      descZh: '探索从被动式生成 AI 向主动式智能体（Agentic AI）的演进，支持二语口语学习策略与学习者自主性（牛津与剑桥大学受邀报告主题）。'
    },
    {
      id: 'genai-assessment',
      cluster: 'ai',
      hub: false,
      x: 92,
      y: 235,
      r: 28,
      en: ['GenAI-Supported', 'L2 Assessment'],
      zh: ['GenAI 支持的', '二语测评设计'],
      titleEn: 'Teacher–AI Co-Designed L2 Writing & Vocabulary Assessment',
      titleZh: '人机协同二语写作与词汇测评设计',
      descEn: 'Validating GenAI-supported assessment tools while safeguarding students’ creative and multilingual voices (Journal of Second Language Writing; Springer LNCS).',
      descZh: '验证 GenAI 辅助测评的信效度，同时探索教师如何通过人机协同保留学生的多语创造力（Journal of Second Language Writing；Springer LNCS）。'
    },
    {
      id: 'critical-ai',
      cluster: 'ai',
      hub: false,
      x: 140,
      y: 385,
      r: 28,
      en: ['Critical AI', 'Competence'],
      zh: ['批判性 AI', '教学素养'],
      titleEn: 'Critical Multilingual & Multimodal AI Competence',
      titleZh: '教师批判性多语与多模态人工智能素养',
      descEn: 'Conceptualising how language teachers critically evaluate algorithmic bias, linguistic hegemony, and ethical AI integration (Journal of Research on Technology in Education).',
      descZh: '界定外语教师在多语与多模态教学环境中批判性审视算法偏见与技术霸权的核心能力（JRTE 2026）。'
    },
    {
      id: 'culture-ai',
      cluster: 'ai',
      hub: false,
      x: 335,
      y: 382,
      r: 27,
      en: ['Culturally', 'Responsive AIEd'],
      zh: ['文化导向', 'AI 教育应用'],
      titleEn: 'Chinese-Culture-Oriented & Cross-Cultural AI Literacy',
      titleZh: '中华文化导向与跨文化视角下的人工智能教育',
      descEn: 'Leading PKU–Cambridge, PKU–Humboldt, and CAET Key Projects on culturally grounded AI literacy frameworks for higher education faculty.',
      descZh: '主持/核心参与北大–剑桥、北大–洪堡国际合作项目及中国教育技术协会重点课题，构建本土文化导向的高校教师 AI 素养测评体系。'
    },

    // Right Hemisphere: Educational Psychology & Human Dynamics (Cluster: psy)
    {
      id: 'psy-hub',
      cluster: 'psy',
      hub: true,
      x: 715,
      y: 235,
      r: 44,
      en: ['Educational Psychology', '& Human Dynamics'],
      zh: ['教育心理学与', '师生心理机制'],
      titleEn: 'Cluster II Hub: Educational Psychology & Human Factors',
      titleZh: '核心板块 II：教育心理学与师生心理机制',
      descEn: 'Investigating the motivational, agentic, identity, perceptual, and emotional dimensions of language teaching and learning in digital and AI-mediated ecologies.',
      descZh: '深入探究数字与人工智能教育生态中，语言教与学背后的动机、能动性、身份认同、认知感知与情绪劳动机制。'
    },
    {
      id: 'motivation',
      cluster: 'psy',
      hub: false,
      x: 615,
      y: 88,
      r: 30,
      en: ['Motivation &', 'DMCs'],
      zh: ['学习动机与', '定向动机流'],
      titleEn: 'Directed Motivational Currents (DMCs) & SDT Motivation',
      titleZh: '定向动机流（DMCs）与自我决定理论动机机制',
      descEn: 'Advancing 3D ecological, motigraph-based, and computational models of DMCs, and examining how SDT-informed GenAI triggers sustained motivation (TESOL Quarterly).',
      descZh: '推进定向动机流的三维生态、动机曲线（Motigraph）与计算建模研究，揭示 GenAI 如何通过满足基本心理需求激发持续动机（TESOL Quarterly）。'
    },
    {
      id: 'agency',
      cluster: 'psy',
      hub: false,
      x: 830,
      y: 105,
      r: 30,
      en: ['Teacher &', 'Learner Agency'],
      zh: ['教师与学习者', '能动性'],
      titleEn: 'Teacher & Learner Agency in AI-Mediated Classrooms',
      titleZh: 'AI 介入课堂中的教师与学习者能动性',
      descEn: 'Examining how teachers and students negotiate autonomy, resist AI-homogenised writing, and enact ecological agency across UK, Chinese, and Ecuadorian contexts.',
      descZh: '探讨师生如何在英国、中国与厄瓜多尔等多元教育语境中发挥主体能动性，抵御生成式 AI 导致的表达同质化。'
    },
    {
      id: 'perception',
      cluster: 'psy',
      hub: false,
      x: 590,
      y: 235,
      r: 28,
      en: ['Perception of', 'Artificial Agency'],
      zh: ['人工智能体', '能动性感知'],
      titleEn: 'Dynamics of Perceptions of Artificial Agency',
      titleZh: '学生与教师对人工智能体能动性的动态感知',
      descEn: 'Using Q methodology to uncover distinct learner profiles (“Visionaries” vs. “Critical Pragmatists”) in perceiving AI agency (British Journal of Educational Technology).',
      descZh: '运用 Q 方法揭示大学生在看待 AI 自主能动性时的分化图谱（“愿景派”与“批判实用派”）（BJET 在审）。'
    },
    {
      id: 'identity',
      cluster: 'psy',
      hub: false,
      x: 865,
      y: 245,
      r: 29,
      en: ['Multilingual', 'Identity'],
      zh: ['多语与多模态', '身份认同'],
      titleEn: 'Multilingual, Intersectional & Writer Identity',
      titleZh: '多语身份、交叉性身份与学术写作主体认同',
      descEn: 'Exploring language portraits, multimodal digital compositions, and translanguaging pedagogy for identity negotiation (Routledge; Language and Education).',
      descZh: '通过语言肖像画（Language Portraits）、多模态数字创作与超语教学法探究多语者的身份建构（Routledge；Language and Education）。'
    },
    {
      id: 'emotion',
      cluster: 'psy',
      hub: false,
      x: 725,
      y: 392,
      r: 28,
      en: ['Emotion Labor', '& Wellbeing'],
      zh: ['情绪劳动与', '教师福祉'],
      titleEn: 'Teacher Emotion Labor, Healing & Ecological Wellbeing',
      titleZh: '语言教师情绪劳动、心理疗愈与生态福祉',
      descEn: 'Investigating emotion regulation, trauma and healing among minoritised language teachers through ecological frameworks (IRAL; Language and Education).',
      descZh: '从生态视角研究多语教育中教师的情绪劳动、创伤修复与职业心理福祉（IRAL；Language and Education）。'
    }
  ];

  // Edges: intra-cluster + cross-cluster bridges
  const edges = [
    // Primary Bridge between the two Hubs
    { source: 'ai-design', target: 'psy-hub', weight: 4.5, bridge: true },

    // Intra-cluster AI
    { source: 'ai-design', target: 'multimodal-genai', weight: 2.5, bridge: false },
    { source: 'ai-design', target: 'agentic-ai', weight: 2.5, bridge: false },
    { source: 'ai-design', target: 'genai-assessment', weight: 2.5, bridge: false },
    { source: 'ai-design', target: 'critical-ai', weight: 2.5, bridge: false },
    { source: 'ai-design', target: 'culture-ai', weight: 2.5, bridge: false },

    // Intra-cluster Psychology
    { source: 'psy-hub', target: 'motivation', weight: 2.5, bridge: false },
    { source: 'psy-hub', target: 'agency', weight: 2.5, bridge: false },
    { source: 'psy-hub', target: 'perception', weight: 2.5, bridge: false },
    { source: 'psy-hub', target: 'identity', weight: 2.5, bridge: false },
    { source: 'psy-hub', target: 'emotion', weight: 2.5, bridge: false },

    // Cross-Cluster Thematic Links (AI <-> Psychology)
    { source: 'multimodal-genai', target: 'motivation', weight: 2.4, bridge: true },
    { source: 'agentic-ai', target: 'perception', weight: 2.6, bridge: true },
    { source: 'agentic-ai', target: 'agency', weight: 2.2, bridge: true },
    { source: 'genai-assessment', target: 'identity', weight: 2.0, bridge: true },
    { source: 'genai-assessment', target: 'agency', weight: 2.0, bridge: true },
    { source: 'critical-ai', target: 'agency', weight: 2.3, bridge: true },
    { source: 'culture-ai', target: 'emotion', weight: 1.9, bridge: true },
    { source: 'culture-ai', target: 'identity', weight: 1.9, bridge: true }
  ];

  const svg = document.getElementById('researchNetworkSvg');
  const svgNS = 'http://www.w3.org/2000/svg';
  const nodeMap = {};
  nodes.forEach(n => { nodeMap[n.id] = n; });

  function renderNetwork() {
    svg.innerHTML = '';

    // Defs for gradient & shadow
    const defs = document.createElementNS(svgNS, 'defs');
    defs.innerHTML = `
      <linearGradient id="bridgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1b365d" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#0f766e" stop-opacity="0.65" />
      </linearGradient>
      <filter id="nodeShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.12" />
      </filter>
    `;
    svg.appendChild(defs);

    // Subtle background cluster halos
    const haloAI = document.createElementNS(svgNS, 'ellipse');
    haloAI.setAttribute('cx', '225');
    haloAI.setAttribute('cy', '235');
    haloAI.setAttribute('rx', '195');
    haloAI.setAttribute('ry', '200');
    haloAI.setAttribute('fill', '#eff6ff');
    haloAI.setAttribute('opacity', '0.55');
    svg.appendChild(haloAI);

    const haloPsy = document.createElementNS(svgNS, 'ellipse');
    haloPsy.setAttribute('cx', '730');
    haloPsy.setAttribute('cy', '235');
    haloPsy.setAttribute('rx', '205');
    haloPsy.setAttribute('ry', '200');
    haloPsy.setAttribute('fill', '#f0fdfa');
    haloPsy.setAttribute('opacity', '0.6');
    svg.appendChild(haloPsy);

    // Cluster background titles
    const labelAI = document.createElementNS(svgNS, 'text');
    labelAI.setAttribute('x', '32');
    labelAI.setAttribute('y', '28');
    labelAI.setAttribute('fill', '#1b365d');
    labelAI.setAttribute('font-size', '11');
    labelAI.setAttribute('font-weight', '700');
    labelAI.setAttribute('letter-spacing', '0.06em');
    labelAI.textContent = currentLang === 'en' ? 'DOMAIN I · AI-DRIVEN LANGUAGE TEACHING DESIGN' : '领域 I · AI 驱动的语言教学设计';
    svg.appendChild(labelAI);

    const labelPsy = document.createElementNS(svgNS, 'text');
    labelPsy.setAttribute('x', '928');
    labelPsy.setAttribute('y', '28');
    labelPsy.setAttribute('text-anchor', 'end');
    labelPsy.setAttribute('fill', '#0f766e');
    labelPsy.setAttribute('font-size', '11');
    labelPsy.setAttribute('font-weight', '700');
    labelPsy.setAttribute('letter-spacing', '0.06em');
    labelPsy.textContent = currentLang === 'en' ? 'DOMAIN II · EDUCATIONAL PSYCHOLOGY' : '领域 II · 教育心理学机制';
    svg.appendChild(labelPsy);

    // Draw edges
    const edgeGroup = document.createElementNS(svgNS, 'g');
    edges.forEach((e, idx) => {
      const s = nodeMap[e.source];
      const t = nodeMap[e.target];
      const path = document.createElementNS(svgNS, 'path');

      // Slight organic curve for cross-cluster bridges
      const mx = (s.x + t.x) / 2;
      const my = (s.y + t.y) / 2 + (e.bridge ? ((s.y - 235) * 0.14) : 0);
      const d = `M ${s.x} ${s.y} Q ${mx} ${my} ${t.x} ${t.y}`;

      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('class', 'net-edge');
      path.setAttribute('data-source', e.source);
      path.setAttribute('data-target', e.target);
      path.setAttribute('stroke-width', e.weight);

      if (e.bridge) {
        path.setAttribute('stroke', 'url(#bridgeGrad)');
        path.setAttribute('stroke-opacity', '0.75');
        if (e.source !== 'ai-design') {
          path.setAttribute('stroke-dasharray', '5,4');
        }
      } else {
        path.setAttribute('stroke', s.cluster === 'ai' ? '#93c5fd' : '#5eead4');
        path.setAttribute('stroke-opacity', '0.8');
      }
      edgeGroup.appendChild(path);
    });
    svg.appendChild(edgeGroup);

    // Draw nodes
    const nodeGroup = document.createElementNS(svgNS, 'g');
    nodes.forEach(n => {
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'net-node');
      g.setAttribute('data-id', n.id);
      g.setAttribute('transform', `translate(${n.x}, ${n.y})`);

      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('r', n.r);
      circle.setAttribute('filter', 'url(#nodeShadow)');

      if (n.cluster === 'ai') {
        circle.setAttribute('fill', n.hub ? '#1b365d' : '#ffffff');
        circle.setAttribute('stroke', '#1b365d');
        circle.setAttribute('stroke-width', n.hub ? '3' : '2.2');
      } else {
        circle.setAttribute('fill', n.hub ? '#0f766e' : '#ffffff');
        circle.setAttribute('stroke', '#0f766e');
        circle.setAttribute('stroke-width', n.hub ? '3' : '2.2');
      }
      g.appendChild(circle);

      // Node labels (2 lines centered)
      const lines = currentLang === 'en' ? n.en : n.zh;
      lines.forEach((lineText, i) => {
        const text = document.createElementNS(svgNS, 'text');
        text.setAttribute('x', '0');
        const dy = lines.length === 1 ? 4 : (i === 0 ? -4 : 11);
        text.setAttribute('y', dy);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', n.hub ? '11.5' : '10');
        text.setAttribute('font-weight', n.hub ? '700' : '600');
        text.setAttribute('fill', n.hub ? '#ffffff' : (n.cluster === 'ai' ? '#1e3a8a' : '#115e59'));
        text.textContent = lineText;
        g.appendChild(text);
      });

      // Hover interaction
      g.addEventListener('mouseenter', () => highlightNode(n));
      g.addEventListener('mouseleave', () => clearHighlight());
      // Click interaction: filter publications below
      g.addEventListener('click', () => filterByNetworkNode(n));

      nodeGroup.appendChild(g);
    });
    svg.appendChild(nodeGroup);
  }

  function highlightNode(node) {
    const connectedIds = new Set([node.id]);
    document.querySelectorAll('.net-edge').forEach(edge => {
      const s = edge.getAttribute('data-source');
      const t = edge.getAttribute('data-target');
      if (s === node.id || t === node.id) {
        connectedIds.add(s);
        connectedIds.add(t);
        edge.setAttribute('stroke-opacity', '1');
        edge.setAttribute('stroke-width', parseFloat(edge.getAttribute('stroke-width')) + 1.4);
      } else {
        edge.setAttribute('stroke-opacity', '0.12');
      }
    });

    document.querySelectorAll('.net-node').forEach(el => {
      const id = el.getAttribute('data-id');
      el.style.opacity = connectedIds.has(id) ? '1' : '0.28';
    });

    // Update Node Inspector Panel
    const badge = document.getElementById('inspectorCluster');
    const title = document.getElementById('inspectorTitle');
    const desc = document.getElementById('inspectorDesc');

    badge.className = 'inspector-badge ' + (node.cluster === 'ai' ? 'ai-badge' : 'psy-badge');
    badge.textContent = node.cluster === 'ai'
      ? (currentLang === 'en' ? 'AI-DRIVEN DESIGN' : 'AI 教学设计')
      : (currentLang === 'en' ? 'PSYCHOLOGY' : '教育心理学');

    title.textContent = currentLang === 'en' ? node.titleEn : node.titleZh;
    desc.textContent = currentLang === 'en' ? node.descEn : node.descZh;
  }

  function clearHighlight() {
    document.querySelectorAll('.net-edge').forEach(edge => {
      const s = edge.getAttribute('data-source');
      const t = edge.getAttribute('data-target');
      const orig = edges.find(e => e.source === s && e.target === t);
      edge.setAttribute('stroke-opacity', orig && orig.bridge ? '0.75' : '0.8');
      edge.setAttribute('stroke-width', orig ? orig.weight : '2');
    });
    document.querySelectorAll('.net-node').forEach(el => {
      el.style.opacity = '1';
    });
  }

  function filterByNetworkNode(node) {
    activeTopicTag = node.id;
    const banner = document.getElementById('activeTopicBanner');
    const bannerText = document.getElementById('activeTopicText');
    const resetBtn = document.getElementById('resetNetworkBtn');

    banner.style.display = 'flex';
    resetBtn.style.display = 'inline-block';
    bannerText.textContent = currentLang === 'en'
      ? `Filtered by Research Node: ${node.titleEn}`
      : `已按研究图谱节点筛选：${node.titleZh}`;

    filterPublications();
    document.getElementById('publications').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearNetworkFilter() {
    activeTopicTag = null;
    document.getElementById('activeTopicBanner').style.display = 'none';
    document.getElementById('resetNetworkBtn').style.display = 'none';
    filterPublications();
  }

  document.getElementById('resetNetworkBtn').addEventListener('click', clearNetworkFilter);
  document.getElementById('clearTopicBanner').addEventListener('click', clearNetworkFilter);

  renderNetwork();

  // =========================================================================
  // 2. BILINGUAL TOGGLE (EN <-> ZH)
  // =========================================================================
  const langToggle = document.getElementById('langToggle');
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    langToggle.textContent = currentLang === 'en' ? '中文' : 'English';

    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
      el.innerHTML = el.getAttribute(`data-${currentLang}`);
    });

    document.querySelectorAll('.lang-en').forEach(el => {
      el.style.display = currentLang === 'en' ? 'block' : 'none';
    });
    document.querySelectorAll('.lang-zh').forEach(el => {
      el.style.display = currentLang === 'zh' ? 'block' : 'none';
    });

    renderNetwork();
  });

  // =========================================================================
  // 3. PUBLICATION CATEGORY, KEYWORD & NETWORK FILTER
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubItems = document.querySelectorAll('.pub-item');
  const pubSearch = document.getElementById('pubSearch');

  function filterPublications() {
    const query = pubSearch.value.trim().toLowerCase();
    pubItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      const tags = (item.getAttribute('data-tags') || '').split(' ');
      const text = item.textContent.toLowerCase();

      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesTag = !activeTopicTag || tags.includes(activeTopicTag);
      const matchesQuery = !query || text.includes(query);

      item.style.display = (matchesCat && matchesTag && matchesQuery) ? 'flex' : 'none';
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter');
      filterPublications();
    });
  });

  pubSearch.addEventListener('input', filterPublications);
});
