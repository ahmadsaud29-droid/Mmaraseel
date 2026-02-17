
let QUESTIONS = [];
let SND = {ok:null,bad:null};
let index=0, score=0, answered=false;
function byId(id){return document.getElementById(id)}
function load(){
  fetch('data.json').then(r=>r.json()).then(d=>{
    QUESTIONS = d.questions; SND.ok=d.sounds.ok; SND.bad=d.sounds.bad; init();
  });
}
function init(){
  // attach audio
  byId('snd-correct').src='data:audio/wav;base64,'+SND.ok;
  byId('snd-incorrect').src='data:audio/wav;base64,'+SND.bad;
  render();
}
function render(){
  const q = QUESTIONS[index];
  byId('q-idx').textContent = 'السؤال '+(index+1)+' من '+QUESTIONS.length;
  byId('question').textContent = q.q;
  const imgWrap = byId('q-visual'); imgWrap.innerHTML='';
  const img = document.createElement('img'); img.alt='صورة توضيحية للسؤال'; img.src=q.img; imgWrap.appendChild(img);
  const opts = byId('options'); opts.innerHTML='';
  q.options.forEach((text,i)=>{
    const btn = document.createElement('button'); btn.className='btn';
    btn.innerHTML = '<span style="font-weight:700;color:#64748B;margin-inline-end:6px">'+(i+1)+'․</span>'+text;
    btn.onclick = ()=> choose(i, btn);
    opts.appendChild(btn);
  });
  byId('fb').className='feedback'; byId('fb').style.display='none'; byId('next').disabled=true; answered=false;
  const p=(index/QUESTIONS.length)*100; byId('bar').style.width=p+'%';
}
function choose(i, el){
  if(answered) return; answered=true; const q=QUESTIONS[index];
  const buttons=[...document.querySelectorAll('.btn')]; buttons.forEach(b=>b.disabled=true);
  const correctIndex=q.correct; buttons[correctIndex].classList.add('correct');
  if(i===correctIndex){ score++; byId('fb').className='feedback correct show'; byId('fb').innerHTML='🎉 إجابة صحيحة! أحسنتِ!'; play('correct'); confetti(); }
  else { el.classList.add('wrong'); byId('fb').className='feedback wrong show'; byId('fb').innerHTML='💡 إجابة غير صحيحة.<br><span class="hint">نصيحة: '+ q.advice +'</span>'; play('incorrect'); }
  byId('next').disabled=false;
}
function next(){ if(index<QUESTIONS.length-1){ index++; render(); } else { finish(); } }
function finish(){ const percent=Math.round((score/QUESTIONS.length)*100); byId('quiz').style.display='none'; const end=byId('end'); end.style.display='block'; byId('score').textContent= score+' / '+QUESTIONS.length+' ('+percent+'٪)'; }
function restart(){ index=0; score=0; byId('quiz').style.display='block'; byId('end').style.display='none'; render(); }
function play(which){ const a = byId('snd-'+which); a.currentTime=0; a.play(); }
function confetti(){ const layer=byId('confetti'); for(let i=0;i<60;i++){ const s=document.createElement('span'); s.style.insetInlineStart=Math.random()*100+'vw'; s.style.insetBlockStart='-20px'; const colors=['#06B6D4','#7C3AED','#F59E0B','#10B981','#F43F5E']; s.style.background=colors[Math.floor(Math.random()*colors.length)]; s.style.transform='rotate('+(Math.random()*360)+'deg)'; s.style.animationDelay=(Math.random()*0.2)+'s'; s.style.opacity=0.9; layer.appendChild(s); setTimeout(()=>s.remove(),1300); } }
window.addEventListener('DOMContentLoaded', load);
