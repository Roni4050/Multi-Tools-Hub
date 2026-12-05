
      document.addEventListener('DOMContentLoaded', () => {
        const textIn = document.getElementById('rd-text');
        const scoreEl = document.getElementById('rd-score');
        const labelEl = document.getElementById('rd-label');
        const gradeEl = document.getElementById('rd-grade');
        const avgEl = document.getElementById('rd-avg');

        function countSyllables(word) {
          word = word.toLowerCase().replace(/(?:[^laeiouy]|ed|es|e)$/, '');
          word = word.replace(/^y/, '');
          const syl = word.match(/[aeiouy]{1,2}/g);
          return syl ? Math.max(1, syl.length) : 1;
        }

        function calculate() {
          const text = textIn.value.trim();
          if (!text) {
            scoreEl.textContent = '0';
            gradeEl.textContent = (window.MTH_T?window.MTH_T("Grade 0"):'Grade 0');
            avgEl.textContent = (window.MTH_T?window.MTH_T("0 words"):'0 words');
            labelEl.textContent = (window.MTH_T?window.MTH_T("Empty"):'Empty');
            return;
          }

          const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
          const words = text.match(/\b[a-zA-Z]+\b/g) || [];

          if (words.length === 0 || sentences.length === 0) return;

          let syllables = 0;
          words.forEach(w => syllables += countSyllables(w));

          const totalSentences = Math.max(1, sentences.length);
          const totalWords = words.length;

          // Flesch Reading Ease = 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
          const ease = Math.round(206.835 - 1.015 * (totalWords / totalSentences) - 84.6 * (syllables / totalWords));
          const boundedEase = Math.max(0, Math.min(100, ease));

          // Flesch-Kincaid Grade Level = 0.39 * (words/sentences) + 11.8 * (syllables/words) - 15.59
          const grade = Math.round(0.39 * (totalWords / totalSentences) + 11.8 * (syllables / totalWords) - 15.59);

          scoreEl.textContent = boundedEase;
          gradeEl.textContent = (window.MTH_T?window.MTH_T("Grade")+" ":'Grade ') + Math.max(1, grade);
          avgEl.textContent = Math.round(totalWords / totalSentences) + ' words';

          let label = 'Standard';
          if (boundedEase >= 90) label = 'Very Easy (5th Grade)';
          else if (boundedEase >= 80) label = 'Easy (6th Grade)';
          else if (boundedEase >= 70) label = 'Fairly Easy (7th Grade)';
          else if (boundedEase >= 60) label = 'Plain English (8th-9th Grade)';
          else if (boundedEase >= 50) label = 'Fairly Difficult (High School)';
          else if (boundedEase >= 30) label = 'Difficult (College)';
          else label = 'Very Confusing (Graduate)';

          labelEl.textContent = label;
        }

        textIn.addEventListener('input', calculate);
        calculate();
      });
    