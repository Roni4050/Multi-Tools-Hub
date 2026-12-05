
      const ipIn = document.getElementById('cidr-ip');
      const prefIn = document.getElementById('cidr-prefix');

      const resRange = document.getElementById('res-cidr-range');
      const resHosts = document.getElementById('res-cidr-hosts');
      const resNet = document.getElementById('res-cidr-net');
      const resBcast = document.getElementById('res-cidr-bcast');
      const resMask = document.getElementById('res-cidr-mask');

      function ipToLong(ip) {
        return ip.split('.').reduce((acc, oct) => (acc << 8) + parseInt(oct, 10), 0) >>> 0;
      }

      function longToIp(long) {
        return [(long >>> 24) & 255, (long >>> 16) & 255, (long >>> 8) & 255, long & 255].join('.');
      }

      function update() {
        const ipStr = ipIn.value.trim();
        const prefix = parseInt(prefIn.value, 10);

        if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ipStr)) {
          resRange.textContent = (window.MTH_T?window.MTH_T("Invalid IPv4 Format"):'Invalid IPv4 Format');
          return;
        }

        const ipNum = ipToLong(ipStr);
        const maskNum = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
        const netNum = (ipNum & maskNum) >>> 0;
        const bcastNum = (netNum | (~maskNum >>> 0)) >>> 0;

        const totalIps = Math.pow(2, 32 - prefix);
        const usableHosts = Math.max(0, totalIps - 2);

        const firstUsable = prefix >= 31 ? netNum : netNum + 1;
        const lastUsable = prefix >= 31 ? bcastNum : bcastNum - 1;

        resRange.textContent = `${longToIp(firstUsable)} - ${longToIp(lastUsable)}`;
        resHosts.textContent = `${usableHosts.toLocaleString()} usable host IP addresses`;
        resNet.textContent = longToIp(netNum);
        resBcast.textContent = longToIp(bcastNum);
        resMask.textContent = longToIp(maskNum);
      }

      ipIn.addEventListener('input', update);
      prefIn.addEventListener('change', update);
      update();
    