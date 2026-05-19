import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

interface ContactPayload {
  name: string
  email: string
  phone?: string
  company?: string
  message?: string
  language?: string
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const body: ContactPayload = await req.json()
    const name = String(body.name ?? '').trim().slice(0, 100)
    const email = String(body.email ?? '').trim().toLowerCase().slice(0, 255)
    const phone = String(body.phone ?? '').trim().slice(0, 30)
    const company = String(body.company ?? '').trim().slice(0, 100)
    const message = String(body.message ?? '').trim().slice(0, 2000)
    const language = String(body.language ?? 'es').slice(0, 8)

    if (!name || name.length < 2 || !email || !emailRe.test(email)) {
      return new Response(JSON.stringify({ error: 'invalid name or email' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    const { data: existing } = await supabase
      .from('Clients')
      .select('id')
      .eq('email', email)
      .maybeSingle()

    if (!existing) {
      const numero = phone ? Number(phone.replace(/\D+/g, '')) || null : null
      await supabase.from('Clients').insert({
        email,
        'Bussines name': company || name,
        Numero: numero,
      } as never)
    }

    const webhook = Deno.env.get('CONTACT_WEBHOOK')
    if (webhook) {
      const params = new URLSearchParams()
      params.append('nombre', name)
      params.append('correo', email)
      params.append('telefono', phone)
      params.append('empresa', company)
      params.append('mensaje', message)
      params.append('timestamp', new Date().toISOString())
      params.append('idioma', language)
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      }).catch((e) => console.error('contact webhook error', e))
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('contact-proxy error', err)
    return new Response(JSON.stringify({ error: 'internal error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})