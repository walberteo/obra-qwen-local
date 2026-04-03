# Auth API - Autenticação e Autorização

## Contexto da Funcionalidade

Este módulo implementa o sistema de autenticação e autorização para a plataforma SaaS de Gestão de Obras. É o ponto de entrada para todos os usuários (Engenheiros, Proprietários, Mestres) acessarem o sistema.

### Usuários do Sistema

- **Engenheiro Multi-obras**: Gerencia múltiplos projetos simultaneamente
- **Proprietário (PF)**: Visualiza progresso e custos da obra
- **Mestre de Obras**: Registra progresso diário no campo

## Funcionalidades

- Registro de usuários com diferentes perfis
- Autenticação via email/senha
- JWT tokens para sessão segura
- Recuperação de senha
- Rotação de tokens

## Dependências

- API v1 Tasks (após implementação)
- API v1 Feed (após implementação)
