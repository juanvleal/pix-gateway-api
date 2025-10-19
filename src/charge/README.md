# Charge Module - Sistema Completo de Pagamentos PIX

## Visão Geral

Este módulo implementa um sistema completo de gerenciamento de cobranças PIX com:
- Criação e consulta de cobranças
- Simulação de pagamentos via fila RabbitMQ
- Processamento assíncrono de pagamentos (Worker)
- Logs de auditoria em MongoDB

## Endpoints Disponíveis

### 1. Criar Cobrança
**POST** `/charges/`

Cria uma nova cobrança com status `pending`.

#### Request Body
```json
{
  "payer_name": "João Silva",
  "payer_document": "12345678900",
  "amount": 100.50,
  "description": "Pagamento de produto X"
}
```

#### Response (201)
```json
{
  "charge_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "payer_name": "João Silva",
  "payer_document": "12345678900",
  "amount": 100.50,
  "description": "Pagamento de produto X",
  "status": "pending",
  "created_at": "2025-10-18T12:00:00.000Z",
  "updated_at": "2025-10-18T12:00:00.000Z"
}
```

---

### 2. Buscar Cobrança por ID
**GET** `/charges/:id/`

Consulta uma cobrança específica por seu ID.

#### Response (200)
```json
{
  "charge_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "payer_name": "João Silva",
  "payer_document": "12345678900",
  "amount": 100.50,
  "description": "Pagamento de produto X",
  "status": "paid",
  "created_at": "2025-10-18T12:00:00.000Z",
  "updated_at": "2025-10-18T12:05:00.000Z"
}
```

---

### 3. Simular Notificação de Pagamento
**POST** `/charges/simulate-payment/`

Envia uma mensagem para a fila RabbitMQ simulando uma notificação de pagamento.

#### Request Body
```json
{
  "charge_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

#### Response (200)
```json
{
  "message": "Payment simulation sent to queue successfully",
  "charge_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}
```

#### Validações
- `charge_id` deve ser um UUID válido
- A cobrança deve existir no banco de dados

---

### 4. Consultar Logs de Pagamento
**GET** `/payment-logs/:charge_id/`

Retorna todos os logs de processamento de pagamento para uma cobrança específica.

#### Response (200)
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "charge_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "received_at": "2025-10-18T12:05:00.000Z",
    "previous_status": "pending",
    "new_status": "paid",
    "createdAt": "2025-10-18T12:05:00.123Z",
    "updatedAt": "2025-10-18T12:05:00.123Z"
  }
]
```

---

## Fluxo Completo

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant PostgreSQL
    participant RabbitMQ
    participant Worker
    participant MongoDB

    Client->>API: POST /charges/ (criar)
    API->>PostgreSQL: INSERT charge (status: pending)
    PostgreSQL-->>API: Charge criada
    API-->>Client: 201 Created

    Client->>API: POST /charges/simulate-payment/
    API->>PostgreSQL: Verifica se charge existe
    API->>RabbitMQ: Envia para fila pix_payments
    API-->>Client: 200 OK

    RabbitMQ->>Worker: Entrega mensagem
    Worker->>PostgreSQL: UPDATE status to 'paid'
    Worker->>MongoDB: INSERT payment log
    Worker->>RabbitMQ: ACK mensagem

    Client->>API: GET /charges/:id/
    API->>PostgreSQL: SELECT charge
    API-->>Client: Status: paid

    Client->>API: GET /payment-logs/:charge_id/
    API->>MongoDB: SELECT logs
    API-->>Client: Histórico completo
```

---

## Componentes Internos

### Estrutura de Arquivos

```
src/charge/
├── charge.controller.ts              # Endpoints de cobranças
├── payment-log.controller.ts         # Endpoints de logs
├── charge.module.ts                  # Módulo principal
├── README.md                         # Esta documentação
│
├── dto/
│   ├── create-charge.dto.ts         # Validação de criação
│   └── simulate-payment.dto.ts      # Validação de simulação
│
├── entities/
│   └── charge.entity.ts             # Entidade PostgreSQL
│
├── schemas/
│   └── payment-log.schema.ts        # Schema MongoDB
│
├── use-cases/
│   ├── create-charge.use-case.ts    # Criar cobrança
│   ├── findOne-charge.use-case.ts   # Buscar cobrança
│   ├── simulate-payment.use-case.ts # Enviar para fila
│   ├── process-payment.use-case.ts  # Processar pagamento
│   └── get-payment-logs.use-case.ts # Buscar logs
│
└── workers/
    └── payment.worker.ts             # Worker assíncrono
```

### Worker de Processamento

O **PaymentWorker** é inicializado automaticamente quando a aplicação inicia:

1. Conecta-se à fila `pix_payments` do RabbitMQ
2. Consome mensagens automaticamente
3. Para cada mensagem:
   - Busca a cobrança no PostgreSQL
   - Valida se status != PAID (idempotência)
   - Atualiza status para PAID
   - Cria log no MongoDB com:
     - `charge_id`
     - `received_at`
     - `previous_status`
     - `new_status`
4. Confirma processamento (ACK) ou rejeita (NACK)

### Garantias Implementadas

✅ **Idempotência**: Processar a mesma mensagem múltiplas vezes não causa efeitos duplicados  
✅ **Durabilidade**: Mensagens persistem em disco no RabbitMQ  
✅ **Auditoria Completa**: Todos os eventos são registrados no MongoDB  
✅ **Reconexão Automática**: RabbitMQ e MongoDB reconectam automaticamente  
✅ **Error Handling**: Erros são logados e mensagens inválidas são descartadas  

---

## Bancos de Dados

### PostgreSQL (Transacional)

**Tabela**: `charge`

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| charge_id | UUID (PK) | Identificador único |
| payer_name | VARCHAR | Nome do pagador |
| payer_document | VARCHAR | CPF/CNPJ |
| amount | DECIMAL(15,2) | Valor da cobrança |
| description | VARCHAR | Descrição |
| status | ENUM | pending \| paid |
| created_at | TIMESTAMP | Data de criação |
| updated_at | TIMESTAMP | Data de atualização |

### MongoDB (Auditoria)

**Collection**: `payment_logs`

```json
{
  "_id": ObjectId,
  "charge_id": "UUID",
  "received_at": ISODate,
  "previous_status": "pending",
  "new_status": "paid",
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

---

## Exemplos de Uso

### Fluxo Completo via cURL

```bash
# 1. Criar cobrança
curl -X POST http://localhost:3000/charges/ \
  -H "Content-Type: application/json" \
  -d '{
    "payer_name": "Maria Santos",
    "payer_document": "98765432100",
    "amount": 250.00,
    "description": "Compra de produto Y"
  }'

# Resposta: { "charge_id": "abc-123-def", "status": "pending", ... }

# 2. Simular pagamento
curl -X POST http://localhost:3000/charges/simulate-payment/ \
  -H "Content-Type: application/json" \
  -d '{
    "charge_id": "abc-123-def"
  }'

# Resposta: { "message": "Payment simulation sent...", ... }

# 3. Aguardar processamento (2-3 segundos)
# O worker processa automaticamente em background

# 4. Verificar status atualizado
curl http://localhost:3000/charges/abc-123-def/

# Resposta: { "charge_id": "abc-123-def", "status": "paid", ... }

# 5. Consultar logs de auditoria
curl http://localhost:3000/payment-logs/abc-123-def/

# Resposta: [{ "previous_status": "pending", "new_status": "paid", ... }]
```

---

## Monitoramento

### Logs da Aplicação

```bash
# Ver logs do container
docker logs -f api-pix-gateway

# Logs do Worker:
# [PaymentWorker] Received message from pix_payments: ...
# [ProcessPaymentUseCase] Processing payment for charge_id: ...
# [ProcessPaymentUseCase] Charge ... updated from pending to paid
# [PaymentWorker] Successfully processed payment
```

### RabbitMQ Management UI

1. Acesse: `http://localhost:15672`
2. Login: `admin` / `admin`
3. Verifique:
   - **Queues > pix_payments**: Mensagens pendentes
   - **Connections**: Worker conectado
   - **Channels**: Canal ativo

### MongoDB

```bash
# Conectar ao MongoDB
mongosh mongodb://root:example@localhost:27017/pix_gateway?authSource=admin

# Consultar logs
db.payment_logs.find().sort({ received_at: -1 }).limit(10)

# Contar pagamentos processados
db.payment_logs.count()
```

---

## Documentação Adicional

- **Simulação de Pagamento**: [docs/simulate-payment.md](../../docs/simulate-payment.md)
- **Payment Worker**: [docs/payment-worker.md](../../docs/payment-worker.md)
- **Swagger UI**: `http://localhost:3000/docs`

---

## Tecnologias Utilizadas

- **NestJS**: Framework Node.js
- **TypeORM**: ORM para PostgreSQL
- **Mongoose**: ODM para MongoDB
- **RabbitMQ**: Sistema de mensageria
- **Class Validator**: Validação de DTOs
- **Swagger**: Documentação da API
- **Docker**: Orquestração de containers

---

**Última Atualização**: 18 de outubro de 2025

