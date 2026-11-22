
      const runBtn = document.getElementById('btn-run-bench');
      const timeEl = document.getElementById('stat-bench-time');
      const rateEl = document.getElementById('stat-bench-rate');
      const readEl = document.getElementById('stat-bench-read');

      runBtn.addEventListener('click', () => {
        const ITERATIONS = 500;
        const testPayload = JSON.stringify({ id: 1042, active: true, name: "Benchmark Record Item" });

        // Benchmark Write
        const startWrite = performance.now();
        for (let i = 0; i < ITERATIONS; i++) {
          localStorage.setItem('__mth_bench_' + i, testPayload);
        }
        const writeDuration = performance.now() - startWrite;

        // Benchmark Read
        const startRead = performance.now();
        for (let i = 0; i < ITERATIONS; i++) {
          localStorage.getItem('__mth_bench_' + i);
        }
        const readDuration = performance.now() - startRead;

        // Clean up
        for (let i = 0; i < ITERATIONS; i++) {
          localStorage.removeItem('__mth_bench_' + i);
        }

        const opsSec = Math.round((ITERATIONS / (writeDuration / 1000)));

        timeEl.textContent = writeDuration.toFixed(1) + ' ms';
        rateEl.textContent = opsSec.toLocaleString() + ' ops/sec';
        readEl.textContent = readDuration.toFixed(1) + ' ms';

        window.showToast?.('Storage benchmark complete!', 'success');
      });
    