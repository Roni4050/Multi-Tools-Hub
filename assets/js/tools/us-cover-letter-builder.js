
      const nameIn = document.getElementById('cl-name');
      const titleIn = document.getElementById('cl-title');
      const compIn = document.getElementById('cl-company');
      const manIn = document.getElementById('cl-manager');
      const metIn = document.getElementById('cl-metric');
      const preview = document.getElementById('cl-output-preview');
      const copyBtn = document.getElementById('btn-copy-cl');

      function update() {
        const name = nameIn.value || 'Applicant';
        const role = titleIn.value || 'Candidate';
        const comp = compIn.value || 'Your Organization';
        const mgr = manIn.value || 'Hiring Team';
        const metric = metIn.value || 'consistently exceeded quarterly performance targets';

        const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        const letter = `${name}\n${today}\n\nDear ${mgr} at ${comp},\n\nI am writing to express my strong interest in the ${role} position at ${comp}. With a proven track record of shipping high-impact software solutions and engineering scalable applications, I am eager to contribute to your team's ongoing innovation.\n\nIn my previous role, I ${metric}. I specialize in architecting resilient systems, collaborating cross-functionally across engineering and design, and driving projects from concept to production on schedule.\n\nI am particularly drawn to ${comp} because of your commitment to excellence and technical forward-thinking. I welcome the opportunity to discuss how my skill set and experience align with your upcoming roadmap.\n\nThank you for your time and consideration.\n\nSincerely,\n${name}`;

        preview.value = letter;
      }

      [nameIn, titleIn, compIn, manIn, metIn].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(preview.value);
        window.showToast?.('Cover letter copied to clipboard!', 'success');
      });

      update();
    