'use strict';

let pilotos = [];
let equipeAtual = 'todas';
let termoBusca = '';
let limiteVisivel = 6;

const btnMenu = document.getElementById('btn-menu');
const menuLista = document.getElementById('menu-lista');
const btnContraste = document.getElementById('btn-contraste');
const listaPilotos = document.getElementById('lista-pilotos');
const statusVitrine = document.getElementById('status-vitrine');
const pilotoEscolhido = document.getElementById('piloto-escolhido');
const btnCarregarMais = document.getElementById('btn-carregar-mais');
const btnRecarregarApi = document.getElementById('btn-recarregar-api');
const formReserva = document.getElementById('form-reserva');
const inputCep = document.getElementById('cep');
const inputTelefone = document.getElementById('telefone');
const feedbackFormulario = document.getElementById('feedback-formulario');

btnMenu.addEventListener('click', () => {
  const aberto = menuLista.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', String(aberto));
});

function aplicarAltoContraste(ativo) {
  document.body.classList.toggle('alto-contraste', ativo);
  btnContraste.setAttribute('aria-pressed', String(ativo));
  if (ativo) {
    localStorage.setItem('alto-contraste', 'true');
  } else {
    localStorage.removeItem('alto-contraste');
  }
}

btnContraste.addEventListener('click', () => {
  aplicarAltoContraste(!document.body.classList.contains('alto-contraste'));
});

async function carregarDadosOpenF1() {
  statusVitrine.textContent = 'Carregando grid da OpenF1 API...';
  btnRecarregarApi.disabled = true;

  try {
    const [resSessao, resPilotos] = await Promise.all([
      fetch('https://api.openf1.org/v1/sessions?session_key=latest'),
      fetch('https://api.openf1.org/v1/drivers?session_key=latest')
    ]);

    if (!resSessao.ok || !resPilotos.ok) {
      throw new Error('Erro ao consultar OpenF1');
    }

    const sessoes = await resSessao.json();
    const dadosPilotos = await resPilotos.json();
    const sessao = sessoes[0];

    if (sessao) {
      document.getElementById('sessao-ao-vivo').textContent =
        `AO VIVO • ${sessao.circuit_short_name} ${sessao.year} • ${sessao.session_name}`;
      document.getElementById('meta-circuito').textContent = sessao.circuit_short_name;
      document.getElementById('meta-sessao').textContent = `${sessao.session_name} ${sessao.year}`;
    }

    pilotos = dadosPilotos
      .filter((p) => p.full_name && p.driver_number != null)
      .sort((a, b) => a.driver_number - b.driver_number);

    document.getElementById('meta-total-pilotos').textContent = pilotos.length;

    pilotoEscolhido.innerHTML =
      '<option value="">Selecione um piloto...</option>' +
      pilotos
        .map((p) => `<option value="${p.full_name} (#${p.driver_number})">#${p.driver_number} — ${p.full_name} (${p.team_name})</option>`)
        .join('');

    renderizarVitrine();
  } catch (erro) {
    console.error(erro);
    statusVitrine.textContent = 'Erro ao carregar pilotos da OpenF1.';
  } finally {
    btnRecarregarApi.disabled = false;
  }
}

async function carregarCalendario() {
  const statusCal = document.getElementById('status-calendario');
  const proximaEl = document.getElementById('proxima-corrida');
  const listaCal = document.getElementById('lista-calendario');

  try {
    const agora = new Date();
    let ano = agora.getFullYear();
    let res = await fetch(`https://api.openf1.org/v1/meetings?year=${ano}`);
    if (!res.ok) throw new Error('Erro ao buscar calendário');

    let eventos = (await res.json()).filter((m) => !m.meeting_name.toLowerCase().includes('testing'));
    let futuras = eventos.filter((m) => new Date(m.date_start) > agora);

    if (futuras.length === 0) {
      ano += 1;
      res = await fetch(`https://api.openf1.org/v1/meetings?year=${ano}`);
      if (res.ok) {
        eventos = (await res.json()).filter((m) => !m.meeting_name.toLowerCase().includes('testing'));
        futuras = eventos.filter((m) => new Date(m.date_start) > agora);
      }
    }

    const proxima = futuras[0] || eventos[eventos.length - 1];
    if (proxima) {
      const dataGp = new Date(proxima.date_start);
      const dias = Math.max(0, Math.ceil((dataGp - agora) / (1000 * 60 * 60 * 24)));
      const dataTxt = dataGp.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

      proximaEl.innerHTML = `
        <div class="destaque-corrida-conteudo">
          <div class="destaque-corrida-info">
            <span class="destaque-corrida-kicker">Próximo GP • Temporada ${ano}</span>
            <div class="destaque-corrida-topo">
              ${proxima.country_flag ? `<img src="${proxima.country_flag}" alt="${proxima.country_name}" class="destaque-corrida-bandeira" width="40" height="24">` : ''}
              <h3>${proxima.meeting_name}</h3>
            </div>
            <p class="destaque-corrida-meta">${proxima.circuit_short_name} — ${proxima.country_name} • ${dataTxt}</p>
          </div>
          <div class="destaque-corrida-contagem">
            <span class="destaque-corrida-dias">${dias}</span>
            <span class="destaque-corrida-label">dias para a etapa</span>
          </div>
        </div>
      `;
    }

    const lista = (futuras.length ? futuras : eventos).slice(0, 6);
    listaCal.innerHTML = lista
      .map((gp) => `
        <article class="card-gp">
          <div class="card-gp-topo">
            <span class="card-gp-data">${new Date(gp.date_start).toLocaleDateString('pt-BR')}</span>
            ${gp.country_flag ? `<img src="${gp.country_flag}" alt="${gp.country_name}" class="card-gp-bandeira" width="32" height="20">` : ''}
          </div>
          <h3>${gp.meeting_name}</h3>
          <p class="card-gp-circuito">${gp.circuit_short_name} • ${gp.country_name}</p>
        </article>
      `)
      .join('');

    statusCal.textContent = `Exibindo ${lista.length} etapas de ${ano}.`;
  } catch (erro) {
    console.error(erro);
    statusCal.textContent = 'Não foi possível carregar o calendário agora.';
  }
}

function renderizarVitrine() {
  const filtrados = pilotos.filter((p) => {
    const bateEquipe = equipeAtual === 'todas' || p.team_name === equipeAtual;
    const bateBusca = !termoBusca || `${p.full_name} ${p.team_name} ${p.driver_number}`.toLowerCase().includes(termoBusca);
    return bateEquipe && bateBusca;
  });

  const visiveis = filtrados.slice(0, limiteVisivel);

  if (visiveis.length === 0) {
    listaPilotos.innerHTML = '<div class="estado-vazio"><p>Nenhum piloto encontrado.</p></div>';
    statusVitrine.textContent = '0 pilotos encontrados.';
    btnCarregarMais.hidden = true;
    return;
  }

  listaPilotos.innerHTML = visiveis
    .map((p) => {
      const cor = p.team_colour ? `#${p.team_colour}` : '#C8102E';
      const msg = encodeURIComponent(`Olá! Quero saber sobre a garagem de #${p.driver_number} ${p.full_name} (${p.team_name}) no GridPass F1.`);
      const avatar = p.headshot_url
        ? `<img src="${p.headshot_url}" alt="Foto de ${p.full_name}" width="76" height="76" loading="lazy">`
        : `<span class="card-avatar-fallback">${p.full_name.slice(0, 2).toUpperCase()}</span>`;

      return `
        <article class="card-piloto" style="--cor-equipe: ${cor}">
          <div class="card-topo">
            <div class="card-avatar-wrap">${avatar}</div>
            <span class="card-numero">#${p.driver_number}</span>
          </div>
          <div class="card-corpo">
            <span class="badge-equipe"><span class="badge-dot"></span>${p.team_name}</span>
            <h3>${p.full_name}</h3>
            <p class="card-descricao">Experiência VIP e visita aos boxes da equipe ${p.team_name}.</p>
            <div class="card-acoes">
              <button type="button" class="btn-primary btn-escolher-piloto" data-piloto="${p.full_name} (#${p.driver_number})">Escolher Garagem</button>
              <a href="https://wa.me/?text=${msg}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">Falar no WhatsApp</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  statusVitrine.textContent = `Exibindo ${visiveis.length} de ${filtrados.length} pilotos.`;
  btnCarregarMais.hidden = filtrados.length <= limiteVisivel;
}

document.querySelectorAll('.btn-filtro').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.btn-filtro').forEach((b) => {
      b.classList.remove('ativo');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('ativo');
    btn.setAttribute('aria-pressed', 'true');
    equipeAtual = btn.dataset.equipe;
    limiteVisivel = 6;
    renderizarVitrine();
  });
});

document.getElementById('busca-piloto').addEventListener('input', (e) => {
  termoBusca = e.target.value.trim().toLowerCase();
  limiteVisivel = 6;
  renderizarVitrine();
});

btnCarregarMais.addEventListener('click', () => {
  limiteVisivel += 6;
  renderizarVitrine();
});

btnRecarregarApi.addEventListener('click', carregarDadosOpenF1);

listaPilotos.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-escolher-piloto');
  if (!btn) return;
  pilotoEscolhido.value = btn.dataset.piloto;
  document.getElementById('credenciamento').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('nome').focus({ preventScroll: true });
});

async function consultarCep(cepLimpo) {
  const statusCep = document.getElementById('status-cep');
  const erroCep = document.getElementById('erro-cep');
  statusCep.textContent = 'Buscando CEP...';
  erroCep.textContent = '';

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    const dados = await res.json();
    if (dados.erro) {
      erroCep.textContent = 'CEP não encontrado.';
      return;
    }
    document.getElementById('logradouro').value = dados.logradouro || '';
    document.getElementById('bairro').value = dados.bairro || '';
    document.getElementById('cidade').value = `${dados.localidade}/${dados.uf}`;
  } catch (erro) {
    console.error(erro);
    erroCep.textContent = 'Erro ao buscar CEP.';
  } finally {
    statusCep.textContent = '';
  }
}

inputCep.addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
  const limpo = e.target.value.replace(/\D/g, '');
  if (limpo.length === 8) consultarCep(limpo);
});

inputTelefone.addEventListener('input', (e) => {
  e.target.value = e.target.value
    .replace(/\D/g, '')
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .slice(0, 15);
});

formReserva.addEventListener('submit', (e) => {
  e.preventDefault();
  feedbackFormulario.hidden = true;

  const ids = ['nome', 'email', 'telefone', 'piloto-escolhido', 'cep', 'logradouro', 'bairro', 'cidade', 'observacoes'];
  let valido = true;

  ids.forEach((id) => {
    const campo = document.getElementById(id);
    const erro = document.getElementById(`erro-${id}`);
    if (!campo.checkValidity()) {
      campo.setAttribute('aria-invalid', 'true');
      erro.textContent = 'Preencha este campo corretamente.';
      valido = false;
    } else {
      campo.setAttribute('aria-invalid', 'false');
      erro.textContent = '';
    }
  });

  const pacote = formReserva.querySelector('input[name="pacote"]:checked');
  document.getElementById('erro-pacote').textContent = pacote ? '' : 'Escolha um passe.';
  if (!pacote) valido = false;

  const termo = document.getElementById('termo');
  document.getElementById('erro-termo').textContent = termo.checked ? '' : 'Aceite o termo para continuar.';
  if (!termo.checked) valido = false;

  if (!valido) return;

  const dados = new FormData(formReserva);
  const msgResumo = encodeURIComponent(
    `Olá! Solicitei meu credenciamento no GridPass F1: ${dados.get('nome')} — ${dados.get('piloto')} (${dados.get('pacote')}) — ${dados.get('cidade')}.`
  );

  feedbackFormulario.innerHTML = `
    <p class="feedback-titulo">Solicitação enviada, ${dados.get('nome')}!</p>
    <p>Garagem: <strong>${dados.get('piloto')}</strong> (${dados.get('pacote')}).</p>
    <a href="https://wa.me/?text=${msgResumo}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">Enviar resumo no WhatsApp</a>
  `;
  feedbackFormulario.hidden = false;
  formReserva.reset();
});

document.getElementById('ano-atual').textContent = new Date().getFullYear();
if (localStorage.getItem('alto-contraste') === 'true') aplicarAltoContraste(true);
carregarDadosOpenF1();
carregarCalendario();
