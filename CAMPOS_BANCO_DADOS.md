# Campos do Banco de Dados - Participants

## Estrutura Completa da Tabela

### Etapa 2: Dados do Participante
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `name` | TEXT | Nome completo do participante |
| `email` | TEXT | E-mail do participante |
| `app_name` | TEXT | Nome do aplicativo |
| `photo_url` | TEXT | URL da foto do participante (Storage) |

### Etapa 3: Informações do Projeto
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `app_type` | TEXT | Tipo do app: Web, Mobile ou Ambos |
| `mobile_deployment` | TEXT | Se mobile: APK/IPA, PWA, Ambos ou Link |
| `is_responsive` | TEXT | Responsividade: Sim, Não ou Parcialmente |
| `niche` | TEXT | Nicho que o app atende |
| `why_niche` | TEXT | Por que escolheu esse nicho |
| `specific_pain` | TEXT | Dor específica que o app resolve |
| `why_pain_exists` | TEXT | Por que essa dor existe |
| `current_solution` | TEXT | Como usuários lidam com a dor hoje |
| `differentiator` | TEXT | Diferencial da solução |
| `essential_features` | TEXT | Funcionalidades essenciais |
| `target_audience` | TEXT | Público-alvo do aplicativo |
| `problem` | TEXT | Problema que o app resolve (resumo) |
| `solution` | TEXT | Solução proposta (resumo geral) |

### Etapa 4: Detalhes Técnicos
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `ai_technologies` | TEXT[] | Array de tecnologias de IA usadas |
| `business_rules` | TEXT | Regras de negócio principais |

### Etapa 5: Submissão Final
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `auth_type` | TEXT | Tipo de autenticação usada |
| `mvp_link` | TEXT | Link para acessar o MVP |
| `signature_data` | TEXT | Assinatura digital (base64 PNG) |
| `agreed_to_terms` | BOOLEAN | Concordância com os termos |

### Metadados
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | ID único do participante (gerado automaticamente) |
| `created_at` | TIMESTAMP | Data/hora de criação |
| `updated_at` | TIMESTAMP | Data/hora da última atualização |

## Total de Campos
- **27 campos** no total
- **4 campos** da Etapa 2
- **13 campos** da Etapa 3
- **2 campos** da Etapa 4
- **4 campos** da Etapa 5
- **3 campos** de metadados
- **1 campo** para foto (Storage)

## Como Atualizar o Banco

Execute o arquivo `supabase-update-schema.sql` no SQL Editor do Supabase para adicionar todos os novos campos à tabela existente.

## Observações

- A assinatura é salva como imagem PNG em formato base64
- As tecnologias de IA são salvas como array (TEXT[])
- Todos os campos de texto longo usam TEXT (sem limite)
- A foto do participante é salva no Storage e apenas a URL é armazenada
- O campo `problem` no banco recebe o valor de `specificPain` (dor específica)
- O campo `email` foi adicionado na Etapa 2 para contato com o participante
