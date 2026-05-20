
-- 1. Drop any permissive anon read policy on Clients
DROP POLICY IF EXISTS "Enable read access for all users" ON public."Clients";
DROP POLICY IF EXISTS "Public read access" ON public."Clients";

-- 2. Ensure RLS enabled on all sensitive tables
ALTER TABLE public."Clients" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ejemplo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.info_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Info_leads" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.n8n_chat_histories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- 3. Restrictive deny_anon_all on every sensitive table
DROP POLICY IF EXISTS deny_anon_all ON public."Clients";
CREATE POLICY deny_anon_all ON public."Clients" AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public.ejemplo;
CREATE POLICY deny_anon_all ON public.ejemplo AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public.info_leads;
CREATE POLICY deny_anon_all ON public.info_leads AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public."Info_leads";
CREATE POLICY deny_anon_all ON public."Info_leads" AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public.n8n_chat_histories;
CREATE POLICY deny_anon_all ON public.n8n_chat_histories AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public.agent_events;
CREATE POLICY deny_anon_all ON public.agent_events AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS deny_anon_all ON public.documents;
CREATE POLICY deny_anon_all ON public.documents AS RESTRICTIVE FOR ALL TO anon USING (false) WITH CHECK (false);

-- 4. Restrictive deny-write policies for authenticated role (only SELECT allowed where defined)
-- Clients: block writes for authenticated
DROP POLICY IF EXISTS deny_auth_write ON public."Clients";
CREATE POLICY deny_auth_write ON public."Clients" AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_update ON public."Clients";
CREATE POLICY deny_auth_update ON public."Clients" AS RESTRICTIVE FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_delete ON public."Clients";
CREATE POLICY deny_auth_delete ON public."Clients" AS RESTRICTIVE FOR DELETE TO authenticated USING (false);

-- Info_leads: block writes for authenticated
DROP POLICY IF EXISTS deny_auth_write ON public."Info_leads";
CREATE POLICY deny_auth_write ON public."Info_leads" AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_update ON public."Info_leads";
CREATE POLICY deny_auth_update ON public."Info_leads" AS RESTRICTIVE FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_delete ON public."Info_leads";
CREATE POLICY deny_auth_delete ON public."Info_leads" AS RESTRICTIVE FOR DELETE TO authenticated USING (false);

-- agent_events: block writes for authenticated
DROP POLICY IF EXISTS deny_auth_write ON public.agent_events;
CREATE POLICY deny_auth_write ON public.agent_events AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_update ON public.agent_events;
CREATE POLICY deny_auth_update ON public.agent_events AS RESTRICTIVE FOR UPDATE TO authenticated USING (false) WITH CHECK (false);
DROP POLICY IF EXISTS deny_auth_delete ON public.agent_events;
CREATE POLICY deny_auth_delete ON public.agent_events AS RESTRICTIVE FOR DELETE TO authenticated USING (false);
