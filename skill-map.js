(() => {
  'use strict';

  const root = document.getElementById('skill-map-root');
  if (!root || root.dataset.skillMapReady === 'true') return;

  const projects = {
    tramasul: {
      title: 'TramaSul Têxtil',
      scope: 'Projeto acadêmico · Cloud e publicação',
      url: 'https://github.com/CaioDev-one/lab11-tramasul'
    },
    techassist: {
      title: 'TechAssist OS',
      scope: 'Front-end em desenvolvimento · Sem backend',
      url: 'https://github.com/CaioDev-one/ProjetoAssistenciaTecnica'
    },
    dados: {
      title: 'Dados de veículos',
      scope: 'Projeto acadêmico · Em colaboração',
      url: 'https://github.com/CaioDev-one/TratamentoDados'
    }
  };

  const areas = [
    {
      id: 'desenvolvimento',
      title: 'Desenvolvimento',
      technologies: [
        {
          title: 'React',
          use: 'Organizo a interface do TechAssist OS em componentes para visualizar e editar ordens de serviço.',
          project: 'techassist'
        },
        {
          title: 'JavaScript',
          use: 'Construo as interações de busca, filtros e edição de atendimentos na interface do TechAssist OS.',
          project: 'techassist'
        },
        {
          title: 'HTML e CSS',
          use: 'Estruturo e apresento a página institucional do TramaSul, servida pelo Nginx em um contêiner Docker.',
          project: 'tramasul'
        },
        {
          title: 'localStorage',
          use: 'Preservo os dados das ordens de serviço no navegador. A persistência é local, no mesmo dispositivo; não há backend neste projeto.',
          project: 'techassist'
        }
      ]
    },
    {
      id: 'dados',
      title: 'Dados',
      technologies: [
        {
          title: 'Python',
          use: 'Estruturo um estudo de dados de veículos, da preparação da base à comparação entre características e preços.',
          project: 'dados'
        },
        {
          title: 'Pandas',
          use: 'Organizo e preparo os dados para explorar transmissões e comparar os preços de veículos Toyota e Nissan.',
          project: 'dados'
        },
        {
          title: 'Matplotlib',
          use: 'Crio visualizações para comparar variáveis da base de veículos e comunicar os resultados da análise.',
          project: 'dados'
        },
        {
          title: 'Seaborn',
          use: 'Exploro relações entre variáveis, como potência e preço, com visualizações estatísticas no estudo de veículos.',
          project: 'dados'
        }
      ]
    },
    {
      id: 'cloud',
      title: 'Cloud',
      technologies: [
        {
          title: 'AWS EC2',
          use: 'Hospedo a página do TramaSul em uma instância EC2, conectando a infraestrutura à publicação do site.',
          project: 'tramasul'
        },
        {
          title: 'Docker',
          use: 'Empacoto a página e o Nginx em um contêiner para executar o site do TramaSul no ambiente de cloud.',
          project: 'tramasul'
        },
        {
          title: 'Nginx',
          use: 'Sirvo os arquivos estáticos do TramaSul dentro do contêiner, com a página publicada por HTTP.',
          project: 'tramasul'
        },
        {
          title: 'GitHub Actions',
          use: 'Automatizo a publicação e investigo falhas pelos logs. No TramaSul, ajustei o tempo de espera e as tentativas da checagem HTTP.',
          project: 'tramasul'
        }
      ]
    }
  ];

  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  root.classList.add('skill-map');
  const tablist = create('div', 'skill-map-tabs');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Áreas de conhecimento');
  tablist.setAttribute('aria-orientation', 'horizontal');

  const panelContainer = create('div', 'skill-map-panels');
  const status = create('p', 'skill-map-sr-only');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');

  const tabs = [];
  const panels = [];
  const selections = areas.map(() => 0);
  const details = [];
  const chipsByArea = [];
  let activeArea = 0;
  let connectorFrame = 0;

  areas.forEach((area, areaIndex) => {
    const tab = create('button', 'skill-map-tab', area.title);
    tab.type = 'button';
    tab.id = `skill-map-tab-${area.id}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `skill-map-panel-${area.id}`);
    tab.setAttribute('aria-selected', String(areaIndex === 0));
    tab.tabIndex = areaIndex === 0 ? 0 : -1;
    tab.addEventListener('click', () => selectArea(areaIndex));
    tabs.push(tab);
    tablist.append(tab);

    const panel = create('div', 'skill-map-panel');
    panel.id = `skill-map-panel-${area.id}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.hidden = areaIndex !== 0;

    const instruction = create('p', 'skill-map-instruction', 'Selecione uma tecnologia para ver sua aplicação.');
    instruction.id = `skill-map-instruction-${area.id}`;

    const chips = create('div', 'skill-map-technologies');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', `Tecnologias de ${area.title}`);
    chips.setAttribute('aria-describedby', instruction.id);

    const chipButtons = area.technologies.map((technology, technologyIndex) => {
      const chip = create('button', 'skill-map-chip');
      chip.type = 'button';
      chip.setAttribute('aria-pressed', String(technologyIndex === 0));
      chip.setAttribute('aria-controls', `skill-map-detail-${area.id}`);
      const name = create('span', 'skill-map-chip-name', technology.title);
      const check = create('span', 'skill-map-chip-check');
      check.setAttribute('aria-hidden', 'true');
      chip.append(name, check);
      chip.addEventListener('click', () => selectTechnology(areaIndex, technologyIndex, true));
      chips.append(chip);
      return chip;
    });
    chipsByArea.push(chipButtons);

    const connector = create('div', 'skill-map-connector');
    connector.setAttribute('aria-hidden', 'true');
    connector.append(create('span', 'skill-map-connector-end'));

    const detail = create('article', 'skill-map-detail');
    detail.id = `skill-map-detail-${area.id}`;
    detail.setAttribute('aria-labelledby', `skill-map-name-${area.id}`);

    const detailTop = create('div', 'skill-map-detail-top');
    const label = create('p', 'skill-map-label', 'Como uso');
    const title = create('h3', 'skill-map-name');
    title.id = `skill-map-name-${area.id}`;
    detailTop.append(label, title);

    const description = create('p', 'skill-map-description');
    const evidence = create('div', 'skill-map-evidence');
    const evidenceLabel = create('p', 'skill-map-label', 'Projeto relacionado');
    const projectTitle = create('h4', 'skill-map-project-name');
    const scope = create('p', 'skill-map-scope');
    evidence.append(evidenceLabel, projectTitle, scope);

    const actions = create('div', 'skill-map-actions');
    const projectButton = create('button', 'skill-map-project-button', 'Ver no projeto');
    projectButton.type = 'button';
    const repository = create('a', 'skill-map-repository');
    repository.target = '_blank';
    repository.rel = 'noopener noreferrer';
    repository.append(
      create('span', '', 'Código no GitHub'),
      create('span', 'skill-map-sr-only', ' (abre em nova aba)')
    );
    actions.append(projectButton, repository);
    detail.append(detailTop, description, evidence, actions);
    panel.append(instruction, chips, connector, detail);
    panelContainer.append(panel);
    panels.push(panel);
    details.push({ title, description, projectTitle, scope, projectButton, repository });
  });

  function updateConnector() {
    if (connectorFrame) return;
    connectorFrame = window.requestAnimationFrame(() => {
      connectorFrame = 0;
      const panel = panels[activeArea];
      const chip = chipsByArea[activeArea]?.[selections[activeArea]];
      if (!panel || panel.hidden || !chip) return;
      const panelBounds = panel.getBoundingClientRect();
      const chipBounds = chip.getBoundingClientRect();
      if (!panelBounds.width) return;
      const center = chipBounds.left + chipBounds.width / 2 - panelBounds.left;
      const position = Math.min(Math.max(6, center), Math.max(6, panelBounds.width - 6));
      panel.style.setProperty('--skill-connector-x', `${position.toFixed(2)}px`);
    });
  }

  function selectTechnology(areaIndex, technologyIndex, announce) {
    const technology = areas[areaIndex].technologies[technologyIndex];
    const project = projects[technology.project];
    const detail = details[areaIndex];
    const changed = selections[areaIndex] !== technologyIndex;
    selections[areaIndex] = technologyIndex;

    chipsByArea[areaIndex].forEach((chip, index) => {
      chip.setAttribute('aria-pressed', String(index === technologyIndex));
    });
    detail.title.textContent = technology.title;
    detail.description.textContent = technology.use;
    detail.projectTitle.textContent = project.title;
    detail.scope.textContent = project.scope;
    detail.projectButton.dataset.project = technology.project;
    detail.projectButton.setAttribute('aria-label', `Ver ${technology.title} no projeto ${project.title}`);
    detail.repository.href = project.url;
    detail.repository.setAttribute('aria-label', `Código de ${project.title} no GitHub, abre em nova aba`);

    if (announce && changed) {
      status.textContent = `${technology.title}. ${technology.use} Projeto relacionado: ${project.title}.`;
    }
    updateConnector();
  }

  function selectArea(index, moveFocus = false) {
    activeArea = index;
    tabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[tabIndex].hidden = !selected;
    });
    // Selection persists in each area; switching tabs never resets exploration.
    if (moveFocus) tabs[index].focus();
    status.textContent = '';
    updateConnector();
  }

  tablist.addEventListener('keydown', (event) => {
    const focusedIndex = tabs.indexOf(document.activeElement);
    if (focusedIndex < 0) return;
    let target = activeArea;
    switch (event.key) {
      case 'ArrowRight': target = (focusedIndex + 1) % tabs.length; break;
      case 'ArrowLeft': target = (focusedIndex - 1 + tabs.length) % tabs.length; break;
      case 'Home': target = 0; break;
      case 'End': target = tabs.length - 1; break;
      case 'Enter':
      case ' ': target = focusedIndex; break;
      default: return;
    }
    event.preventDefault();
    selectArea(target, true);
  });

  areas.forEach((_, index) => selectTechnology(index, selections[index], false));
  root.replaceChildren(tablist, panelContainer, status);
  root.dataset.skillMapReady = 'true';
  if ('ResizeObserver' in window) new ResizeObserver(updateConnector).observe(root);
  else window.addEventListener('resize', updateConnector, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(updateConnector);
  updateConnector();
})();
