(() => {
  "use strict";

  /* ---------- Altitude gauge ---------- */
  const MIN_ALT = 5000;
  const MAX_ALT = 8849;

  const climb = document.getElementById("climb");
  const gauge = document.getElementById("gauge");
  const readout = document.getElementById("gaugeAlt");
  const marker = document.getElementById("gaugeMarker");
  const stations = Array.from(document.querySelectorAll(".station"));

  const formatAlt = (n) => Math.round(n).toLocaleString("en-US");

  function altitudeAt(line) {
    const points = stations.map((el) => {
      const r = el.getBoundingClientRect();
      return { y: r.top + r.height / 2, alt: Number(el.dataset.alt) };
    });

    if (line <= points[0].y) return points[0].alt;
    const last = points[points.length - 1];
    if (line >= last.y) return last.alt;

    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      if (line >= a.y && line <= b.y) {
        const t = (line - a.y) / (b.y - a.y);
        return a.alt + t * (b.alt - a.alt);
      }
    }
    return last.alt;
  }

  function updateGauge() {
    const vh = window.innerHeight;
    const rect = climb.getBoundingClientRect();
    const inView = rect.top < vh * 0.5 && rect.bottom > vh * 0.5;
    gauge.classList.toggle("is-visible", inView);
    if (!inView) return;

    const alt = altitudeAt(vh * 0.5);
    const p = Math.min(1, Math.max(0, (alt - MIN_ALT) / (MAX_ALT - MIN_ALT)));
    marker.style.setProperty("--p", p.toFixed(4));
    readout.textContent = formatAlt(alt);
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateGauge();
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateGauge();

  /* ---------- True or false quiz ---------- */
  const items = Array.from(document.querySelectorAll(".quiz__item"));
  const scoreEl = document.getElementById("quizScore");
  let answered = 0;
  let correct = 0;

  items.forEach((item) => {
    const answer = item.dataset.answer;
    const buttons = Array.from(item.querySelectorAll("button"));
    const reveal = item.querySelector(".quiz__reveal");
    const verdict = reveal.querySelector("strong");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const guess = btn.dataset.guess;
        const isRight = guess === answer;

        buttons.forEach((b) => {
          b.disabled = true;
          if (b.dataset.guess === answer) b.classList.add("is-correct");
        });
        if (!isRight) btn.classList.add("is-wrong");

        verdict.textContent = isRight
          ? "Correct."
          : "Not quite. The answer is " + answer + ".";
        reveal.hidden = false;

        answered += 1;
        if (isRight) correct += 1;

        if (answered === items.length) {
          scoreEl.textContent =
            "You got " + correct + " of " + items.length + " right.";
        }
      });
    });
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
