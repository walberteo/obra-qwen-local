# Web Auth - Component Specification

## Visão Geral

Especificação dos componentes de autenticação para o frontend React/Next.js.

## Rotas e Páginas

### Route: `/login`

**Propósito**: Interface de login para usuários existentes.

**Componentes Renderizados:**
- `AuthLayout` (wrapper)
- `LoginForm`
- `SocialLoginButtons` (opcional - futuro)
- `LinkToRegister`: Navegação para /register
- `LinkToForgotPassword`: Navegação para /forgot-password

**Estados do Componente:**
```typescript
interface LoginState {
  email: string;
  password: string;
  isLoading: boolean;
  error: string | null;
  rememberMe: boolean;
}
```

**Fluxo de Autenticação:**
1. Usuário preenche email e senha
2. Validação client-side (email format, senha não vazia)
3. Submit chama `authService.login()`
4. API retorna JWT token e user data
5. Token armazenado em httpOnly cookie
6. Redirecionamento para `/dashboard`

**Validações:**
```typescript
function validateLogin(data: LoginState): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (!emailRegex.test(data.email)) {
    errors.push({ field: 'email', message: 'Email inválido' });
  }
  
  if (data.password.length < 1) {
    errors.push({ field: 'password', message: 'Senha obrigatória' });
  }
  
  return errors;
}
```

### Route: `/register`

**Propósito**: Registro de novo usuário.

**Campos do Formulário:**
- Nome completo (obrigatório)
- Email (obrigatório, único)
- Senha (obrigatória, força mínima)
- Confirmar senha (obrigatória, deve coincidir)
- Papel/Rolagem (seletor: Engenheiro, Proprietário, Mestre)

**Regras de Senha Forte:**
```typescript
const passwordRules = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: false // opcional
};
```

**Feedback em Tempo Real:**
- Barra de força da senha (fraca/média/forte)
- Checklist de requisitos com checkmarks
- Validação de coincidência de senhas

### Route: `/forgot-password`

**Propósito**: Solicitar recuperação de senha.

**Fluxo:**
1. Usuário insere email cadastrado
2. Sistema valida existência do email
3. Gera token de recuperação (expira em 1 hora)
4. Envia email com link de reset
5. Exibe mensagem genérica ("Se email existir, você receberá instruções")

**Segurança:** Mensagem genérica previne enumeration de emails

### Route: `/reset-password/:token`

**Propósito**: Redefinir senha usando token recuperado.

**Validações do Token:**
- Token existe no banco
- Não expirado (< 1 hora)
- Pertence a usuário válido

**Após Validação Bem-Sucedida:**
- Exibe formulário de nova senha
- Mesmas regras de senha forte do registro
- Após submit, redireciona para /login com mensagem de sucesso

## Componentes Reutilizáveis

### LoginForm

```typescript
interface LoginFormProps {
  onSuccess?: (user: User) => void;
  onError?: (error: string) => void;
}

type FormActions = {
  login: (data: LoginCredentials) => Promise<void>;
  validate: () => boolean;
};
```

**Estados de UI:**
- `idle`: Formulário vazio ou com dados
- `submitting`: Loading spinner no botão
- `success`: Redirecionamento automático
- `error`: Mensagem de erro visível

### RegisterForm

```typescript
interface RegisterFormProps {
  onSuccess?: (user: User) => void;
}

interface PasswordStrength {
  score: number; // 0-4
  label: 'fraca' | 'média' | 'forte';
  rules: {
    minLength: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
  };
}
```

**Componente PasswordStrengthIndicator:**
- Barra visual colorida (vermelho/amarelo/verde)
- Lista de requisitos com ✅ ou ❌
- Atualiza em tempo real enquanto digita

### AuthProvider

Contexto React para estado global de autenticação:

```typescript
interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
}
```

**Hydration:**
- Recupera token do cookie no mount
- Valida token com API /auth/verify
- Popula contexto antes de renderizar app

## Hooks Personalizados

### useAuth

```typescript
const { user, isAuthenticated, login, logout } = useAuth();
```

**Uso em Protected Routes:**
```typescript
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" />;
  
  return <>{children}</>;
}
```

### usePasswordStrength

```typescript
const { score, rules, isValid } = usePasswordStrength(password);
```

**Retorno:**
- `score`: 0-4 baseado em regras atendidas
- `rules`: Objeto booleano para cada requisito
- `isValid`: true se score >= 3 (média)

## Integração com API Auth

```typescript
// authService.ts
export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch('/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new AuthenticationError(error.message);
    }
    
    return response.json();
  },

  async register(data: RegisterData): Promise<User> {
    // Similar implementação
  },

  async logout(): Promise<void> {
    await fetch('/api/v1/auth/logout', { method: 'POST' });
    clearCookies();
  },
};
```

## Segurança no Frontend

1. **HTTPS Only**: Cookies httpOnly em produção
2. **CSP Headers**: Prevenção de XSS via Content Security Policy
3. **CSRF Protection**: Tokens anti-forgery em formulários
4. **Rate Limiting UI**: Debounce de 3s entre tentativas de login
5. **Mensagem Genérica de Erro**: Não revela se email existe

## Acessibilidade

- Labels explícitos para todos os campos
- Foco visível em inputs
- Mensagens de erro associadas via `aria-describedby`
- Suporte a navegação por teclado
- Cores com contraste mínimo 4.5:1
