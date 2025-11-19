Desafio QA — Automação Web com Playwright (POM)

Este repositório contém a automação do desafio técnico solicitado, utilizando Playwright + JavaScript seguindo a arquitetura Page Object Model (POM) e boas práticas de testes end-to-end.

---

Tecnologias utilizadas

* Playwright

* JavaScript (Node.js)

* Page Object Model

* Relatório HTML nativo do Playwright
---
Estrutura do Projeto

desafio-auvo/

├── data/

│   └── userData.js

├── pages/

│   ├── BasePage.js

│   ├── LoginPage.js

│   ├── ProductsPage.js

│   ├── ProductDetailsPage.js

│   ├── CartPage.js

│   ├── CheckoutPage.js

├── tests/

│   ├── fluxoCompra.spec.js

│   ├── loginErros.spec.js

│   ├── ordenacaoProdutos.spec.js

│   ├── carrinho.spec.js

├── playwright.config.js

└── package.json
---

Instale as dependências:
```
npm install
```
Instale os navegadores do Playwright:
```
npx playwright install
```
Execução dos testes

Executar toda a suíte:
```
npx playwright test
```
Executar com navegador visível:
```
npx playwright test --headed
```
Gerar e abrir relatório HTML:
```
npx playwright show-report
```
---
Testes implementados

* Fluxo completo: login → selecionar produto → validar dados → carrinho → checkout

* Login inválido

* Ordenação de produtos

* Validação do carrinho

* Hooks para login automático em cenários necessários
---
Padrões e melhorias aplicadas

✔ Uso de BasePage para herança de métodos comuns

✔ Separação de dados em arquivo único (data/userData.js)

✔ POM modular e escalável

✔ Testes divididos em arquivos independentes

✔ beforeEach para padronização do login

✔ Configuração de HTML reporter no Playwright

✔ Testes legíveis e de fácil manutenção

---
Autora:

Nathalia Grott

Automação desenvolvida como parte do desafio técnico Auvo.