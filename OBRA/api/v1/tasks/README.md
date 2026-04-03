# Tasks API - Gestão de Tarefas e Restrições (Lean Flow)

## Contexto da Funcionalidade

Este módulo implementa o sistema de planejamento semanal baseado no *Last Planner System*, focado na estabilização do fluxo de trabalho contra variabilidades. É a feature central para redução de desperdícios por retrabalho.

### Problema Resolvido
52% do retrabalho na construção é causado por dados ruins e falhas de comunicação. Este sistema garante que tarefas só avancem quando condições estiverem prontas.

## Funcionalidades

- Cadastro de tarefas vinculadas a obras específicas
- Sistema de restrições (Material, Projeto, Mão de Obra, Clima)
- Invariante: Tarefa só pode ser marcada "Pronta" se todas restrições resolvidas
- Planejamento semanal com proteção contra impedimentos
- Status de tarefa: Pendente, Em Progresso, Bloqueada, Concluída

## Restrições Suportadas

1. **Material**: Materiais não entregues no canteiro
2. **Projeto**: Desenho/planta indisponível ou pendente de aprovação
3. **Mão de Obra**: Equipe não disponível ou ausente
4. **Clima**: Condições meteorológicas desfavoráveis

## Dependências

- API v1 Auth (autenticação e permissões)
- Web Dashboard (interface para visualização macro)
