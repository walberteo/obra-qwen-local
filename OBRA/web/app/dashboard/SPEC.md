# Web Dashboard - Component Specification

## Visão Geral

Especificação dos componentes do dashboard para visão macro multi-obras.

## Rotas e Páginas

### Route: `/dashboard` (Página Principal)

**Propósito**: Visão consolidada de todas as obras com acesso do usuário atual.

**Componentes Renderizados:**
- `DashboardLayout` (wrapper com sidebar e header)
- `AggregateHeader`: Resumo geral
- `WorksGrid`: Cards individuais por obra
- `ProductivityChart`: Gráfico de evolução temporal
- `CriticalAlertsList`: Alertas prioritários
- `UnifiedFeed`: Feed consolidado

### Route: `/dashboard/:workId` (Detalhe da Obra)

**Propósito**: Visão detalhada de uma obra específica.

**Componentes Renderizados:**
- `WorkDetailLayout`
- `WorkHeader`: Informações completas da obra
- `TaskSummaryByStatus`: Distribuição de tarefas por status
- `RestrictionsBoard`: Kanban de restrições pendentes
- `DocumentOverview`: Lista de documentos ativos
- `CostAlerts`: Alertas financeiros

## Componentes Principais

### AggregateHeader

**Propósito**: Resumo geral em tempo real.

```typescript
interface AggregateSummary {
  total_works: number;
  active_works: number;
  critical_alerts_count: number;
  tasks_pending_approval: number;
  this_week_tasks: {
    planned: number;
    completed: number;
    blocked: number;
  };
}
```

**Atualização**: 
- Polling a cada 30 segundos via React Query
- WebSocket para atualizações em tempo real (futuro)

### WorksGrid

**Propósito**: Grid de cards resumidos por obra.

**Card Structure:**
```typescript
interface WorkCardProps {
  work: Work;
  kpis: {
    total_tasks: number;
    completed_tasks: number;
    blocked_tasks: number;
    progress_percent: number;
    budget_deviation: number; // -10% a +25%
    critical_restrictions: number;
  };
  onClick: (workId: string) => void;
}
```

**Visual Indicators:**
- Verde: Progresso >= 80%, sem restrições críticas
- Amarelo: Progresso 50-79%, ou 1-2 restrições pendentes
- Vermelho: Progresso < 50%, ou >2 restrições críticas, ou alerta de custo

### ProductivityChart

**Propósito**: Gráfico de evolução temporal do progresso.

**Tipos de Gráficos:**
1. **Curva S Comparativa**: Planejado vs Real (últimas 8 semanas)
2. **Burn-down Semanal**: Tarefas planejadas vs concluídas por semana
3. **Cumulative Flow**: Distribuição de tarefas por status ao longo do tempo

**Dados:**
```typescript
interface ProductivityData {
  weeks: Array<{
    week_number: number;
    planned_completion: number; // % esperado
    actual_completion: number; // % real
    tasks_planned: number;
    tasks_completed: number;
  }>;
}
```

### CriticalAlertsList

**Propósito**: Lista de alertas que exigem ação imediata.

**Categorias de Alerta:**
1. **Restrições Críticas**: >2 dias sem resolução (Material, Mão de Obra)
2. **Desvio Orçamentário**: Consumo > margem de segurança Curva ABC
3. **Atraso Crítico**: Tarefa com prazo < 48h e status "blocked"
4. **Documento Pendente de Aprovação**: Para execução iminente

**Ordenação:**
- Por criticidade (Material > Projeto > Mão de Obra)
- Por tempo pendente (mais antigo primeiro)

### UnifiedFeed

**Propósito**: Feed consolidado de todas as obras.

**Componentes:**
```typescript
interface UnifiedFeedProps {
  limit?: number; // padrão: 20
  filters?: {
    work_ids?: string[];
    activity_types?: ActivityType[];
    since?: string; // timestamp
  };
}
```

**Funcionalidades:**
- Paginação infinita (load more)
- Filtros por tipo de atividade
- Marcar múltiplos como lidos
- Ordenação temporal inversa

## Hooks Personalizados

### useAggregateSummary

```typescript
const { data: summary, isLoading } = useAggregateSummary();

// Retorna:
{
  total_works: number;
  active_works: number;
  critical_alerts_count: number;
  tasks_pending_approval: number;
  this_week_tasks: {
    planned: number;
    completed: number;
    blocked: number;
  };
}
```

**Cache Strategy**: React Query com staleTime de 30s, refetchOnWindowFocus

### useWorkKPIs

```typescript
const { data: kpis } = useWorkKPIs(workId);

// Retorna KPIs detalhados da obra
{
  total_tasks: number;
  completed_tasks: number;
  blocked_tasks: number;
  progress_percent: number;
  budget_deviation: number;
  critical_restrictions: number;
}
```

### useProductivityData

```typescript
const { data: productivity } = useProductivityData({
  work_ids?: string[], // undefined = todas obras
  weeks_back?: number, // padrão: 8
});
```

## Estados de UI

### Loading States

- **Skeleton Loader**: Para cards enquanto dados carregam
- **Spinner Global**: Durante operações de escrita (atualizar status, criar tarefa)

### Empty States

- **Sem obras**: "Você ainda não tem nenhuma obra cadastrada. Clique em 'Nova Obra' para começar."
- **Sem alertas**: "Nenhum alerta crítico neste momento. Parabéns!"
- **Feed vazio**: "Ainda não há atividades recentes."

## Interações e Ações

### Do Card da Obra

| Ação | Resultado |
|------|-----------|
| Click no card | Navega para `/dashboard/:workId` |
| Hover | Mostra tooltip com KPIs resumidos |
| Click no indicador de progresso | Abre modal com detalhes do progresso |
| Click em alerta de restrição | Rola para seção de restrições |

### Do Gráfico de Produtividade

| Ação | Resultado |
|------|-----------|
| Hover sobre ponto | Tooltip com dados da semana específica |
| Click no filtro de período | Atualiza gráfico (4, 8, 12 semanas) |
| Toggle "Mostrar planejado" | Mostra/oculta curva S teórica |

### Do Feed Consolidado

| Ação | Resultado |
|------|-----------|
| Click na atividade | Expande para mostrar detalhes completos |
| Checkbox múltiplo | Permite marcar vários como lidos |
| Filtro por tipo | Filtra feed dinamicamente |
| Load more | Carrega mais atividades (infinite scroll) |

## Layout e Responsividade

### Breakpoints

```css
/* Mobile */
< 640px: Single column, cards empilhados

/* Tablet */
640px - 1024px: Grid 2x2 para obras, gráficos em full-width

/* Desktop */
> 1024px: 
- Sidebar fixa com navegação
- Header agregado em top
- Grid 3xN de cards de obra
- Gráficos lado a lado (2 colunas)
```

### Dashboard Layout

```typescript
interface DashboardLayoutProps {
  children: ReactNode;
  sidebar?: boolean; // false para view simplificado
}

// Estrutura HTML:
<div className="dashboard-container">
  <Sidebar /> {/* Navegação principal */}
  <main>
    <AggregateHeader />
    <WorksGrid />
    <ChartsSection />
    <AlertsSection />
    <UnifiedFeed />
  </main>
</div>
```

## Integração com API

### Endpoints Consumidos

```typescript
// Aggregate summary
GET /api/v1/dashboard/summary

// KPIs por obra
GET /api/v1/work/{id}/kpi

// Dados de produtividade
GET /api/v1/dashboard/productivity?weeks_back=8

// Feed consolidado
GET /api/v1/feed?limit=20&work_ids[]=uuid1&work_ids[]=uuid2

// Alertas críticos
GET /api/v1/alerts/critical
```

### Error Handling

```typescript
// Retry strategy com React Query
const queryClient = useQueryClient();

useQuery({
  queryKey: ['dashboard-summary'],
  queryFn: fetchSummary,
  retry: 3,
  staleTime: 30000, // 30s
  onError: (error) => {
    showErrorToast('Erro ao carregar dashboard');
    console.error(error);
  }
});
```

## Acessibilidade

- **ARIA Labels**: Para todos os botões e controles interativos
- **Focus Management**: Tab order lógico entre seções
- **Screen Reader**: Textos alternativos para gráficos (data-tables fallback)
- **Keyboard Navigation**: Atalhos: `Ctrl+K` para busca rápida, `Esc` para fechar modais

## Performance Optimization

1. **Lazy Loading**: Componentes abaixo do fold carregados sob demanda
2. **Virtual Scrolling**: Para feeds longos (>50 atividades)
3. **Memoization**: `React.memo` para cards de obra (evita re-renders desnecessários)
4. **Debounce Filters**: 300ms delay em inputs de busca/filtro
5. **Optimistic Updates**: Atualização instantânea de UI antes da resposta da API

## Validações Gherkin

```gherkin
Funcionalidade: Dashboard Multi-Obras
  Como Engenheiro
  Quero visão consolidada de todas as minhas obras
  Para identificar rapidamente problemas críticos

  Cenário: Visualizar KPIs agregados
    Dado que tenho 5 obras ativas
    E 3 têm restrições críticas pendentes
    Quando acesso /dashboard
    Então vejo AggregateHeader com "3 alertas críticos"
    E WorksGrid mostra cards coloridos (vermelho para obras com problemas)

  Cenário: Focar em obra problemática
    Dado que estou no dashboard principal
    Quando click no card da obra "Casa Jardim" com mais restrições
    Então navego para /dashboard/casa-jardim
    E vejo RestrictionsBoard destacado na tela
```
