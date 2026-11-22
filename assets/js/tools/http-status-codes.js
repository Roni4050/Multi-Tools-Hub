
      document.addEventListener('DOMContentLoaded', () => {
        const codes = [
          { c: 200, n: "OK", d: "Standard response for successful HTTP requests." },
          { c: 201, n: "Created", d: "Request fulfilled, resulting in the creation of a new resource." },
          { c: 204, n: "No Content", d: "Server successfully processed request but returns no body." },
          { c: 301, n: "Moved Permanently", d: "Resource permanently moved to a new URI." },
          { c: 302, n: "Found (Temporary Redirect)", d: "Resource temporarily resides under a different URI." },
          { c: 304, n: "Not Modified", d: "Cached version is still fresh and valid to use." },
          { c: 400, n: "Bad Request", d: "Server cannot process request due to client error (malformed syntax)." },
          { c: 401, n: "Unauthorized", d: "Authentication is required and has failed or not been provided." },
          { c: 403, n: "Forbidden", d: "Server understands request but refuses to authorize it." },
          { c: 404, n: "Not Found", d: "The requested resource could not be found on the server." },
          { c: 405, n: "Method Not Allowed", d: "Request HTTP method is not supported for requested resource." },
          { c: 409, n: "Conflict", d: "Request conflicts with current state of the server resource." },
          { c: 422, n: "Unprocessable Entity", d: "Syntactically correct request has semantic validation errors." },
          { c: 429, n: "Too Many Requests", d: "Rate limit exceeded; user has sent too many requests." },
          { c: 500, n: "Internal Server Error", d: "Generic server error message when an unexpected condition was encountered." },
          { c: 502, n: "Bad Gateway", d: "Server received an invalid response from upstream server." },
          { c: 503, n: "Service Unavailable", d: "Server is temporarily unable to handle request due to maintenance or overload." },
          { c: 504, n: "Gateway Timeout", d: "Gateway did not receive timely response from upstream server." }
        ];

        const search = document.getElementById('status-search');
        const filter = document.getElementById('status-filter');
        const list = document.getElementById('status-list');

        function render() {
          const q = search.value.toLowerCase();
          const f = filter.value;
          const filtered = codes.filter(item => {
            if (f !== 'all' && !String(item.c).startsWith(f)) return false;
            if (q && !String(item.c).includes(q) && !item.n.toLowerCase().includes(q) && !item.d.toLowerCase().includes(q)) return false;
            return true;
          });

          if (filtered.length === 0) {
            list.innerHTML = '<div class="p-4 text-center text-slate-400 text-sm">No matching HTTP status codes.</div>';
            return;
          }

          list.innerHTML = filtered.map(item => {
            let badge = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
            if (item.c >= 300) badge = 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300';
            if (item.c >= 400) badge = 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
            if (item.c >= 500) badge = 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';
            return '<div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3">' +
              '<span class="px-2.5 py-1 rounded-lg text-xs font-bold ' + badge + '">' + item.c + '</span>' +
              '<div><div class="text-sm font-bold text-slate-900 dark:text-white">' + item.n + '</div>' +
              '<div class="text-xs text-slate-500 mt-0.5">' + item.d + '</div></div>' +
              '</div>';
          }).join('');
        }

        search.addEventListener('input', render);
        filter.addEventListener('change', render);
        render();
      });
    