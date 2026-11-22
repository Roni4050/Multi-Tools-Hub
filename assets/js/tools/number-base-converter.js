
      document.addEventListener('DOMContentLoaded', () => {
        const decIn = document.getElementById('nb-dec');
        const binIn = document.getElementById('nb-bin');
        const hexIn = document.getElementById('nb-hex');
        const octIn = document.getElementById('nb-oct');

        function updateFromDec() {
          const val = parseInt(decIn.value, 10);
          if (isNaN(val)) return;
          binIn.value = val.toString(2);
          hexIn.value = val.toString(16).toUpperCase();
          octIn.value = val.toString(8);
        }

        function updateFromBin() {
          const val = parseInt(binIn.value, 2);
          if (isNaN(val)) return;
          decIn.value = val.toString(10);
          hexIn.value = val.toString(16).toUpperCase();
          octIn.value = val.toString(8);
        }

        function updateFromHex() {
          const val = parseInt(hexIn.value, 16);
          if (isNaN(val)) return;
          decIn.value = val.toString(10);
          binIn.value = val.toString(2);
          octIn.value = val.toString(8);
        }

        function updateFromOct() {
          const val = parseInt(octIn.value, 8);
          if (isNaN(val)) return;
          decIn.value = val.toString(10);
          binIn.value = val.toString(2);
          hexIn.value = val.toString(16).toUpperCase();
        }

        decIn.addEventListener('input', updateFromDec);
        binIn.addEventListener('input', updateFromBin);
        hexIn.addEventListener('input', updateFromHex);
        octIn.addEventListener('input', updateFromOct);
      });
    