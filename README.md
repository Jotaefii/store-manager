# JF Concept — Sistema de Gestão de Funcionários

![Dashboard JF Concept](./docs/card-inicial.png)

Um sistema Full Stack desenvolvido para simular a gestão de funcionários de uma empresa, com foco na organização de informações, controle de acesso e acompanhamento de dados por meio de um dashboard.

O projeto foi desenvolvido como parte da minha evolução nos estudos de desenvolvimento Full Stack, colocando em prática conceitos de desenvolvimento Back-end, Front-end, APIs REST e banco de dados.

## 🚀 Funcionalidades

- **Autenticação:** login com autenticação JWT.
- **Controle de acesso:** permissões diferentes para administradores e funcionários.
- **Gestão de funcionários:** cadastro, consulta, edição e exclusão.
- **Departamentos:** gerenciamento dos departamentos da empresa.
- **Remuneração:** gerenciamento das informações de remuneração.
- **Histórico de status:** registro das alterações de status dos funcionários.
- **Dashboard:** visualização de indicadores, estatísticas e distribuição de funcionários.
- **Perfil do usuário:** visualização das informações pessoais.
- **Responsividade:** interface adaptável a diferentes tamanhos de tela.

## 🛠️ Tecnologias utilizadas

### Back-end
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT
- Maven

### Front-end
- HTML5
- CSS3
- JavaScript

### Banco de dados
- PostgreSQL

## 🏗️ Arquitetura

![Dashboard JF Concept](./docs/arquitetura.png)

## ⚙️ Como executar o projeto

### Pré-requisitos

- Java instalado
- Maven
- PostgreSQL
- Navegador web

### 1. Clone o repositório

```bash
git clone https://github.com/Jotaefii/store-manager.git
```

### 2. Configure o banco de dados

Crie um banco de dados PostgreSQL e configure as credenciais no arquivo de variáveis de ambiente ou nas configurações da aplicação.

### 3. Configure as variáveis de ambiente

Adicione as configurações necessárias para conexão com o banco de dados e autenticação JWT.

> Os nomes das variáveis devem corresponder aos utilizados no projeto.

### 4. Execute o Back-end

Na pasta do Back-end, execute:

```bash
./mvnw spring-boot:run
```

No Windows, você também pode utilizar:

```bash
mvnw.cmd spring-boot:run
```

### 5. Execute o Front-end

Abra o arquivo HTML principal do Front-end por meio de um servidor local e verifique se a URL da API está configurada corretamente.

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, pude praticar e aprofundar conhecimentos em:

- Desenvolvimento de APIs REST com Spring Boot.
- Integração entre Front-end e Back-end.
- Persistência de dados com PostgreSQL e Spring Data JPA.
- Autenticação e autorização com Spring Security e JWT.
- Organização de responsabilidades utilizando Controllers, Services, Repositories e DTOs.
- Construção de interfaces com HTML, CSS e JavaScript.
- Desenvolvimento de layouts responsivos.

## 🔮 Melhorias futuras

Este projeto pode continuar evoluindo com novas funcionalidades e melhorias de interface, segurança e gerenciamento.

## 👨‍💻 Autor

Desenvolvido por **Jotaefi**.

Projeto criado com o objetivo de praticar, aprender e evoluir no desenvolvimento de aplicações Full Stack.
