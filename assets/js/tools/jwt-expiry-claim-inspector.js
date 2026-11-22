
      const jwtIn = document.getElementById('jwt-raw-input');
      const headOut = document.getElementById('jwt-header-json');
      const payloadOut = document.getElementById('jwt-payload-json');
      const expiryTime = document.getElementById('jwt-expiry-time');
      const badge = document.getElementById('jwt-badge-status');

      function b64Decode(str) {
        str = str.replace(/-/g, '+').replace(/_/g, '/');
        while (str.length % 4) str += '=';
        return decodeURIComponent(atob(str).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
      }

      function update() {
        const token = jwtIn.value.trim().replace(/^Bearer\s+/i, '');
        if (!token) {
          headOut.textContent = '{}';
          payloadOut.textContent = '{}';
          expiryTime.textContent = 'Paste a token above';
          badge.textContent = 'Awaiting Input';
          badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-slate-200 text-slate-700';
          return;
        }

        const parts = token.split('.');
        if (parts.length < 2) {
          expiryTime.textContent = 'Invalid JWT structure (requires 3 dot-separated parts)';
          badge.textContent = 'Invalid Format';
          badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
          return;
        }

        try {
          const header = JSON.parse(b64Decode(parts[0]));
          const payload = JSON.parse(b64Decode(parts[1]));

          headOut.textContent = JSON.stringify(header, null, 2);
          payloadOut.textContent = JSON.stringify(payload, null, 2);

          if (payload.exp) {
            const expDate = new Date(payload.exp * 1000);
            const now = new Date();
            const diffSec = Math.round((expDate - now) / 1000);

            if (diffSec > 0) {
              const diffMin = Math.round(diffSec / 60);
              expiryTime.textContent = `Expires in ${diffMin} minutes (${expDate.toLocaleTimeString()})`;
              badge.textContent = 'Active (Valid)';
              badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300';
            } else {
              expiryTime.textContent = `Expired on ${expDate.toLocaleString()}`;
              badge.textContent = 'Expired Token';
              badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300';
            }
          } else {
            expiryTime.textContent = 'Token does not contain an "exp" timestamp claim';
            badge.textContent = 'No Expiration';
            badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800';
          }
        } catch (err) {
          expiryTime.textContent = 'Failed to decode base64 payload: ' + err.message;
          badge.textContent = 'Decode Error';
          badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
        }
      }

      jwtIn.addEventListener('input', update);

      // Set sample token
      const nowSec = Math.floor(Date.now() / 1000);
      const sampleHead = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" })).replace(/=/g, '');
      const samplePayload = btoa(JSON.stringify({ sub: "usr_1042", name: "David Kim", role: "admin", iat: nowSec, exp: nowSec + 3600 })).replace(/=/g, '');
      jwtIn.value = `${sampleHead}.${samplePayload}.mockSignatureOnly`;
      update();
    