
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('jwt-in');
        const hdrOut = document.getElementById('jwt-hdr');
        const pldOut = document.getElementById('jwt-pld');
        const metaBar = document.getElementById('jwt-meta-bar');
        const algEl = document.getElementById('jwt-alg');
        const statusEl = document.getElementById('jwt-status-tag');
        const expEl = document.getElementById('jwt-exp-time');
        const btnRun = document.getElementById('btn-jwt-run');
        const btnSample = document.getElementById('btn-jwt-sample');

        function b64UrlDecode(str) {
          let output = str.replace(/-/g, '+').replace(/_/g, '/');
          switch (output.length % 4) {
            case 0: break;
            case 2: output += '=='; break;
            case 3: output += '='; break;
            default: throw new Error('Illegal base64url string!');
          }
          return decodeURIComponent(escape(window.atob(output)));
        }

        function decode() {
          const raw = input.value.trim();
          if (!raw) return;
          const parts = raw.split('.');
          if (parts.length < 2) {
            if (window.showToast) window.showToast('Invalid JWT: must have header and payload separated by a dot.', 'error');
            return;
          }

          try {
            const header = JSON.parse(b64UrlDecode(parts[0]));
            const payload = JSON.parse(b64UrlDecode(parts[1]));

            hdrOut.value = JSON.stringify(header, null, 2);
            pldOut.value = JSON.stringify(payload, null, 2);

            algEl.textContent = header.alg || 'None';
            if (payload.exp) {
              const expDate = new Date(payload.exp * 1000);
              const isExpired = expDate < new Date();
              expEl.textContent = expDate.toLocaleString();
              statusEl.textContent = isExpired ? 'EXPIRED' : 'ACTIVE';
              statusEl.className = isExpired ? 'px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold' : 'px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold';
            } else {
              expEl.textContent = (window.MTH_T?window.MTH_T("No exp claim"):'No exp claim');
              statusEl.textContent = (window.MTH_T?window.MTH_T("NO EXPIRATION"):'NO EXPIRATION');
              statusEl.className = 'px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-bold';
            }

            metaBar.classList.remove('hidden');
            if (window.showToast) window.showToast('JWT decoded successfully!', 'success');
          } catch (e) {
            if (window.showToast) window.showToast('Failed to parse JWT: ' + e.message, 'error');
          }
        }

        btnRun.addEventListener('click', decode);
        btnSample.addEventListener('click', () => {
          const now = Math.floor(Date.now() / 1000);
          const exp = now + 86400;
          const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" })).replace(/=/g, '');
          const payload = btoa(JSON.stringify({
            sub: "user_74829",
            name: "Devon Clark",
            role: "Developer",
            email: "devon@multitoolshub.com",
            iat: now,
            exp: exp
          })).replace(/=/g, '');
          input.value = header + '.' + payload + '.mockSignatureHashSecret';
          decode();
        });
      });
    