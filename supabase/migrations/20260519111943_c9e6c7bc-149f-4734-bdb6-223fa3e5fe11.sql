-- 1. Quitar la política permisiva en Clients
DROP POLICY IF EXISTS "Enable read access for all users" ON public."Clients";

-- 2. Activar RLS en ejemplo e info_leads
ALTER TABLE public.ejemplo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.info_leads ENABLE ROW LEVEL SECURITY;

-- 3. Políticas restrictivas deny-all para anon en las 4 tablas
DROP POLICY IF EXISTS "deny_anon_all" ON public."Clients";
CREATE POLICY "deny_anon_all" ON public."Clients" AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "deny_anon_all" ON public.ejemplo;
CREATE POLICY "deny_anon_all" ON public.ejemplo AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "deny_anon_all" ON public.info_leads;
CREATE POLICY "deny_anon_all" ON public.info_leads AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "deny_anon_all" ON public.n8n_chat_histories;
CREATE POLICY "deny_anon_all" ON public.n8n_chat_histories AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

-- 4. Corregir política de agent_events: solo authenticated
DROP POLICY IF EXISTS "Datos propios Chill AI" ON public.agent_events;
CREATE POLICY "Datos propios Chill AI" ON public.agent_events
  FOR SELECT TO authenticated
  USING (auth.email() = email);