
      document.addEventListener('DOMContentLoaded', () => {
        const txtIn = document.getElementById('morse-txt');
        const codeIn = document.getElementById('morse-code');
        const btnEnc = document.getElementById('btn-morse-enc');
        const btnDec = document.getElementById('btn-morse-dec');
        const btnPlay = document.getElementById('btn-morse-play');

        const morseMap = {
          'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
          'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
          'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
          'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
          'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
          '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
          '8': '---..', '9': '----.', ' ': '/'
        };

        const revMorse = {};
        Object.keys(morseMap).forEach(k => revMorse[morseMap[k]] = k);

        function encode() {
          const str = txtIn.value.toUpperCase();
          const res = [];
          for (let c of str) {
            res.push(morseMap[c] || '');
          }
          codeIn.value = res.join(' ').replace(/\s+/g, ' ').trim();
        }

        function decode() {
          const code = codeIn.value.trim().split(' ');
          let res = '';
          code.forEach(item => {
            if (item === '/') res += ' ';
            else res += (revMorse[item] || '');
          });
          txtIn.value = res;
        }

        btnEnc.addEventListener('click', encode);
        btnDec.addEventListener('click', decode);

        btnPlay.addEventListener('click', () => {
          const code = codeIn.value;
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          let time = ctx.currentTime;
          const dot = 0.08;

          for (let ch of code) {
            if (ch === '.' || ch === '-') {
              const dur = ch === '.' ? dot : dot * 3;
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.frequency.value = 600;
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(time);
              osc.stop(time + dur);
              time += dur + dot;
            } else if (ch === ' ') {
              time += dot * 2;
            } else if (ch === '/') {
              time += dot * 4;
            }
          }
        });

        encode();
      });
    