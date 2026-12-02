(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-nav');
  function closeMenu() {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu de navegação');
    menu.classList.remove('is-open');
  }
  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Abrir menu de navegação' : 'Fechar menu de navegação');
    menu.classList.toggle('is-open', !expanded);
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 1021px)').addEventListener('change', closeMenu);
  document.addEventListener('portfolio:commands-open', closeMenu);

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const projectCards = [...document.querySelectorAll('.project-card')];
  const projectGrid = document.querySelector('#project-grid');
  const projectCount = document.querySelector('#project-count');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible++;
    });
    projectGrid.classList.toggle('filtered', filter !== 'all');
    projectCount.textContent = `${visible} ${visible === 1 ? 'projeto selecionado' : 'projetos selecionados'}`;
  }));

  const projects = {
    tramasul: {
      category: 'PROJETO ACADÊMICO · CLOUD & DEVOPS',
      title: 'TramaSul Têxtil',
      lead: 'Uma página institucional publicada na AWS EC2, com Docker, Nginx e um pipeline de integração e entrega no GitHub Actions.',
      sections: [
        ['O desafio', 'Tirar uma página do ambiente local e construir um fluxo de publicação reproduzível. O case acadêmico usa a empresa fictícia TramaSul Têxtil como contexto para o projeto.'],
        ['Como o projeto funciona', 'O Docker empacota a página com Nginx. O GitHub Actions constrói e verifica o contêiner por HTTP antes da etapa de deploy, que usa o commit específico na instância EC2.'],
        ['O problema que investiguei', 'Uma falha no pipeline exigiu analisar os logs e rever o tempo de inicialização da aplicação. A primeira correção não resolveu. Ajustei a espera e as tentativas da checagem HTTP, executei o pipeline novamente e confirmei a atualização no navegador.'],
        ['O aprendizado', 'Publicar é só uma parte do trabalho. Ler os sinais de uma falha, testar uma hipótese e conferir o resultado tornou o processo de deploy mais compreensível.'],
        ['Contexto do case', 'A empresa e os dados institucionais pertencem a um exercício acadêmico. O projeto demonstra o processo de publicação; não representa um cliente comercial ou indicadores reais de negócio.', 'notice']
      ],
      tech: ['AWS EC2', 'Docker', 'Nginx', 'GitHub Actions', 'HTML', 'CSS'],
      repo: 'https://github.com/CaioDev-one/lab11-tramasul'
    },
    techassist: {
      category: 'DESENVOLVIMENTO · DEMONSTRAÇÃO FRONT-END',
      title: 'TechAssist OS',
      lead: 'Uma interface em React para organizar ordens de serviço de uma assistência técnica. Projeto em desenvolvimento, com foco na experiência de uso e na organização das informações.',
      sections: [
        ['A proposta', 'Reunir atendimentos em uma interface que permita localizar uma ordem, entender seu status e atualizar os detalhes com clareza.'],
        ['O que a interface permite', 'Criar e editar ordens de serviço, cadastrar técnicos e buscar ou filtrar os atendimentos por status e responsável. O painel calcula indicadores a partir das ordens filtradas.'],
        ['Tecnologias na prática', 'React e JavaScript estruturam a interface, com React Router para a navegação, Bootstrap para componentes e Vite no ambiente de desenvolvimento. Os registros são mantidos no localStorage do navegador.'],
        ['Escopo atual', 'É uma demonstração front-end em desenvolvimento. A autenticação é simulada e o projeto ainda não possui backend, banco de dados de produção ou sincronização entre dispositivos. A imagem do portfólio é uma composição ilustrativa.', 'notice']
      ],
      tech: ['React', 'JavaScript', 'React Router', 'Bootstrap', 'Vite', 'localStorage'],
      repo: 'https://github.com/CaioDev-one/ProjetoAssistenciaTecnica'
    },
    dados: {
      category: 'DADOS · PROJETO ACADÊMICO EM COLABORAÇÃO',
      title: 'Análise de dados de veículos',
      lead: 'Estudo desenvolvido por Caio Cabral Pinto e Guilherme Melo Freitas, com Python, Pandas e visualizações para explorar uma base de veículos.',
      sections: [
        ['O ponto de partida', 'Preparar dados para análise: tratar os nomes das colunas, limpar informações e organizar filtros e agrupamentos antes de visualizar as relações.'],
        ['O que foi explorado', 'O notebook compara transmissões e preços, com recortes de Toyota e Nissan a partir de 2014, e explora a relação entre potência e preço. Matplotlib e Seaborn apoiam a criação dos gráficos.'],
        ['Integração prevista', 'O repositório também contém código para exportar arquivos CSV e gráficos para o Amazon S3, usando ferramentas como Boto3 e s3fs. A presença desse código não confirma que o upload foi executado.'],
        ['Estado e autoria', 'Projeto acadêmico em colaboração, com ajustes pendentes documentados no README. A base de dados não está incluída no repositório. O gráfico de capa é ilustrativo e não apresenta resultados ou métricas do estudo.', 'notice']
      ],
      tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter', 'Amazon S3'],
      repo: 'https://github.com/CaioDev-one/TratamentoDados'
    }
  };
  const dialog = document.querySelector('#project-dialog');
  let dialogTrigger = null;
  function openProject(id, trigger) {
    if (typeof id !== 'string' || !Object.prototype.hasOwnProperty.call(projects, id) || !dialog) return;
    const project = projects[id];
    dialogTrigger = trigger || document.activeElement;
    document.querySelector('#dialog-category').textContent = project.category;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-lead').textContent = project.lead;
    const sections = document.querySelector('#dialog-sections');
    sections.replaceChildren();
    project.sections.forEach(([title, description, style]) => {
      const section = document.createElement('section');
      section.className = `dialog-section${style ? ` ${style}` : ''}`;
      const heading = document.createElement('h3');
      heading.textContent = title;
      const paragraph = document.createElement('p');
      paragraph.textContent = description;
      section.append(heading, paragraph);
      sections.append(section);
    });
    if (id === 'tramasul') {
      const labButton = document.createElement('button');
      labButton.type = 'button';
      labButton.className = 'dialog-lab-link';
      const copy = document.createElement('span');
      const title = document.createElement('strong');
      title.textContent = 'Explore o deploy em uma demonstração';
      const description = document.createElement('small');
      description.textContent = 'Compare uma publicação normal com uma falha de inicialização.';
      const plus = document.createElement('span');
      plus.setAttribute('aria-hidden', 'true');
      plus.textContent = '+';
      copy.append(title, description);
      labButton.append(copy, plus);
      labButton.addEventListener('click', () => {
        dialog.close();
        window.requestAnimationFrame(() => {
          const lab = document.querySelector('#laboratorio');
          const heading = document.querySelector('#lab-title');
          heading?.setAttribute('tabindex', '-1');
          heading?.focus({preventScroll:true});
          lab?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
        });
      });
      sections.append(labButton);
    }
    const technologyList = document.querySelector('#dialog-tech');
    technologyList.replaceChildren();
    project.tech.forEach(technology => {
      const tag = document.createElement('span');
      tag.textContent = technology;
      technologyList.append(tag);
    });
    document.querySelector('#dialog-repo').href = project.repo;
    if (typeof dialog.showModal === 'function') {
      closeMenu();
      dialog.showModal();
      document.body.classList.add('dialog-open');
      dialog.scrollTop = 0;
    } else {
      window.location.assign(project.repo);
    }
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (!button) return;
    openProject(button.dataset.project, button);
  });
  document.addEventListener('portfolio:open-project', event => {
    openProject(event.detail?.id, event.detail?.trigger);
  });
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog?.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (!document.querySelector('dialog[open]') && dialogTrigger?.isConnected && typeof dialogTrigger.focus === 'function') dialogTrigger.focus({preventScroll:true});
  });

  if ('IntersectionObserver' in window) {
    const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-15% 0px -65% 0px', threshold:0});
    document.querySelectorAll('main > section[id]').forEach(section => navObserver.observe(section));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('anticipate');
          revealObserver.unobserve(entry.target);
        }
      }), {threshold:0.08});
      document.querySelectorAll('.section-heading,.about-heading,.about-content,.skills-heading,.skill-groups,.contact-inner').forEach(element => {
        element.classList.add('reveal');
        if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('anticipate');
        revealObserver.observe(element);
      });
    }
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const progress = document.querySelector('#reading-progress-bar');
  let progressFrame = 0;
  function updateProgress() {
    progressFrame = 0;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const value = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    if (progress) progress.style.transform = `scaleX(${value})`;
  }
  function requestProgress() {
    if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', requestProgress, {passive:true});
  window.addEventListener('resize', requestProgress, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(requestProgress).observe(document.querySelector('main'));
  requestProgress();
})();
