
      const searchIn = document.getElementById('http-search');
      const tbody = document.getElementById('http-tbody');

      const statuses = [
        { code: 200, phrase: 'OK', cat: '2xx Success', desc: 'Standard successful HTTP request.' },
        { code: 201, phrase: 'Created', cat: '2xx Success', desc: 'New resource successfully created (POST/PUT).' },
        { code: 204, phrase: 'No Content', cat: '2xx Success', desc: 'Success with empty payload body (common in DELETE/OPTIONS).' },
        { code: 301, phrase: 'Moved Permanently', cat: '3xx Redirection', desc: 'Permanent URL redirection; cached by search engines.' },
        { code: 302, phrase: 'Found (Temporary)', cat: '3xx Redirection', desc: 'Temporary redirect; search engines do not transfer link equity.' },
        { code: 304, phrase: 'Not Modified', cat: '3xx Redirection', desc: 'Client cache is still valid based on ETag / If-Modified-Since.' },
        { code: 400, phrase: 'Bad Request', cat: '4xx Client Error', desc: 'Malformed syntax, invalid JSON payload, or missing query params.' },
        { code: 401, phrase: 'Unauthorized', cat: '4xx Client Error', desc: 'Missing or expired authentication token / credentials.' },
        { code: 403, phrase: 'Forbidden', cat: '4xx Client Error', desc: 'Authenticated, but user lacks role/permissions to access resource.' },
        { code: 404, phrase: 'Not Found', cat: '4xx Client Error', desc: 'Requested URL route or resource does not exist on server.' },
        { code: 429, phrase: 'Too Many Requests', cat: '4xx Client Error', desc: 'Rate limit exceeded; back off and retry later.' },
        { code: 500, phrase: 'Internal Server Error', cat: '5xx Server Error', desc: 'Unhandled backend exception or application crash.' },
        { code: 502, phrase: 'Bad Gateway', cat: '5xx Server Error', desc: 'Proxy/load balancer received an invalid response from upstream.' },
        { code: 503, phrase: 'Service Unavailable', cat: '5xx Server Error', desc: 'Server overloaded or down for maintenance.' }
      ];

      function render(filter = '') {
        const q = filter.toLowerCase().trim();
        const matches = statuses.filter(s => 
          s.code.toString().includes(q) ||
          s.phrase.toLowerCase().includes(q) ||
          s.cat.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q)
        );

        let html = '';
        matches.forEach(s => {
          const colorClass = s.code >= 500 ? 'text-rose-600 font-bold' : s.code >= 400 ? 'text-amber-600 font-bold' : s.code >= 300 ? 'text-indigo-600 font-bold' : 'text-emerald-600 font-bold';
          html += `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <td class="p-3 ${colorClass}">${s.code}</td>
            <td class="p-3 font-sans font-bold text-slate-800 dark:text-slate-200">${s.phrase}</td>
            <td class="p-3 text-slate-500">${s.cat}</td>
            <td class="p-3 font-sans text-slate-600 dark:text-slate-400">${s.desc}</td>
          </tr>`;
        });
        tbody.innerHTML = html;
      }

      searchIn.addEventListener('input', () => render(searchIn.value));
      render();
    