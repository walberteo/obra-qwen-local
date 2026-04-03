# Web Auth - Interface de Autenticação

## Contexto da Funcionalidade

Este módulo implementa a interface de autenticação do sistema web baseada em React e Next.js. Proporciona experiência segura e responsiva para todos os tipos de usuários.

### Tecnologias Utilizadas

- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estrita para segurança de código
- **React Query**: Gerenciamento de estado assíncrono
- **Zustand**: Estado global leve
- **Tailwind CSS**: Estilização utilitária

## Páginas e Rotas

### /login
Página de login com email/senha. Integração com API Auth para autenticação JWT.

### /register
Registro de novo usuário com validação de senha forte.

### /forgot-password
Fluxo de recuperação de senha via email.

### /reset-password/:token
Redefinição de senha usando token recuperado.

## Componentes Principais

- `LoginForm`: Formulário de autenticação
- `RegisterForm`: Formulário de registro com validação
- `PasswordRecovery`: Fluxo de recuperação
- `AuthLayout`: Layout compartilhado
- `AuthProvider`: Contexto para estado global de autenticação

## Integrações

- API v1 Auth (backend)
- Serviço de email transacional
- Rate limiting no frontend (debounce em submit)
