if (!Api.token()) location.replace("login.html");
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const brl = n => Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dt = d => d ? new Date(d).toLocaleDateString("pt-BR") : "—";
const ST = { ATIVO: ["Ativo", "ativo"], FERIAS: ["Férias", "ferias"], DESLIGADO: ["Desligado", "deslig"] };
const badge = s => `<span class="badge ${ST[s]?.[1]}">${ST[s]?.[0] || esc(s)}</span>`;
let S = {}, F = { q: "", dep: "", st: "", asc: true, p: 0 }, H = { f: "", st: "", de: "", ate: "" };
const PER = 6;
const dep = id => S.dep.find(d => d.id == id)?.nome || "—";
const fn = id => S.func.find(f => f.id == id);

function toast(msg, erro) {
  const t = document.createElement("div"); t.className = "t" + (erro ? " e" : ""); t.textContent = msg;
  $("#toast").append(t); setTimeout(() => t.remove(), 3500);
}

async function load() {
  const perfil = await Api.req("perfil");

const departamentos = await Api.req("departamentos", "GET",undefined,undefined,{ 
  page: 0, 
  size: 6 
});

const funcionarios = await Api.req("funcionarios", "GET", undefined, undefined, {
  page: 0,
  size: 10
});

const resumoFuncionarios = await Api.req("funcionariosSummary", "GET");

S.resumoFuncionarios = resumoFuncionarios;

  const listaFuncionarios = Array.isArray(funcionarios)
    ? funcionarios
    : funcionarios.content || [];

    S.funcPaginacao = {
  totalPages: funcionarios.totalPages,
  totalElements: funcionarios.totalElements,
  number: funcionarios.number,
  size: funcionarios.size
};

  // Converte os departamentos para o formato usado nas telas.
  const listaDepartamentos = Array.isArray(departamentos)
  ? departamentos
  : departamentos.content || [];

S.dep = listaDepartamentos.map(d => ({
  id: d.id,
  nome: d.name,
  criadoEm: d.createdAt
}));

S.depPaginacao = Array.isArray(departamentos) ? null : {
  totalPages: departamentos.totalPages,
  totalElements: departamentos.totalElements,
  number: departamentos.number,
  size: departamentos.size
};

  // Converte os funcionários para o formato interno do frontend.
  S.func = listaFuncionarios.map(f => {
    const departamento = S.dep.find(
      d => d.nome === f.departmentName
    );

    return {
      id: f.id,
      nome: f.name,
      email: f.email,
      departamentoId: departamento?.id ?? null,
      departamentoNome: f.departmentName,
      cardId: f.cardId,
      status: f.status,
      criadoEm: f.registrationDate
    };
  });

 S.perfil = {
  id: perfil.id,
  nome: perfil.name,
  email: perfil.email,
  criadoEm: perfil.registrationDate,
  tempoEmpresa: perfil.timeAtCompany,
  cargo: perfil.role
};

await loadHistory(0);
await loadCards(0);
}




async function loadCards(page = 0) {
  const resultado = await Api.req(
    "cartoes",
    "GET",
    undefined,
    undefined,
    {
      page,
      size: 10
    }
  );

  const lista = Array.isArray(resultado)
    ? resultado
    : resultado.content || [];

  S.cart = lista.map(c => ({
    cardId: c.cardId ?? c.id,
    nameEmployee:
      c.nameEmployee ??
      c.employeeName ??
      c.employee?.user?.name ??
      "",
    salary: c.salary ?? 0,
    foodAid: c.foodAid ?? c.food ?? 0,
    transportationAid:
      c.transportationAid ?? c.transport ?? 0,
    healthAssistence:
      c.healthAssistence ?? c.health ?? 0
  }));

  S.cartPaginacao = Array.isArray(resultado)
    ? {
        totalPages: 1,
        totalElements: lista.length,
        number: 0,
        size: lista.length
      }
    : {
        totalPages: resultado.totalPages,
        totalElements: resultado.totalElements,
        number: resultado.number,
        size: resultado.size
      };
}



async function loadHistory(page = 0) {
  const resultado = await Api.req(
    "historico",
    "GET",
    undefined,
    undefined,
    {
      page,
      size: 10
    }
  );

  const lista = Array.isArray(resultado)
    ? resultado
    : resultado.content || [];

  S.hist = lista.map(h => ({
  id: h.id,
  employeeName: h.employeeName,
  oldStatus: h.oldStatus,
  newStatus: h.newStatus,
  changeAt: h.changeAt
}));

  S.histPaginacao = {
    totalPages: resultado.totalPages ?? 1,
    totalElements: resultado.totalElements ?? lista.length,
    number: resultado.number ?? 0,
    size: resultado.size ?? lista.length
  };
}




async function irPaginaFuncionarios(page) {
  try {
    const resultado = await Api.req(
      "funcionarios",
      "GET",
      undefined,
      undefined,
      {
        page: page,
        size: 10
      }
    );


async function irPaginaCartoes(page) {
  try {
    await loadCards(page);
    render();
  } catch (e) {
    toast("Erro ao carregar carteiras: " + e.message);
  }
}


    S.func = (resultado.content || []).map(f => {
      const departamento = S.dep.find(
        d => d.nome === f.departmentName
      );

      return {
        id: f.id,
        nome: f.name,
        email: f.email,
        departamentoId: departamento?.id ?? null,
        departamentoNome: f.departmentName,
        cardId: f.cardId,
        status: f.status,
        criadoEm: f.registrationDate
      };
    });

    S.funcPaginacao = {
      totalPages: resultado.totalPages,
      totalElements: resultado.totalElements,
      number: resultado.number,
      size: resultado.size
    };

    render();
  } catch (e) {
    toast("Erro ao carregar funcionários: " + e.message);
  }
}



function modal(html) {
  const o = document.createElement("div"); o.className = "ov";
  o.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  o.onclick = e => { if (e.target === o || e.target.dataset.fechar !== undefined) o.remove(); };
  document.body.append(o); o.querySelector("input,select,button")?.focus(); return o;
}
// Formulário genérico com validação. campos: {k,l,t,req,opts,val}
function form(titulo, campos, salvar, ok = "Salvar") {
  const o = modal(`<h2>${titulo}</h2><form novalidate>${campos.map(c => `<label for="c_${c.k}">${c.l}</label>${c.opts
    ? `<select id="c_${c.k}">${c.opts.map(([v, n]) => `<option value="${esc(v)}" ${v == c.val ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`
    : `<input id="c_${c.k}" type="${c.t || "text"}" value="${esc(c.val ?? "")}" ${c.t === "number" ? 'step="0.01" min="0"' : ""}>`}<div class="err" id="e_${c.k}"></div>`).join("")}
    <div class="acts"><button type="button" class="btn sec" data-fechar>Cancelar</button><button class="btn">${ok}</button></div></form>`);
  o.querySelector("form").onsubmit = async ev => {
    ev.preventDefault(); const v = {}; let bad = false;
    campos.forEach(c => {
      const val = o.querySelector("#c_" + c.k).value.trim(); let m = "";
      if (c.req && !val) m = "Campo obrigatório.";
      else if (c.t === "email" && val && !/^\S+@\S+\.\S+$/.test(val)) m = "Informe um e-mail válido.";
      else if (c.t === "password" && val && val.length < 6) m = "Use ao menos 6 caracteres.";
      else if (c.t === "number" && val && Number(val) < 0) m = "Valor inválido.";
      o.querySelector("#e_" + c.k).textContent = m; bad ||= !!m; v[c.k] = c.t === "number" ? Number(val) : val;
    });
    if (bad) return;
    const b = o.querySelector(".btn:last-child"); b.disabled = true; b.textContent = "Salvando...";
    try { await salvar(v); o.remove(); } catch (e) { toast(e.message, 1); b.disabled = false; b.textContent = ok; }
  };
}
function confirma(msg, fazer) {
  const o = modal(`<h2>Confirmar</h2><p>${msg}</p><div class="acts"><button class="btn sec" data-fechar>Cancelar</button><button class="btn red" id="s">Excluir</button></div>`);
  o.querySelector("#s").onclick = async () => { try { await fazer(); o.remove(); } catch (e) { toast(e.message, 1); } };
}
const aviso = () => (Api.usaExemplo("funcionarios") || Api.usaExemplo("departamentos")) ? `<div class="banner">Dados de exemplo: configure os endpoints em <b>js/config.js</b> para usar sua API.</div>` : "";
const vazio = t => `<div class="vazio">${t}</div>`;

// ---------- Páginas ----------
const P = {};

P.dashboard = () => {
  const resumo = S.resumoFuncionarios || {};

  const c = s => {
    if (s === "ATIVO") return resumo.active ?? 0;
    if (s === "FERIAS") return resumo.vacation ?? 0;
    if (s === "DESLIGADO") return resumo.terminated ?? 0;
    return 0;
  };

  const kpi = [
    ["Total de funcionários", resumo.total ?? 0],
    ["Ativos", c("ATIVO")],
    ["De férias", c("FERIAS")],
    ["Desligados", c("DESLIGADO")],
    ["Departamentos", S.dep.length]
  ];

  const bars = (arr, cls) => {
    const m = Math.max(1, ...arr.map(x => x[1]));
    return arr.map(([n, v, k]) => `
      <div class="bar">
        <span>${esc(n)}</span>
        <i class="${k || cls || ""}" style="width:${v / m * 100}%"></i>
        <b>${v}</b>
      </div>
    `).join("") || vazio("Sem dados.");
  };

  const rec = [...S.func]
    .sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm))
    .slice(0, 5);

  const fer = S.func.filter(f => f.status === "FERIAS");

  return `
    <h1>Dashboard</h1>
    <p class="sub">Visão geral da empresa.</p>
    ${aviso()}

    <div class="grid">
      ${kpi.map(([l, v]) => `
        <div class="card kpi">
          <small>${l}</small>
          <b>${v}</b>
        </div>
      `).join("")}
    </div>

    <div class="grid2">
      <div class="card">
        <h3>Funcionários por departamento</h3>
        ${bars(S.dep.map(d => [
          d.nome,
          S.func.filter(f => f.departamentoId == d.id).length
        ]))}
      </div>

      <div class="card">
        <h3>Distribuição por status</h3>
        ${bars([
          ["Ativo", c("ATIVO"), "ativo"],
          ["Férias", c("FERIAS"), "ferias"],
          ["Desligado", c("DESLIGADO"), "deslig"]
        ])}
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <h3>Adicionados recentemente</h3>
        <ul class="ul">
          ${rec.map(f => `
            <li>
              ${esc(f.nome)}
              <span>${dt(f.criadoEm)}</span>
            </li>
          `).join("") || vazio("Nenhum funcionário.")}
        </ul>
      </div>

      <div class="card">
        <h3>Em férias</h3>
        <ul class="ul">
          ${fer.map(f => `
            <li>
              ${esc(f.nome)}
              <span>${esc(f.departamentoNome || "—")}</span>
            </li>
          `).join("") || vazio("Ninguém de férias.")}
        </ul>
      </div>
    </div>
  `;
};


P.funcionarios = () => {
  let l = [...(S.func || [])].filter(f =>
    (!F.q || (f.nome + f.email).toLowerCase().includes(F.q.toLowerCase())) &&
    (!F.dep || f.departamentoId == F.dep) &&
    (!F.st || f.status === F.st)
  );

  l.sort((a, b) => a.nome.localeCompare(b.nome) * (F.asc ? 1 : -1));

  const pag = S.funcPaginacao || {
    totalPages: 1,
    totalElements: l.length,
    number: 0
  };

  return `
    <h1>Funcionários</h1>
    <p class="sub">Cadastre, consulte e altere o status da equipe.</p>
    ${aviso()}

    <div class="tools">
      <input id="fq" placeholder="Buscar por nome ou e-mail" value="${esc(F.q)}">

      <select id="fd">
        <option value="">Todos os departamentos</option>
        ${S.dep.map(d => `
          <option value="${d.id}" ${F.dep == d.id ? "selected" : ""}>
            ${esc(d.nome)}
          </option>
        `).join("")}
      </select>

      <select id="fs">
        <option value="">Todos os status</option>
        ${Object.entries(ST).map(([k, v]) => `
          <option value="${k}" ${F.st === k ? "selected" : ""}>${v[0]}</option>
        `).join("")}
      </select>

      <button class="btn" data-act="novoFunc">+ Cadastrar funcionário</button>
    </div>

    <div class="card">
  <div class="table-responsive">
    <table>
        <thead>
          <tr>
            <th class="s" data-act="ordem">Nome ${F.asc ? "▲" : "▼"}</th>
            <th>E-mail</th>
            <th>Departamento</th>
            <th>Status</th>
            <th>Cadastro</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
  ${l.map(f => `
    <tr>
      <td>${esc(f.nome)}</td>
      <td>${esc(f.email)}</td>
      <td>${esc(dep(f.departamentoId))}</td>
      <td>${badge(f.status)}</td>
      <td>${dt(f.criadoEm)}</td>
      <td class="ac">
        <button class="btn sm sec" data-act="detFunc" data-id="${f.id}">Detalhes</button>
        <button class="btn sm sec" data-act="edFunc" data-id="${f.id}">Editar</button>
        <button class="btn sm" data-act="status" data-id="${f.id}">Status</button>
      </td>
    </tr>
  `).join("")}
</tbody>
      </table>
      ${S.dep.length === 0 ? `
  <p style="text-align:center; padding:24px 0; color:#64748b;">
    Nenhum funcionário cadastrado.
  </p>
` : ""}
    </div>

    ${pag.totalPages > 1 ? `
  <div class="pg">
    <button class="btn sm sec"
      onclick="irPaginaFuncionarios(${pag.number - 1})"
      ${pag.number <= 0 ? "disabled" : ""}>
      Anterior
    </button>

    Página ${pag.number + 1} de ${pag.totalPages}

    <button class="btn sm sec"
      onclick="irPaginaFuncionarios(${pag.number + 1})"
      ${pag.number + 1 >= pag.totalPages ? "disabled" : ""}>
      Próxima
    </button>
  </div>
` : ""}
  `;
};



P.departamentos = () => {
  const pag = S.depPaginacao || {
    totalPages: 1,
    number: 0
  };

  return `
    <h1>Departamentos</h1>
    <p class="sub">Organize a estrutura da empresa.</p>
    ${aviso()}

    <div class="tools">
      <button class="btn" data-act="novoDep">+ Cadastrar departamento</button>
    </div>

    <div class="card">
  <div class="table-responsive">
    <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Funcionários</th>
            <th>Criado em</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          ${S.dep.map(d => `
            <tr>
              <td>${esc(d.nome)}</td>
              <td>${esc(d.descricao)}</td>
              <td>${S.func.filter(f => f.departamentoId == d.id).length}</td>
              <td>${dt(d.criadoEm)}</td>
              <td class="ac">
                <button class="btn sm sec" data-act="detDep" data-id="${d.id}">Detalhes</button>
                <button class="btn sm sec" data-act="edDep" data-id="${d.id}">Editar</button>
                <button class="btn sm red" data-act="delDep" data-id="${d.id}">Excluir</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      ${S.dep.length === 0 ? `
  <p style="text-align:center; padding:24px 0; color:#64748b;">
    Nenhum departamento cadastrado.
  </p>
` : ""}
    </div>

    ${pag.totalPages > 1 ? `
      <div class="pg">
        <button class="btn sm sec"
          onclick="irPaginaDepartamentos(${pag.number - 1})"
          ${pag.number <= 0 ? "disabled" : ""}>
          Anterior
        </button>

        Página ${pag.number + 1} de ${pag.totalPages}

        <button class="btn sm sec"
          onclick="irPaginaDepartamentos(${pag.number + 1})"
          ${pag.number + 1 >= pag.totalPages ? "disabled" : ""}>
          Próxima
        </button>
      </div>
    ` : ""}
  `;
};




async function irPaginaDepartamentos(page) {
  try {
    const resultado = await Api.req(
      "departamentos",
      "GET",
      undefined,
      undefined,
      {
        page: page,
        size: 6
      }
    );

    S.dep = (resultado.content || []).map(d => ({
      id: d.id,
      nome: d.name,
      descricao: d.description,
      criadoEm: d.createdAt
    }));

    S.depPaginacao = {
      totalPages: resultado.totalPages,
      totalElements: resultado.totalElements,
      number: resultado.number,
      size: resultado.size
    };

    render();
  } catch (e) {
    toast("Erro ao carregar departamentos: " + e.message);
  }
}





P.cartoes = () => {
  const cartoes = S.cart || [];
  const pag = S.cartPaginacao || {
    totalPages: 1,
    number: 0
  };

  return `
    <h1>Remuneração</h1>
    <p class="sub">Gerenciamento de salários e benefícios dos funcionários.</p>
    ${aviso()}

    <div class="card">
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Funcionário</th>
              <th>Salário</th>
              <th>Vale-alimentação</th>
              <th>Vale-transporte</th>
              <th>Assistência à saúde</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            ${cartoes.map(c => `
              <tr>
                <td>${esc(c.nameEmployee)}</td>
                <td>${brl(c.salary)}</td>
                <td>${brl(c.foodAid)}</td>
                <td>${brl(c.transportationAid)}</td>
                <td>${brl(c.healthAssistence)}</td>
                <td>
                  <button class="btn sm sec" onclick="A.detCart(${c.cardId})">
                    Visualizar
                  </button>

                  <button class="btn sm" onclick="A.edCart(${c.cardId})">
                    Editar
                  </button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        ${cartoes.length === 0 ? `
          <p style="text-align:center; padding:24px 0; color:#64748b;">
            Nenhuma carteira encontrada.
          </p>
        ` : ""}
      </div>
    </div>

    ${pag.totalPages > 1 ? `
      <div class="pg">
        <button class="btn sm sec"
          onclick="irPaginaCartoes(${pag.number - 1})"
          ${pag.number <= 0 ? "disabled" : ""}>
          Anterior
        </button>

        Página ${pag.number + 1} de ${pag.totalPages}

        <button class="btn sm sec"
          onclick="irPaginaCartoes(${pag.number + 1})"
          ${pag.number + 1 >= pag.totalPages ? "disabled" : ""}>
          Próxima
        </button>
        </td>
      </div>
    ` : ""}
  `;
};


P.historico = () => {
  const funcionarios = [...new Set(
    S.hist.map(h => h.employeeName).filter(Boolean)
  )];

  const l = S.hist
    .filter(h =>
      (!H.f || h.employeeName === H.f) &&
      (!H.st || h.newStatus === H.st) &&
      (!H.de || h.changeAt?.slice(0, 10) >= H.de) &&
      (!H.ate || h.changeAt?.slice(0, 10) <= H.ate)
    )
    .sort((a, b) =>
      new Date(b.changeAt) - new Date(a.changeAt)
    );

  return `
    <h1>Histórico de status</h1>
    <p class="sub">Todas as mudanças de status.</p>
    ${aviso()}

    <div class="tools">
      <select id="hf">
        <option value="">Todos os funcionários</option>
        ${funcionarios.map(nome => `
          <option value="${esc(nome)}"
            ${H.f === nome ? "selected" : ""}>
            ${esc(nome)}
          </option>
        `).join("")}
      </select>

      <select id="hs">
        <option value="">Qualquer novo status</option>
        ${Object.entries(ST).map(([k, v]) => `
          <option value="${k}" ${H.st === k ? "selected" : ""}>
            ${v[0]}
          </option>
        `).join("")}
      </select>

      <input id="hd" type="date" value="${H.de}" aria-label="De">
      <input id="ha" type="date" value="${H.ate}" aria-label="Até">
    </div>

    <div class="tw">
      <table>
        <thead>
          <tr>
            <th>Funcionário</th>
            <th>Status anterior</th>
            <th>Novo status</th>
            <th>Data</th>
          </tr>
        </thead>

        <tbody>
          ${l.map(h => `
            <tr>
              <td>${esc(h.employeeName || "—")}</td>
              <td>${badge(h.oldStatus)}</td>
              <td>${badge(h.newStatus)}</td>
              <td>${dt(h.changeAt)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      ${l.length ? "" : vazio("Nenhuma alteração encontrada.")}
    </div>
  `;
};



P.perfil = () => {
  const p = S.perfil;

  return `
    <section class="profile-page">
      <div class="profile-header">
        <div class="profile-heading">
          <span class="profile-overline">MINHA CONTA</span>
          <h1>${esc(p.nome)}</h1>
          <span class="profile-role">${esc(p.cargo)}</span>
        </div>
      </div>

      ${aviso()}

      <section class="profile-details">
        <div class="profile-section-title">
          <h2>Informações pessoais</h2>
          <p>Dados da sua conta no sistema.</p>
        </div>

        <div class="profile-info-grid">
          <div class="profile-info">
            <span>Nome completo</span>
            <strong>${esc(p.nome)}</strong>
          </div>

          <div class="profile-info">
            <span>Cargo</span>
            <strong>${esc(p.cargo)}</strong>
          </div>

          <div class="profile-info profile-info-wide">
            <span>E-mail</span>
            <strong>${esc(p.email)}</strong>
          </div>

          <div class="profile-info">
            <span>Data de cadastro</span>
            <strong>${dt(p.criadoEm)}</strong>
          </div>

          <div class="profile-info">
            <span>Tempo na empresa</span>
            <strong>${esc(p.tempoEmpresa)}</strong>
          </div>
        </div>
      </section>
    </section>
  `;
};


// ---------- Ações ----------
const opDep = () => S.dep.map(d => [d.id, d.nome]);
const tempo = d => { const m = Math.max(0, Math.floor((Date.now() - new Date(d)) / 2.63e9)); return m < 12 ? m + " mês(es)" : Math.floor(m / 12) + " ano(s) e " + (m % 12) + " mês(es)"; };

async function mutar(key, m, body, id, msg, pathSuffix = "") {
  await Api.req(key, m, body, id, {}, pathSuffix);
  await load();
  render();
  toast(msg);
}

const A = {
  novoFunc: () => S.dep.length
  ? form(
      "Cadastrar funcionário",
      [
        { k: "nome", l: "Nome completo", req: 1 },
        { k: "email", l: "E-mail", t: "email", req: 1 },
        { k: "senha", l: "Senha inicial", t: "password", req: 1 },
        { k: "departamentoId", l: "Departamento", opts: opDep() },
        { k: "salario", l: "Salário (R$)", t: "number", req: 1 },
        { k: "alimentacao", l: "Auxílio alimentação (R$)", t: "number", req: 1 },
        { k: "transporte", l: "Auxílio transporte (R$)", t: "number", req: 1 },
        { k: "saude", l: "Auxílio saúde (R$)", t: "number", req: 1 }
      ],
      v => mutar(
        "funcionarios",
        "POST",
        {
          name: v.nome,
          email: v.email,
          password: v.senha,
          departmentId: Number(v.departamentoId),
          card: {
            salary: v.salario,
            food: v.alimentacao,
            transport: v.transporte,
            health: v.saude
          }
        },
        null,
        "Funcionário cadastrado."
      ),
      "Cadastrar"
    )
  : toast("Cadastre um departamento antes.", 1),

  edFunc: id => {
  const f = fn(id);

  form(
    "Editar funcionário",
    [
      { k: "nome", l: "Nome completo", req: 1, val: f.nome },
      { k: "email", l: "E-mail", t: "email", req: 1, val: f.email },
      {
        k: "departamentoId",
        l: "Departamento",
        opts: opDep(),
        val: f.departamentoId
      }
    ],
    v => mutar(
      "funcionarios",
      "PATCH",
      {
        name: v.nome,
        email: v.email,
        departmentId: Number(v.departamentoId)
      },
      id,
      "Dados atualizados."
    )
  );
},

  status: id => {
  const f = fn(id);

  // Se estiver desligado, só poderá voltar para ativo.
  const op = f.status === "DESLIGADO"
    ? ["ATIVO"]
    : Object.keys(ST).filter(s => s !== f.status);

  form(
    "Alterar status de " + esc(f.nome),
    [
      {
        k: "status",
        l: "Novo status",
        opts: op.map(s => [s, ST[s][0]])
      }
    ],
    v => mutar(
      "funcionarios",
      "PATCH",
      { status: v.status },
      id,
      "Status alterado.",
      "/status"
    ),
    "Alterar"
  );
},

  async detFunc(id) {
    const f = fn(id);

    if (!f) {
        alert("Funcionário não encontrado.");
        return;
    }

    const cartao = S.cart?.find(c => c.cardId === f.cardId);

    $("#modalTitle").textContent = "Detalhes do funcionário";

    $("#modalBody").innerHTML = `
        <div class="details">
            <p><strong>Nome:</strong> ${esc(f.nome)}</p>
            <p><strong>E-mail:</strong> ${esc(f.email)}</p>
            <p><strong>Departamento:</strong> ${esc(f.departamentoNome || "—")}</p>
            <p><strong>Status:</strong> ${badge(f.status)}</p>
            <p><strong>Data de admissão:</strong> ${dt(f.criadoEm)}</p>

            <hr>

            <h3>Informações do cartão</h3>
            ${
                cartao
                    ? `
                        <p><strong>Salário:</strong> ${brl(cartao.salary)}</p>
                        <p><strong>Vale alimentação:</strong> ${brl(cartao.foodAid)}</p>
                        <p><strong>Vale transporte:</strong> ${brl(cartao.transportationAid)}</p>
                        <p><strong>Assistência saúde:</strong> ${brl(cartao.healthAssistence)}</p>
                    `
                    : "<p>Informações do cartão não disponíveis.</p>"
            }
        </div>
    `;

    $("#modal").classList.add("active");
},

 novoDep: () => form(
  "Cadastrar departamento",
  [
    { k: "nome", l: "Nome", req: 1 }
  ],
  v => mutar(
    "departamentos",
    "POST",
    {
      name: v.nome
    },
    null,
    "Departamento cadastrado."
  ),
  "Cadastrar"
),

  edDep: id => {
  const d = S.dep.find(x => x.id == id);

  form(
    "Editar departamento",
    [
      { k: "nome", l: "Nome", req: 1, val: d.nome }
    ],
    v => mutar(
      "departamentos",
      "PUT",
      {
        name: v.nome
      },
      id,
      "Departamento atualizado."
    )
  );
},
  detDep: id => {
    const d = S.dep.find(x => x.id == id), l = S.func.filter(f => f.departamentoId == id);
    modal(`<h2>${esc(d.nome)}</h2><p>${esc(d.descricao)}</p><h3>Funcionários vinculados</h3><ul class="ul">${l.map(f => `<li>${esc(f.nome)}${badge(f.status)}</li>`).join("") || "<li>Nenhum funcionário.</li>"}</ul><div class="acts"><button class="btn sec" data-fechar>Fechar</button></div>`);
  },
  delDep: id => {
    const d = S.dep.find(x => x.id == id);
    if (S.func.some(f => f.departamentoId == id)) return toast("Mova ou remova os funcionários deste departamento antes de excluí-lo.", 1);
    confirma(`Excluir o departamento <b>${esc(d.nome)}</b>? Esta ação não pode ser desfeita.`, () => mutar("departamentos", "DELETE", null, id, "Departamento excluído."));
  },

edCart: id => {
  const c = S.cart.find(x => x.cardId == id);

  if (!c) {
    return toast("Remuneração não encontrada.", 1);
  }

  const funcionario = S.func.find(f => f.cardId == c.cardId);

  if (!funcionario) {
    return toast("Funcionário vinculado não encontrado.", 1);
  }

  form(
    "Editar remuneração de " + esc(c.nameEmployee),
    [
      { k: "salary", l: "Salário (R$)", t: "number", req: 1, val: c.salary },
      { k: "food", l: "Auxílio alimentação (R$)", t: "number", req: 1, val: c.foodAid },
      { k: "transport", l: "Auxílio transporte (R$)", t: "number", req: 1, val: c.transportationAid },
      { k: "health", l: "Assistência à saúde (R$)", t: "number", req: 1, val: c.healthAssistence }
    ],
    v => mutar(
      "cartoes",
      "PATCH",
      {
        salary: v.salary,
        food: v.food,
        transport: v.transport,
        health: v.health
      },
      funcionario.id,
      "Remuneração atualizada."
    ),
    "Salvar alterações"
  );
},

  detCart: id => {
    const c = S.cart.find(x => x.id == id);
    modal(`<h2>Cartão ${esc(c.numero)}</h2><dl class="dl"><dt>Funcionário</dt><dd>${esc(fn(c.funcionarioId)?.nome)}</dd><dt>Emissão</dt><dd>${dt(c.emitidoEm)}</dd><dt>Situação</dt><dd>${esc(c.situacao)}</dd></dl><div class="acts"><button class="btn sec" data-fechar>Fechar</button></div>`);
  },
  edPerfil: () => form("Editar perfil", [{ k: "nome", l: "Nome", req: 1, val: S.perfil.nome }, { k: "email", l: "E-mail", t: "email", req: 1, val: S.perfil.email }], v => mutar("perfil", "PUT", v, null, "Perfil atualizado.")),
  ordem: () => { F.asc = !F.asc; render(); },
  pg: d => { F.p += +d; render(); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if (b) A[b.dataset.act](b.dataset.id); });
document.addEventListener("input", e => {
  const m = { fq: () => F.q = e.target.value, fd: () => F.dep = e.target.value, fs: () => F.st = e.target.value, hf: () => H.f = e.target.value, hs: () => H.st = e.target.value, hd: () => H.de = e.target.value, ha: () => H.ate = e.target.value }[e.target.id];
  if (!m) return; m(); F.p = 1; const pos = e.target.selectionStart; render(); const n = document.getElementById(e.target.id); n?.focus(); if (n?.setSelectionRange && n.type === "text") n.setSelectionRange(pos, pos);
});
$("#sair").onclick = e => { e.preventDefault(); sessionStorage.removeItem("token"); location.replace("login.html"); };

function render() {
  const r = location.hash.slice(1) || "dashboard", pg = P[r] ? r : "dashboard";
  document.querySelectorAll(".side a[href^='#']:not(.sair)").forEach(a => a.classList.toggle("on", a.hash === "#" + pg));
  $("#view").innerHTML = P[pg](); $("#side").classList.remove("open");
}
window.onhashchange = render;
(async () => { try { await load(); render(); } catch (e) { $("#view").innerHTML = vazio("Não foi possível carregar os dados: " + esc(e.message)); } })();
