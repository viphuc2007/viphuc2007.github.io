const scenes = {
  drums: 'In 2A, a boy is drumming on a stack of textbooks. His little sister holds the top book still.',
  keys: 'The woman in 2B plays four chords on a keyboard. She leaves a little space after each one, like she’s waiting for an answer.',
  bass: 'In 2C, a man plugs in his bass. My empty water bottle starts to dance across the floor.',
  together: 'I tap the rhythm back. For a second, the building goes quiet. Then all three neighbors come in together. Someone slips a note under my door. “Practice tomorrow? Bring your box.”'
};
const heard = new Set();
const audio = document.querySelector('audio');
const end = document.querySelector('#end');
const buttons = document.querySelectorAll('[data-song]');
function listen(song) {
  const finale = song === 'together';
  if (!finale) heard.add(song);
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset.song === song);
  }
  document.querySelector('#count').textContent = finale ? '11:59 PM / OUR FIRST SONG' : heard.size + ' OF 3 WINDOWS';
  document.querySelector('#line').textContent = scenes[song];
  end.hidden = heard.size < 3;
  end.textContent = finale ? 'Replay the song' : 'Knock back on the wall →';
  document.querySelector('#error').textContent = '';
  audio.src = song + '.mp3';
  audio.play().catch(e => {
    if (e.name !== 'AbortError') document.querySelector('#error').textContent = 'Press play to listen. Keep the MP3 files beside index.html.';
  });
}
buttons.forEach(button => button.onclick = () => listen(button.dataset.song));
end.onclick = () => listen('together');
audio.src = 'drums.mp3';
