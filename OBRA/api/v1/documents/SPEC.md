# Documents API Specification

## Visão Geral

API para gerenciamento de documentos da obra com versionamento, controle de acesso e visualização integrada.

## Endpoints

### POST /api/v1/documents

Upload de novo documento para uma obra específica.

**Request (multipart/form-data):**
```http
POST /api/v1/documents
Content-Type: multipart/form-data

work_id: uuid-obra
document_type: architectural_plan
title: Planta Baixa - Pavimento 1
version: "1.0"
description: "Planta atualizada com alterações de alvenaria"
file: <binary_file>
```

**Response (201):**
```json
{
  "document": {
    "id": "uuid-doc",
    "work_id": "uuid-obra",
    "title": "Planta Baixa - Pavimento 1",
    "document_type": "architectural_plan",
    "version": "1.0",
    "description": "Planta atualizada com alterações de alvenaria",
    "file_url": "https://storage.obra.com/docs/uuid-doc.pdf",
    "thumbnail_url": "https://storage.obra.com/thumbs/uuid-doc.png",
    "file_size_bytes": 2456789,
    "uploaded_by": {
      "id": "uuid-user",
      "name": "João Silva"
    },
    "status": "active", // active, archived, superseded
    "approved_at": null,
    "created_at": "2026-04-02T11:00:00Z",
    "updated_at": "2026-04-02T11:00:00Z"
  }
}
```

### GET /api/v1/documents

Lista documentos da obra com filtros.

**Query Parameters:**
- `work_id` (obrigatório): ID da obra
- `document_type`: Filtra por tipo de documento
- `version`: Filtra por versão específica
- `status`: active, archived, superseded

**Response (200):**
```json
{
  "documents": [
    {
      "id": "uuid-doc",
      "title": "Planta Baixa - Pavimento 1",
      "document_type": "architectural_plan",
      "version": "1.0",
      "status": "active",
      "uploaded_at": "2026-04-02T11:00:00Z",
      "file_size_bytes": 2456789,
      "thumbnail_url": "https://storage.obra.com/thumbs/uuid-doc.png"
    }
  ],
  "versions": [
    {
      "version": "1.0",
      "document_count": 5,
      "latest_date": "2026-04-02T11:00:00Z"
    },
    {
      "version": "0.9",
      "status": "superseded",
      "document_count": 3,
      "latest_date": "2026-03-28T09:00:00Z"
    }
  ]
}
```

### GET /api/v1/documents/{id}

Recupera detalhe completo do documento.

**Response (200):**
```json
{
  "document": {
    "id": "uuid-doc",
    "work_id": "uuid-obra",
    "title": "Planta Baixa - Pavimento 1",
    "document_type": "architectural_plan",
    "version": "1.0",
    "description": "Planta atualizada com alterações de alvenaria",
    "file_url": "https://storage.obra.com/docs/uuid-doc.pdf",
    "thumbnail_url": "https://storage.obra.com/thumbs/uuid-doc.png",
    "file_size_bytes": 2456789,
    "mimeType": "application/pdf",
    "uploaded_by": {...},
    "status": "active",
    "approved_at": null,
    "history": [
      {
        "action": "created",
        "by": "engenheiro@obra.com",
        "timestamp": "2026-04-02T11:00:00Z",
        "notes": "Versão inicial"
      }
    ],
    "permissions": {
      "can_view": true,
      "can_download": true,
      "can_edit": false,
      "can_approve": true
    }
  }
}
```

### GET /api/v1/documents/{id}/download

Baixa arquivo original.

**Response (200):**
```http
Content-Type: application/pdf
Content-Disposition: attachment; filename="planta-baixa-pavimento-1-v1.0.pdf"
Content-Length: 2456789

<binary_file_content>
```

### PUT /api/v1/documents/{id}/approve

Aprova documento como versão oficial.

**Request:**
```json
{
  "approved_by": "uuid-user",
  "notes": "Versão aprovada para execução"
}
```

**Response (200):**
```json
{
  "document": {
    ...
    "status": "active",
    "approved_at": "2026-04-02T12:00:00Z",
    "approved_by": {...}
  }
}
```

### POST /api/v1/documents/{id}/archive

Arquiva documento (substitui por nova versão).

**Response (200):**
```json
{
  "document": {
    ...
    "status": "superseded",
    "archived_at": "2026-04-03T10:00:00Z"
  }
}
```

## Invariantes de Negócio

### I1: Versionamento Sequencial
**Dado** um documento com versão "1.0"  
**Quando** upload nova versão  
**Então** sistema **DEVE** automaticamente marcar v1.0 como "superseded"

### I2: Permissão por Status
- Documentos "archived": visualizáveis apenas por engenheiros e proprietários
- Documentos "active": visíveis para todos com acesso à obra
- Documentos "superseded": apenas visualização, download bloqueado

### I3: Aprovação Obrigatória para Execução
**Dado** que documento é marcado como "para execução"  
**Então** sistema **DEVE** exigir aprovação por engenheiro responsável antes de status "active"

## Tipos de Documento

| Tipo | Extensões | Visualizador | Uso |
|------|-----------|--------------|-----|
| `architectural_plan` | PDF, DWG | PDF.js, DWG viewer | Plantas executivas |
| `structural_plan` | DWG, RVT | Autodesk Forge | Projetos estruturais |
| `electrical_plan` | PDF, DWG | PDF.js | Quadros elétricos |
| `hydraulic_plan` | PDF, DWG | PDF.js | Hidrossanitário |
| `budget_detail` | PDF, XLSX | PDF viewer | Orçamentos |
| `3d_model_lod200` | GLB, GLTF | Three.js | Modelos 3D web |

## Permissões por Perfil

| Ação | Engenheiro | Proprietário | Mestre |
|------|------------|--------------|--------|
| Upload | ✅ | ❌ | ❌ |
| Download | ✅ | ✅ | ✅ |
| Aprovar | ✅ (se responsável) | ❌ | ❌ |
| Editar Metadados | ✅ | ❌ | ❌ |
| Arquivar | ✅ | ❌ | ❌ |

## Validações Gherkin

```gherkin
Funcionalidade: Versionamento de Documentos
  Como Engenheiro
  Quero garantir que equipe use sempre versão mais recente
  Para evitar execuções com desenhos obsoletos

  Cenário: Upload de nova versão
    Dado que existe documento "Planta Baixa" v1.0 (active)
    Quando upload "Planta Baixa" v2.0
    Então v1.0 é automaticamente marcado como "superseded"
    E v2.0 recebe status "pending_approval"

  Cenário: Acesso a versão superseded
    Dado que sou mestre de obras
    Quando tento acessar documento v1.0 (superseded)
    Então visualizo com marcação "VERSÃO OBSOLETA - USE V2.0"
    E download está bloqueado
```

## Integração BIM

Para modelos 3D, API suporta:
- Upload de arquivos RVT convertidos para GLB/GLTF
- Metadados LOD (Level of Detail): 200, 300, 400
- Viewports pré-renderizados para mobile

```json
{
  "model_metadata": {
    "lod": 200,
    "coordinate_system": "UTM Zone 23S",
    "units": "meters",
    "bounding_box": {
      "min": [-46.652, -23.564, 0],
      "max": [-46.650, -23.562, 15]
    }
  }
}
```
