-- ============================================
-- POLÍTICAS PARA STORAGE (participant-photos)
-- ============================================

-- Criar o bucket se não existir
INSERT INTO storage.buckets (id, name, public)
VALUES ('participant-photos', 'participant-photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Remover políticas antigas se existirem
DROP POLICY IF EXISTS "Permitir upload público de fotos" ON storage.objects;
DROP POLICY IF EXISTS "Permitir leitura pública de fotos" ON storage.objects;
DROP POLICY IF EXISTS "Permitir atualização pública de fotos" ON storage.objects;
DROP POLICY IF EXISTS "Permitir exclusão pública de fotos" ON storage.objects;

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

-- Política para permitir UPDATE público
CREATE POLICY "Permitir atualização pública de fotos"
ON storage.objects
FOR UPDATE
TO public
USING (bucket_id = 'participant-photos')
WITH CHECK (bucket_id = 'participant-photos');

-- Política para permitir DELETE público
CREATE POLICY "Permitir exclusão pública de fotos"
ON storage.objects
FOR DELETE
TO public
USING (bucket_id = 'participant-photos');
