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

-- Habilitar RLS (Row Level Security) na tabela
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserção pública na tabela
CREATE POLICY "Permitir inserção pública"
ON participants
FOR INSERT
TO public
WITH CHECK (true);

-- Política para permitir leitura pública na tabela
CREATE POLICY "Permitir leitura pública"
ON participants
FOR SELECT
TO public
USING (true);

-- ============================================
-- POLÍTICAS PARA STORAGE (participant-photos)
-- ============================================
-- IMPORTANTE: Primeiro crie o bucket no Storage:
-- 1. Vá em Storage > Create a new bucket
-- 2. Nome: participant-photos
-- 3. Marque como "Public bucket"
-- 4. Depois execute as políticas abaixo:

-- Permitir upload público de fotos
INSERT INTO storage.buckets (id, name, public)
VALUES ('participant-photos', 'participant-photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Política para permitir INSERT (upload) público
CREATE POLICY "Permitir upload público de fotos"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'participant-photos');

-- Política para permitir SELECT (leitura) público
CREATE POLICY "Permitir leitura pública de fotos"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'participant-photos');

-- Política para permitir UPDATE público (opcional)
CREATE POLICY "Permitir atualização pública de fotos"
ON storage.objects
FOR UPDATE
TO public
USING (bucket_id = 'participant-photos')
WITH CHECK (bucket_id = 'participant-photos');

-- Política para permitir DELETE público (opcional)
CREATE POLICY "Permitir exclusão pública de fotos"
ON storage.objects
FOR DELETE
TO public
USING (bucket_id = 'participant-photos');
