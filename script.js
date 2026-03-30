document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const bootText = document.getElementById("boot-text");
  const toggleScan = document.getElementById("toggle-scan");
  const codeText = document.getElementById("code-text");
  const uptimeEl = document.getElementById("uptime");
  const decryptTimer = document.getElementById("decrypt-timer");

  const bootLines = [
    "> init lock sequence v2.0",
    "> loading ransomware theatrics",
    "> compiling green code stream",
    "> injecting birthday payload",
    "> encrypting wish file: birthday-2026.wish",
    "> handshake: maroua",
    "> scanning for confetti",
    "> syncing bass drop",
    "> randomizing glitch offsets",
    "> calibrating neon grid",
    "> verifying smile protocol",
    "> filling joy buffers",
    "> preparing countdown",
    "> mapping safe-fun mode",
    "> sealing lock screen",
    "> writing access logs",
    "> upgrading cake drivers",
    "> final checks: green mode",
    "> upload complete",
    "> status: ready to decrypt"
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let finished = false;

  const targetMs = 9000;
  const linePause = 60;
  const totalChars = bootLines.reduce((sum, line) => sum + line.length, 0);
  const totalLinePause = linePause * (bootLines.length - 1);
  const charBudget = Math.max(2500, targetMs - totalLinePause);
  const baseDelay = Math.max(14, Math.floor(charBudget / totalChars));
  const jitter = 6;

  const finishBoot = () => {
    if (!body.classList.contains("boot-done")) {
      body.classList.add("boot-done");
    }
  };

  const typeNext = () => {
    if (finished) return;
    const line = bootLines[lineIndex];

    if (charIndex < line.length) {
      bootText.textContent += line.charAt(charIndex);
      charIndex += 1;
      setTimeout(typeNext, baseDelay + Math.random() * jitter);
      return;
    }

    bootText.textContent += "\n";
    lineIndex += 1;
    charIndex = 0;

    if (lineIndex < bootLines.length) {
      setTimeout(typeNext, linePause);
    } else {
      finished = true;
      setTimeout(finishBoot, 400);
    }
  };

  typeNext();
  window.addEventListener("keydown", finishBoot, { once: true });
  window.addEventListener("click", finishBoot, { once: true });

  if (toggleScan) {
    toggleScan.addEventListener("click", () => {
      body.classList.toggle("scan-off");
    });
  }

  const updateUptime = () => {
    if (!uptimeEl) return;
    const diff = Date.now() - startTime;
    const totalSeconds = Math.floor(diff / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0"
    );
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    uptimeEl.textContent = `${hours}:${minutes}:${seconds}`;
  };

  const startTime = Date.now();
  updateUptime();
  setInterval(updateUptime, 1000);

  const formatTime = (totalSeconds) => {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const startDecryptTimer = () => {
    if (!decryptTimer) return;
    const valueEl = decryptTimer.querySelector(".timer-value");
    if (!valueEl) return;

    const raw = Number(decryptTimer.dataset.seconds || "540");
    let remaining = Number.isFinite(raw) && raw > 0 ? raw : 540;
    valueEl.textContent = formatTime(remaining);

    setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      valueEl.textContent = formatTime(remaining);
    }, 1000);
  };

  startDecryptTimer();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const generateCodeLines = (count) => {
    const verbs = [
      "inject",
      "encrypt",
      "scan",
      "sync",
      "compile",
      "stream",
      "lock",
      "trace",
      "decode",
      "verify"
    ];
    const nouns = [
      "payload",
      "wish",
      "packet",
      "grid",
      "vector",
      "signal",
      "module",
      "console",
      "node",
      "vault"
    ];

    const lines = [];
    for (let i = 0; i < count; i += 1) {
      const verb = verbs[Math.floor(Math.random() * verbs.length)];
      const noun = nouns[Math.floor(Math.random() * nouns.length)];
      const hex = Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, "0");
      lines.push(`0x${hex} :: ${verb} ${noun} :: maroua.bday`);
    }
    return lines.join("\n");
  };

  if (codeText) {
    const block = generateCodeLines(320);
    codeText.textContent = `${block}\n${block}`;
  }
});
