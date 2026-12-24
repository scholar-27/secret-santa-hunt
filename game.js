(() => {
  const cfg = window.SANTA_CONFIG;
  const content = document.getElementById("content");
  const params = new URLSearchParams(location.search);
  const rawStage = Number.parseInt(params.get("stage") || "0", 10);
  const stage = Number.isFinite(rawStage) ? Math.max(0, Math.min(4, rawStage)) : 0;

  const esc = value => String(value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));

  const stageUrl = nextStage => {
    const url = new URL("index.html", window.location.href);
    url.searchParams.set("stage", String(nextStage));
    return url.href;
  };

  const renderQr = (id, nextStage) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (window.QRCode) {
      new QRCode(target, { text: stageUrl(nextStage), width: 190, height: 190 });
    } else {
      target.innerHTML = '<p class="message error">QR library load nahi hui. Internet check karke page refresh karein.</p>';
    }
  };

  const showUnlockedQr = (nextStage, title, description) => {
    content.innerHTML = `
      <div class="message success"><h2>🎉 Correct answer!</h2><p>${esc(description)}</p></div>
      <h2>${esc(title)}</h2>
      <p>Next clue unlock karne ke liye is QR ko scan karo.</p>
      <div class="qrbox"><div id="nextqr"></div></div>
      <p class="note">Agar ek hi phone use kar rahe ho, QR ka screenshot lekar doosre phone se scan karo.</p>`;
    renderQr("nextqr", nextStage);
  };

  const showQuestion = (questionIndex, nextStage, successTitle, successText) => {
    const q = cfg.questions[questionIndex];
    content.innerHTML = `
      <p>🎄 You have reached <b>Stop ${questionIndex + 1} of 2</b>!</p>
      <section class="challenge">
        <div class="eyebrow">🧠 SANTA'S IDIOM CHALLENGE</div>
        <div class="idiom">“${esc(q.idiom)}”</div>
        <p>${esc(q.question)}</p>
      </section>
      <form id="quiz">
        ${q.options.map((option, i) => `<label class="option"><input type="radio" name="answer" value="${i}" required><span>${esc(option)}</span></label>`).join("")}
        <button class="btn" type="submit">Submit answer & unlock QR 🔐</button>
      </form>
      <div id="feedback"></div>`;
    document.getElementById("quiz").addEventListener("submit", event => {
      event.preventDefault();
      const selected = Number(new FormData(event.currentTarget).get("answer"));
      const feedback = document.getElementById("feedback");
      if (selected !== q.correct) {
        feedback.innerHTML = `<div class="message error">😂 Not quite! Try again.<br><b>Hint:</b> ${esc(q.hint)}</div>`;
        return;
      }
      showUnlockedQr(nextStage, successTitle, successText);
    });
  };

  if (stage === 0) {
    content.innerHTML = `<p>Ho ho ho! Scan this START QR to reveal your first destination.</p>
      <div class="qrbox"><div id="startqr"></div></div>
      <p class="note">Let the Christmas mystery begin! 🎄</p>`;
    renderQr("startqr", 1);
    return;
  }

  if (stage === 1) {
    content.innerHTML = `<p>🎉 Your first destination is unlocked!</p>
      <div class="destination"><small>YOUR FIRST DESTINATION</small><strong>${esc(cfg.locations[0])}</strong></div>
      <p>Go to this location and scan the Secret Santa QR code placed there to get your first idiom challenge. 😉</p>`;
    return;
  }

  if (stage === 2) {
    showQuestion(0, 3, "SECOND QR CODE", "Your first answer is correct. Scan this QR to reveal your next location and its idiom.");
    return;
  }

  if (stage === 3) {
    content.innerHTML = `<p>🎉 Your next destination is unlocked!</p>
      <div class="destination"><small>YOUR SECOND DESTINATION</small><strong>${esc(cfg.locations[1])}</strong></div>
      <p>Here is your next challenge:</p>`;
    const questionHolder = document.createElement("div");
    content.appendChild(questionHolder);
    const q = cfg.questions[1];
    questionHolder.innerHTML = `
      <section class="challenge"><div class="eyebrow">🧠 SANTA'S IDIOM CHALLENGE</div>
      <div class="idiom">“${esc(q.idiom)}”</div><p>${esc(q.question)}</p></section>
      <form id="quiz">
        ${q.options.map((option, i) => `<label class="option"><input type="radio" name="answer" value="${i}" required><span>${esc(option)}</span></label>`).join("")}
        <button class="btn" type="submit">Submit answer & unlock final QR 🔐</button>
      </form><div id="feedback"></div>`;
    questionHolder.querySelector("#quiz").addEventListener("submit", event => {
      event.preventDefault();
      const selected = Number(new FormData(event.currentTarget).get("answer"));
      const feedback = questionHolder.querySelector("#feedback");
      if (selected !== q.correct) {
        feedback.innerHTML = `<div class="message error">😂 Not quite! Try again.<br><b>Hint:</b> ${esc(q.hint)}</div>`;
        return;
      }
      showUnlockedQr(4, "THIRD QR CODE", "Correct! Scan this final QR to reveal where Santa has parked the gift.");
    });
    return;
  }

  content.innerHTML = `<div class="destination"><small>FINAL DESTINATION</small><strong>${esc(cfg.locations[2])}</strong></div>
    <div class="final"><div style="font-size:45px">🎄🎁✨</div><h2>MERRY CHRISTMAS!</h2>
    <h2>Mission Accomplished!</h2>${cfg.wish.map(line => `<p>${esc(line)}</p>`).join("")}
    <p class="signature">Your Secret Santa 🎅❤️</p></div>`;
})();