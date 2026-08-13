const menuBtn=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.nav-links');
if(menuBtn&&navLinks){menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));}

document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

const quiz=document.querySelector('[data-quiz]');
if(quiz){
  const questions=[
    {q:'Which place sounds best right now?',a:[['A cabin surrounded by trees','woods'],['A freshly cleaned hotel room','fresh'],['A bakery on Sunday morning','cozy'],['A tropical resort','fruity']]},
    {q:'What should your space feel like?',a:[['Calm and grounded','woods'],['Fresh and polished','fresh'],['Warm and inviting','cozy'],['Bright and energetic','fruity']]},
    {q:'Pick a note you naturally gravitate toward.',a:[['Cedar, amber or sandalwood','woods'],['Linen, rain or eucalyptus','fresh'],['Vanilla, cinnamon or caramel','cozy'],['Citrus, berries or pineapple','fruity']]}
  ];
  const copy={
    woods:{name:'The Grounded Gent',desc:'You lean toward rich, outdoorsy fragrance with depth. Start with Woods and Spice families, then layer in amber, leather-like warmth or clean herbs.'},
    fresh:{name:'The Clean Gent',desc:'You like fragrance that makes a room feel crisp, open and put together. Start with Fresh scents, airy florals, aquatic notes and bright citrus.'},
    cozy:{name:'The Cozy Gent',desc:'You want fragrance to make home feel welcoming. Start with Bakery and Spice scents featuring vanilla, caramel, cinnamon and soft woods.'},
    fruity:{name:'The Bright Gent',desc:'You like lively, juicy fragrance with personality. Start with Fruity and Citrus families, then explore tropical and sweet seasonal blends.'}
  };
  let idx=0; const scores={woods:0,fresh:0,cozy:0,fruity:0};
  const qEl=quiz.querySelector('[data-question]'); const aEl=quiz.querySelector('[data-answers]'); const pEl=quiz.querySelector('[data-progress]'); const panel=quiz.querySelector('[data-panel]'); const result=quiz.querySelector('[data-result]');
  function render(){qEl.textContent=questions[idx].q;aEl.innerHTML='';questions[idx].a.forEach(([label,key])=>{const b=document.createElement('button');b.className='answer';b.type='button';b.textContent=label;b.onclick=()=>{scores[key]++;idx++; if(idx<questions.length){render()} else {finish()}};aEl.appendChild(b)});pEl.style.width=`${(idx/questions.length)*100}%`;}
  function finish(){pEl.style.width='100%';panel.style.display='none';const key=Object.keys(scores).sort((a,b)=>scores[b]-scores[a])[0];result.classList.add('active');result.querySelector('[data-result-name]').textContent=copy[key].name;result.querySelector('[data-result-desc]').textContent=copy[key].desc;}
  render();
}
