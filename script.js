const menuBtn=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.nav-links');
if(menuBtn&&navLinks){menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Close navigation':'Open navigation');});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const quiz=document.querySelector('[data-quiz]');
if(quiz){
  const questions=[
    {q:'What do you want fragrance to do for your space?',a:[['Make it feel calm and grounded','grounded'],['Make it feel fresh and open','fresh'],['Make it feel warm and comforting','cozy'],['Make it feel bright and upbeat','bright'],['Make it feel soft and welcoming','soft']]},
    {q:'Which setting sounds most appealing?',a:[['A quiet room with warm woods and amber','grounded'],['An open window near the water','fresh'],['A kitchen with something sweet baking','cozy'],['A sunny patio with fresh fruit and citrus','bright'],['A peaceful garden in the evening','soft']]},
    {q:'Which fragrance direction catches your attention first?',a:[['Amber, woods and spice','grounded'],['Ocean air, greens and clean notes','fresh'],['Vanilla, pumpkin and bakery notes','cozy'],['Watermelon, citrus and juicy fruit','bright'],['Florals, berries and sandalwood','soft']]},
    {q:'How noticeable do you usually want fragrance to feel?',a:[['Rich and atmospheric','grounded'],['Crisp but easygoing','fresh'],['Cozy and enveloping','cozy'],['Lively and energetic','bright'],['Balanced and gentle','soft']]}
  ];
  const copy={
    grounded:{name:'Warm & Grounded',desc:'You gravitate toward fragrance with warmth, depth and a polished feel.',pick:'Amber & Peach',reason:'Fresh peach keeps it bright while amber and vanilla add the warmth and depth you naturally prefer.'},
    fresh:{name:'Fresh & Open',desc:'You like fragrance that makes a room feel airy, refreshing and easy to breathe in.',pick:'By the Sea',reason:'Its ocean and seaside-grass character creates the open-air feeling you are looking for without leaning into a typical cleaning scent.'},
    cozy:{name:'Cozy & Comforting',desc:'For you, fragrance should make home feel warmer, familiar and inviting.',pick:'Pumpkin Roll',reason:'Pumpkin, warm spice, buttery cake and pecan make this the strongest match for a comforting, homey atmosphere.'},
    bright:{name:'Bright & Upbeat',desc:'You are drawn to juicy, energetic fragrance that gives a space personality.',pick:'Watermelon Tangerine',reason:'Watermelon brings summertime sweetness while tangerine keeps the fragrance fresh, lively and welcoming.'},
    soft:{name:'Soft & Balanced',desc:'You prefer an approachable fragrance that feels clean, smooth and easy to live with.',pick:'Luna',reason:'Florals, berries and sandalwood blend without one note taking over, making Luna an easy, balanced place to start.'}
  };
  let idx=0; const scores={grounded:0,fresh:0,cozy:0,bright:0,soft:0};
  const qEl=quiz.querySelector('[data-question]'),aEl=quiz.querySelector('[data-answers]'),pEl=quiz.querySelector('[data-progress]'),panel=quiz.querySelector('[data-panel]'),result=quiz.querySelector('[data-result]');
  function render(){qEl.textContent=questions[idx].q;aEl.innerHTML='';questions[idx].a.forEach(([label,key])=>{const b=document.createElement('button');b.className='answer';b.type='button';b.textContent=label;b.addEventListener('click',()=>{scores[key]++;idx++;idx<questions.length?render():finish();});aEl.appendChild(b)});pEl.style.width=`${(idx/questions.length)*100}%`;pEl.parentElement.setAttribute('aria-valuenow',String(Math.round((idx/questions.length)*100)));}
  function finish(){pEl.style.width='100%';panel.style.display='none';const key=Object.keys(scores).sort((a,b)=>scores[b]-scores[a])[0],r=copy[key];result.classList.add('active');result.querySelector('[data-result-name]').textContent=r.name;result.querySelector('[data-result-desc]').textContent=r.desc;result.querySelector('[data-pick-name]').textContent=r.pick;result.querySelector('[data-pick-reason]').textContent=r.reason;const imgMap={'Amber & Peach':'assets/scentsy-bars/Amber & Peach.webp','By the Sea':'assets/scentsy-bars/By the Sea.webp','Pumpkin Roll':'assets/scentsy-bars/Pumpkin Roll.webp','Watermelon Tangerine':'assets/scentsy-bars/Watermelon Tangerine.webp','Luna':'assets/scentsy-bars/Luna.webp'};const old=result.querySelector('.result-product-image');if(old)old.remove();if(imgMap[r.pick]){const im=document.createElement('img');im.className='result-product-image';im.src=imgMap[r.pick];im.alt=r.pick+' Scentsy Bar';im.loading='lazy';result.querySelector('.result-recommendation').appendChild(im);}result.setAttribute('tabindex','-1');result.focus();}
  render();
}
