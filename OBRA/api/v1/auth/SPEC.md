# Auth API Specification

## Visão Geral

API RESTful para autenticação e autorização seguindo princípios de segurança e escalabilidade.

## Endpoints

### POST /api/v1/auth/register

Registra um novo usuário no sistema.

**Request:**
```json
{
  "email": "engenheiro@obra.com",
  "password": "senhaSegura123",
  "name": "João Silva",
  "role": "engineer" | "owner" | "master"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "engenheiro@obra.com",
    "name": "João Silva",
    "role": "engineer",
    "created_at": "2026-04-02T10:00:00Z"
  },
  "token": "jwt_token_aqui"
}
```

### POST /api/v1/auth/login

Autentica usuário existente.

**Request:**
```json
{
  "email": "engenheiro@obra.com",
  "password": "senhaSegura123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "engenheiro@obra.com",
    "name": "João Silva",
    "role": "engineer"
  },
  "token": "jwt_token_aqui",
  "expires_in": 3600
}
```

### POST /api/v1/auth/refresh

Renova token de acesso expirado.

**Request:**
```json
{
  "refresh_token": "refresh_token_aqui"
}
```

**Response (200):**
```json
{
  "token": "new_jwt_token",
  "expires_in": 3600
}
```

### POST /api/v1/auth/forgot-password

Solicita recuperação de senha.

**Request:**
```json
{
  "email": "engenheiro@obra.com"
}
```

**Response (200):**
```json
{
  "message": "Email de recuperação enviado com sucesso"
}
```

### POST /api/v1/auth/reset-password

Redefine senha do usuário.

**Request:**
```json
{
  "token": "reset_token_aqui",
  "password": "novaSenha123"
}
```

**Response (200):**
```json
{
  "message": "Senha redefinida com sucesso"
}
```

## Invariantes de Negócio

1. **Email Único**: Email não pode ser duplicado no sistema
2. **Senha Forte**: Mínimo 8 caracteres, 1 letra maiúscula, 1 número
3. **Token Expiração**: Access token expira em 1 hora, refresh token em 7 dias
4. **Rate Limiting**: Máximo 5 tentativas de login por IP a cada 15 minutos

## Validações

- Email deve ser válido (regex RFC 5322)
- Senha deve atender requisitos de complexidade
- Token JWT deve ser assinado com chave secreta do servidor
