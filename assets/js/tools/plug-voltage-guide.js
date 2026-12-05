
      const cIn = document.getElementById('plug-country');
      const resTypes = document.getElementById('res-plug-types');
      const resDesc = document.getElementById('res-plug-desc');
      const resVolts = document.getElementById('res-plug-volts');
      const resHz = document.getElementById('res-plug-hz');
      const resConv = document.getElementById('res-plug-conv');

      const data = {
        UK: { types: 'Type G', desc: '3-prong rectangular British pin', volts: '230 V', hz: '50 Hz' },
        EU: { types: 'Type C & Type E/F', desc: 'Standard 2-prong Europlug / Schuko', volts: '230 V', hz: '50 Hz' },
        USA: { types: 'Type A & Type B', desc: '2 or 3-prong flat blade plug', volts: '120 V', hz: '60 Hz' },
        JP: { types: 'Type A', desc: '2-prong flat ungrounded pins', volts: '100 V', hz: '50/60 Hz' },
        AU: { types: 'Type I', desc: '2 or 3-prong angled flat blades', volts: '230 V', hz: '50 Hz' },
        IN: { types: 'Type C, D & M', desc: 'Round 3-prong triangle pins', volts: '230 V', hz: '50 Hz' },
        CH: { types: 'Type J', desc: 'Hexagonal 3-prong Swiss plug', volts: '230 V', hz: '50 Hz' }
      };

      function update() {
        const item = data[cIn.value];
        resTypes.textContent = item.types;
        resDesc.textContent = item.desc;
        resVolts.textContent = item.volts;
        resHz.textContent = item.hz;
        resConv.textContent = (window.MTH_T?window.MTH_T("Laptops and phones are dual 100-240V; simple pin adapter needed."):'Laptops and phones are dual 100-240V; simple pin adapter needed.');
      }

      cIn.addEventListener('change', update);
      update();
    