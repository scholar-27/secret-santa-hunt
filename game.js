(() => {
 const cfg=window.SANTA_CONFIG, content=document.getElementById("content");
 const params=new URLSearchParams(location.search);
 const stage=Math.max(0,Math.min(4,Number.parseInt(params.get("stage")||"0",10)||0));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const qrMarkup=id=>`<div class="qrbox"><div id="${id}"></div></div>`;
 const drawQR=(id,n)=>{const node=document.getElementById(id);if(node&&window.QRCode)new QRCode(node,{text:`${location.origin}${location.pathname}?stage=${n}`,width:180,height:180});};
 const showDestination=(destination,heading)=>{
  content.innerHTML=`<p>🎉 Santa's clue is unlocked!</p><div class="destination"><small>${heading}</small><strong>${esc(destination)}</strong></div><p>Head there and scan the Secret Santa QR code placed at that location. 😉</p>`;
 };
 // The home page displays only the START QR. Scanning it reveals Location 1.
 if(stage===0){
  content.innerHTML=`<p>Ho ho ho! Your Christmas surprise is waiting. Scan this START QR to begin your secret mission!</p>${qrMarkup("startqr")}<p class="note">Let the Christmas mystery begin! 🎄</p>`;
  drawQR("startqr",1);return;
 }
 if(stage===1){showDestination(cfg.locations[0],"YOUR FIRST DESTINATION");return;}
 if(stage===2||stage===3){
  const q=cfg.questions[stage-2];
  content.innerHTML=`<p>You've reached <b>Stop ${stage-1} of 3</b>! Solve this idiom to unlock your next destination.</p>
  <section class="challenge"><div class="eyebrow">🧠 SANTA'S IDIOM CHALLENGE</div><div class="idiom">“${esc(q.idiom)}”</div><p>${esc(q.question)}</p></section>
  <form id="quiz">${q.options.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}" required><span>${esc(o)}</span></label>`).join("")}<button class="btn" type="submit">Unlock the next clue 🔐</button></form><div id="feedback"></div>`;
  document.getElementById("quiz").addEventListener("submit",e=>{
   e.preventDefault();const selected=Number(new FormData(e.currentTarget).get("answer")),feedback=document.getElementById("feedback");
   if(selected!==q.correct){feedback.innerHTML=`<div class="message error">😂 Not quite! Santa's elves say: try again!<br><b>Hint:</b> ${esc(q.hint)}</div>`;return;}
   const destination=cfg.locations[stage-1];
   feedback.innerHTML=`<div class="message success"><h2>🎉 Correct! Santa is impressed!</h2><p>Your next destination is:</p><div class="destination"><small>HEAD TO</small><strong>${esc(destination)}</strong></div><p>Go there and scan the next Secret Santa QR code.</p><p class="note">Keep following the clues. Your surprise is close!</p></div>`;
   e.currentTarget.remove();
  });return;
 }
 content.innerHTML=`<div class="final"><div style="font-size:45px">🎄🎁✨</div><h2>MERRY CHRISTMAS!</h2><h2>Mission Accomplished!</h2>${cfg.wish.map(line=>`<p>${esc(line)}</p>`).join("")}<p class="signature">Your Secret Santa 🎅❤️</p></div>`;
})();
