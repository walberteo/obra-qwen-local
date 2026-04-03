# Web Dashboard - Interface de Visão Macro Multi-Obras

## Contexto da Funcionalidade

Este módulo implementa o dashboard principal onde engenheiros podem visualizar e gerenciar múltiplas obras simultaneamente. Focado em visão macro, indicadores de produtividade e alertas críticos.

### Público-Alvo Principal
- **Engenheiro Multi-obras**: Precisa de visão consolidada do portfólio de projetos

## Funcionalidades

- Dashboard com KPIs agregados por obra
- Indicadores de produtividade (curva S, % conclusão)
- Alertas de restrições críticas em todas as obras
- Navegação rápida entre obras
- Gráficos de progresso semanal

### Componentes do Dashboard

1. **Header Agregado**: Resumo geral (total obras, atividades críticas, alertas)
2. **Cards por Obra**: Status resumido com indicadores visuais
3. **Gráfico de Produtividade**: Evolução temporal do progresso
4. **Feed Unificado**: Atividades mais recentes de todas as obras
5. **Filtros Avançados**: Por status, período, tipo de alerta

## Tecnologias

- Next.js 14 App Router (rotas dinâmicas)
- React Query para cache e sincronização
- Recharts para gráficos
- Zustand para estado global do dashboard

## Integrações

- API v1 Auth (permissões e usuário atual)
- API v1 Feed (atividades de todas as obras)
- API v1 Tasks (indicadores de produtividade)
