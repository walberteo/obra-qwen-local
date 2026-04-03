# Feed API Specification

## Visão Geral

API para gerenciamento do feed de atividades da obra, agregando eventos de múltiplas fontes em uma visão unificada e cronológica.

## Endpoints

### GET /api/v1/feed

Recupera o feed de atividades do usuário logado.

**Query Parameters:**
- `work_id` (opcional): Filtra por obra específica
- `type` (opcional): Filtra por tipo de atividade (task, document, cost, alert)
- `since` (opcional): Timestamp para paginação temporal
- `limit` (padrão: 50): Número máximo de itens

**Request:**
```http
GET /api/v1/feed?work_id=uuid&type=task&limit=20
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "feed": [
    {
      "id": "uuid",
      "type": "task",
      "title": "Tarefa Concretagem concluída",
      "description": "Mestre João marcou a tarefa como concluída",
      "work_id": "uuid-obra",
      "actor": {
        "id": "uuid-user",
        "name": "João Silva",
        "role": "master"
      },
      "created_at": "2026-04-02T14:30:00Z",
      "metadata": {
        "task_id": "uuid-task",
        "status": "completed"
      }
    }
  ],
  "pagination": {
    "has_more": true,
    "last_seen": "2026-04-02T14:30:00Z"
  }
}
```

### GET /api/v1/feed/{id}

Recupera detalhe de uma atividade específica.

**Response (200):**
```json
{
  "activity": {
    "id": "uuid",
    "type": "task",
    "title": "Tarefa Concretagem concluída",
    "description": "Mestre João marcou a tarefa como concluída",
    "work_id": "uuid-obra",
    "actor": {...},
    "created_at": "2026-04-02T14:30:00Z",
    "metadata": {...},
    "read_by": [
      {"user_id": "uuid-user", "read_at": "2026-04-02T15:00:00Z"}
    ]
  }
}
```

### POST /api/v1/feed/mark-read

Marca atividades como lidas.

**Request:**
```json
{
  "activity_ids": ["uuid-1", "uuid-2"],
  "work_id": "uuid-obra"
}
```

**Response (200):**
```json
{
  "success": true,
  "marked_count": 2
}
```

### DELETE /api/v1/feed/{id}

Remove atividade do feed (apenas administradores).

**Response (200):**
```json
{
  "success": true,
  "message": "Atividade removida"
}
```

## Tipos de Atividade

| Tipo | Descrição | Fonte |
|------|-----------|-------|
| `task` | Atualização de tarefa (criada, concluída, restrita) | Tasks API |
| `document` | Upload ou atualização de documento | Documents API |
| `cost` | Alerta de desvio orçamentário | Custos |
| `alert` | Restrição crítica ou impedimento | Sistema |

## Invariantes de Negócio

1. **Temporalidade**: Feed ordenado cronologicamente (mais recente primeiro)
2. **Permissão**: Usuário vê apenas atividades das obras com acesso concedido
3. **Persistência**: Atividades mantidas por 90 dias, depois arquivadas
4. **Notificação em Tempo Real**: WebSockets para push de novas atividades

## Casos Gherkin

```gherkin
Funcionalidade: Visualizar Feed da Obra
  Como Engenheiro
  Quero ver todas as atividades recentes da obra
  Para acompanhar o progresso diário

  Cenário: Ver feed com filtros
    Dado que estou logado como engenheiro
    E tenho acesso à obra "Casa Jardim"
    Quando solicito GET /api/v1/feed?work_id=casa-jardim&type=task
    Então recebo apenas tarefas da obra "Casa Jardim"
    E os itens estão ordenados por data decrescente

  Cenário: Marcar como lido
    Dado que tenho 5 atividades não lidas na obra
    Quando POST /api/v1/feed/mark-read com 3 activity_ids
    Então essas 3 atividades são marcadas como lidas
    E o contador de não-lidas reduz para 2
```

## Validações

- work_id deve existir e usuário deve ter permissão
- type deve ser um dos tipos válidos (task, document, cost, alert)
- activity_ids no mark-read devem pertencer ao mesmo work_id