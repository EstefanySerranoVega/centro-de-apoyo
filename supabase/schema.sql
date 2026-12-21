-- ============================================================================
-- Base de datos: Unidad Educativa Privada Urubó (Supabase / PostgreSQL)
-- Instrucciones:
-- 1. Crea un proyecto gratuito en https://supabase.com
-- 2. Abre SQL Editor -> New query, pega este script y pulsa "Run".
-- 3. Copia tu Project URL y anon public key en assets/js/supabase-config.js
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.consultas (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  origen TEXT NOT NULL DEFAULT 'contacto', -- 'contacto' | 'preinscripcion'
  nombre TEXT NOT NULL,
  correo TEXT,
  telefono TEXT NOT NULL,
  nivel TEXT NOT NULL,
  turno TEXT,
  mensaje TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Activar seguridad a nivel de fila (Row Level Security)
ALTER TABLE public.consultas ENABLE ROW LEVEL SECURITY;

-- Otorgar permisos explícitos al rol público anon (requerido en Supabase)
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE public.consultas TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon;

-- Permitir que el formulario público inserte nuevas consultas (sin exponer datos de otros padres)
DROP POLICY IF EXISTS "Permitir insercion publica de consultas" ON public.consultas;
CREATE POLICY "Permitir insercion publica de consultas"
  ON public.consultas
  FOR INSERT
  TO anon
  WITH CHECK (true);
