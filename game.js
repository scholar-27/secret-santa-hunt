(() => {
 const app=document.getElementById('app');
 const params=new URLSearchParams(location.search);
 const person=(params.get('person')||'').toLowerCase();
 const stage=params.get('stage')||'0';
 const hunt=window.HUNTS[person];
 const norm=s=>(s||'').toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
 if(!hunt){app.innerHTML='<div class="emoji">🎄</div><h1>Secret mission not found</h1><p>Please scan the QR sticker assigned to your name.</p>';return;}
 if(stage==='done'){
   const finalText=hunt.finalMessage || 'You found the final destination. Your Secret Santa treasure is waiting!';
   const finalLines=finalText.split('\n').map(line=>`<p>${escapeHtml(line)}</p>`).join('');
   app.innerHTML=`<div class="emoji">🎁</div><p class="eyebrow">${hunt.name.toUpperCase()}’S MISSION</p><h1>Mission Complete!</h1><div class="success final-wish">${finalLines}</div>`;
   return;
 }
 const i=Number(stage);
 if(!Number.isInteger(i)||i<0||i>=hunt.stops.length){app.innerHTML='<h1>Invalid QR code</h1><p>Please scan the correct sticker.</p>';return;}
 const stop=hunt.stops[i];
 app.innerHTML=`<div class="emoji">🎄</div><p class="eyebrow">${hunt.name.toUpperCase()}’S SECRET SANTA HUNT</p>
 <div class="step">CLUE ${i+1} OF ${hunt.stops.length}</div><h1>Find the next location</h1>
 <div class="clue">${stop.clue.split('\n').map(x=>`<p>${escapeHtml(x)}</p>`).join('')}</div>
 <label for="answer">Enter the location you think this clue points to</label>
 <input id="answer" type="text" autocomplete="off" placeholder="Type your answer…" />
 <button id="check">Check answer <span>→</span></button>
 <p id="feedback" class="feedback" aria-live="polite"></p>
 <p class="hint">Solve the clue, then go to that location and scan the matching ${hunt.name} QR sticker.</p>`;
 const input=document.getElementById('answer'), feedback=document.getElementById('feedback');
 function check(){
   const value=norm(input.value);
   if(!value){feedback.textContent='Please enter your answer first.';feedback.className='feedback error';return;}
   const accepted=stop.answers.map(norm);
   if(!accepted.includes(value)){
     feedback.textContent='Not quite! Try again. Read the clue carefully. 🎅';feedback.className='feedback error';return;
   }
   feedback.textContent='Correct! 🎉 Go to '+stop.destination+' and scan the '+hunt.name+' QR sticker placed there to unlock the next clue.';
   feedback.className='feedback good';
   document.getElementById('check').disabled=true;input.disabled=true;
   const banner=document.createElement('div');banner.className='unlock';
   banner.innerHTML='<h2>Next location unlocked ✓</h2><p>Find the physical QR sticker with your name at the destination. Scan it using your phone camera.</p>';
   app.appendChild(banner);
 }
 document.getElementById('check').addEventListener('click',check);
 input.addEventListener('keydown',e=>{if(e.key==='Enter')check();});
 function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
})();
