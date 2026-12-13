# Hub de Leitura — testes de interface

Automação de testes de interface do Hub de Leitura, desenvolvida como exercício prático do **Módulo 11**. O projeto utiliza Cypress para exercitar fluxos pelas páginas da aplicação e praticar o uso de fixtures, dados gerados com Faker, comandos customizados e Page Object.

## Fluxos abordados

Os cinco arquivos de testes contêm 41 casos declarados:

| Arquivo | Fluxos abordados no código |
| --- | --- |
| `cypress/e2e/cadastro.cy.js` | Preenchimento e envio do cadastro; campos obrigatórios vazios; email inválido; senhas divergentes; ausência de aceite dos termos; uso de Faker, comando customizado e Page Object. Alguns casos verificam redirecionamento ao dashboard e nome do usuário. |
| `cypress/e2e/login.cy.js` | Tentativas de login com dados fixos, fixture e comando customizado, incluindo uma conta identificada no teste como administrador. Alguns casos verificam redirecionamento ao dashboard. |
| `cypress/e2e/catalogo.cy.js` | Exibição de cards e botões; cliques para adicionar livros à cesta; verificações do contador e de alertas; navegação para detalhes de um livro; busca por título, busca sem resultado e limpeza do campo de busca. |
| `cypress/e2e/catalogo-busca.cy.js` | Busca de títulos com dados escritos no teste e com a fixture de livros, carregada por importação ou `cy.fixture()`. |
| `cypress/e2e/contato.cy.js` | Envio do formulário; mensagens para campos não preenchidos; validação HTML5 de email inválido; verificação de limpeza de campos após envio. Também contém um caso de acesso ao dashboard sem login. |

**Limites da suíte:** os fluxos acima descrevem o conteúdo dos arquivos, não uma garantia de validação completa. Há um teste vazio de contato, casos que apenas preenchem campos ou clicam sem verificar o resultado e um caso de cadastro descrito como sucesso que fornece senhas diferentes e não contém asserção final. Na busca, algumas verificações confirmam somente a presença do título ou o valor vazio do campo. Não há resultados de execução confirmados nesta documentação.

## Tecnologias e ferramentas

| Tecnologia ou ferramenta | Versão ou configuração encontrada |
| --- | --- |
| JavaScript | Código de testes e suporte em arquivos `.js`; projeto declarado como CommonJS no `package.json`. |
| Cypress | `^15.9.0` no `package.json`; **15.9.0** no `package-lock.json`. |
| `@faker-js/faker` | `^10.2.0` no `package.json`; **10.2.0** no `package-lock.json`. |
| npm | Gerenciamento de dependências com `package-lock.json` de formato 3. |
| Google Chrome | Navegador selecionado pelo script `npm test`; versão não especificada. |
| Cypress Cloud | Há configuração de projeto e um script de gravação de execuções. |

## Pré-requisitos

- Node.js e npm compatíveis com as dependências registradas no lockfile. Uma combinação compatível é **Node.js 22.13.0 ou superior dentro da série 22**, com **npm 10 ou superior**. O repositório não fixa uma versão do ambiente.
- Google Chrome instalado para executar o script `npm test`.
- Aplicação Hub de Leitura iniciada separadamente e acessível em **`http://localhost:3000/`**, endereço definido em `cypress.config.js`.
- Contas usadas pelos testes de login disponíveis no ambiente da aplicação. Configure as credenciais por variáveis de ambiente, conforme a seção Credenciais. Não há rotina de preparação dessas contas.

**A aplicação testada não está incluída neste repositório.** Não há aqui código das páginas da aplicação nem um comando para iniciar seu servidor. É necessário obter e iniciar a aplicação conforme as instruções do projeto correspondente. Os testes visitam `index.html`, `register.html`, `login.html`, `catalog.html` e `dashboard.html`, além de esperarem navegação para detalhes de livro.

## Instalação e execução

Execute os comandos na raiz deste repositório.

Instale as dependências usando as versões registradas no lockfile:

```bash
npm ci
```

Com a aplicação já disponível no endereço configurado, execute a suíte no Chrome:

```bash
npm test
```

O script `test` definido no `package.json` executa:

```bash
npx cypress run --browser chrome
```

Para abrir a interface do Cypress e selecionar testes manualmente:

```bash
npx cypress open
```

Para executar apenas um dos arquivos no Chrome:

```bash
npx cypress run --browser chrome --spec "cypress/e2e/catalogo-busca.cy.js"
```

Esses comandos são instruções de uso; os testes não foram executados durante a elaboração deste README.

## Estrutura principal

```text
.
├── README.md
├── package.json                    # Dependências e scripts
├── package-lock.json               # Versões registradas das dependências
├── cypress.config.js               # Configuração e endereço da aplicação
├── .gitignore
└── cypress/
    ├── e2e/
    │   ├── cadastro.cy.js
    │   ├── catalogo.cy.js
    │   ├── catalogo-busca.cy.js
    │   ├── contato.cy.js
    │   ├── login.cy.js
    │   └── cypress/                # Estrutura adicional com arquivos de exemplo
    │       ├── fixtures/example.json
    │       └── support/
    │           ├── commands.js
    │           └── e2e.js
    ├── fixtures/
    │   ├── livros.json             # Títulos e categorias de livros
    │   └── usuario.json            # Dados de usuários usados nos testes
    ├── support/
    │   ├── e2e.js                  # Importa os comandos customizados
    │   ├── commands.js             # Comandos de login e cadastro
    │   └── pages/
    │       └── cadastro-page.js    # Page Object de cadastro
    ├── screenshots/                # Capturas locais, ignoradas pelo Git
    └── videos/                     # Vídeos locais, ignorados pelo Git
```

Os arquivos de suporte utilizados pela estrutura principal ficam em `cypress/support/`. A pasta adicional `cypress/e2e/cypress/` contém exemplos e não deve ser confundida com esse suporte.

## Credenciais

As credenciais de login são fornecidas pelas variáveis de ambiente `CYPRESS_TEST_USER_EMAIL`, `CYPRESS_TEST_USER_PASSWORD`, `CYPRESS_TEST_ADMIN_EMAIL` e `CYPRESS_TEST_ADMIN_PASSWORD`. Configure contas exclusivas de teste antes de executar a suíte. A fixture `usuario.json` contém apenas exemplos fictícios.

Para gravar no Cypress Cloud, configure `CYPRESS_RECORD_KEY` no ambiente e utilize `npm run cy:report`. Nunca inclua chaves ou senhas no Git. A chave anteriormente presente no projeto deve ser revogada ou substituída se ainda estiver ativa.

Arquivos `.env*`, `cypress.env.json`, capturas e vídeos ficam apenas no ambiente local e são ignorados pelo Git.
