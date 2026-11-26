const CONFIG = {
  API_BASE_URL: "http://localhost:8080",

  USAR_DADOS_EXEMPLO: false,

  ENDPOINTS: {
    login: "/auth/login",
    funcionarios: "/employees",
    funcionariosSummary: "/employees/summary",  
    departamentos: "/departments",
    cartoes: "/cards",
    historico: "/status-history",
    perfil: "/profile" 
  }
  // Campos esperados (ajuste js/app.js se o backend usar outros nomes):
  // funcionario {id,nome,email,departamentoId,salario,status,criadoEm}
  // departamento {id,nome,descricao,criadoEm} | cartao {id,funcionarioId,numero,emitidoEm,situacao}
  // historico {id,funcionarioId,anterior,novo,data,info} | perfil {nome,email,criadoEm,cargo}
};
