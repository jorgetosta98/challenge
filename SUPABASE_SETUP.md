# Configuração do Supabase

## Passos para configurar o banco de dados:

### 1. Criar a tabela de participantes

Acesse o Supabase Dashboard: https://imjfgnrsqkhaalgqjtzc.supabase.co

Vá em **SQL Editor** e execute o seguinte SQL:

```sql
-- Criar tabela de participantes
CREATE TABLE IF NOT EXISTS participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  app_name TEXT NOT NULL,
  photo_url TEXT,
  target_audience TEXT,
  problem TEXT,
  solution TEXT,
  business_rules TEXT,
  auth_type TEXT,
  ai_technologies TEXT[],
  mvp_link TEXT,
  agreed_to_terms BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserção pública
CREATE POLICY "Permitir inserção pública"
ON participants
FOR INSERT
TO public
WITH CHECK (true);

-- Política para permitir leitura pública
CREATE POLICY "Permitir leitura pública"
ON participants
FOR SELECT
TO public
USING (true);
```

### 2. Criar bucket de storage para fotos

1. Vá em **Storage** no menu lateral
2. Clique em **Create a new bucket**
3. Nome do bucket: `participant-photos`
4. Marque como **Public bucket**
5. Clique em **Create bucket**

### 3. Configurar políticas do Storage

No bucket `participant-photos`, vá em **Policies** e adicione:

```sql
-- Permitir upload público
CREATE POLICY "Permitir upload público"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'participant-photos');

-- Permitir leitura pública
CREATE POLICY "Permitir leitura pública"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'participant-photos');
```

## Funcionalidades implementadas:

✅ Salvamento automático de inscrições no Supabase
✅ Upload de fotos dos participantes
✅ Listagem dinâmica de participantes na tela inicial
✅ Busca por nome ou nome do aplicativo
✅ Carregamento automático dos dados ao acessar a tela

## Estrutura dos dados salvos:

- **name**: Nome do participante
- **app_name**: Nome do aplicativo
- **photo_url**: URL da foto do participante
- **target_audience**: Público-alvo
- **problem**: Problema que o app resolve
- **solution**: Solução proposta
- **business_rules**: Regras de negócio
- **auth_type**: Tipo de autenticação
- **ai_technologies**: Array de tecnologias de IA usadas
- **mvp_link**: Link do MVP
- **agreed_to_terms**: Concordância com os termos
- **created_at**: Data de criação
