# Web Works - Gestão Individual de Obras

## Contexto da Funcionalidade

Este módulo implementa a interface de gestão detalhada de uma obra específica. Permite engenheiros, mestres e proprietários visualizarem e gerenciarem todas as atividades, tarefas e documentos de um projeto individual.

### Público-Alvo por Perfil

- **Engenheiro**: Gerencia detalhes completos da obra, aprovações
- **Mestre de Obras**: Executa tarefas diárias, reporta progresso
- **Proprietário**: Visualiza progresso, custos e documentos aprovados

## Funcionalidades

- Visão detalhada da obra (header com informações principais)
- Kanban/Timeline de tarefas semanais
- Board de restrições pendentes
- Lista de documentos ativos com versionamento
- Alertas financeiros da Curva ABC
- Ações rápidas: criar tarefa, upload documento, reportar progresso

### Componentes Principais

1. **WorkHeader**: Informações básicas e status da obra
2. **TaskBoard**: Visualização das tarefas (Kanban ou Timeline semanal)
3. **RestrictionsBoard**: Kanban de restrições por tipo
4. **DocumentsList**: Lista de documentos com filtros
5. **CostAlertsPanel**: Painel de alertas financeiros
6. **QuickActions**: Botões para ações frequentes

## Tecnologias

- Next.js 14 App Router (rotas dinâmicas `/works/[workId]`)
- Drag & Drop para reordenar tarefas (dnd-kit)
- Filtros avançados com URLSearchParams
- Modal para criação de tarefas/documentos

## Integrações

- API v1 Tasks (CRUD completo de tarefas)
- API v1 Documents (lista e upload)
- API v1 Feed (atividades da obra específica)
