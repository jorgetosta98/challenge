-- ============================================
-- ATUALIZAR TABELA PARTICIPANTS COM NOVOS CAMPOS
-- ============================================

-- Adicionar campo email na Etapa 2
ALTER TABLE participants ADD COLUMN IF NOT EXISTS email TEXT;

-- Adicionar novos campos da Etapa 3 (Informações do Projeto)
ALTER TABLE participants ADD COLUMN IF NOT EXISTS app_type TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS mobile_deployment TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS is_responsive TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS niche TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS why_niche TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS specific_pain TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS why_pain_exists TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS current_solution TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS differentiator TEXT;
ALTER TABLE participants ADD COLUMN IF NOT EXISTS essential_features TEXT;

-- Adicionar campo para salvar a assinatura (como imagem base64 ou URL)
ALTER TABLE participants ADD COLUMN IF NOT EXISTS signature_data TEXT;

-- Campos que já existem (não precisa adicionar novamente):
-- name, app_name, photo_url, target_audience, problem, solution, 
-- business_rules, auth_type, ai_technologies, mvp_link, agreed_to_terms, created_at

-- ============================================
-- HABILITAR REALTIME NA TABELA
-- ============================================
-- Isso permite que o frontend receba atualizações em tempo real

ALTER PUBLICATION supabase_realtime ADD TABLE participants;

-- ============================================
-- TABELA COMPLETA ATUALIZADA
-- ============================================
-- Se preferir recriar a tabela do zero, use este comando:

/*
DROP TABLE IF EXISTS participants CASCADE;

CREATE TABLE participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Etapa 2: Dados do Participante
  name TEXT NOT NULL,
  email TEXT,
  app_name TEXT NOT NULL,
  photo_url TEXT,
  
  -- Etapa 3: Informações do Projeto
  app_type TEXT,                    -- Web, Mobile, Ambos
  mobile_deployment TEXT,           -- APK/IPA, PWA, Ambos, Link
  is_responsive TEXT,               -- Sim, Não, Parcialmente
  niche TEXT,                       -- Nicho do app
  why_niche TEXT,                   -- Por que escolheu o nicho
  specific_pain TEXT,               -- Dor específica
  why_pain_exists TEXT,             -- Por que a dor existe
  current_solution TEXT,            -- Como lidam hoje
  differentiator TEXT,              -- Diferencial
  essential_features TEXT,          -- Funcionalidades essenciais
  target_audience TEXT,             -- Público-alvo
  problem TEXT,                     -- Problema (resumo)
  solution TEXT,                    -- Solução proposta
  
  -- Etapa 4: Detalhes Técnicos
  ai_technologies TEXT[],           -- Array de tecnologias de IA
  business_rules TEXT,              -- Regras de negócio
  
  -- Etapa 5: Submissão Final
  auth_type TEXT,                   -- Tipo de autenticação
  mvp_link TEXT,                    -- Link do MVP
  signature_data TEXT,              -- Assinatura digital (base64)
  agreed_to_terms BOOLEAN DEFAULT false,
  
  -- Metadados
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- Políticas
CREATE POLICY "Permitir inserção pública"
ON participants
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Permitir leitura pública"
ON participants
FOR SELECT
TO public
USING (true);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_participants_updated_at BEFORE UPDATE
ON participants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
*/
