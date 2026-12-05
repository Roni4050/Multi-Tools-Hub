
      const schemaIn = document.getElementById('jsv-schema');
      const dataIn = document.getElementById('jsv-data');
      const sampleBtn = document.getElementById('btn-jsv-sample');
      const genBtn = document.getElementById('btn-jsv-gen');
      const statusBadge = document.getElementById('jsv-status-badge');
      const errorsList = document.getElementById('jsv-errors-list');

      const sampleSchema = {
        type: "object",
        properties: {
          id: { type: "integer" },
          name: { type: "string" },
          email: { type: "string" },
          active: { type: "boolean" },
          tags: { type: "array", items: { type: "string" } }
        },
        required: ["id", "name", "email"]
      };

      const sampleData = {
        id: 101,
        name: "Jane Doe",
        email: "jane.doe@example.com",
        active: true,
        tags: ["admin", "developer"]
      };

      function validate() {
        let sObj, dObj;
        try {
          sObj = JSON.parse(schemaIn.value);
        } catch (e) {
          statusBadge.textContent = (window.MTH_T?window.MTH_T("Schema Syntax Error"):'Schema Syntax Error');
          statusBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
          errorsList.innerHTML = `<span class="text-rose-500">Schema JSON is invalid: ${e.message}</span>`;
          return;
        }

        try {
          dObj = JSON.parse(dataIn.value);
        } catch (e) {
          statusBadge.textContent = (window.MTH_T?window.MTH_T("Data Syntax Error"):'Data Syntax Error');
          statusBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
          errorsList.innerHTML = `<span class="text-rose-500">Payload JSON is invalid: ${e.message}</span>`;
          return;
        }

        const errors = [];

        // Check required fields
        if (sObj.required && Array.isArray(sObj.required)) {
          sObj.required.forEach(field => {
            if (dObj[field] === undefined) {
              errors.push(`Missing required property: "${field}"`);
            }
          });
        }

        // Check types
        if (sObj.properties && typeof dObj === 'object' && dObj !== null) {
          for (const key in sObj.properties) {
            if (dObj[key] !== undefined) {
              const expectedType = sObj.properties[key].type;
              const val = dObj[key];
              if (expectedType === 'integer' && (!Number.isInteger(val))) {
                errors.push(`Property "${key}" expected integer, got ${typeof val}`);
              } else if (expectedType === 'array' && !Array.isArray(val)) {
                errors.push(`Property "${key}" expected array, got ${typeof val}`);
              } else if (expectedType && expectedType !== 'integer' && expectedType !== 'array' && typeof val !== expectedType) {
                errors.push(`Property "${key}" expected ${expectedType}, got ${typeof val}`);
              }
            }
          }
        }

        if (errors.length === 0) {
          statusBadge.textContent = (window.MTH_T?window.MTH_T("Valid"):'Valid');
          statusBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300';
          errorsList.innerHTML = '<span class="text-emerald-600 dark:text-emerald-400">✓ JSON data strictly satisfies all schema rules!</span>';
        } else {
          statusBadge.textContent = `${errors.length} Schema Error(s)`;
          statusBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300';
          errorsList.innerHTML = errors.map(err => `<div class="text-rose-600 dark:text-rose-400">✕ ${err}</div>`).join('');
        }
      }

      sampleBtn.addEventListener('click', () => {
        schemaIn.value = JSON.stringify(sampleSchema, null, 2);
        dataIn.value = JSON.stringify(sampleData, null, 2);
        validate();
      });

      genBtn.addEventListener('click', () => {
        try {
          const s = JSON.parse(schemaIn.value);
          const generated = {};
          if (s.properties) {
            for (const k in s.properties) {
              const t = s.properties[k].type;
              if (t === 'string') generated[k] = k + '_sample_val';
              else if (t === 'integer' || t === 'number') generated[k] = 42;
              else if (t === 'boolean') generated[k] = true;
              else if (t === 'array') generated[k] = ['item_1', 'item_2'];
              else generated[k] = {};
            }
          }
          dataIn.value = JSON.stringify(generated, null, 2);
          validate();
        } catch (e) {}
      });

      schemaIn.addEventListener('input', validate);
      dataIn.addEventListener('input', validate);

      sampleBtn.click();
    