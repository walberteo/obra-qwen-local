# Feed API - Fluxo de Informações da Obra

## Contexto da Funcionalidade

Este módulo implementa o sistema de feed que centraliza todas as informações relevantes para cada obra, permitindo que usuários acompanhem atividades, atualizações e notificações em tempo real.

### Casos de Uso

- **Engenheiro**: Acompanha progresso de múltiplas obras simultaneamente
- **Proprietário**: Recebe notificações sobre marcos importantes e alertas de custo
- **Mestre**: Visualiza tarefas atribuídas e atualiza status diário

## Funcionalidades

- Feed cronológico com todas as atividades da obra
- Filtragem por tipo (tarefa, documento, custo, alerta)
- Sistema de notificações em tempo real
- Marcação como lido/não-lido
- Integração com outras APIs (Tasks, Documents)

## Dependências

- API v1 Tasks (leitura de atividades de tarefas)
- API v1 Documents (leitura de atualizações de documentos)
- Serviço de notificações push
