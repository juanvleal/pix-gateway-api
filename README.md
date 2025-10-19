# PIX Gateway API

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20+-green.svg" alt="Node.js">
  <img src="https://img.shields.io/badge/NestJS-10-red.svg" alt="NestJS">
  <img src="https://img.shields.io/badge/TypeScript-5-blue.svg" alt="TypeScript">
  <img src="https://img.shields.io/badge/Docker-Ready-blue.svg" alt="Docker">
</p>

<p align="center">
  Sistema completo de gerenciamento de cobranças PIX com processamento assíncrono de pagamentos
</p>

---

## 📑 Índice

- [⚡ Quick Start](#-quick-start)
- [📋 Sobre o Projeto](#-sobre-o-projeto)
- [🚀 Funcionalidades](#-funcionalidades)
- [📦 Stack Tecnológico](#-stack-tecnológico)
- [🚀 Como Executar o Projeto com Docker](#-como-executar-o-projeto-com-docker)
  - [Passo 1: Clonar o Repositório](#passo-1-clonar-o-repositório)
  - [Passo 2: Configurar Variáveis de Ambiente (.env)](#passo-2-configurar-variáveis-de-ambiente-️)
  - [Passo 3: Iniciar os Containers](#passo-3-iniciar-os-containers)
  - [Passo 4: Acessar a Aplicação](#passo-4-acessar-a-aplicação)
  - [📚 Documentação da API (Swagger)](#-documentação-da-api-swagger)
  - [Passo 5: Testar o Fluxo Completo](#passo-5-testar-o-fluxo-completo)
- [🔌 Endpoints Disponíveis](#-endpoints-disponíveis)
- [🐳 Informações sobre Docker](#-informações-sobre-docker)
- [🔍 Monitoramento](#-monitoramento)
- [🏗️ Estrutura do Projeto](#️-estrutura-do-projeto)
- [🧪 Desenvolvimento Local (Sem Docker)](#-desenvolvimento-local-sem-docker)
- [🔧 Troubleshooting](#-troubleshooting-solução-de-problemas)
- [❓ FAQ](#-faq-perguntas-frequentes)

---

## ⚡ Quick Start

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd pix-gateway-api

# 2. Configure o ambiente (crie o arquivo .env)
cp .env.example .env

# 3. Inicie os containers Docker
docker-compose up -d

# 4. Acesse a documentação Swagger
Abra no navegador: http://localhost:3000/docs

# 5. Teste a API criando uma cobrança pelo Swagger!
```

**Pronto!** Sua API está rodando em http://localhost:3000 🚀

---

## 📋 Sobre o Projeto

O **PIX Gateway API** é uma solução para gerenciamento de cobranças PIX com processamento assíncrono de pagamentos. O sistema foi desenvolvido utilizando arquitetura orientada a eventos (Event-Driven Architecture) e Clean Architecture, proporcionando escalabilidade, confiabilidade e facilidade de manutenção.

### O que o sistema faz?

- **Criação de Cobranças**: Permite criar cobranças PIX com informações do pagador e valor
- **Processamento Assíncrono**: Utiliza filas (RabbitMQ) para processar pagamentos de forma não-bloqueante
- **Auditoria Completa**: Registra todos os eventos e mudanças de status em logs de auditoria (MongoDB)
- **API RESTful**: Interface HTTP bem documentada para integração com outros sistemas
- **Alta Disponibilidade**: Arquitetura preparada para escalabilidade horizontal

### Casos de Uso

- Integração de pagamentos PIX em e-commerces
- Sistemas de cobrança automatizada
- Gateways de pagamento
- Plataformas de marketplace

## 🚀 Funcionalidades

- ✅ Criação e consulta de cobranças
- ✅ Simulação de pagamentos via RabbitMQ
- ✅ Worker assíncrono para processamento de pagamentos
- ✅ Logs de auditoria em MongoDB
- ✅ API RESTful documentada com Swagger
- ✅ Arquitetura escalável e event-driven

## 📦 Stack Tecnológico

- **NestJS**: Framework Node.js
- **TypeScript**: Linguagem de programação
- **PostgreSQL + TypeORM**: Banco de dados transacional
- **MongoDB + Mongoose**: Banco de dados para logs de auditoria
- **RabbitMQ**: Sistema de mensageria
- **Redis**: Cache
- **Docker & Docker Compose**: Containerização
- **Swagger**: Documentação da API

## 🔌 Endpoints Disponíveis

### Cobranças

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/charges/` | Criar nova cobrança |
| GET | `/charges/:id/` | Buscar cobrança por ID |
| POST | `/charges/simulate-payment/` | Simular pagamento (envia para fila) |

### Logs de Pagamento

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/payment-logs/:charge_id/` | Buscar logs de uma cobrança |

### 📖 Documentação Interativa (Swagger)

> 💡 **Dica:** Para testar os endpoints de forma interativa e ver exemplos detalhados, acesse o Swagger!

| URL | Descrição |
|-----|-----------|
| **[http://localhost:3000/docs](http://localhost:3000/docs)** | 🎯 Swagger UI - Documentação interativa completa da API |

**No Swagger você encontra:**
- 📋 Lista completa de todos os endpoints
- 📝 Exemplos de requisições e respostas
- ✅ Validações e regras de negócio
- 🧪 Interface para testar direto no navegador

## 🚀 Como Executar o Projeto com Docker

### 📋 Pré-requisitos

Para executar este projeto, você precisa ter instalado:

| Requisito | Versão Mínima | Obrigatório | Observação |
|-----------|---------------|-------------|------------|
| Docker | 20.10+ | ✅ Sim | Para rodar os containers |
| Docker Compose | 2.0+ | ✅ Sim | Orquestração dos serviços |
| Git | Qualquer | ✅ Sim | Para clonar o repositório |
| Node.js | 18+ | ❌ Não | Apenas para desenvolvimento local sem Docker |

**Se você tem Docker instalado, já pode executar o projeto!** 🎉

### Passo 1: Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd pix-gateway-api
```

### Passo 2: Configurar Variáveis de Ambiente ⚙️

**IMPORTANTE:** Antes de iniciar os containers, você **DEVE** criar o arquivo de configuração `.env` na raiz do projeto.

#### Como criar o arquivo .env:

```bash
# Copie o arquivo de exemplo para criar o .env
cp .env.example .env
```

#### 📄 Sobre o arquivo .env.example

O arquivo `.env.example` já existe no projeto e contém **todas as variáveis necessárias** com valores padrão configurados para funcionar com Docker Compose. 

**Para ambiente local com Docker Compose, você pode usar o arquivo SEM nenhuma alteração!** Basta copiá-lo para `.env` como mostrado acima.

**Conteúdo do `.env.example` (referência):**
```env
#Application
HOST_PORT=3000

#PostgreSQL
POSTGRES_URL='postgresql://nest_user:nest_password@psql-pix-gateway:5432/database'
DATABASE_SCHEMA='public'

#Redis
REDIS_HOST='redis-pix-gateway'
REDIS_PORT=6379

#RabbitMQ
RABBITMQ_URL='amqp://admin:admin@rabbitmq-pix-gateway:5672'

#MongoDB
MONGODB_URL='mongodb://root:example@mongo-pix-gateway:27017/pix_gateway?authSource=admin'
```

#### 🔒 Segurança

⚠️ **ATENÇÃO**: Os valores padrão são adequados para **desenvolvimento local apenas**. 

Para ambientes de **produção**, você DEVE alterar:
- Todas as senhas (PostgreSQL, MongoDB, RabbitMQ)
- Usuários padrão
- Portas expostas (se necessário)
- URLs de conexão para serviços externos

### Passo 3: Iniciar os Containers

```bash
# Subir todos os serviços (API, PostgreSQL, MongoDB, RabbitMQ e Redis)
docker-compose up -d

# Verificar status dos containers
docker-compose ps
```

Aguarde alguns segundos para que todos os serviços inicializem corretamente.

### Passo 4: Acessar a Aplicação

Após a inicialização, você pode acessar:

- **API**: http://localhost:3000
- **Swagger UI (Documentação Interativa)**: http://localhost:3000/docs
- **RabbitMQ Management**: http://localhost:15672 (usuário: `admin`, senha: `admin`)

---

### 📚 Documentação da API (Swagger)

<div align="center">
  <h3>🎯 DOCUMENTAÇÃO INTERATIVA DISPONÍVEL NO SWAGGER</h3>
  <p><strong>Acesse em:</strong> <a href="http://localhost:3000/docs">http://localhost:3000/docs</a></p>
</div>

---

A documentação completa da API está disponível através do **Swagger UI**, uma interface interativa onde você pode:

- ✅ Ver todos os endpoints disponíveis com descrições detalhadas
- ✅ Testar as requisições diretamente pelo navegador (sem precisar de Postman!)
- ✅ Visualizar exemplos de request/response para cada endpoint
- ✅ Consultar os schemas dos DTOs com validações
- ✅ Verificar códigos de status HTTP e possíveis erros
- ✅ Experimentar diferentes payloads e ver os resultados em tempo real

**Características do Swagger:**
- 🔄 Gerado automaticamente a partir do código
- 📝 Sempre atualizado com a versão mais recente
- 🎨 Interface amigável e intuitiva
- 🚀 Ideal para testar e entender a API

**Dica:** Use o Swagger para fazer seu primeiro teste! É a maneira mais rápida de entender como a API funciona.

### Passo 5: Testar o Fluxo Completo

Você pode testar a API usando **curl**, **Postman**, **Insomnia** ou diretamente pelo **Swagger UI**.

#### Usando curl:

```bash
# 1. Criar uma nova cobrança
curl -X POST http://localhost:3000/charges/ \
  -H "Content-Type: application/json" \
  -d "{\"payer_name\": \"João Silva\", \"payer_document\": \"12345678900\", \"amount\": 150.00, \"description\": \"Teste de pagamento\"}"

# 2. Copiar o charge_id da resposta e simular pagamento
curl -X POST http://localhost:3000/charges/simulate-payment/ \
  -H "Content-Type: application/json" \
  -d "{\"charge_id\": \"SEU_CHARGE_ID_AQUI\"}"

# 3. Aguardar o worker processar em background

# 4. Verificar status atualizado da cobrança
curl http://localhost:3000/charges/SEU_CHARGE_ID_AQUI/

# 5. Consultar logs de auditoria
curl http://localhost:3000/payment-logs/SEU_CHARGE_ID_AQUI/
```

#### Usando o Swagger UI (Recomendado):

1. Acesse http://localhost:3000/docs
2. Clique no endpoint `POST /charges/`
3. Clique em "Try it out"
4. Preencha os dados de exemplo
5. Clique em "Execute"
6. Repita o processo para os demais endpoints

### Passo 6: Parar os Containers

```bash
# Parar todos os containers
docker-compose down

# Parar e remover volumes (limpa todos os dados)
docker-compose down -v
```

## 📖 Documentação Detalhada

- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)**: Resumo completo da implementação
- **[docs/simulate-payment.md](./docs/simulate-payment.md)**: Detalhes da simulação de pagamento
- **[docs/payment-worker.md](./docs/payment-worker.md)**: Funcionamento do worker
- **[src/charge/README.md](./src/charge/README.md)**: Documentação do módulo de cobranças

## 🔍 Monitoramento

### Logs da Aplicação

```bash
# Ver logs em tempo real
docker logs -f api-pix-gateway

# Ver logs do worker
docker logs api-pix-gateway | grep PaymentWorker
```

### RabbitMQ Management UI

1. Acesse: http://localhost:15672
2. Login: `admin` / `admin`
3. Veja a fila `pix_payments` e mensagens processadas

### MongoDB

```bash
# Conectar ao MongoDB
mongosh mongodb://root:example@localhost:27017/pix_gateway?authSource=admin

# Consultar logs
db.payment_logs.find().pretty()
```

## 🏗️ Estrutura do Projeto

```
src/
├── app.module.ts                    # Módulo principal
├── main.ts                          # Bootstrap da aplicação
│
├── charge/                          # Módulo de cobranças
│   ├── charge.controller.ts         # Endpoints de cobranças
│   ├── payment-log.controller.ts    # Endpoints de logs
│   ├── charge.module.ts             # Módulo
│   │
│   ├── dto/                         # Data Transfer Objects
│   ├── entities/                    # Entidades TypeORM
│   ├── schemas/                     # Schemas MongoDB
│   ├── use-cases/                   # Lógica de negócio
│   └── workers/                     # Workers assíncronos
│
└── utils/
    └── constants/                   # Constantes e configurações

config/                              # Serviços de infraestrutura
├── rabbitmq.ts                      # Configuração RabbitMQ
└── redis.ts                         # Configuração Redis

docs/                                # Documentação técnica
├── simulate-payment.md
└── payment-worker.md
```

## 🎯 Principais Características

### Arquitetura Limpa (Clean Architecture)
- ✅ Separação clara de responsabilidades
- ✅ Use Cases contêm lógica de negócio
- ✅ Controllers magros (thin controllers)
- ✅ Dependency Injection

### Event-Driven Architecture
- ✅ Comunicação assíncrona via RabbitMQ
- ✅ Desacoplamento entre produtores e consumidores
- ✅ Escalabilidade horizontal

### Garantias de Confiabilidade
- ✅ **Idempotência**: Processar mensagens duplicadas não causa efeitos colaterais
- ✅ **Durabilidade**: Mensagens persistem em disco
- ✅ **Auditoria Completa**: Todos os eventos são registrados
- ✅ **Reconexão Automática**: Sistema se recupera de falhas

## 🧪 Desenvolvimento Local (Sem Docker)

### Pré-requisitos

- Node.js 18+
- PostgreSQL, MongoDB, RabbitMQ e Redis rodando localmente ou via Docker

### Instalação

```bash
# Instalar dependências
npm install

# Criar arquivo .env baseado no .env.example
cp .env.example .env

# Ajustar as URLs no .env para localhost se necessário
# Exemplo: trocar 'psql-pix-gateway' por 'localhost'
```

### Executar Aplicação

```bash
# Modo desenvolvimento (watch mode)
npm run start:dev

# Modo debug
npm run start:debug

# Produção
npm run start:prod
```

### Build

```bash
npm run build
```

### Testes

```bash
# Testes unitários
npm run test

# Testes e2e
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 🐳 Informações sobre Docker

### Serviços Disponíveis

O `docker-compose.yml` orquestra os seguintes serviços:

| Serviço | Container | Porta | Credenciais | Descrição |
|---------|-----------|-------|-------------|-----------|
| API | api-pix-gateway | 3000 | - | Aplicação NestJS principal |
| PostgreSQL | psql-pix-gateway | 5432 | nest_user/nest_password | Banco de dados transacional |
| MongoDB | mongo-pix-gateway | 27017 | root/example | Banco de logs de auditoria |
| RabbitMQ | rabbitmq-pix-gateway | 5672, 15672 | admin/admin | Sistema de mensageria |
| Redis | redis-pix-gateway | 6379 | - | Cache em memória |

### Comandos Docker Úteis

```bash
# Iniciar todos os serviços
docker-compose up -d

# Verificar status dos containers
docker-compose ps

# Ver logs em tempo real de todos os serviços
docker-compose logs -f

# Ver logs de um serviço específico
docker logs -f api-pix-gateway
docker logs -f rabbitmq-pix-gateway

# Parar todos os containers
docker-compose down

# Parar e remover volumes (⚠️ APAGA TODOS OS DADOS)
docker-compose down -v

# Rebuild dos containers (após mudanças no Dockerfile)
docker-compose up -d --build

# Reiniciar um serviço específico
docker-compose restart api-pix-gateway

# Executar comandos dentro de um container
docker exec -it api-pix-gateway sh
```
## ❓ FAQ (Perguntas Frequentes)

### Onde está a documentação da API?

A documentação interativa está disponível no **Swagger UI** em: http://localhost:3000/docs

### Preciso instalar PostgreSQL, MongoDB e RabbitMQ?

Não! Se você usar Docker Compose, todos os serviços são iniciados automaticamente. Basta ter Docker instalado.

### Como resetar o banco de dados?

```bash
docker-compose down -v  # Remove containers e volumes
docker-compose up -d    # Recria tudo do zero
```

### Como alterar a porta da API?

Edite a variável `HOST_PORT` no arquivo `.env` e reinicie os containers:

```bash
docker-compose down
docker-compose up -d
```

### Onde ficam armazenados os logs de pagamento?

Os logs de auditoria são armazenados no MongoDB, na collection `payment_logs`. Você pode consultá-los através do endpoint `/payment-logs/:charge_id/` ou diretamente no banco.

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Diretrizes de Contribuição

- Siga os padrões de código existentes
- Atualize a documentação quando necessário
- Descreva claramente suas mudanças no PR

---
