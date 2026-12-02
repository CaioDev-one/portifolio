(() => {
  'use strict';

  function initializeCommandPalette() {
    const root = document.querySelector('#command-root');
    if (!root || root.dataset.commandReady === 'true') return;
    root.dataset.commandReady = 'true';

    const commands = [
      {
        id: 'project-tramasul', group: 'projects', type: 'project', projectId: 'tramasul',
        title: 'TramaSul Têxtil', description: 'AWS EC2 · Docker · Nginx · GitHub Actions',
        keywords: 'cloud devops deploy pipeline automacao publicacao infraestrutura container conteiner academico',
        icon: 'cloud', hint: 'Detalhes'
      },
      {
        id: 'project-techassist', group: 'projects', type: 'project', projectId: 'techassist',
        title: 'TechAssist OS', description: 'React · JavaScript · Ordens de serviço',
        keywords: 'desenvolvimento frontend front end interface bootstrap vite assistencia tecnica localstorage filtros',
        icon: 'code', hint: 'Detalhes'
      },
      {
        id: 'project-dados', group: 'projects', type: 'project', projectId: 'dados',
        title: 'Dados de veículos', description: 'Python · Pandas · Matplotlib · Seaborn',
        keywords: 'tratamentodados analise exploratoria visualizacao jupyter notebook dados colaboracao guilherme s3',
        icon: 'chart', hint: 'Detalhes'
      },
      {
        id: 'section-projetos', group: 'sections', type: 'section', target: 'projetos',
        title: 'Todos os projetos', description: 'Conheça a seleção de trabalhos e estudos.',
        keywords: 'projeto portfolio trabalhos cases selecao codigo', icon: 'grid', hint: 'Seção'
      },
      {
        id: 'section-laboratorio', group: 'sections', type: 'section', target: 'laboratorio',
        title: 'Laboratório interativo', description: 'Explore as demonstrações do portfólio.',
        keywords: 'laboratorio lab interatividade demonstracao demo simulacao experimentar', icon: 'lab', hint: 'Seção'
      },
      {
        id: 'section-sobre', group: 'sections', type: 'section', target: 'sobre',
        title: 'Sobre Caio', description: 'Formação, trajetória e interesses em tecnologia.',
        keywords: 'sobre caio cabral pinto historia trajetoria senai ads formacao producao grafica perfil',
        icon: 'person', hint: 'Seção'
      },
      {
        id: 'section-conhecimentos', group: 'sections', type: 'section', target: 'conhecimentos',
        title: 'Conhecimentos', description: 'Tecnologias e ferramentas que venho explorando.',
        keywords: 'conhecimentos habilidades skills ferramentas tecnologias estudos java sql mysql streamlit git',
        icon: 'layers', hint: 'Seção'
      },
      {
        id: 'section-contato', group: 'sections', type: 'section', target: 'contato',
        title: 'Conexões', description: 'Encontre meu perfil e acompanhe os projetos.',
        keywords: 'contato contatos conexoes github redes conectar perfil', icon: 'connection', hint: 'Seção'
      },
      {
        id: 'external-github', group: 'external', type: 'link',
        title: 'Perfil no GitHub', description: 'CaioDev-one · Abre em uma nova aba.',
        keywords: 'github git repositorios codigo fonte perfil publico',
        href: 'https://github.com/CaioDev-one', icon: 'code', hint: 'Na web'
      }
    ];
    const groupNames = {projects: 'Projetos', sections: 'Navegar pelo portfólio', external: 'Continuar explorando'};
    const groupOrder = ['projects', 'sections', 'external'];
    const iconPaths = {
      search: 'm21 21-4.4-4.4M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z',
      close: 'm6 6 12 12M18 6 6 18',
      cloud: 'M7 19a5 5 0 0 1-1-9.9A6.5 6.5 0 0 1 18.5 8a5.5 5.5 0 0 1-.5 11H7Z',
      code: 'm8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
      chart: 'M4 3v17h17M8 15v-4M13 15V7M18 15V4',
      grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
      lab: 'M9 3h6M10 3v7l-6 9a1.3 1.3 0 0 0 1.1 2h13.8a1.3 1.3 0 0 0 1.1-2l-6-9V3M8 15h8',
      person: 'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
      layers: 'm12 3 10 6-10 6L2 9l10-6ZM2 15l10 6 10-6M2 12l10 6 10-6',
      connection: 'm10 13 4-4M8 15l-1.5 1.5a3.5 3.5 0 0 1-5-5L6 7a3.5 3.5 0 0 1 5 0M13 17a3.5 3.5 0 0 0 5 0l4.5-4.5a3.5 3.5 0 0 0-5-5L16 9'
    };

    function icon(name) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', iconPaths[name] || iconPaths.grid);
      svg.append(path);
      return svg;
    }

    // Only this static shell uses HTML. Queries and result text are inserted as text.
    root.innerHTML = `
      <dialog class="cmd-dialog" id="cmd-dialog" aria-labelledby="cmd-title" aria-describedby="cmd-description">
        <div class="cmd-header">
          <div class="cmd-heading">
            <p class="cmd-eyebrow">EXPLORAR O PORTFÓLIO</p>
            <h2 class="cmd-title" id="cmd-title">Navegação rápida</h2>
          </div>
          <button class="cmd-close" type="button" aria-label="Fechar navegação rápida">
            <span>Fechar</span><kbd class="cmd-kbd">Esc</kbd>
          </button>
        </div>
        <p class="cmd-description" id="cmd-description">Encontre projetos, tecnologias ou seções.</p>
        <div class="cmd-search-wrap">
          <div class="cmd-search-icon" aria-hidden="true"></div>
          <input class="cmd-input" id="cmd-query" type="search" role="combobox"
            placeholder="Busque por Python, Cloud, Sobre…" maxlength="100" autocomplete="off"
            autocapitalize="none" spellcheck="false" aria-label="Buscar projetos, tecnologias ou seções"
            aria-controls="cmd-results" aria-expanded="false" aria-autocomplete="list"
            aria-haspopup="listbox" aria-describedby="cmd-help" autofocus>
          <button class="cmd-clear" type="button" aria-label="Limpar busca" hidden></button>
        </div>
        <div class="cmd-viewport">
          <div class="cmd-results" id="cmd-results" role="listbox" aria-label="Comandos disponíveis"></div>
          <div class="cmd-empty" hidden>
            <span class="cmd-empty-icon" aria-hidden="true"></span>
            <p class="cmd-empty-title">Nenhum resultado encontrado.</p>
            <p class="cmd-empty-description">Tente o nome de um projeto, uma tecnologia ou uma seção.</p>
            <button class="cmd-reset" type="button">Ver todos os comandos</button>
          </div>
        </div>
        <div class="cmd-footer">
          <p class="cmd-help" id="cmd-help"><span><kbd class="cmd-kbd">↑</kbd><kbd class="cmd-kbd">↓</kbd> navegar</span><span><kbd class="cmd-kbd">Enter</kbd> abrir</span></p>
          <span class="cmd-count" aria-hidden="true"></span>
        </div>
        <p class="cmd-sr-only" id="cmd-status" role="status" aria-live="polite" aria-atomic="true"></p>
      </dialog>`;

    const dialog = root.querySelector('.cmd-dialog');
    const query = root.querySelector('.cmd-input');
    const results = root.querySelector('.cmd-results');
    const viewport = root.querySelector('.cmd-viewport');
    const emptyState = root.querySelector('.cmd-empty');
    const emptyDescription = root.querySelector('.cmd-empty-description');
    const clearButton = root.querySelector('.cmd-clear');
    const count = root.querySelector('.cmd-count');
    const status = root.querySelector('#cmd-status');
    root.querySelector('.cmd-search-icon').append(icon('search'));
    root.querySelector('.cmd-empty-icon').append(icon('search'));
    clearButton.append(icon('close'));
    const mobileCloseIcon = icon('close');
    mobileCloseIcon.classList.add('cmd-close-mobile');
    root.querySelector('.cmd-close').append(mobileCloseIcon);

    const platform = navigator.userAgentData?.platform || navigator.platform || '';
    const usesCommandKey = /mac|iphone|ipad|ipod/i.test(platform);
    document.querySelectorAll('[data-command-shortcut]').forEach(element => {
      element.textContent = usesCommandKey ? '⌘ K' : 'Ctrl K';
    });

    function updateOpeners(expanded) {
      document.querySelectorAll('[data-command-open]').forEach(element => {
        element.setAttribute('aria-controls', 'cmd-dialog');
        element.setAttribute('aria-haspopup', 'dialog');
        element.setAttribute('aria-expanded', String(expanded));
        element.setAttribute('aria-keyshortcuts', usesCommandKey ? 'Meta+K' : 'Control+K');
      });
    }
    updateOpeners(false);

    function normalize(value) {
      return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('pt-BR').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    commands.forEach(command => {
      command.normalizedTitle = normalize(command.title);
      command.searchText = normalize(`${command.title} ${command.description} ${command.keywords} ${groupNames[command.group]}`);
    });

    let visibleCommands = [];
    let optionElements = [];
    let selectedIndex = -1;
    let previousFocus = null;
    let restoreFocusOnClose = true;
    let actionAfterClose = null;

    function otherDialogIsOpen() {
      return [...document.querySelectorAll('dialog[open]')].some(element => element !== dialog);
    }

    function focusableReturnTarget(element) {
      return element instanceof HTMLElement && element.isConnected && !element.hasAttribute('disabled') &&
        !element.closest('[hidden], [inert]') && element.getClientRects().length > 0;
    }

    function returnTarget(preferred = previousFocus) {
      if (focusableReturnTarget(preferred)) return preferred;
      return [...document.querySelectorAll('[data-command-open], .brand')].find(focusableReturnTarget) || null;
    }

    function selectResult(index, scroll = false) {
      if (!optionElements.length) {
        selectedIndex = -1;
        query.removeAttribute('aria-activedescendant');
        return;
      }
      selectedIndex = (index + optionElements.length) % optionElements.length;
      optionElements.forEach((element, optionIndex) => {
        element.setAttribute('aria-selected', String(optionIndex === selectedIndex));
      });
      const selected = optionElements[selectedIndex];
      query.setAttribute('aria-activedescendant', selected.id);
      if (scroll) selected.scrollIntoView({block: 'nearest', behavior: 'auto'});
    }

    function renderCommands() {
      const normalizedQuery = normalize(query.value);
      const tokens = normalizedQuery.split(' ').filter(Boolean);
      const matches = commands.filter(command => {
        if (command.type === 'section' && !document.getElementById(command.target)) return false;
        return tokens.every(token => command.searchText.includes(token));
      }).map(command => {
        let score = 0;
        if (normalizedQuery && command.normalizedTitle === normalizedQuery) score += 100;
        if (normalizedQuery && command.normalizedTitle.startsWith(normalizedQuery)) score += 40;
        score += tokens.filter(token => command.normalizedTitle.includes(token)).length * 10;
        return {command, score};
      });

      results.replaceChildren();
      visibleCommands = [];
      optionElements = [];

      groupOrder.forEach(group => {
        const groupMatches = matches.filter(match => match.command.group === group)
          .sort((a, b) => b.score - a.score);
        if (!groupMatches.length) return;
        const groupElement = document.createElement('div');
        groupElement.className = 'cmd-group';
        groupElement.setAttribute('role', 'group');
        groupElement.setAttribute('aria-labelledby', `cmd-group-${group}`);
        const label = document.createElement('h3');
        label.id = `cmd-group-${group}`;
        label.className = 'cmd-group-label';
        label.textContent = groupNames[group];
        groupElement.append(label);

        groupMatches.forEach(({command}) => {
          const option = document.createElement(command.type === 'link' ? 'a' : 'div');
          option.className = 'cmd-option';
          option.id = `cmd-option-${command.id}`;
          option.dataset.commandId = command.id;
          option.setAttribute('role', 'option');
          option.setAttribute('aria-selected', 'false');
          option.tabIndex = -1;
          if (command.type === 'link') {
            option.href = command.href;
            option.target = '_blank';
            option.rel = 'noopener noreferrer';
          }
          const iconContainer = document.createElement('span');
          iconContainer.className = 'cmd-option-icon';
          iconContainer.append(icon(command.icon));
          const copy = document.createElement('span');
          copy.className = 'cmd-option-copy';
          const title = document.createElement('span');
          title.className = 'cmd-option-title';
          title.textContent = command.title;
          const description = document.createElement('span');
          description.className = 'cmd-option-description';
          description.textContent = command.description;
          copy.append(title, description);
          const hint = document.createElement('span');
          hint.className = 'cmd-option-hint';
          hint.textContent = command.hint;
          option.append(iconContainer, copy, hint);
          visibleCommands.push(command);
          optionElements.push(option);
          groupElement.append(option);
        });
        results.append(groupElement);
      });

      const total = visibleCommands.length;
      clearButton.hidden = query.value.length === 0;
      results.hidden = total === 0;
      emptyState.hidden = total !== 0;
      if (!total) {
        emptyDescription.textContent = query.value.trim()
          ? `Não encontramos “${query.value.trim()}”. Tente outro projeto, tecnologia ou seção.`
          : 'Os comandos estarão disponíveis quando as seções forem carregadas.';
      }
      const countText = `${total} ${total === 1 ? 'resultado' : 'resultados'}`;
      count.textContent = countText;
      status.textContent = total ? countText : 'Nenhum resultado encontrado. Tente outra busca.';
      viewport.scrollTop = 0;
      selectResult(0);
    }

    function openPalette(trigger) {
      if (dialog.open || otherDialogIsOpen() || typeof dialog.showModal !== 'function') return;
      previousFocus = trigger instanceof HTMLElement ? trigger : document.activeElement;
      restoreFocusOnClose = true;
      actionAfterClose = null;
      query.value = '';
      renderCommands();
      dialog.showModal();
      document.body.classList.add('cmd-is-open');
      query.setAttribute('aria-expanded', 'true');
      updateOpeners(true);
      document.dispatchEvent(new CustomEvent('portfolio:commands-open'));
      query.focus({preventScroll: true});
    }

    function closePalette({restoreFocus = true, afterClose = null} = {}) {
      if (!dialog.open) return;
      restoreFocusOnClose = restoreFocus;
      actionAfterClose = afterClose;
      dialog.close();
    }

    function navigateToSection(targetId) {
      if (otherDialogIsOpen()) return;
      const section = document.getElementById(targetId);
      if (!section) return;
      const heading = section.querySelector('h1, h2, h3') || section;
      const hadTabIndex = heading.hasAttribute('tabindex');
      if (!hadTabIndex) {
        heading.setAttribute('tabindex', '-1');
        heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), {once: true});
      }
      heading.focus({preventScroll: true});
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'start'});
      const hash = `#${targetId}`;
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    }

    function runCommand(command) {
      if (!command) return;
      if (command.type === 'project') {
        const trigger = returnTarget();
        closePalette({restoreFocus: false, afterClose: () => {
          if (otherDialogIsOpen()) return;
          document.dispatchEvent(new CustomEvent('portfolio:open-project', {
            detail: {id: command.projectId, trigger}
          }));
        }});
      } else if (command.type === 'section') {
        closePalette({restoreFocus: false, afterClose: () => navigateToSection(command.target)});
      } else {
        // The real anchor handles external navigation within the user gesture.
        closePalette();
      }
    }

    query.addEventListener('input', renderCommands);
    query.addEventListener('keydown', event => {
      if (event.isComposing) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        selectResult(selectedIndex + (event.key === 'ArrowDown' ? 1 : -1), true);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        optionElements[selectedIndex]?.click();
      }
    });

    results.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const option = event.target.closest('.cmd-option');
      const index = optionElements.indexOf(option);
      if (index !== -1 && index !== selectedIndex) selectResult(index);
    });
    results.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button === 0 && event.target instanceof Element && event.target.closest('.cmd-option')) {
        event.preventDefault();
      }
    });
    results.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const option = event.target.closest('.cmd-option');
      const command = visibleCommands.find(item => item.id === option?.dataset.commandId);
      if (!command) return;
      if (command.type !== 'link') event.preventDefault();
      runCommand(command);
    });

    function resetSearch() {
      query.value = '';
      renderCommands();
      query.focus({preventScroll: true});
    }
    clearButton.addEventListener('click', resetSearch);
    root.querySelector('.cmd-reset').addEventListener('click', resetSearch);
    root.querySelector('.cmd-close').addEventListener('click', () => closePalette());
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      closePalette();
    });

    let pointerStartedOutside = false;
    function isOutsideDialog(event) {
      if (event.target !== dialog) return false;
      const bounds = dialog.getBoundingClientRect();
      return event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;
    }
    dialog.addEventListener('pointerdown', event => {
      pointerStartedOutside = isOutsideDialog(event);
    });
    dialog.addEventListener('click', event => {
      if (pointerStartedOutside && isOutsideDialog(event)) closePalette();
      pointerStartedOutside = false;
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('cmd-is-open');
      query.setAttribute('aria-expanded', 'false');
      query.removeAttribute('aria-activedescendant');
      updateOpeners(false);
      const afterClose = actionAfterClose;
      const restore = restoreFocusOnClose;
      const focusTarget = returnTarget();
      actionAfterClose = null;
      restoreFocusOnClose = true;
      // The next frame follows native dialog focus restoration. A project handoff
      // never schedules a second focus call that could steal focus from its modal.
      window.requestAnimationFrame(() => {
        if (dialog.open || otherDialogIsOpen()) return;
        if (afterClose) afterClose();
        else if (restore && focusTarget) focusTarget.focus({preventScroll: true});
      });
    });

    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest('[data-command-open]');
      if (!trigger || otherDialogIsOpen()) return;
      event.preventDefault();
      openPalette(trigger);
    });

    document.addEventListener('keydown', event => {
      if (event.defaultPrevented || event.isComposing || event.altKey ||
        !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
      if (otherDialogIsOpen()) return;
      event.preventDefault();
      if (dialog.open) closePalette();
      else openPalette(document.activeElement);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCommandPalette, {once: true});
  } else {
    initializeCommandPalette();
  }
})();
