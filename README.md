# OBRA - Plataforma SaaS de Gestão de Obras (Lean-BIM Lite)

## 🎯 Visão Geral

Plataforma que combina **BIM** (transparência e visibilidade) com **Lean Construction** (redução de desperdícios) para resolver o problema de 52% do retrabalho na construção causado por dados ruins e falhas de comunicação.

### Objetivos Principais

- **Redução de Desperdícios**: Eliminar os 35% de tempo semanal gasto em atividades não produtivas
- **Estabilização da Produção**: Fluxo de trabalho contínuo através da remoção antecipada de restrições
- **Controle Financeiro "Anti-Susto"**: Previsibilidade de custos para proprietário e escala para engenheiro

## 🏗️ Arquitetura do Projeto

### Estrutura SDD (Spec-Driven Development)

O projeto segue metodologia **SDD** onde cada feature é precedida por especificação executável:

```
OBRA/
├── api/v1/                    # Backend API RESTful
│   ├── auth/                 # Autenticação e Autorização ✅
│   ├── feed/                 # Feed de atividades unificado ⏳
│   ├── tasks/                # Last Planner System - Tarefas e Restrições ✅
│   └── documents/            # Documentos BIM/Lite com versionamento ⏳
├── web/app/                   # Frontend Next.js 14 + React
│   ├── auth/                 # Interface de autenticação ✅
│   ├── dashboard/            # Dashboard multi-obras ⏳
│   ├── works/                # Gestão individual de obras ⏳
│   └── projects/             # Visualizador de projetos ⏳
├── services/                  # Serviços compartilhados
├── shared/types/              # Tipos TypeScript compartilhados
├── AIREADME.md               # Guia para IA implementar features
└── README.md                 # Este arquivo
```

**Legenda**: ✅ Implementado | ⏳ Em desenvolvimento

### Tecnologias

| Camada | Tecnologia | Versão |
|--------|------------|--------|
| **Frontend** | Next.js (App Router) | 14.x |
| **Linguagem** | TypeScript | 5.x |
| **Estilo** | Tailwind CSS | 3.x |
| **Estado** | Zustand + React Query | - |
| **Backend** | Node.js + Express | 20.x |
| **Banco** | PostgreSQL | 15.x |
| **Auth** | JWT (access + refresh) | - |

## 📋 Features do MVP (Fase 1)

### Épico 1: Lean Flow - Gestão de Curto Prazo

#### ✅ Feature 1.1: Planejamento Semanal e Restrições (Tasks API)
- Cadastro de tarefas vinculadas a obras
- Sistema de restrições (Material, Projeto, Mão de Obra, Clima)
- **Invariante Crítica**: Tarefa só pode ser marcada "Pronta" se todas restrições resolvidas
- Status: Pendente, Em Progresso, Bloqueada, Concluída

**Leitura Técnica**: `OBRA/api/v1/tasks/README.md`

#### ⏳ Feature 1.2: Diário de Obra Mobile
- Registro fotográfico com timestamp e geolocalização
- Geração automática de relatório diário em PDF

### Épico 2: Gestão de Custos Estratégica (Curva ABC)

#### ⏳ Feature 2.1: Controle de Insumos Críticos
- Monitoramento consumo real vs orçado dos itens de maior impacto
- Visualização gráfica do desvio orçamentário
- Alerta visual quando consumo ultrapassa margem de segurança

### Épico 3: Transparência e BIM Visual

#### ⏳ Feature 3.1: Visualizador de Projetos e Modelos
- Centralização de documentos na nuvem (PDF, DWG, RVT)
- Visualização mobile para mestres e proprietários
- Versionamento automático de documentos
- **Invariante**: Nova versão marca anterior como "superseded"

**Leitura Técnica**: `OBRA/api/v1/documents/README.md`

## 👥 Público-Alvo

| Perfil | Necessidades | Acesso Principal |
|--------|--------------|------------------|
| **Engenheiro Multi-obras** | Visão macro, gestão de escala, aprovações | Dashboard, aprovar documentos |
| **Proprietário (PF)** | Transparência, cumprimento prazos, controle custos | Feed de progresso, alertas financeiros |
| **Mestre de Obras/Campo** | Execução diária, reporte de progresso | Tarefas atribuídas, diário de obra |

## 🚀 Como Usar este Projeto

### Para Desenvolvedores Implementando Novas Features

1. **Entenda o contexto**: Leia `OBRA/api/v1/{feature}/README.md` ou `OBRA/web/app/{feature}/README.md`
2. **Revise especificação técnica**: Consulte `SPEC.md` correspondente para endpoints, invariantes e validações
3. **Implemente seguindo contratos**: Respeite invariantes de negócio (marcadas como I1, I2, etc.)
4. **Documente cenários Gherkin**: Adicione testes em formato Given/When/Then

**Guia Completo**: Leia `AIREADME.md` para padrões de implementação e estrutura SDD.

### Para Entender uma Feature Específica

```bash
# Exemplo: Entender API de Tasks
cat OBRA/api/v1/tasks/README.md    # Contexto geral
cat OBRA/api/v1/tasks/SPEC.md      # Detalhes técnicos, endpoints, invariantes
```

## 📚 Documentação por Feature

### API Backend

| Feature | README | SPEC | Status |
|---------|--------|------|--------|
| **Auth** | [README](./OBRA/api/v1/auth/README.md) | [SPEC](./OBRA/api/v1/auth/SPEC.md) | ✅ |
| **Tasks** | [README](./OBRA/api/v1/tasks/README.md) | [SPEC](./OBRA/api/v1/tasks/SPEC.md) | ✅ |
| **Feed** | [README](./OBRA/api/v1/feed/README.md) | [SPEC](./OBRA/api/v1/feed/SPEC.md) | ⏳ |
| **Documents** | [README](./OBRA/api/v1/documents/README.md) | [SPEC](./OBRA/api/v1/documents/SPEC.md) | ⏳ |

### Frontend Web

| Feature | README | SPEC | Status |
|---------|--------|------|--------|
| **Auth** | [README](./OBRA/web/app/auth/README.md) | [SPEC](./OBRA/web/app/auth/SPEC.md) | ✅ |
| **Dashboard** | Em desenvolvimento | - | ⏳ |
| **Works** | Em desenvolvimento | - | ⏳ |
| **Projects** | Em desenvolvimento | - | ⏳ |

## 🔒 Invariantes de Negócio Críticas

### I1: Last Planner System Validated Completion
**Tarefa só pode ser concluída se todas restrições resolvidas**

```typescript
function validateCompletion(task: Task): void {
  const hasUnresolvedRestrictions = task.restrictions.some(r => !r.resolved);
  if (hasUnresolvedRestrictions) {
    throw new BusinessRuleViolationError("RESTRICTIONS_NOT_RESOLVED");
  }
}
```

### I2: Document Versioning Automatic Superseding
**Nova versão automaticamente marca anterior como "superseded"**

### I3: Approval Required for Execution Documents
**Documentos marcados para execução exigem aprovação de engenheiro responsável**

## 🧪 Testes e Validação

### Cenários Gherkin (Exemplo)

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
```

## 📊 Roadmap Futuro

### Fase 2 (Q3 2026)
- [ ] Curva ABC - Controle de Custos completo
- [ ] Notificações push em tempo real
- [ ] Relatórios PDF automáticos semanais

### Fase 3 (Q4 2026)
- [ ] Integração BIM completa (Autodesk Forge)
- [ ] Mobile app nativo (React Native)
- [ ] Offline mode para campo

### Fase 4 (2027)
- [ ] Marketplace de insumos
- [ ] IA preditiva para riscos de projeto
- [ ] Multi-idioma e multi-moeda

## 🤝 Contribuição

Para implementar nova feature:

1. Crie pasta `OBRA/api/v1/{feature}/` ou `OBRA/web/app/{feature}/`
2. Adicione `README.md` com contexto da funcionalidade
3. Adicione `SPEC.md` com especificação técnica detalhada
4. Documente invariantes de negócio (I1, I2, etc.)
5. Escreva cenários Gherkin para validação

**Referência**: Leia `AIREADME.md` para guia completo de estrutura SDD.

## 📞 Suporte e Feedback

- **Issues**: GitHub Issues do repositório
- **Feedback**: Reportar melhorias diretamente na comunidade Lean-BIM

---

**Nota**: Este projeto utiliza metodologia Spec-Driven Development (SDD). Sempre consulte os arquivos `README.md` e `SPEC.md` de cada feature antes de implementar ou modificar código. As invariantes de negócio são críticas para validade do sistema.
