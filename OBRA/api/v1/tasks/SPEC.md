# Tasks API Specification - Lean Flow

## Visão Geral

API para gerenciamento de tarefas do Last Planner System com validação rigorosa de restrições antes de permitir transição de status.

## Endpoints

### POST /api/v1/tasks

Cria nova tarefa em uma obra específica.

**Request:**
```json
{
  "work_id": "uuid-obra",
  "title": "Concretagem do pavimento 1",
  "description": "Executar concretagem da laje do primeiro andar",
  "scheduled_date": "2026-04-05",
  "estimated_hours": 16,
  "assigned_to": "uuid-mestre",
  "restrictions": ["material", "project"],
  "curves_abc_item": "concreto_fck30" // opcional para Curva ABC
}
```

**Response (201):**
```json
{
  "task": {
    "id": "uuid-task",
    "work_id": "uuid-obra",
    "title": "Concretagem do pavimento 1",
    "description": "Executar concretagem da laje do primeiro andar",
    "status": "pending", // pending, blocked, in_progress, completed
    "scheduled_date": "2026-04-05",
    "estimated_hours": 16,
    "actual_hours": null,
    "assigned_to": {
      "id": "uuid-mestre",
      "name": "João Silva"
    },
    "restrictions": [
      {
        "type": "material",
        "description": "Concreto não entregue",
        "resolved": false,
        "resolved_at": null
      }
    ],
    "created_at": "2026-04-02T10:00:00Z"
  }
}
```

### GET /api/v1/tasks

Lista tarefas com filtros.

**Query Parameters:**
- `work_id` (obrigatório): ID da obra
- `status`: Filtra por status
- `assigned_to`: Filtra por responsável
- `week`: Filtra por semana específica (YYYY-Www)

**Response (200):**
```json
{
  "tasks": [
    {
      "id": "uuid-task",
      "title": "Concretagem do pavimento 1",
      "status": "blocked",
      "scheduled_date": "2026-04-05",
      "restrictions_count": 2,
      "resolved_restrictions_count": 0
    }
  ],
  "summary": {
    "total": 15,
    "completed": 3,
    "blocked": 5,
    "in_progress": 4,
    "pending": 3
  }
}
```

### GET /api/v1/tasks/{id}

Recupera detalhe completo da tarefa.

**Response (200):**
```json
{
  "task": {
    "id": "uuid-task",
    "work_id": "uuid-obra",
    "title": "Concretagem do pavimento 1",
    "description": "Executar concretagem da laje do primeiro andar",
    "status": "blocked",
    "scheduled_date": "2026-04-05",
    "estimated_hours": 16,
    "actual_hours": null,
    "progress_percent": 0,
    "assigned_to": {...},
    "restrictions": [
      {
        "id": "uuid-restriction",
        "type": "material",
        "description": "Concreto não entregue",
        "created_at": "2026-04-02T10:00:00Z",
        "resolved": false,
        "resolved_by": null,
        "resolved_at": null
      }
    ],
    "history": [
      {
        "action": "created",
        "by": "engenheiro@obra.com",
        "timestamp": "2026-04-02T10:00:00Z"
      }
    ]
  }
}
```

### PUT /api/v1/tasks/{id}/status

Transiciona status da tarefa. **VALIDA RESTRIÇÕES**.

**Request:**
```json
{
  "new_status": "completed",
  "actual_hours": 18,
  "notes": "Concluído com sucesso"
}
```

**Response (200):**
```json
{
  "task": {
    ...
    "status": "completed",
    "completed_at": "2026-04-03T16:00:00Z"
  }
}
```

**Erro (409 - Conflito):**
```json
{
  "error": "RESTRICTIONS_NOT_RESOLVED",
  "message": "Não é possível completar tarefa. Existem restrições pendentes.",
  "blocking_restrictions": [
    {
      "type": "material",
      "description": "Concreto não entregue"
    }
  ]
}
```

### POST /api/v1/tasks/{id}/restrictions

Adiciona nova restrição à tarefa.

**Request:**
```json
{
  "type": "weather",
  "description": "Chuva forte prevista para amanhã"
}
```

**Response (201):**
```json
{
  "restriction": {
    "id": "uuid-restriction",
    "type": "weather",
    "description": "Chuva forte prevista para amanhã",
    "resolved": false,
    "created_at": "2026-04-02T15:00:00Z"
  }
}
```

### PUT /api/v1/tasks/{id}/restrictions/{restriction_id}/resolve

Marca restrição como resolvida.

**Request:**
```json
{
  "resolved_by": "uuid-user",
  "notes": "Concreto entregue no canteiro às 08:00"
}
```

**Response (200):**
```json
{
  "restriction": {
    ...
    "resolved": true,
    "resolved_at": "2026-04-03T09:00:00Z",
    "resolved_by": {...}
  }
}
```

## Invariantes de Negócio (CRÍTICO)

### I1: Transição para Concluída Requer Restrições Resolvidas
**Dado** uma tarefa com status "in_progress"  
**E** que possui restrições não resolvidas  
**Quando** tentar transicionar para "completed"  
**Então** o sistema **DEVE** rejeitar com erro 409

```typescript
function validateCompletion(task: Task): boolean {
  const hasUnresolvedRestrictions = task.restrictions.some(r => !r.resolved);
  if (hasUnresolvedRestrictions) {
    throw new BusinessRuleViolationError(
      "RESTRICTIONS_NOT_RESOLVED",
      "Tarefa não pode ser concluída com restrições pendentes"
    );
  }
  return true;
}
```

### I2: Tarefa Bloqueada Automaticamente ao Adicionar Restrição
**Dado** uma tarefa em "in_progress" ou "pending"  
**Quando** adicionar nova restrição do tipo crítico  
**Então** sistema **DEVE** mudar status automaticamente para "blocked"

### I3: Progresso Percentual Vinculado a Restrições
**Dado** que existem restrições não resolvidas  
**Então** progress_percent **NÃO PODE** exceder 90%

## Validações Gherkin

```gherkin
Funcionalidade: Completar Tarefa com Restrições
  Como Engenheiro
  Quero garantir que tarefas só sejam concluídas quando prontas
  Para evitar retrabalho e falsos indicadores de progresso

  Cenário: Com todas restrições resolvidas
    Dado que tenho uma tarefa "in_progress"
    E todas as restrições estão marcadas como resolvidas
    Quando POST /api/v1/tasks/{id}/status com status="completed"
    Então a tarefa é marcada como concluída
    E o progresso vai para 100%

  Cenário: Tentar concluir com restrições pendentes
    Dado que tenho uma tarefa "in_progress"
    E existe pelo menos uma restrição não resolvida
    Quando POST /api/v1/tasks/{id}/status com status="completed"
    Então o sistema retorna erro 409
    E a tarefa mantém status "in_progress"
    E um log de auditoria é criado

  Cenário: Adicionar restrição durante execução
    Dado que tenho uma tarefa "in_progress"
    Quando POST /api/v1/tasks/{id}/restrictions com type="material"
    Então o sistema muda automaticamente status para "blocked"
    E notifica todos os stakeholders
```

## Tipos de Restrição

| Tipo | Descrição | Criticidade |
|------|-----------|-------------|
| `material` | Materiais não disponíveis no canteiro | Alta |
| `project` | Desenho/planta indisponível ou pendente | Média |
| `labor` | Equipe ausente ou indisponível | Alta |
| `weather` | Condições climáticas desfavoráveis | Baixa (preventiva) |
| `equipment` | Equipamento necessário indisponível | Média |

## Regras de Negócio Adicionais

1. **Historial Completo**: Todas transições de status são registradas com timestamp e usuário
2. **Horas Reais vs Estimadas**: Diferença > 20% gera alerta automático
3. **Planejamento Semanal**: Tarefas podem ser agrupadas por semana para visualização Last Planner
