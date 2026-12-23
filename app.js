/* ==========================================================================
   Clínica Veterinária VetVitta — Interações & Lógica (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5512997675923';

  /* ------------------------------------------------------------------------
     1. Cabeçalho sticky com destaque sutil ao rolar + menu mobile
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  const updateHeader = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Filtro interativo de Especialidades & Serviços
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceRows = document.querySelectorAll('.service-row');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      serviceRows.forEach((row) => {
        const match = filter === 'todos' || row.dataset.category === filter;
        row.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Atalho: clicar na seta de um serviço já seleciona o serviço no formulário
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('.service-row__cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.service;
      if (serviceSelect && chosen) {
        const option = Array.from(serviceSelect.options).find(
          (opt) => opt.value.toLowerCase() === chosen.toLowerCase()
        );
        if (option) serviceSelect.value = option.value;
      }
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('tutorName')?.focus({ preventScroll: true }), 650);
    });
  });

  /* ------------------------------------------------------------------------
     3. Vitrine interativa da Estrutura (tabs + crossfade de imagens)
     ------------------------------------------------------------------------ */
  const stageCaptions = [
    'Centro cirúrgico · Protocolos de anestesia monitorada',
    'Diagnóstico & laboratório · Imagem e análises no local',
    'Internação monitorada · Acompanhamento próximo e tranquilo'
  ];

  const structureTabs = document.querySelectorAll('.structure-tab');
  const structureImgs = document.querySelectorAll('.structure__img');
  const stageCaption = document.getElementById('stageCaption');
  const stageCounter = document.getElementById('stageCounter');

  structureTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.stage);

      structureTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      structureImgs.forEach((img) => {
        img.classList.toggle('is-active', Number(img.dataset.stageImg) === idx);
      });

      if (stageCaption) stageCaption.textContent = stageCaptions[idx] || '';
      if (stageCounter) stageCounter.textContent = `0${idx + 1} / 03`;
    });
  });

  /* ------------------------------------------------------------------------
     4. Perguntas Frequentes (Accordion suave)
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Modal de leitura do Guia de Saúde (conteúdo real vet)
     ------------------------------------------------------------------------ */
  const ARTICLES = {
    renal: {
      meta: 'Nefrologia & Medicina Felina · Guia 01',
      title: 'Doença renal em cães e gatos: sinais silenciosos que merecem atenção',
      service: 'Medicina felina',
      html: `
        <p>
          A doença renal crônica costuma evoluir de forma silenciosa, especialmente em
          gatos a partir dos 7 anos e em cães seniores. Quando os sinais ficam muito
          evidentes, grande parte da função dos rins já pode estar comprometida — por
          isso o acompanhamento preventivo faz toda a diferença.
        </p>
        <h4>Sinais para observar em casa</h4>
        <ul>
          <li>Aumento repentino no consumo de água ao longo do dia.</li>
          <li>Maior volume de urina (ou torrões maiores na caixa de areia).</li>
          <li>Perda gradual de peso e diminuição do apetite.</li>
          <li>Pelagem mais opaca, hálito diferente ou episódios isolados de vômito.</li>
        </ul>
        <h4>Como a VetVitta ajuda no diagnóstico precoce</h4>
        <p>
          Com laboratório clínico e ultrassonografia no próprio local, realizamos exames
          de sangue, urina e imagem em uma única visita, definindo dieta renal,
          estratégias de hidratação e acompanhamento periódico para preservar a qualidade
          de vida do seu pet.
        </p>
      `
    },
    articular: {
      meta: 'Ortopedia Veterinária · Guia 02',
      title: 'Doença articular: quando a dificuldade para levantar é sinal de alerta',
      service: 'Ortopedia veterinária',
      html: `
        <p>
          Muitos tutores acreditam que caminhar mais devagar ou evitar pular no sofá faz
          parte apenas do envelhecimento natural. Na prática, alterações de mobilidade
          frequentemente estão ligadas a dor articular, artrose, displasias ou lesões de
          ligamento que podem ser tratadas com grande ganho de conforto.
        </p>
        <h4>Principais indícios no dia a dia</h4>
        <ul>
          <li>Rigidez ao levantar logo pela manhã ou após cochilos longos.</li>
          <li>Hesitação para subir escadas, entrar no carro ou pular em móveis.</li>
          <li>Lambedura insistente em joelhos, cotovelos ou patas.</li>
          <li>Irritabilidade ao toque na região do quadril ou da coluna.</li>
        </ul>
        <h4>Avaliação ortopédica e imagem integrada</h4>
        <p>
          Nossa equipe ortopédica une exame físico detalhado e radiografia no local para
          identificar a causa exata do desconforto, indicando manejo de dor, controle de
          peso ou cirurgia ortopédica quando realmente necessária.
        </p>
      `
    },
    intestinal: {
      meta: 'Clínica Médica & Gastroenterologia · Guia 03',
      title: 'Doença inflamatória intestinal: vômitos e sensibilidade recorrentes',
      service: 'Consulta veterinária',
      html: `
        <p>
          Vômitos ocasionais podem acontecer, mas episódios repetidos por semanas —
          acompanhados de fezes amolecidas ou seletividade alimentar — não devem ser
          tratados como algo normal. A doença inflamatória intestinal exige investigação
          cuidadosa para descartar parasitas, alergias e alterações em outros órgãos.
        </p>
        <h4>Quando agendar uma avaliação</h4>
        <ul>
          <li>Vômitos recorrentes (mesmo com bolas de pelo em gatos).</li>
          <li>Diarreia persistente ou alternância entre fezes moles e normais.</li>
          <li>Gases excessivos, ruídos abdominais ou apetite instável.</li>
          <li>Perda de peso sem mudança na rotina alimentar.</li>
        </ul>
        <h4>Tratamento individualizado</h4>
        <p>
          O protocolo costuma combinar exames laboratoriais, ultrassonografia abdominal
          e ajuste nutricional orientado pelo veterinário, devolvendo bem-estar e
          estabilidade digestiva para cães e gatos.
        </p>
      `
    }
  };

  const articleModal = document.getElementById('articleModal');
  const articleModalMeta = document.getElementById('articleModalMeta');
  const articleModalTitle = document.getElementById('articleModalTitle');
  const articleModalBody = document.getElementById('articleModalBody');
  const articleModalCta = document.getElementById('articleModalCta');
  const closeArticleModal = document.getElementById('closeArticleModal');

  let activeArticleService = 'Consulta veterinária';

  const openModal = (modalEl) => {
    modalEl.hidden = false;
    requestAnimationFrame(() => modalEl.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    modalEl.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modalEl.classList.contains('is-open')) modalEl.hidden = true;
    }, 280);
  };

  document.querySelectorAll('.article-card').forEach((card) => {
    const launch = () => {
      const key = card.dataset.article;
      const data = ARTICLES[key];
      if (!data) return;

      activeArticleService = data.service;
      articleModalMeta.textContent = data.meta;
      articleModalTitle.textContent = data.title;
      articleModalBody.innerHTML = data.html;
      openModal(articleModal);
    };

    card.addEventListener('click', launch);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launch();
      }
    });
  });

  closeArticleModal?.addEventListener('click', () => closeModal(articleModal));
  articleModal?.addEventListener('click', (e) => {
    if (e.target === articleModal) closeModal(articleModal);
  });

  articleModalCta?.addEventListener('click', () => {
    closeModal(articleModal);
    if (serviceSelect && activeArticleService) {
      serviceSelect.value = activeArticleService;
    }
  });

  /* ------------------------------------------------------------------------
     6. Modal "Sobre esta proposta" (apoio discreto à apresentação comercial)
     ------------------------------------------------------------------------ */
  const pitchToggle = document.getElementById('pitchToggle');
  const pitchModal = document.getElementById('pitchModal');
  const closePitchModal = document.getElementById('closePitchModal');
  const pitchDoneBtn = document.getElementById('pitchDoneBtn');

  pitchToggle?.addEventListener('click', () => openModal(pitchModal));
  closePitchModal?.addEventListener('click', () => closeModal(pitchModal));
  pitchDoneBtn?.addEventListener('click', () => closeModal(pitchModal));
  pitchModal?.addEventListener('click', (e) => {
    if (e.target === pitchModal) closeModal(pitchModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (articleModal?.classList.contains('is-open')) closeModal(articleModal);
      if (pitchModal?.classList.contains('is-open')) closeModal(pitchModal);
    }
  });

  /* ------------------------------------------------------------------------
     7. Formulário de Pré-Agendamento -> Mensagem pronta no WhatsApp
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('bookingForm');
  const tutorPhoneInput = document.getElementById('tutorPhone');
  const speciesButtons = document.querySelectorAll('.species-btn');
  const bookingFeedback = document.getElementById('bookingFeedback');
  let selectedSpecies = 'Cão';

  speciesButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSpecies = btn.dataset.species;
      speciesButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  // Máscara simples de telefone brasileiro
  tutorPhoneInput?.addEventListener('input', (e) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 6) {
      digits = digits.length === 11
        ? `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
        : `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    } else if (digits.length > 2) {
      digits = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digits.length > 0) {
      digits = `(${digits}`;
    }
    e.target.value = digits;
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const tutorName = document.getElementById('tutorName').value.trim();
    const tutorPhone = document.getElementById('tutorPhone').value.trim();
    const petName = document.getElementById('petName').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const period = document.getElementById('periodSelect').value;
    const notes = document.getElementById('notes').value.trim();

    if (!tutorName || !tutorPhone || !petName) {
      bookingFeedback.innerHTML =
        '<strong>Quase lá!</strong> Preencha seu nome, WhatsApp e o nome do pet para montar a solicitação.';
      bookingFeedback.classList.add('is-visible');
      return;
    }

    const lines = [
      `Olá, equipe VetVitta! Gostaria de solicitar um pré-agendamento:`,
      ``,
      `• Tutor(a): ${tutorName}`,
      `• WhatsApp: ${tutorPhone}`,
      `• Pet: ${petName} (${selectedSpecies})`,
      `• Atendimento: ${service}`,
      `• Melhor período: ${period}`
    ];
    if (notes) lines.push(`• Observações: ${notes}`);

    const encoded = encodeURIComponent(lines.join('\n'));
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    bookingFeedback.innerHTML = `
      <strong>Solicitação pronta!</strong> Preparamos sua mensagem para <strong>${petName}</strong> (${selectedSpecies}) — ${service}.
      <br />
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer">
        Abrir conversa no WhatsApp da VetVitta →
      </a>
    `;
    bookingFeedback.classList.add('is-visible');
  });

  /* ------------------------------------------------------------------------
     8. Destaque de navegação ativa & Reveal discreto ao rolar
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(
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
      { threshold: 0.35 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
});
