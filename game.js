(() => {
  const cfg = window.SANTA_CONFIG;
  const content = document.getElementById("content");
  const params = new URLSearchParams(location.search);
  // 0 = Start QR, 1 = R08 + idiom 1, 2 = R10 + idiom 2, 3 = Manager's Car.
  const rawStage = Number.parseInt(params.get("stage") || "0", 10);
  const stage = Number.isFinite(rawStage) ? Math.max(0, Math.min(3, rawStage)) : 0;

  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const qrMarkup = id => `<div class="qrbox"><div id="${id}"></div></div>`;

  const drawQR = (id, nextStage) => {
    const node = document.getElementById(id);
    if (!node) return;
    if (window.QRCode) {
      new QRCode(node, {
        text: `${location.origin}${location.pathname}?stage=${nextStage}`,
        width: 200,
        height: 200
      });
    } else {
      node.innerHTML = `<p>QR library could not load. Please refresh while connected to the internet.</p>`;
    }
  };

  const showUnlockedQR = (nextStage, label) => {
    content.innerHTML = `
      <div class="message success">
        <h2>🎉 Correct answer! Santa is impressed!</h2>
        <p>Your next QR is unlocked. Scan this QR code to reveal your next destination.</p>
        ${qrMarkup("nextqr")}
        <p class="note"><b>${esc(label)}</b></p>
        <p>Keep this screen open. You may use another phone to scan the QR, or scan a screenshot.</p>
      </div>`;
    drawQR("nextqr", nextStage);
  };

  const showChallenge = questionIndex => {
    const q = cfg.questions[questionIndex];
    const destination = cfg.locations[questionIndex];
    content.innerHTML = `
      <p>🎉 You have reached your destination:</p>
      <div class="destination"><small>YOUR LOCATION</small><strong>${esc(destination)}</strong></div>
      <p>Now solve Santa's idiom challenge to unlock the next QR code.</p>
      <section class="challenge">
        <div class="eyebrow">🧠 SANTA'S IDIOM CHALLENGE</div>
        <div class="idiom">“${esc(q.idiom)}”</div>
        <p>${esc(q.question)}</p>
      </section>
      <form id="quiz">
        ${q.options.map((option, index) => `
          <label class="option">
            <input type="radio" name="answer" value="${index}" required>
            <span>${esc(option)}</span>
          </label>`).join("")}
        <button class="btn" type="submit">Unlock the next QR 🔐</button>
      </form>
      <div id="feedback"></div>`;

    document.getElementById("quiz").addEventListener("submit", event => {
      event.preventDefault();
      const selected = Number(new FormData(event.currentTarget).get("answer"));
      const feedback = document.getElementById("feedback");

      if (selected !== q.correct) {
        feedback.innerHTML = `
          <div class="message error">
            😂 Not quite! Try again!<br><b>Hint:</b> ${esc(q.hint)}
          </div>`;
        return;
      }

      event.currentTarget.remove();
      showUnlockedQR(questionIndex + 2, questionIndex === 0
        ? "SECOND QR CODE — scan it to reveal R10-00-01."
        : "THIRD QR CODE — scan it to reveal Manager's Car.");
    });
  };

  // Opening the website displays only the START QR.
  if (stage === 0) {
    content.innerHTML = `
      <p>Ho ho ho! Your Christmas surprise is waiting.</p>
      <p>Scan this START QR to reveal your first location.</p>
      ${qrMarkup("startqr")}
      <p class="note">Let the Christmas mystery begin! 🎄</p>`;
    drawQR("startqr", 1);
    return;
  }

  // Scanning START reveals R08 and its idiom challenge.
  if (stage === 1) {
    showChallenge(0);
    return;
  }

  // Scanning the SECOND QR reveals R10 and its manager-car-related idiom.
  if (stage === 2) {
    showChallenge(1);
    return;
  }

  // Scanning the THIRD QR reveals the gift location.
  content.innerHTML = `
    <div class="final">
      <div style="font-size:45px">🎄🎁✨</div>
      <h2>MERRY CHRISTMAS!</h2>
      <h2>MISSION ACCOMPLISHED!</h2>
      <div class="destination">
        <small>YOUR FINAL DESTINATION</small>
        <strong>${esc(cfg.locations[2])}</strong>
      </div>
      <p>Your Secret Santa gift is waiting in the Manager's Car. 🎁</p>
      ${cfg.wish.map(line => `<p>${esc(line)}</p>`).join("")}
      <p class="signature">Your Secret Santa 🎅❤️</p>
    </div>`;
})();
