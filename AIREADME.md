# AI README - Guia de Contexto para IA

## Visão Geral do Projeto

**OBRA**: Plataforma SaaS de Gestão de Obras baseada em Lean Construction + BIM Lite.

### Propósito Central
Criar uma "Verdade Digital" única que conecte escritório ao canteiro, reduzindo:
- 52% do retrabalho causado por dados ruins e falhas de comunicação
- 35% do tempo semanal gasto em atividades não produtivas

### Tecnologias Principais
- **Backend**: Node.js + TypeScript (API RESTful)
- **Frontend**: Next.js 14 + React + TypeScript
- **Banco de Dados**: PostgreSQL
- **Autenticação**: JWT com rotation
- **Estilização**: Tailwind CSS

## Estrutura do Projeto

```
OBRA/
├── api/v1/                    # API RESTful v1
│   ├── auth/                 # Autenticação e Autorização
│   │   ├── README.md        # Contexto da feature
│   │   └── SPEC.md          # Especificação técnica detalhada
│   ├── feed/                 # Feed de atividades unificado
│   │   ├── README.md
│   │   └── SPEC.md
│   ├── tasks/                # Last Planner System - Tarefas e Restrições
│   │   ├── README.md
│   │   └── SPEC.md
│   └── documents/            # Documentos BIM/Lite com versionamento
│       ├── README.md
│       └── SPEC.md
├── web/                       # Frontend Next.js
│   └── app/                   # Páginas e componentes React
│       ├── auth/            # Interface de autenticação
│       │   ├── README.md
│       │   └── SPEC.md
│       ├── dashboard/       # Dashboard multi-obras
│       ├── works/           # Gestão individual de obras
│       └── projects/        # Visualizador de projetos e documentos
├── services/                  # Serviços compartilhados (notificações, email)
├── shared/types/              # Tipos TypeScript compartilhados
├── AIREADME.md               # Este arquivo - guia para IA
└── README.md                 # Documentação geral do projeto
```

## Como Usar este Guia com IA

### Para Implementar uma Feature Nova

1. **Leia o contexto da feature**: `OBRA/api/v1/{feature}/README.md` ou `OBRA/web/app/{feature}/README.md`
2. **Revise a especificação técnica**: `SPEC.md` correspondente
3. **Entenda as invariantes de negócio** (marcadas como I1, I2, etc.)
4. **Implemente seguindo os contratos definidos**

### Para Consultar Informações Específicas

Quando precisar entender uma funcionalidade:
- Busque o `README.md` da feature para contexto geral
- Consulte o `SPEC.md` para detalhes técnicos e endpoints
- Revise invariantes antes de implementar lógica de negócio

### Padrões Comuns

#### Invariantes de Negócio
Sempre implemente invariantes como validações explícitas:

```typescript
function validateBusinessRule(task: Task): void {
  // I1: Tarefa não pode ser concluída com restrições pendentes
  const hasUnresolvedRestrictions = task.restrictions.some(r => !r.resolved);
  if (hasUnresolvedRestrictions && task.status === 'completed') {
    throw new BusinessRuleViolationError("RESTRICTIONS_NOT_RESOLVED");
  }
}
```

#### Validações Gherkin
Cenários de teste documentados em `SPEC.md` devem guiar implementação:

```gherkin
Dado que tenho uma tarefa "in_progress" com restrições não resolvidas
Quando tentar completar a tarefa
Então o sistema retorna erro 409
```

#### Padrão de Erros HTTP

| Status | Uso | Exemplo |
|--------|-----|---------|
| 200 | Sucesso | GET bem-sucedido |
| 201 | Criado | POST com resource criado |
| 400 | Bad Request | Validação falhou |
| 401 | Unauthorized | Token inválido ou ausente |
| 403 | Forbidden | Permissão insuficiente |
| 404 | Not Found | Resource não existe |
| 409 | Conflito | Regra de negócio violada |
| 429 | Rate Limited | Muitos pedidos |

## Features Implementadas (Fase MVP)

### ✅ Auth API & Web
- Registro com senha forte
- Login JWT
- Recuperação de senha
- Rotas protegidas

### ✅ Tasks API - Lean Flow
- CRUD de tarefas
- Sistema de restrições (Material, Projeto, Mão de Obra, Clima)
- Invariante: bloqueio automático para conclusão com restrições pendentes
- Validações Gherkin implementadas

### ⏳ Feed API
- Agregação de atividades
- Filtros por tipo e obra
- Paginação temporal

### ⏳ Documents API
- Upload com versionamento
- Visualizador integrado
- Permissões granulares

## Usuários do Sistema

| Perfil | Responsabilidades | Acesso Principal |
|--------|-------------------|------------------|
| **Engenheiro** | Gestão multi-obras, aprovações | Dashboard macro, aprovar documentos |
| **Proprietário** | Transparência, controle financeiro | Feed de progresso, alertas de custo |
| **Mestre** | Execução diária, reporte | Tarefas atribuídas, diário de obra |

## Regras de Negócio Críticas

1. **Last Planner System**: Tarefa só pode ser "completed" se todas restrições resolvidas (I1)
2. **Versionamento**: Nova versão automaticamente marca anterior como "superseded" (I1 Documents)
3. **Permissão por Status**: Documentso "archived" têm acesso restrito (I2 Documents)
4. **Aprovação Obrigatória**: Documentos para execução exigem aprovação de engenheiro (I3 Documents)

## Como Contribuir com IA

Ao implementar nova feature:
1. Crie pasta `OBRA/api/v1/{feature}/` ou `OBRA/web/app/{feature}/`
2. Adicione `README.md` com contexto da funcionalidade
3. Adicione `SPEC.md` com especificação técnica detalhada
4. Documente invariantes de negócio (I1, I2, etc.)
5. Escreva cenários Gherkin para validação

## Referências Externas

- **Lean Construction Institute**: lastplannersystem.org
- **BIM Levels**: NBS BIM Level 2 standards
- **OpenAPI Spec**: Para documentação automática de APIs

---

**Nota para IA**: Sempre leia os README.md e SPEC.md das features antes de implementar ou modificar código. As invariantes de negócio documentadas são críticas para validade do sistema.
