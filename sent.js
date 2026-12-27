// Carries the name, email, and topic from the form to the thank-you page, in this tab only, then forgets them.
(()=>{
const form=document.querySelector('form[action="/api/form"]'),recap=document.getElementById('sent-recap');
form?.addEventListener('submit',()=>{const v=n=>(form.elements[n]?.value||'').trim();try{sessionStorage.setItem('sg-sent',JSON.stringify({first:v('name').split(/\s+/)[0],email:v('email'),topic:v('topic'),format:v('format')}))}catch{}});
if(!recap)return;
let v=null;try{v=JSON.parse(sessionStorage.getItem('sg-sent'));sessionStorage.removeItem('sg-sent')}catch{}
if(!v)return;
document.querySelector('[data-first]').textContent=v.first?', '+v.first:'';document.querySelector('[data-email]').textContent=v.email;document.querySelector('[data-email-wrap]').hidden=!v.email;
for(const[t,d]of[['You asked about',v.topic],['Format',v.format]]){if(!d)continue;const row=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=t;b.textContent=d;row.append(a,b);recap.append(row);recap.hidden=false}
})();
