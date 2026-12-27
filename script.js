// Bars shown in the scent finder. When a bar leaves the store, change its name, reason, img and url here,
// and in the matching panel in index.html.
const PICKS={
 "soft": {
  "name": "Luna",
  "reason": "Florals, berries and sandalwood blend without one note taking over, making Luna an easy, balanced place to start.",
  "img": "/assets/bars/luna.webp",
  "url": "https://ronnel.scentsy.us/shop/p/sb-lna/luna-scentsy-bar",
  "profile": "Soft & Balanced",
  "desc": "You prefer an approachable fragrance that feels clean, smooth and easy to live with.",
  "also": [
   {
    "name": "Clothesline",
    "url": "https://ronnel.scentsy.us/shop/p/36233/clothesline-scentsy-bar"
   },
   {
    "name": "Coconut Blossoms",
    "url": "https://ronnel.scentsy.us/shop/p/100659/coconut-blossoms-scentsy-bar"
   }
  ]
 },
 "fresh": {
  "name": "By the Sea",
  "reason": "Its ocean and seaside-grass character creates an open-air feeling without leaning into a typical cleaning scent.",
  "img": "/assets/bars/by-the-sea.webp",
  "url": "https://ronnel.scentsy.us/shop/p/26204/by-the-sea-scentsy-bar",
  "profile": "Fresh & Open",
  "desc": "You like fragrance that makes a room feel airy, refreshing and easy to breathe in.",
  "also": [
   {
    "name": "Aloe Water & Cucumber",
    "url": "https://ronnel.scentsy.us/shop/p/46199/aloe-water-and-cucumber-scentsy-bar"
   },
   {
    "name": "Clothesline",
    "url": "https://ronnel.scentsy.us/shop/p/36233/clothesline-scentsy-bar"
   }
  ]
 },
 "cozy": {
  "name": "Pumpkin Roll",
  "reason": "Pumpkin, warm spice, buttery cake and pecan make this the strongest match for a comforting, homey atmosphere.",
  "img": "/assets/bars/pumpkin-roll.webp",
  "url": "https://ronnel.scentsy.us/shop/p/sb-pmk/pumpkin-roll-scentsy-bar",
  "profile": "Cozy & Comforting",
  "desc": "For you, fragrance should make home feel warmer, familiar and inviting.",
  "also": [
   {
    "name": "Bonfire Beach",
    "url": "https://ronnel.scentsy.us/shop/p/31005/bonfire-beach-scentsy-bar"
   },
   {
    "name": "Barefoot Beach",
    "url": "https://ronnel.scentsy.us/shop/p/98081/barefoot-beach-scentsy-bar"
   }
  ]
 },
 "bright": {
  "name": "Watermelon Tangerine",
  "reason": "Watermelon brings summertime sweetness while tangerine keeps the fragrance fresh, lively and welcoming.",
  "img": "/assets/bars/watermelon-tangerine.webp",
  "url": "https://ronnel.scentsy.us/shop/p/61673/watermelon-tangerine-scentsy-bar",
  "profile": "Bright & Upbeat",
  "desc": "You are drawn to juicy, energetic fragrance that gives a space personality.",
  "also": [
   {
    "name": "Sunkissed Citrus",
    "url": "https://ronnel.scentsy.us/shop/p/sb-skc/sunkissed-citrus-scentsy-bar"
   },
   {
    "name": "Paradise Punch",
    "url": "https://ronnel.scentsy.us/shop/p/sb-pdp/paradise-punch-scentsy-bar"
   }
  ]
 },
 "grounded": {
  "name": "White Amber & Teak",
  "reason": "Amber, teak and bergamot. My usual pick here, Amber & Peach, isn’t in the store right now, so this is the nearest match that is.",
  "img": "/assets/bars/white-amber-teak.webp",
  "url": "https://ronnel.scentsy.us/shop/p/73703/white-amber-and-teak-scentsy-bar",
  "profile": "Warm & Grounded",
  "desc": "You gravitate toward fragrance with warmth, depth and a polished feel.",
  "also": [
   {
    "name": "Barefoot Beach",
    "url": "https://ronnel.scentsy.us/shop/p/98081/barefoot-beach-scentsy-bar"
   },
   {
    "name": "Bonfire Beach",
    "url": "https://ronnel.scentsy.us/shop/p/31005/bonfire-beach-scentsy-bar"
   }
  ]
 }
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());

const menu=$('.menu'),nav=$('#nav');
menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'});

// Home: choose a feeling, see one bar
$$('[name=feel]').forEach(r=>{const show=()=>$$('.match').forEach(m=>m.hidden=m.dataset.feel!==r.value);r.addEventListener('change',show);if(r.checked)show()});

// Home: hide store offers once they end
$$('[data-until]').forEach(o=>{if(Date.now()>=Date.parse(o.dataset.until))o.remove()});
const now=$('.now');if(now&&!$('[data-until]',now))now.remove();

// Shop: filter the shelf
const desc=$('.mood-desc');
$$('[data-mood]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-mood]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.bars li').forEach(l=>l.hidden=b.dataset.mood!=='all'&&!l.dataset.moods.split(' ').includes(b.dataset.mood));
  desc.textContent=b.dataset.desc||'Twelve bars, sorted by how they feel.';
}));

// Contact: carry over what the visitor was looking at
const msg=$('#c-msg');
if(msg){const p=new URLSearchParams(location.search),s=p.get('scent'),t=p.get('topic');
  if(s&&PICKS&&Object.values(PICKS).some(x=>x.name===s))msg.value='I’m curious about '+s+'. ';
  if(t)$$('#c-topic option').forEach(o=>{if(o.value===t)o.selected=true});}

// Scent finder
const quiz=$('[data-quiz]');
if(quiz){
  const questions=[
    {q:'What do you want fragrance to do for your space?',a:[['Make it feel calm and grounded','grounded'],['Make it feel fresh and open','fresh'],['Make it feel warm and comforting','cozy'],['Make it feel bright and upbeat','bright'],['Make it feel soft and welcoming','soft']]},
    {q:'Which setting sounds most appealing?',a:[['A quiet room with warm woods and amber','grounded'],['An open window near the water','fresh'],['A kitchen with something sweet baking','cozy'],['A sunny patio with fresh fruit and citrus','bright'],['A peaceful garden in the evening','soft']]},
    {q:'Which fragrance direction catches your attention first?',a:[['Amber, woods and spice','grounded'],['Ocean air, greens and clean notes','fresh'],['Vanilla, pumpkin and bakery notes','cozy'],['Watermelon, citrus and juicy fruit','bright'],['Florals, berries and sandalwood','soft']]},
    {q:'How noticeable do you usually want fragrance to feel?',a:[['Rich and atmospheric','grounded'],['Crisp but easygoing','fresh'],['Cozy and enveloping','cozy'],['Lively and energetic','bright'],['Balanced and gentle','soft']]}
  ];
  const ans=[];let i=0;
  const qEl=$('[data-question]'),aEl=$('[data-answers]'),back=$('[data-back]'),res=$('[data-result]'),panel=$('[data-panel]');
  const render=focus=>{
    $('[data-step]').textContent=`Question ${i+1} of ${questions.length}`;
    $('[data-progress]').style.width=`${(i+1)/questions.length*100}%`;
    qEl.textContent=questions[i].q;aEl.replaceChildren();back.hidden=i===0;
    questions[i].a.forEach(([label,key])=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(ans[i]===key)b.className='was';
      b.addEventListener('click',()=>{ans[i]=key;++i<questions.length?render(true):finish()});aEl.append(b)});
    if(focus)qEl.focus({preventScroll:false});
  };
  back.addEventListener('click',()=>{i--;render(true)});
  const finish=()=>{
    const n={};ans.forEach(k=>n[k]=(n[k]||0)+1);
    const key=[...ans].sort((a,b)=>n[b]-n[a])[0],p=PICKS[key];
    panel.hidden=true;res.hidden=false;
    res.innerHTML=`<img src="${p.img}" alt="" width="474" height="640"><div><h1></h1><p class="lead"></p><h2></h2><p class="why"></p><div class="row"><a class="btn" target="_blank" rel="noopener">View it in the store</a><a class="quiet">Ask me about it</a></div><p class="also">Also worth a look: </p><button class="quiet" type="button">Start over</button></div>`;
    $('h1',res).textContent=p.profile;$('.lead',res).textContent=p.desc;$('h2',res).textContent='I would start with '+p.name+'.';$('.why',res).textContent=p.reason;$('img',res).alt=p.name+' Scentsy Bar';
    $('.btn',res).href=p.url;$('a.quiet',res).href='/contact?scent='+encodeURIComponent(p.name);
    p.also.forEach((x,j)=>{const a=document.createElement('a');a.href=x.url;a.target='_blank';a.rel='noopener';a.textContent=x.name;if(j)$('.also',res).append(' and ');$('.also',res).append(a)});
    $('button',res).addEventListener('click',()=>{i=0;ans.length=0;res.hidden=true;panel.hidden=false;render(true)});
    res.focus();scrollTo(0,0);
  };
  render();
}
