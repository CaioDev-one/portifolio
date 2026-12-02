(() => {
  'use strict';

  function initializeDeployLab() {
    const root = document.getElementById('deploy-lab-root');
    if (!root || root.dataset.deployLabReady) return;
    root.dataset.deployLabReady = 'true';

    const icons = {
      commit: '<circle cx="7" cy="6" r="3"/><circle cx="7" cy="22" r="3"/><circle cx="23" cy="10" r="3"/><path d="M7 9v10m3-2c9 0 13 0 13-4"/>',
      build: '<path d="m16 3 12 7v13l-12 7-12-7V10l12-7Zm0 14 12-7M16 17 4 10m12 7v13M10 6.5 22 13.5"/>',
      check: '<rect x="3" y="4" width="26" height="24" rx="4"/><path d="M3 11h26M8 7.5h.1M12 7.5h.1M8 20h4l3-5 4 9 3-4h3"/>',
      publish: '<rect x="4" y="4" width="24" height="10" rx="3"/><rect x="4" y="18" width="24" height="10" rx="3"/><path d="M9 9h.1M9 23h.1M16 9h7m-7 14h7"/>'
    };
    const steps = [
      {
        name: 'Commit', label: 'Versionamento', icon: 'commit',
        title: 'Começar por uma versão conhecida.',
        description: 'Um push na branch main dispara o fluxo. O commit identifica qual versão será testada e publicada, mantendo o código e a entrega alinhados.',
        insight: 'No case TramaSul, a EC2 recebe o SHA do commit que iniciou o pipeline.',
        filename: '.github/workflows/deploy.yml',
        code: 'on:\n  push:\n    branches: [main]\n  workflow_dispatch:'
      },
      {
        name: 'Build Docker', label: 'Aplicação empacotada', icon: 'build',
        title: 'Preparar o mesmo ambiente para testar.',
        description: 'O Dockerfile usa Nginx para servir a página. O pipeline constrói a imagem e inicia um contêiner de teste antes de permitir a publicação.',
        insight: 'Construir a imagem é uma etapa. Confirmar que a aplicação responde é outra.',
        filename: 'Build e teste Docker',
        code: 'docker build -t tramasul:latest .\ndocker run -d --name teste \\\n  -p 8080:80 tramasul:latest'
      },
      {
        name: 'Checagem HTTP', label: 'Aplicação responde?', icon: 'check',
        title: 'Um contêiner iniciado ainda pode não responder.',
        description: 'A requisição HTTP verifica se a página está acessível. No cenário lento, uma checagem imediata chega cedo demais e bloqueia a próxima etapa.',
        insight: 'Compare a checagem imediata com espera e novas tentativas. O workflow real já inclui essa proteção.',
        filename: 'Checagem imediata · exemplo simplificado',
        code: 'curl --fail http://localhost:8080'
      },
      {
        name: 'Publicação EC2', label: 'Entrega condicionada', icon: 'publish',
        title: 'Avançar depois da verificação.',
        description: 'No fluxo real, o job de deploy depende do job de build e teste. Só então a EC2 recebe a versão validada e recria o contêiner da aplicação.',
        insight: 'Uma checagem que falha interrompe o caminho. Nesta demonstração, a publicação também é apenas simulada.',
        filename: 'Dependência entre jobs',
        code: 'deploy:\n  name: Deploy automatico na AWS EC2\n  needs: build-test\n  runs-on: ubuntu-latest'
      }
    ];
    const retryCode = 'sleep 5\ncurl --fail --retry 10 \\\n  --retry-all-errors --retry-delay 3 \\\n  --max-time 10 http://localhost:8080';

    root.innerHTML = `
      <div class="dl-shell">
        <div class="dl-topbar"><span class="dl-overline">TramaSul / Pipeline interativo</span><span class="dl-environment">Ambiente simulado</span></div>
        <div class="dl-setup">
          <fieldset class="dl-scenarios">
            <legend>Escolha o cenário</legend>
            <div class="dl-scenario-options">
              <label><input type="radio" name="deploy-lab-scenario" value="normal" checked><span>Inicialização normal</span></label>
              <label><input type="radio" name="deploy-lab-scenario" value="slow"><span>Inicialização lenta</span></label>
            </div>
          </fieldset>
          <div class="dl-controls">
            <button type="button" class="dl-button dl-primary" data-dl-action="run"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" fill="currentColor"/></svg><span>Executar demonstração</span></button>
            <button type="button" class="dl-button dl-secondary" data-dl-action="pause" hidden>Pausar</button>
            <button type="button" class="dl-button dl-reset" data-dl-action="reset" disabled>Reiniciar</button>
          </div>
        </div>
        <div class="dl-flow" role="group" aria-label="Explorar as etapas do pipeline">
          ${steps.map((step, index) => `
            <button type="button" class="dl-step" data-dl-step="${index}" data-state="waiting" aria-pressed="${index === 0}" aria-controls="deploy-lab-detail">
              <span class="dl-step-top"><svg viewBox="0 0 32 32" aria-hidden="true">${icons[step.icon]}</svg><span class="dl-step-status">Aguardando</span></span>
              <span class="dl-step-name">${step.name}</span><span class="dl-step-label">${step.label}</span>
            </button>`).join('')}
        </div>
        <p class="dl-flow-hint">Selecione uma etapa para entender sua função. A seleção não executa o fluxo.</p>
        <div class="dl-workspace">
          <div class="dl-runtime">
            <div class="dl-runtime-heading"><span class="dl-overline">Execução</span><span class="dl-run-badge" data-dl="badge">Aguardando início</span></div>
            <div class="dl-run-summary" role="status" aria-live="polite" aria-atomic="true"><h3 data-dl="headline">Pronto para explorar.</h3><p data-dl="summary">Inicie a demonstração para acompanhar o caminho do commit até uma publicação simulada.</p></div>
            <div class="dl-progress" aria-hidden="true"><span></span></div>
            <div class="dl-terminal">
              <div class="dl-terminal-header"><span>Registro da demonstração</span><span class="dl-terminal-label">SAÍDA ILUSTRATIVA</span></div>
              <ol class="dl-log" aria-label="Eventos da simulação" aria-live="off"></ol>
            </div>
            <div class="dl-recovery" hidden>
              <span class="dl-recovery-label">Diagnóstico</span><h4>A checagem chegou antes da aplicação.</h4>
              <p>Neste cenário, o Nginx ainda está iniciando. A espera e as novas tentativas permitem verificar novamente antes de liberar a publicação.</p>
              <button type="button" class="dl-button dl-repair" data-dl-action="repair">Aplicar espera e novas tentativas</button>
            </div>
          </div>
          <div class="dl-detail" id="deploy-lab-detail" role="region" aria-labelledby="deploy-lab-detail-title">
            <div class="dl-detail-heading"><span class="dl-overline">Por dentro da etapa</span><span class="dl-detail-step" data-dl="detail-step">Commit</span></div>
            <h3 id="deploy-lab-detail-title"></h3><p class="dl-detail-description"></p>
            <div class="dl-code"><div class="dl-code-heading"><span data-dl="filename"></span><span>LEITURA</span></div><pre tabindex="0" aria-label="Trecho ilustrativo de configuração"><code></code></pre></div>
            <p class="dl-insight"></p>
          </div>
        </div>
        <div class="dl-footer"><p>Demonstração local baseada no case TramaSul. Não executa comandos nem acessa a AWS.</p><a href="https://github.com/CaioDev-one/lab11-tramasul/blob/main/.github/workflows/deploy.yml" target="_blank" rel="noopener noreferrer">Ver workflow real no GitHub<span class="dl-sr-only"> (abre em nova aba)</span></a></div>
      </div>`;

    const element = (selector) => root.querySelector(selector);
    const stageButtons = [...root.querySelectorAll('[data-dl-step]')];
    const scenarioInputs = [...root.querySelectorAll('input[name="deploy-lab-scenario"]')];
    const runButton = element('[data-dl-action="run"]');
    const pauseButton = element('[data-dl-action="pause"]');
    const resetButton = element('[data-dl-action="reset"]');
    const repairButton = element('[data-dl-action="repair"]');
    const log = element('.dl-log');
    const detailTitle = element('#deploy-lab-detail-title');
    const statusNames = {waiting: 'Aguardando', active: 'Em execução', complete: 'Concluída', failed: 'Falhou', blocked: 'Bloqueada'};
    let state;
    let timer = null;
    let pending = null;
    let queue = [];
    let remaining = 0;
    let deadline = 0;
    let runToken = 0;

    function clearSchedule() {
      runToken += 1;
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
      pending = null;
      queue = [];
      remaining = 0;
      deadline = 0;
    }

    function appendLog(kind, text) {
      const line = document.createElement('li');
      line.className = `dl-log-line dl-log-${kind}`;
      const label = document.createElement('span');
      label.className = 'dl-log-kind';
      label.textContent = {info: 'INFO', success: 'OK', warning: 'AVISO'}[kind];
      const message = document.createElement('span');
      message.textContent = text;
      line.append(label, message);
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
    }

    function renderDetail() {
      const step = steps[state.selected];
      const fixedCheck = state.selected === 2 && state.repaired;
      element('[data-dl="detail-step"]').textContent = step.name;
      detailTitle.textContent = fixedCheck ? 'Dar tempo para a aplicação responder.' : step.title;
      element('.dl-detail-description').textContent = fixedCheck
        ? 'A espera inicial evita uma verificação imediata. Se a aplicação ainda não responder, o curl tenta novamente dentro dos limites configurados. A proteção é aplicada nesta simulação.'
        : step.description;
      element('[data-dl="filename"]').textContent = fixedCheck ? 'Espera e retries · trecho do workflow' : step.filename;
      element('.dl-code code').textContent = fixedCheck ? retryCode : step.code;
      element('.dl-insight').textContent = fixedCheck
        ? 'No workflow real: espera de 5 segundos, até 10 retries e intervalo de 3 segundos. Esta demonstração usa tempos abreviados.'
        : step.insight;
      stageButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === state.selected)));
    }

    function render() {
      const running = state.phase === 'running';
      const paused = state.phase === 'paused';
      root.dataset.phase = state.phase;
      stageButtons.forEach((button, index) => {
        const stageState = state.stages[index];
        button.dataset.state = paused && stageState === 'active' ? 'paused' : stageState;
        button.querySelector('.dl-step-status').textContent = paused && stageState === 'active' ? 'Pausada' : statusNames[stageState];
      });
      element('[data-dl="badge"]').textContent = {
        idle: 'Aguardando início', running: 'Simulação em andamento', paused: 'Simulação pausada',
        blocked: 'Publicação bloqueada', complete: 'Simulação concluída'
      }[state.phase];
      element('[data-dl="headline"]').textContent = paused ? 'Demonstração pausada.' : state.headline;
      element('[data-dl="summary"]').textContent = paused
        ? state.pauseReason || 'Retome para continuar da mesma etapa, ou reinicie a demonstração.'
        : state.summary;
      runButton.disabled = running || paused;
      runButton.querySelector('span').textContent = running ? 'Executando demonstração' : paused ? 'Execução pausada' : state.phase === 'idle' ? 'Executar demonstração' : 'Executar novamente';
      pauseButton.hidden = !running && !paused;
      pauseButton.textContent = paused ? 'Retomar' : 'Pausar';
      resetButton.disabled = state.phase === 'idle';
      element('.dl-recovery').hidden = state.phase !== 'blocked';
      const completed = state.stages.filter(status => status === 'complete').length;
      element('.dl-progress span').style.width = `${completed / steps.length * 100}%`;
      renderDetail();
    }

    function reset(scenario = state?.scenario || 'normal', announceChange = false) {
      clearSchedule();
      state = {
        scenario, phase: 'idle', selected: 0, inspected: false, repaired: false,
        stages: ['waiting', 'waiting', 'waiting', 'waiting'],
        headline: 'Pronto para explorar.',
        summary: announceChange
          ? `Cenário ${scenario === 'slow' ? 'de inicialização lenta' : 'de inicialização normal'} selecionado. Execute a demonstração para começar.`
          : 'Inicie a demonstração para acompanhar o caminho do commit até uma publicação simulada.'
      };
      scenarioInputs.forEach(input => { input.checked = input.value === scenario; });
      log.replaceChildren();
      appendLog('info', 'Aguardando execução. Nenhuma conexão externa será feita.');
      render();
    }

    function schedule() {
      if (state.phase !== 'running') return;
      if (!pending) {
        pending = queue.shift();
        if (!pending) return;
        remaining = pending.delay;
      }
      const token = runToken;
      deadline = performance.now() + remaining;
      timer = window.setTimeout(() => {
        if (token !== runToken || state.phase !== 'running' || !root.isConnected) return;
        timer = null;
        const event = pending;
        pending = null;
        remaining = 0;
        event.action();
        if (state.phase === 'running') schedule();
      }, remaining);
    }

    function startStage(index, headline, summary) {
      state.stages[index] = 'active';
      if (!state.inspected) state.selected = index;
      state.headline = headline;
      state.summary = summary;
    }

    function completeSimulation() {
      const controlHadFocus = document.activeElement === pauseButton;
      state.stages[3] = 'complete';
      state.phase = 'complete';
      state.headline = 'Simulação concluída.';
      state.summary = state.repaired
        ? 'A nova checagem respondeu e liberou a publicação simulada. A espera e os retries mudaram o resultado deste cenário.'
        : 'Todas as etapas foram verificadas neste cenário. Experimente a inicialização lenta para investigar uma falha.';
      appendLog('success', 'Publicação simulada concluída. A AWS não foi acessada.');
      render();
      if (controlHadFocus) runButton.focus({preventScroll: true});
    }

    function passHttpCheck() {
      state.stages[2] = 'complete';
      appendLog('success', 'Resposta simulada recebida: HTTP 200. Checagem aprovada.');
      startStage(3, 'Verificação aprovada. Próxima etapa liberada.', 'O job de publicação depende do teste anterior. Aqui, apenas representamos essa entrega na EC2.');
      appendLog('info', 'Dependência atendida. Iniciando publicação simulada.');
      render();
    }

    function blockHttpCheck() {
      const controlHadFocus = document.activeElement === pauseButton;
      state.stages[2] = 'failed';
      state.stages[3] = 'blocked';
      state.phase = 'blocked';
      state.selected = 2;
      state.headline = 'A resposta ainda não chegou.';
      state.summary = 'A checagem imediata falhou durante a inicialização lenta. O fluxo foi interrompido antes da publicação simulada.';
      appendLog('warning', 'Checagem imediata: a aplicação simulada ainda não respondeu.');
      appendLog('warning', 'Publicação bloqueada. A etapa anterior precisa ser verificada.');
      queue = [];
      render();
      if (controlHadFocus) repairButton.focus({preventScroll: true});
    }

    function run() {
      if (state.phase === 'running' || state.phase === 'paused') return;
      reset(state.scenario);
      state.phase = 'running';
      log.replaceChildren();
      startStage(0, 'Uma versão conhecida inicia o fluxo.', 'O commit na branch main identifica o código que seguirá pelas etapas da demonstração.');
      appendLog('info', `Cenário: inicialização ${state.scenario === 'slow' ? 'lenta' : 'normal'}.`);
      appendLog('success', 'Evento de push na branch main reconhecido na simulação.');
      render();
      queue = [
        {delay: 700, action() {
          state.stages[0] = 'complete';
          startStage(1, 'Preparando o contêiner de teste.', 'A imagem reúne a página HTML e o Nginx. Primeiro verificamos esse ambiente; depois, a resposta HTTP.');
          appendLog('info', 'Build ilustrativo: imagem Docker com Nginx e index.html.');
          render();
        }},
        {delay: 900, action() {
          appendLog('success', 'Imagem preparada. Contêiner de teste iniciado na simulação.');
        }},
        {delay: 650, action() {
          state.stages[1] = 'complete';
          startStage(2, 'A aplicação já está respondendo?', 'Uma checagem HTTP imediata representa o ponto de decisão deste cenário.');
          appendLog('info', 'Checagem ilustrativa: curl --fail http://localhost:8080');
          render();
        }},
        {delay: 1000, action() { state.scenario === 'slow' ? blockHttpCheck() : passHttpCheck(); }},
        {delay: 1000, action: completeSimulation}
      ];
      schedule();
    }

    function pause(reason) {
      if (state.phase !== 'running') return;
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
        remaining = Math.max(0, deadline - performance.now());
      }
      state.phase = 'paused';
      state.pauseReason = reason || '';
      render();
    }

    function resume() {
      if (state.phase !== 'paused') return;
      state.phase = 'running';
      state.pauseReason = '';
      render();
      schedule();
    }

    function repair() {
      if (state.phase !== 'blocked') return;
      clearSchedule();
      state.phase = 'running';
      state.repaired = true;
      state.inspected = false;
      state.selected = 2;
      state.stages[3] = 'waiting';
      startStage(2, 'Espera e novas tentativas aplicadas.', 'O cenário será verificado novamente. No workflow real, essas regras dão tempo para a aplicação responder.');
      appendLog('info', 'Proteção aplicada: espera inicial e retries, com tempos abreviados.');
      render();
      // The clicked control is now hidden; keep keyboard focus on the active control.
      pauseButton.focus({preventScroll: true});
      queue = [
        {delay: 1100, action() { appendLog('info', 'Nova tentativa de checagem HTTP nesta simulação.'); }},
        {delay: 900, action: passHttpCheck},
        {delay: 1000, action: completeSimulation}
      ];
      schedule();
    }

    stageButtons.forEach((button, index) => button.addEventListener('click', () => {
      state.selected = index;
      state.inspected = true;
      renderDetail();
    }));
    scenarioInputs.forEach(input => input.addEventListener('change', () => {
      if (input.checked) reset(input.value, true);
    }));
    runButton.addEventListener('click', run);
    resetButton.addEventListener('click', () => {
      reset();
      runButton.focus({preventScroll: true});
    });
    pauseButton.addEventListener('click', () => state.phase === 'paused' ? resume() : pause());
    repairButton.addEventListener('click', repair);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause('A demonstração foi pausada quando você saiu da aba. Selecione Retomar para continuar.');
    });
    window.addEventListener('pagehide', () => pause('A demonstração foi pausada. Selecione Retomar para continuar.'));
    reset();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDeployLab, {once: true});
  } else {
    initializeDeployLab();
  }
})();
