import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

interface ChatPayload {
  name?: string
  email?: string
  message: string
  sessionId?: string
  language?: string
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const body: ChatPayload = await req.json()
    const message = String(body.message ?? '').trim().slice(0, 2000)
    const name = String(body.name ?? '').trim().slice(0, 100)
    const email = String(body.email ?? '').trim().toLowerCase().slice(0, 255)
    const sessionId = String(body.sessionId ?? '').trim().slice(0, 100) || `web_${Date.now()}`
    const language = String(body.language ?? 'es').slice(0, 8)

    if (!message) {
      return new Response(JSON.stringify({ error: 'message required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }
    if (!name || !email || !emailRe.test(email)) {
      return new Response(JSON.stringify({ error: 'valid name and email required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Upsert lead in Clients (Bussines name is NOT NULL → store the name there)
    const { data: existing } = await supabase
      .from('Clients')
      .select('id')
      .eq('email', email)
      .maybeSingle()

    if (!existing) {
      await supabase.from('Clients').insert({
        email,
        'Bussines name': name,
      } as never)
    }

    // Call n8n webhook (secret)
    const webhook = Deno.env.get('Chatbot')
    if (!webhook) {
      return new Response(JSON.stringify({ error: 'chatbot webhook not configured' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const upstream = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: message,
        userId: sessionId,
        sessionId,
        name,
        email,
        language,
      }),
    })

    let reply = 'Sin respuesta del servidor.'
    const ct = upstream.headers.get('content-type') || ''
    if (ct.includes('application/json')) {
      const data = await upstream.json()
      if (typeof data === 'string') reply = data
      else if (data?.reply) reply = data.reply
      else if (data?.message) reply = data.message
      else if (Array.isArray(data?.replies)) reply = data.replies.join('\n')
      else if (Array.isArray(data) && data[0]?.json?.reply) reply = data[0].json.reply
      else reply = JSON.stringify(data)
    } else {
      const text = await upstream.text()
      try {
        const parsed = JSON.parse(text)
        reply = parsed?.reply || parsed?.message || text || reply
      } catch {
        if (text) reply = text
      }
    }

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('chat-proxy error', err)
    return new Response(JSON.stringify({ error: 'internal error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})