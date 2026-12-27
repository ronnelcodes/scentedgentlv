// Scented Gent LV form handler: contact + host-interest
const FORMS = {
  "contact": { fields:["name","email","topic","message"], required:["name","email","message"], redirect:"/contact-thanks.html", subject:d=>`Contact: ${d.topic||"General"} from ${d.name}` },
  "host-interest": { fields:["name","email","format","message"], required:["name","email"], redirect:"/host-thanks.html", subject:d=>`Host interest from ${d.name}` },
};
import { autoReply, firstName, niceDate, niceTime } from './_reply.mjs';
const TOPICS = ["Scent recommendation","Product question","Hosting","Joining Scentsy","Other"], FORMATS = ["Online","In person","Not sure yet"];
export async function onRequestPost(context) {
  const { request, env } = context;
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
  const hosting = kind === "host-interest";
  const send = autoReply(env, { db:env.CONTACT_DB, table:"scentedgent_submissions", to:data.email, first:firstName(data.name), address:"Scentsy.Ronnel@icloud.com", who:"me", brand:"The Scented Gent LV", site:"https://www.scentedgentlv.com/", subject:hosting?"Thanks for asking about hosting":"I’ve got your message", dark:"#30231D", accent:"#B87333", ink:"#30231D", pale:"#F1E7DA", sign:"Ronnel, The Scented Gent LV",
    lines: hosting ? ["Thank you for your interest in hosting. I have your note.","I’ll write back to answer your questions and talk about what would suit you. Asking doesn’t commit you to anything."] : ["Thank you for writing. I have your message, and I’ll answer it myself.","No rush and no pressure. You won’t be added to a sales list for asking a question."],
    rows: [["About", TOPICS.includes(data.topic)?data.topic:""],["Format", FORMATS.includes(data.format)?data.format:""]] });
  if (context.waitUntil) context.waitUntil(send); else await send;
  return Response.redirect(new URL(cfg.redirect, request.url), 303);
}
