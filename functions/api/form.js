// Scented Gent LV form handler: contact + host-interest
const FORMS = {
  "contact": { fields:["name","email","topic","message"], required:["name","email","message"], redirect:"/contact-thanks.html", subject:d=>`Contact: ${d.topic||"General"} from ${d.name}` },
  "host-interest": { fields:["name","email","format","message"], required:["name","email"], redirect:"/host-thanks.html", subject:d=>`Host interest from ${d.name}` },
};
export async function onRequestPost({ request, env }) {
  const form = await request.formData();
  const kind = String(form.get("form-name")||"");
  const cfg = FORMS[kind];
  if (!cfg) return new Response("Unknown form", { status: 400 });
  if (form.get("bot-field")) return Response.redirect(new URL(cfg.redirect, request.url), 303);
  const data = {};
  for (const f of cfg.fields) data[f] = String(form.get(f)||"").trim().slice(0,2000);
  for (const f of cfg.required) if (!data[f]) return new Response("Missing required field: "+f, { status: 400 });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) return new Response("Invalid email", { status: 400 });
  if (env.TURNSTILE_SECRET_KEY) {
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({ secret:env.TURNSTILE_SECRET_KEY, response:form.get("cf-turnstile-response")||"" }),
    }).then(r=>r.json()).catch(()=>({success:false}));
    if (!verify.success) return new Response("Verification failed", { status: 400 });
  }
  await env.CONTACT_DB.prepare(`CREATE TABLE IF NOT EXISTS scentedgent_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL, form TEXT,
    name TEXT, email TEXT, topic TEXT, format TEXT, message TEXT, email_status TEXT)`).run();
  const created = new Date().toISOString();
  await env.CONTACT_DB.prepare(`INSERT INTO scentedgent_submissions (created_at,form,name,email,topic,format,message) VALUES (?,?,?,?,?,?,?)`)
    .bind(created, kind, data.name, data.email, data.topic||"", data.format||"", data.message).run();
  if (env.CF_EMAIL_API_TOKEN && env.NOTIFY_EMAIL) {
    const text = [`New Scented Gent LV ${kind} submission`,"",`Name: ${data.name}`,`Email: ${data.email}`,
      data.topic?`Topic: ${data.topic}`:"", data.format?`Format: ${data.format}`:"","",data.message].filter(Boolean).join("\n");
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
      method:"POST", headers:{"Authorization":`Bearer ${env.CF_EMAIL_API_TOKEN}`,"Content-Type":"application/json"},
      body:JSON.stringify({ from:env.EMAIL_FROM, to:env.NOTIFY_EMAIL, subject:cfg.subject(data), text }),
    }).catch(e=>({status:0,text:async()=>String(e)}));
    const body = (await res.text()).slice(0,500);
    await env.CONTACT_DB.prepare("UPDATE scentedgent_submissions SET email_status=? WHERE created_at=?").bind(res.status+" "+body, created).run();
  }
  return Response.redirect(new URL(cfg.redirect, request.url), 303);
}
