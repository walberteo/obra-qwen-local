Como seu Product Owner (PO) sênior, estruturei este **PRD (Product Requirements Document)** focando no valor de negócio e na eficiência operacional. O projeto utiliza a sinergia entre **BIM** (transparência e visibilidade) e **Lean Construction** (estabilização de fluxo e redução de desperdícios) para resolver o problema de que 52% do retrabalho na construção é causado por dados ruins e falhas de comunicação.

Abaixo, apresento o detalhamento das funcionalidades e o roadmap do MVP seguindo a abordagem de **Spec-Driven Development (SDD)**.

---

# PRD: Plataforma SaaS de Gestão de Obras (Lean-BIM Lite)

## 1. Visão Geral e Objetivos
O objetivo é criar uma "Verdade Digital" única que conecte o escritório ao canteiro de obras.
*   **Redução de Desperdícios:** Eliminar os 35% de tempo semanal gastos em atividades não produtivas (busca de informação e resolução de conflitos).
*   **Estabilização da Produção:** Garantir que o fluxo de trabalho seja contínuo através da remoção antecipada de restrições.
*   **Controle Financeiro "Anti-Susto":** Prover previsibilidade de custos para o proprietário PF e escala para o engenheiro.

## 2. Público-Alvo
*   **Engenheiro Multi-obras:** Precisa de visão macro (dashboard) e gestão de escala.
*   **Proprietário (Pessoa Física):** Busca transparência, cumprimento de prazos e controle de custos.
*   **Mestre de Obras/Campo:** Foca na execução diária e reporte de progresso.

## 3. Especificação das Features (Fase 1 - MVP)

### **Épico 1: Lean Flow (Gestão de Curto Prazo)**
Baseado no *Last Planner System*, foca na proteção do plano de trabalho semanal contra a variabilidade.

*   **Feature 1.1: Planejamento Semanal e Restrições**
    *   **Descrição:** Interface para listar tarefas da semana e identificar impedimentos.
    *   **Critérios de Aceitação:**
        1.  Permitir cadastro de tarefas vinculadas a uma obra específica.
        2.  Sinalizar "Restrições" (Material, Projeto, Mão de Obra, Clima).
        3.  **Invariante:** Uma tarefa só pode mudar para status "Pronta" se todas as restrições forem marcadas como resolvidas.
*   **Feature 1.2: Diário de Obra Mobile (Verdade Digital)**
    *   **Descrição:** Registro fotográfico e de eventos em tempo real no canteiro.
    *   **Critérios de Aceitação:**
        1.  Upload de fotos com timestamp e geolocalização.
        2.  Geração automática de relatório diário em PDF para o proprietário.

### **Épico 2: Gestão de Custos Estratégica (Curva ABC)**
Em vez de um ERP complexo, o foco é o controle dos itens de maior impacto financeiro.

*   **Feature 2.1: Controle de Insumos Críticos**
    *   **Descrição:** Monitoramento do consumo real vs. orçado dos 20% de itens que representam 80% do valor (Aço, Concreto, etc.).
    *   **Critérios de Aceitação:**
        1.  Visualização gráfica do desvio orçamentário por item da Curva ABC.
        2.  Alerta visual quando o consumo ultrapassar a margem de segurança prevista.

### **Épico 3: Transparência e BIM Visual**
Uso da modelagem para melhorar a comunicação de escopo.

*   **Feature 3.1: Visualizador de Projetos e Modelos**
    *   **Descrição:** Acesso centralizado a plantas (PDF) e modelos 3D simples (LOD 200/300) para consulta em campo.
    *   **Critérios de Aceitação:**
        1.  Centralização de documentos na nuvem, eliminando desenhos em papel obsoletos.
        2.  Visualização mobile para mestres de obras e proprietários.

---

## 4. Estratégia de SDD (Spec-Driven Development)
Para garantir que o sistema seja robusto e auditável, cada funcionalidade será precedida por uma especificação executável:
1.  **Contratos de API (OpenAPI):** Definição rigorosa dos endpoints de cobrança e progresso antes da codificação para evitar erros de integração.
2.  **Cenários Gherkin (Given/When/Then):** Uso de cenários para validar o comportamento do sistema (ex: "Dado que uma restrição existe, quando tentarem iniciar a tarefa, então o sistema deve bloquear").
3.  **Validação Automática:** O build falhará se o código gerado por IA não cumprir as invariantes de negócio definidas na spec.

## 5. Próximos Passos Sugeridos
Como seu PO, recomendo iniciarmos pelo detalhamento técnico das **Tasks** para a **Feature 1.1 (Restrições)**, pois ela é o motor da produtividade no canteiro. 

**Deseja que eu quebre a Feature 1.1 em tarefas técnicas menores para iniciarmos a implementação?**