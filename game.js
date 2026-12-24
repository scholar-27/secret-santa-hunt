(() => {
 const cfg=window.SANTA_CONFIG, content=document.getElementById("content");
 const params=new URLSearchParams(location.search);
 const stage=Math.max(0,Math.min(3,Number.parseInt(params.get("stage")||"0",10)||0));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const qrMarkup=id=>`<div class="qrbox"><div id="${id}"></div></div>`;
 const drawQR=(id,n)=>{const node=document.getElementById(id);if(node&&window.QRCode)new QRCode(node,{text:`${location.origin}${location.pathname}?stage=${n}`,width:180,height:180});};
 if(stage===0){
  content.innerHTML=`<p>Ho ho ho! Someone has a Christmas surprise waiting for you. But Santa isn't making things that easy...</p>
  <div class="destination"><small>YOUR FIRST DESTINATION</small><strong>${esc(cfg.locations[0])}</strong></div><p>Head there and scan the Secret Santa QR waiting for you. No peeking ahead! 😉</p>`;return;
 }
 if(stage===1||stage===2){
  const q=cfg.questions[stage-1];
  content.innerHTML=`<p>You've reached <b>Stop ${stage} of 3</b>! Solve this idiom to unlock your next destination.</p>
  <section class="challenge"><div class="eyebrow">🧠 SANTA'S IDIOM CHALLENGE</div><div class="idiom">“${esc(q.idiom)}”</div><p>${esc(q.question)}</p></section>
  <form id="quiz">${q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" required><span>${esc(o)}</span></label>`).join("")}<button class="btn" type="submit">Unlock the next clue 🔐</button></form><div id="feedback"></div>`;
  document.getElementById("quiz").addEventListener("submit",e=>{
   e.preventDefault();const selected=Number(new FormData(e.currentTarget).get("answer")),feedback=document.getElementById("feedback");
   if(selected!==q.correct){feedback.innerHTML=`<div class="message error">😂 Not quite! Santa's elves say: try again!<br><b>Hint:</b> ${esc(q.hint)}</div>`;return;}
   const next=stage+1, destination=cfg.locations[stage];
   feedback.innerHTML=`<div class="message success"><h2>🎉 Correct! Santa is impressed!</h2><p>Your next destination is:</p><div class="destination"><small>HEAD TO</small><strong>${esc(destination)}</strong></div><p>Go there and scan the next Secret Santa QR code.</p>${qrMarkup("nextqr")}<p class="note">Keep following the clues. Your surprise is close!</p></div>`;
   e.currentTarget.remove();drawQR("nextqr",next);
  });return;
 }
 content.innerHTML=`<div class="final"><div style="font-size:45px">🎄🎁✨</div><h2>MERRY CHRISTMAS!</h2><h2>Mission Accomplished!</h2>${cfg.wish.map(line=>`<p>${esc(line)}</p>`).join("")}<p class="signature">Your Secret Santa 🎅❤️</p></div>`;
})();
