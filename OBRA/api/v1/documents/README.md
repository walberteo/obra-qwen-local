# Documents API - Visualizador de Projetos e Documentos BIM/Lite

## Contexto da Funcionalidade

Este módulo implementa o sistema centralizado de documentos para eliminar desenhos em papel obsoletos. Permite acesso mobile a plantas (PDF) e modelos 3D simples (LOD 200/300) para consulta em campo.

### Problema Resolvido
Engenheiros e mestres perdem tempo buscando informações em múltiplos locais ou com desenhos desatualizados. Este sistema garante que todos acessem a "Verdade Digital".

## Funcionalidades

- Upload de documentos (PDF, DWG, RVT convertido)
- Versionamento de documentos
- Visualização web e mobile integrada
- Metadados: tipo, versão, data de aprovação
- Integração com BIM para visualização 3D básica
- Permissões granulares por documento

## Tipos de Documento Suportados

1. **Plantas Arquitetônicas** (PDF, DWG)
2. **Projetos Estruturais** (DWG, RVT)
3. **Memoriais Descritivos** (PDF)
4. **Orçamentos Detalhados** (PDF, XLSX)
5. **Modelos 3D LOD 200/300** (RVT, GLB para web)

## Dependências

- API v1 Auth (permissões de acesso)
- Storage Service (AWS S3 ou similar)
- Web Documents Viewer (componente React para visualização)
