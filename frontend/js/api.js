

const Api = {
  token: () => sessionStorage.getItem("token"),

  usaExemplo: key => !CONFIG.ENDPOINTS[key] && CONFIG.USAR_DADOS_EXEMPLO,

  async req(key, method = "GET", body, id, params = {}, pathSuffix = "") {
    const p = CONFIG.ENDPOINTS[key];

    if (!p) {
      if (CONFIG.USAR_DADOS_EXEMPLO) {
        return Demo.handle(key, method, body, id);
      }

      throw new Error(`Endpoint "${key}" não configurado em js/config.js`);
    }

    const headers = {};

    if (body) {
      headers["Content-Type"] = "application/json";
    }

    if (Api.token()) {
      headers.Authorization = "Bearer " + Api.token();
    }

    const query = new URLSearchParams(params).toString();

    const url =
      CONFIG.API_BASE_URL +
      p +
      (id ? "/" + id : "") +
      pathSuffix +
      (query ? "?" + query : "");

    const r = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });

    if (r.status === 401) {
      console.error("ERRO 401:", {
        url,
        method,
        body,
        resposta: await r.clone().text()
      });

      throw new Error("Não autorizado. Verifique a autenticação.");
    }

    if (!r.ok) {
      throw new Error((await r.text()) || "Erro " + r.status);
    }

    return r.status === 204 ? null : r.json();
  }
};



// Dados de exemplo (somente demonstração da interface)
const Demo = {
  n: 100,
  db: {
    departamentos: [
      { id: 1, nome: "Vendas", descricao: "Atendimento e vendas da loja", criadoEm: "2024-02-01" },
      { id: 2, nome: "Estoque", descricao: "Recebimento e controle de produtos", criadoEm: "2024-02-01" },
      { id: 3, nome: "Financeiro", descricao: "Pagamentos e folha", criadoEm: "2024-03-10" }
    ],
    funcionarios: [
      { id: 1, nome: "Ana Souza", email: "ana@exemplo.com", departamentoId: 1, salario: 2800, status: "ATIVO", criadoEm: "2024-03-01" },
      { id: 2, nome: "Bruno Lima", email: "bruno@exemplo.com", departamentoId: 2, salario: 2500, status: "FERIAS", criadoEm: "2024-05-12" },
      { id: 3, nome: "Carla Dias", email: "carla@exemplo.com", departamentoId: 3, salario: 4200, status: "ATIVO", criadoEm: "2024-06-20" },
      { id: 4, nome: "Diego Rocha", email: "diego@exemplo.com", departamentoId: 1, salario: 2600, status: "DESLIGADO", criadoEm: "2024-07-02" },
      { id: 5, nome: "Elisa Nunes", email: "elisa@exemplo.com", departamentoId: 2, salario: 2700, status: "ATIVO", criadoEm: "2025-01-15" }
    ],
    historico: [{ id: 1, funcionarioId: 4, anterior: "ATIVO", novo: "DESLIGADO", data: "2025-09-01", info: "Exemplo" }],
    perfil: { nome: "Administrador (exemplo)", email: "admin@exemplo.com", criadoEm: "2024-01-10", cargo: "Administrador" }
  },
  handle(key, method, body, id) {
    const d = this.db, c = structuredClone;
    if (key === "cartoes") return d.funcionarios.map(f => ({ id: f.id, funcionarioId: f.id, numero: "**** " + String(1000 + f.id), emitidoEm: f.criadoEm, situacao: f.status === "DESLIGADO" ? "Cancelado" : "Ativo" }));
    if (key === "perfil") { if (method === "PATCH") Object.assign(d.perfil, body); return c(d.perfil); }
    const list = d[key];
    if (method === "GET") return c(list);
    if (method === "POST") { const o = { id: ++this.n, criadoEm: new Date().toISOString(), ...body }; list.push(o); return c(o); }
    const o = list.find(x => x.id == id);
    if (method === "PATCH") {
      if (key === "funcionarios" && body.status && body.status !== o.status)
        d.historico.push({ id: ++this.n, funcionarioId: o.id, anterior: o.status, novo: body.status, data: new Date().toISOString(), info: body.info || "" });
      Object.assign(o, body); return c(o);
    }
    if (method === "DELETE") list.splice(list.indexOf(o), 1);
    return null;
  }
};
