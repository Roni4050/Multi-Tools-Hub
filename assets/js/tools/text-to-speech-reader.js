
      document.addEventListener('DOMContentLoaded', () => {
        const textIn = document.getElementById('tts-text');
        const voiceSel = document.getElementById('tts-voice');
        const rateIn = document.getElementById('tts-rate');
        const rateVal = document.getElementById('tts-rate-val');
        const pitchIn = document.getElementById('tts-pitch');
        const pitchVal = document.getElementById('tts-pitch-val');
        const btnPlay = document.getElementById('btn-tts-play');
        const btnStop = document.getElementById('btn-tts-stop');

        let voices = [];

        function populateVoices() {
          if (!('speechSynthesis' in window)) return;
          voices = window.speechSynthesis.getVoices();
          voiceSel.innerHTML = voices.map((v, i) => '<option value="' + i + '">' + v.name + ' (' + v.lang + ')</option>').join('');
        }

        populateVoices();
        if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = populateVoices;
        }

        rateIn.addEventListener('input', () => rateVal.textContent = rateIn.value);
        pitchIn.addEventListener('input', () => pitchVal.textContent = pitchIn.value);

        btnPlay.addEventListener('click', () => {
          if (!('speechSynthesis' in window)) {
            if (window.showToast) window.showToast('SpeechSynthesis is not supported in this browser.', 'error');
            return;
          }
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(textIn.value);
          const vIdx = parseInt(voiceSel.value);
          if (voices[vIdx]) utter.voice = voices[vIdx];
          utter.rate = parseFloat(rateIn.value);
          utter.pitch = parseFloat(pitchIn.value);
          window.speechSynthesis.speak(utter);
          if (window.showToast) window.showToast('Playing speech...', 'success');
        });

        btnStop.addEventListener('click', () => {
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        });
      });
    