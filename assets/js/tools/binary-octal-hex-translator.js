
      document.addEventListener('DOMContentLoaded', () => {
        const txtIn = document.getElementById('bin-txt');
        const binOut = document.getElementById('bin-out');
        const hexOut = document.getElementById('hex-out');
        const octOut = document.getElementById('oct-out');

        function convert() {
          const str = txtIn.value;
          const bytes = new TextEncoder().encode(str);

          binOut.value = Array.from(bytes).map(b => b.toString(2).padStart(8, '0')).join(' ');
          hexOut.value = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join(' ');
          octOut.value = Array.from(bytes).map(b => b.toString(8).padStart(3, '0')).join(' ');
        }

        txtIn.addEventListener('input', convert);
        convert();
      });
    