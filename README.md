# 🎣 PhishTrap — Plataforma de Simulação e Detecção de Phishing

PhishTrap é uma plataforma moderna para **simulação de ataques de phishing**, criada para avaliar a vulnerabilidade de usuários dentro de uma organização.

Desenvolvida com foco em **segurança corporativa**, **escalabilidade** e **arquitetura limpa**, ela permite:

- Criar campanhas de phishing personalizadas
- Enviar e-mails simulados para colaboradores
- Rastrear aberturas, cliques e respostas
- Medir a maturidade de segurança da empresa
- Gerenciar múltiplos clientes (multi-tenant)

Este projeto está sendo construído como parte do meu portfólio profissional, aplicando práticas reais do mercado de cibersegurança e backend moderno.

---

## 🛠️ **Tecnologias Principais**

- **NestJS** — arquitetura modular e escalável
- **Prisma 7** — ORM moderno com tipagem total
- **PostgreSQL** — banco relacional robusto
- **JWT (Auth)** — autenticação segura com roles e tenants
- **Docker** — ambiente isolado para dev e produção
- **PassportJS** — estratégia JWT para rotas protegidas
- **BCrypt** — hashing seguro de senhas

---

## 🔐 **Funcionalidades Implementadas (até agora)**

### ✔ **Multi-Tenant completo**

- Cada empresa possui seus próprios usuários, campanhas e dados
- Isolamento total entre ambientes

### ✔ **Sistema de Usuários (Users Module)**

- Criação de usuários atrelados a um tenant
- Hash seguro de senha
- Roles: `ADMIN` e `USER`

### ✔ **Autenticação Profissional (Auth Module)**

- Login com JWT
- Payload com:
  - `sub` (id do usuário)
  - `role`
  - `tenantId`
- Rota protegida `/auth/me`
- Guard + Strategy + Decorator `@GetUser()`

### ✔ **Infra Backend**

- Prisma configurado com adapter PostgreSQL
- Docker + docker-compose
- Estrutura modular limpa

---

## 📦 **Instalação e Uso**

### 1️⃣ Clone o projeto

```bash
git clone https://github.com/suaconta/phishtrap-api.git
cd phishtrap-api
2️⃣ Instale dependências
bash
Copiar código
pnpm install
3️⃣ Configure o ambiente .env
Crie um arquivo .env na raiz:

env
Copiar código
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/phishtrap
JWT_SECRET=supersecretkey
4️⃣ Suba o ambiente com Docker
bash
Copiar código
docker compose up -d
5️⃣ Rode as migrations
bash
Copiar código
npx prisma migrate dev
6️⃣ Inicie o servidor
bash
Copiar código
pnpm start:dev
📂 Estrutura do Projeto
pgsql
Copiar código
src/
 ├── auth/
 │    ├── auth.controller.ts
 │    ├── auth.service.ts
 │    ├── jwt.strategy.ts
 │    ├── jwt-auth.guard.ts
 │    └── get-user.decorator.ts
 ├── user/
 ├── tenants/
 ├── core/
 │    └── prisma/
 │          ├── prisma.service.ts
 │          └── prisma.module.ts
Essa estrutura permite:

Separação de responsabilidades

Testabilidade

Evolução modular (fácil criar Campaigns, Tracking, etc.)

🎯 Próximos Passos do Projeto
🔜 Módulo de Campanhas
Criar campanhas

Enviar e-mails simulados

Templates customizáveis

🔜 Tracking de Phishing
Registrar abertura do e-mail

Registrar clique em link

Registrar submissão de senha (simulada)

Registrar velocidade de resposta

🔜 Dashboard de Resultados
Taxa de abertura

Taxa de clique

Usuários vulneráveis

Comparativos por campanha

🔜 CI/CD
GitHub Actions (pipeline de testes + build)

Docker build automático

Deploy automático

🎓 Objetivo do Projeto (Portfólio)
Este projeto está sendo desenvolvido como exercício prático de:

Arquitetura profissional NestJS

Aplicação real de conceitos de cibersegurança

Multi-tenant com autenticação e isolamento

Qualidade de código, testes e escalabilidade

Uso de ferramentas modernas (Prisma, Docker, JWT, etc.)

É parte do meu caminho para evoluir como Dev Backend com foco em Segurança.

🤝 Contribuições
Este projeto ainda está em desenvolvimento, mas sugestões e ideias são bem-vindas.

📄 Licença
MIT — fique à vontade para estudar, forkar ou evoluir o projeto.
```
