
      document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('btn-download-resume-pdf').addEventListener('click', async () => {
          try {
            const name = document.getElementById('cv-name').value.trim() || 'Job Applicant';
            const title = document.getElementById('cv-title').value.trim();
            const contact = document.getElementById('cv-contact').value.trim();
            const loc = document.getElementById('cv-location').value.trim();
            const summary = document.getElementById('cv-summary').value.trim();
            const exp = document.getElementById('cv-experience').value.trim();
            const edu = document.getElementById('cv-edu').value.trim();
            const skills = document.getElementById('cv-skills').value.trim();

            const doc = await PDFLib.PDFDocument.create();
            const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const fontRegular = await doc.embedFont(PDFLib.StandardFonts.Helvetica);

            const page = doc.addPage([595.28, 841.89]); // A4
            const { width, height } = page.getSize();
            let y = height - 50;

            // Header Name
            page.drawText(name, { x: 50, y: y, size: 22, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.2) });
            y -= 20;

            page.drawText(title, { x: 50, y: y, size: 12, font: fontBold, color: PDFLib.rgb(0.3, 0.3, 0.7) });
            y -= 16;

            page.drawText(contact + ' | ' + loc, { x: 50, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.4, 0.4, 0.4) });
            y -= 25;

            page.drawLine({ start: { x: 50, y: y }, end: { x: width - 50, y: y }, thickness: 1, color: PDFLib.rgb(0.85, 0.85, 0.9) });
            y -= 25;

            // Summary
            page.drawText('PROFESSIONAL SUMMARY', { x: 50, y: y, size: 11, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 16;

            const sumLines = summary.match(/.{1,85}(\s|$)/g) || [summary];
            sumLines.forEach(l => {
              page.drawText(l.trim(), { x: 50, y: y, size: 9.5, font: fontRegular, color: PDFLib.rgb(0.25, 0.25, 0.25) });
              y -= 14;
            });
            y -= 15;

            // Experience
            page.drawText('WORK EXPERIENCE', { x: 50, y: y, size: 11, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 16;

            exp.split('\n').forEach(line => {
              if (line.includes('|')) {
                page.drawText(line, { x: 50, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.15, 0.15, 0.25) });
                y -= 14;
              } else if (line.trim().startsWith('-')) {
                page.drawText('• ' + line.replace(/^-\s*/, ''), { x: 60, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.25, 0.25, 0.25) });
                y -= 13;
              } else if (line.trim().length > 0) {
                page.drawText(line, { x: 50, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3) });
                y -= 13;
              } else {
                y -= 6;
              }
            });
            y -= 15;

            // Education
            page.drawText('EDUCATION', { x: 50, y: y, size: 11, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 16;
            page.drawText(edu, { x: 50, y: y, size: 9.5, font: fontRegular, color: PDFLib.rgb(0.25, 0.25, 0.25) });
            y -= 25;

            // Skills
            page.drawText('SKILLS & TECHNOLOGIES', { x: 50, y: y, size: 11, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 16;
            page.drawText(skills, { x: 50, y: y, size: 9.5, font: fontRegular, color: PDFLib.rgb(0.25, 0.25, 0.25) });

            const pdfBytes = await doc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = name.replace(/\s+/g, '_') + '_Resume.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Resume PDF generated successfully!', 'success');
          } catch (e) {
            window.showToast('Error generating resume: ' + e.message, 'error');
          }
        });
      });
    