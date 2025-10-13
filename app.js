// control bgm
const bgm = document.getElementById('bgm');
const muteBtn = document.getElementById('muteBtn');

muteBtn?.addEventListener('click', () => {
  bgm.muted = !bgm.muted;
  muteBtn.textContent = bgm.muted ? 'Unmute Music' : 'Mute Music';
});

// tunjuk mesej betul atau salah
function feedback(id, ok, showMsg = true) {
  const el = document.getElementById('F' + id);
  if (!el) return;

  if (showMsg) {
    el.textContent = ok
      ? '🎉 Congratulations'
      : '❌ Try again — correct answer highlighted';
    el.className = 'feedback ' + (ok ? 'ok' : 'bad');
  } else {
    el.textContent = '';
    el.className = 'feedback';
  }
}

function getLabelFromInput(input) {
  return input?.closest('label');
}

// buang warna hijau/merah sebelum semak semula
function clearHighlights(name) {
  document.querySelectorAll(`input[name="${name}"]`).forEach(inp => {
    const lbl = getLabelFromInput(inp);
    if (lbl) lbl.classList.remove('is-correct', 'is-wrong');
  });
}

// tambah warna hijau kalau jawapan betul
function markCorrect(name) {
  const correct = document.querySelector(`input[name="${name}"][value="true"]`);
  const lbl = getLabelFromInput(correct);
  if (lbl) lbl.classList.add('is-correct');
}

// tambah warna merah kalau jawapan salah
function markWrong(input) {
  const lbl = getLabelFromInput(input);
  if (lbl) lbl.classList.add('is-wrong');
}

// kunci semua pilihan selepas tekan check answer
function disableAll(disabled) {
  document
    .querySelectorAll('fieldset.qblock input[type="radio"]')
    .forEach(r => (r.disabled = disabled));
}

// untuk reset semua jawapan bila tekan take quiz again
function resetAll() {
  document.querySelectorAll('fieldset.qblock').forEach((fs, idx) => {
    const qname = fs.querySelector('input[type="radio"]')?.name;
    if (!qname) return;

    clearHighlights(qname);

    fs.querySelectorAll('input[type="radio"]').forEach(r => {
      r.checked = false;
      r.disabled = false;
    });

    const id = idx + 1;
    feedback(id, true, false);
  });
}

// semak semua jawapan dan kira markah
function checkAll() {
  let score = 0;

  for (let i = 1; i <= 6; i++) {
    const chosen = document.querySelector(`input[name="Q${i}"]:checked`);
    const correct = document.querySelector(
      `input[name="Q${i}"][value="true"]`
    );

    clearHighlights(`Q${i}`);

    if (chosen && chosen.value === 'true') {
      score++;
      feedback(i, true);
      getLabelFromInput(correct)?.classList.add('is-correct');
    } else {
      feedback(i, false);
      getLabelFromInput(correct)?.classList.add('is-correct');
      if (chosen) markWrong(chosen);
    }
  }

  disableAll(true);
  alert(`Your score: ${score}/6`);
}

document.getElementById('checkAll')?.addEventListener('click', checkAll);
document.getElementById('resetAll')?.addEventListener('click', resetAll);

function CheckAnswer() {
  checkAll();
}

function TakeQuizAgain() {
  resetAll();
}
