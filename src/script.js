document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. INTERNACIONALIZAÇÃO (PT-BR / EN-US)
     ======================================================================== */
  const translations = {
    'pt-BR': {
      pageTitle: 'Henrique Bressiani Bohrer — Analista de Dados & Desenvolvedor Web',
      skipToContent: 'Pular para o conteúdo',

      navProjects: 'Projetos',
      navAbout: 'Sobre',
      navJourney: 'Trajetória',
      navContact: 'Contato',

      heroBadge: 'Disponível para oportunidades em Dados & Tecnologia · Curitiba, PR',
      heroRole: 'Analista de Dados & Desenvolvedor Web.',
      heroDescription:
        'Transformo dados em relatórios estratégicos com Power BI e SQL e desenvolvo aplicações web rápidas, limpas e intuitivas com JavaScript.',
      heroProjectsBtn: 'Ver projetos',
      heroResumeBtn: 'Baixar currículo',

      projectsEyebrow: 'Portfólio',
      projectsTitle: 'Projetos em Destaque',
      projectsSubtitle:
        'Aplicações web e soluções de Business Intelligence construídas com foco em clareza, usabilidade e resultado prático.',

      projDevFlowBadge: 'Web App · Produtividade',
      projDevFlowTitle: 'DevFlow Pomodoro',
      projDevFlowDescription:
        'Aplicação de produtividade para foco sem distrações, com cronômetro Pomodoro personalizável, presets de ciclo, atalhos de teclado, lista de tarefas integrada, rádio ambiente com 5 estações e suporte bilíngue (PT/EN).',

      projMageBadge: 'Game · HTML5 Canvas',
      projMageTitle: 'Mage Clicker',
      projMageDescription:
        'Jogo clicker/idle em pixel-art com 6 classes elementais, progressão de mana, nível e sistema de prestige, além de loja de upgrades, missões, caixas de skins, inventário e mapa de aventuras.',

      projPowerBiBadge: 'BI & Analytics',
      projPowerBiTitle: 'Dashboard de Vendas & Metas',
      projPowerBiNote: 'Corporativo',
      projPowerBiDescription:
        'Modelagem de dados e painel interativo em Power BI para acompanhamento de vendas diárias, semanais e mensais, metas individuais e indicadores gerenciais de apoio à decisão.',

      aboutEyebrow: 'Perfil',
      aboutTitle: 'Sobre Mim',
      aboutLead:
        'Combino visão analítica de negócios com desenvolvimento front-end para criar relatórios claros e interfaces funcionais.',
      aboutParagraph1:
        'Estudante de Análise de Sistemas (UniOPET) com formação em Análise de BI pela Escola DNC. Tenho experiência prática em tratamento de dados, Power BI (DAX), SQL e rotinas de controle fiscal e estoque — sempre buscando reduzir retrabalho e aumentar a eficiência operacional.',
      aboutParagraph2:
        'Em paralelo, desenvolvo projetos web com JavaScript, HTML e CSS com atenção à performance, clareza de código e experiência do usuário. Tenho perfil comunicativo e adaptável, com inglês fluente para leitura, escrita e colaboração técnica.',

      skillsDataTitle: 'Dados & Business Intelligence',
      skillsDevTitle: 'Desenvolvimento Web',

      metaLocationLabel: 'Localização',
      metaLocationValue: 'Curitiba, PR — Brasil',
      metaLanguagesLabel: 'Idiomas',
      metaLanguagesValue: 'Português (Nativo) · Inglês (Fluente)',
      metaFocusLabel: 'Foco',
      metaFocusValue: 'Análise de Dados & Front-End',

      journeyEyebrow: 'Experiência & Educação',
      journeyTitle: 'Minha Trajetória',

      expHeading: 'Experiência Profissional',
      expCurrentBadge: 'Atual',
      expTechBadge: 'Dados & TI',

      exp1Date: 'Mai 2026 – Atual',
      exp1Title: 'Auxiliar Administrativo',
      exp1Description:
        'Conferência e gestão de notas fiscais (identificação de divergências de cadastro e pedidos, abertura de protocolos de devolução com fornecedores), além de ajustes de estoque e reportes de contagem para apoiar a ciclagem de compras.',

      exp2Date: 'Set 2025 – Abr 2026',
      exp2Title: 'Repositor & Auxiliar de Depósito',
      exp2Description:
        'Atuação inicial como Auxiliar de Depósito na organização de estoque, apoio logístico e análise de reabastecimento, seguida por Repositor na organização de gôndolas e conferência de preços.',

      exp3Date: 'Jun 2025 – Ago 2025',
      exp3Title: 'Estagiário de TI (Projeto)',
      exp3Description:
        'Tratamento de dados e modelagem de relatórios gerenciais em Power BI para acompanhamento de vendas e metas, alinhamento ágil com os desenvolvedores do aplicativo e apoio em rotinas de tecnologia.',

      exp4Date: 'Fev 2023 – Abr 2025',
      exp4Title: 'Operador de Atendimento / Call Center',
      exp4Description:
        'Atendimento resolutivo para agendamentos de alta complexidade (Amil), utilizando Salesforce (CRM) e Avaya para registro de protocolos, abertura de chamados e gestão de histórico.',

      eduHeading: 'Formação & Certificações',

      edu1Date: 'Conclusão prevista: Dez 2027',
      edu1Title: 'Análise de Sistemas de Computação',
      edu1Description:
        'Graduação focada em engenharia de software, bancos de dados, lógica de programação e desenvolvimento de sistemas web e analíticos.',

      edu2Date: 'Concluído · Jan 2025',
      edu2Title: 'Formação em TI & Analista de BI',
      edu2Description:
        'Trilha completa em análise de dados, dashboards interativos em Power BI (DAX), SQL, Python, Excel e fundamentos de Front-End com React e TypeScript.',
      edu2CertLink: 'Ver certificado',

      edu3Date: 'Concluído · Ago 2023',
      edu3Title: 'CST em Cinema, Vídeo e Fotografia',
      edu3Description:
        'Base sólida em comunicação visual, storytelling e composição — diferencial aplicado na clareza de dashboards e interfaces digitais.',

      certsTitle: 'Certificações complementares',
      certSql: 'Análise de Dados com SQL & Python — Escola DNC',
      certWeb: 'React, TypeScript, HTML & CSS — Escola DNC',
      certExcel: 'Análise de Dados com Excel & Regressão Linear — Escola DNC',

      contactEyebrow: 'Contato',
      contactTitle: 'Vamos conversar?',
      contactDescription:
        'Estou aberto a oportunidades em Análise de Dados, Business Intelligence e Desenvolvimento Web. Se você tem uma vaga, projeto ou quer trocar uma ideia, será um prazer conversar.',
      contactEmailBtn: 'Enviar e-mail',
      contactCopyBtn: 'Copiar e-mail',
      contactCopiedBtn: 'E-mail copiado!',
      contactResumeLink: 'Currículo (PDF)',

      footerCopy: '© 2026 Henrique Bressiani Bohrer. Todos os direitos reservados.',
      backToTop: 'Voltar ao topo ↑'
    },

    'en-US': {
      pageTitle: 'Henrique Bressiani Bohrer — Data Analyst & Web Developer',
      skipToContent: 'Skip to content',

      navProjects: 'Projects',
      navAbout: 'About',
      navJourney: 'Background',
      navContact: 'Contact',

      heroBadge: 'Open to Data & Tech opportunities · Curitiba, Brazil',
      heroRole: 'Data Analyst & Web Developer.',
      heroDescription:
        'I turn operational data into strategic insights with Power BI and SQL, and build clean, fast, intuitive web applications with JavaScript.',
      heroProjectsBtn: 'View projects',
      heroResumeBtn: 'Download resume',

      projectsEyebrow: 'Portfolio',
      projectsTitle: 'Featured Projects',
      projectsSubtitle:
        'Web applications and Business Intelligence work built with a focus on clarity, usability, and practical impact.',

      projDevFlowBadge: 'Web App · Productivity',
      projDevFlowTitle: 'DevFlow Pomodoro',
      projDevFlowDescription:
        'Distraction-free productivity app featuring a customizable Pomodoro timer, cycle presets, keyboard shortcuts, an integrated task list, a 5-station ambient radio player, and bilingual support (PT/EN).',

      projMageBadge: 'Game · HTML5 Canvas',
      projMageTitle: 'Mage Clicker',
      projMageDescription:
        'Pixel-art clicker/idle RPG featuring 6 elemental classes, mana progression, leveling and prestige mechanics, an upgrade shop, quests, skin crates, equipment inventory, and adventure stages.',

      projPowerBiBadge: 'BI & Analytics',
      projPowerBiTitle: 'Sales & Targets Dashboard',
      projPowerBiNote: 'Internal',
      projPowerBiDescription:
        'Data modeling and interactive Power BI dashboard tracking daily, weekly, and monthly sales, individual targets, and executive KPIs to support business decisions.',

      aboutEyebrow: 'Profile',
      aboutTitle: 'About Me',
      aboutLead:
        'I bridge business analytics with front-end development to build clear reports and functional digital interfaces.',
      aboutParagraph1:
        'Systems Analysis undergraduate (UniOPET) with BI Analyst training from Escola DNC. Hands-on experience in data preparation, Power BI (DAX), SQL, and operational routines in invoice auditing and inventory control — always focused on reducing rework and improving operational efficiency.',
      aboutParagraph2:
        'Alongside data work, I build web projects with JavaScript, HTML, and CSS with strong attention to performance, clean code, and user experience. Communicative and adaptable, with fluent English for technical reading, writing, and collaboration.',

      skillsDataTitle: 'Data & Business Intelligence',
      skillsDevTitle: 'Web Development',

      metaLocationLabel: 'Location',
      metaLocationValue: 'Curitiba, PR — Brazil',
      metaLanguagesLabel: 'Languages',
      metaLanguagesValue: 'Portuguese (Native) · English (Fluent)',
      metaFocusLabel: 'Focus',
      metaFocusValue: 'Data Analytics & Front-End',

      journeyEyebrow: 'Experience & Education',
      journeyTitle: 'My Background',

      expHeading: 'Work Experience',
      expCurrentBadge: 'Current',
      expTechBadge: 'Data & IT',

      exp1Date: 'May 2026 – Present',
      exp1Title: 'Administrative Assistant',
      exp1Description:
        'Invoice auditing and discrepancy resolution with suppliers (catalog and order mismatches, return protocols), alongside store inventory adjustments and stock count reporting to support purchasing cycles.',

      exp2Date: 'Sep 2025 – Apr 2026',
      exp2Title: 'Stock Clerk & Warehouse Assistant',
      exp2Description:
        'Started as a Warehouse Assistant handling inventory organization, logistics support, and restocking analysis, then transitioned to Stock Clerk managing shelf replenishment and price verification.',

      exp3Date: 'Jun 2025 – Aug 2025',
      exp3Title: 'IT Intern (Project)',
      exp3Description:
        'Data preparation and strategic Power BI reporting for sales and target tracking, agile alignment with app developers, and support across project tech routines.',

      exp4Date: 'Feb 2023 – Apr 2025',
      exp4Title: 'Customer Support Specialist',
      exp4Description:
        'High-complexity healthcare scheduling and issue resolution (Amil), working daily with Salesforce CRM and Avaya to log protocols, open tickets, and maintain service records.',

      eduHeading: 'Education & Certifications',

      edu1Date: 'Expected graduation: Dec 2027',
      edu1Title: 'Systems Analysis and Computing',
      edu1Description:
        'Undergraduate degree focused on software engineering, databases, programming logic, and web and analytical systems development.',

      edu2Date: 'Completed · Jan 2025',
      edu2Title: 'IT & BI Analyst Program',
      edu2Description:
        'Comprehensive training in data analysis, interactive Power BI dashboards (DAX), SQL, Python, Excel, and Front-End fundamentals with React and TypeScript.',
      edu2CertLink: 'View certificate',

      edu3Date: 'Completed · Aug 2023',
      edu3Title: 'Associate Degree in Film, Video & Photography',
      edu3Description:
        'Strong foundation in visual communication, storytelling, and composition — directly applied to dashboard clarity and UI design.',

      certsTitle: 'Additional Certifications',
      certSql: 'Data Analysis with SQL & Python — Escola DNC',
      certWeb: 'React, TypeScript, HTML & CSS — Escola DNC',
      certExcel: 'Data Analysis with Excel & Linear Regression — Escola DNC',

      contactEyebrow: 'Contact',
      contactTitle: "Let's talk?",
      contactDescription:
        "I'm open to opportunities in Data Analysis, Business Intelligence, and Web Development. Whether you have a role, a project, or just want to connect, feel free to reach out.",
      contactEmailBtn: 'Send email',
      contactCopyBtn: 'Copy email',
      contactCopiedBtn: 'Email copied!',
      contactResumeLink: 'Resume (PDF)',

      footerCopy: '© 2026 Henrique Bressiani Bohrer. All rights reserved.',
      backToTop: 'Back to top ↑'
    }
  };

  const langToggle = document.getElementById('lang-toggle');
  const langOptions = langToggle ? langToggle.querySelectorAll('.lang-option') : [];
  let currentLang = localStorage.getItem('portfolioLanguage') || 'pt-BR';
  if (!translations[currentLang]) currentLang = 'pt-BR';

  const applyLanguage = (lang) => {
    const dict = translations[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langOptions.forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });

    if (langToggle) {
      langToggle.setAttribute(
        'aria-label',
        lang === 'pt-BR' ? 'Switch language to English' : 'Mudar idioma para Português'
      );
    }

    if (themeToggle) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const themeLabel =
        lang === 'pt-BR'
          ? isDark
            ? 'Ativar modo claro'
            : 'Ativar modo escuro'
          : isDark
            ? 'Switch to light mode'
            : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', themeLabel);
    }

    currentLang = lang;
    localStorage.setItem('portfolioLanguage', lang);
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = currentLang === 'pt-BR' ? 'en-US' : 'pt-BR';
      applyLanguage(nextLang);
    });
  }

  applyLanguage(currentLang);

  /* ========================================================================
     2. TEMA CLARO / ESCURO (Light como padrão)
     ======================================================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');

  const applyTheme = (theme) => {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    localStorage.setItem('portfolioTheme', resolved);

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', resolved === 'dark' ? '#0b0f17' : '#fafafa');
    }

    if (themeToggle) {
      const label =
        currentLang === 'pt-BR'
          ? resolved === 'dark'
            ? 'Ativar modo claro'
            : 'Ativar modo escuro'
          : resolved === 'dark'
            ? 'Switch to light mode'
            : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', label);
    }
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      applyTheme(activeTheme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ========================================================================
     3. COPIAR E-MAIL COM FEEDBACK VISUAL
     ======================================================================== */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  let copyTimer = null;

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'henrique300415@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        copyBtn.classList.add('is-copied');
        copyLabel.textContent = translations[currentLang].contactCopiedBtn;

        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = translations[currentLang].contactCopyBtn;
        }, 2400);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ========================================================================
     4. HEADER SCROLL STATE & SCROLL-SPY
     ======================================================================== */
  const header = document.getElementById('site-header');
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const navLinks = document.querySelectorAll('.nav-link');
  const spySections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && navLinks.length && spySections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    spySections.forEach((section) => spyObserver.observe(section));
  }

  /* ========================================================================
     5. REVEAL SUAVE NO SCROLL
     ======================================================================== */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ========================================================================
     6. MENU MOBILE ACESSÍVEL
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMobileMenu();
    });
  }
});
