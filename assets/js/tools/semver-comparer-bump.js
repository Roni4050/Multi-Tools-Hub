
      const v1In = document.getElementById('semver-v1');
      const v2In = document.getElementById('semver-v2');
      const bMajor = document.getElementById('bump-major');
      const bMinor = document.getElementById('bump-minor');
      const bPatch = document.getElementById('bump-patch');
      const resultBadge = document.getElementById('semver-comparison-badge');
      const detailsEl = document.getElementById('semver-details');

      function parseSemver(v) {
        const clean = v.trim().replace(/^v/, '');
        const match = clean.match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);
        if (!match) return null;
        return {
          major: parseInt(match[1], 10),
          minor: parseInt(match[2], 10),
          patch: parseInt(match[3], 10),
          prerelease: match[4] || null,
          build: match[5] || null
        };
      }

      function compareSemver(a, b) {
        if (a.major !== b.major) return a.major > b.major ? 1 : -1;
        if (a.minor !== b.minor) return a.minor > b.minor ? 1 : -1;
        if (a.patch !== b.patch) return a.patch > b.patch ? 1 : -1;
        if (!a.prerelease && b.prerelease) return 1;
        if (a.prerelease && !b.prerelease) return -1;
        if (a.prerelease && b.prerelease) {
          return a.prerelease.localeCompare(b.prerelease);
        }
        return 0;
      }

      function update() {
        const p1 = parseSemver(v1In.value);
        const p2 = parseSemver(v2In.value);

        if (!p1) {
          bMajor.textContent = (window.MTH_T?window.MTH_T("Invalid"):'Invalid');
          bMinor.textContent = (window.MTH_T?window.MTH_T("Invalid"):'Invalid');
          bPatch.textContent = (window.MTH_T?window.MTH_T("Invalid"):'Invalid');
          resultBadge.textContent = (window.MTH_T?window.MTH_T("vA is invalid SemVer format"):'vA is invalid SemVer format');
          return;
        }

        bMajor.textContent = `${p1.major + 1}.0.0`;
        bMinor.textContent = `${p1.major}.${p1.minor + 1}.0`;
        bPatch.textContent = `${p1.major}.${p1.minor}.${p1.patch + 1}`;

        if (!p2) {
          resultBadge.textContent = (window.MTH_T?window.MTH_T("vB is invalid SemVer format"):'vB is invalid SemVer format');
          return;
        }

        const cmp = compareSemver(p1, p2);
        if (cmp === 0) {
          resultBadge.innerHTML = '<span class="text-indigo-600">vA == vB (Equal Versions)</span>';
          detailsEl.textContent = (window.MTH_T?window.MTH_T("Both versions have identical precedence."):'Both versions have identical precedence.');
        } else if (cmp > 0) {
          resultBadge.innerHTML = '<span class="text-emerald-600">vA &gt; vB (vA is newer)</span>';
          detailsEl.textContent = (window.MTH_T?window.MTH_T("Version A has higher precedence than Version B."):'Version A has higher precedence than Version B.');
        } else {
          resultBadge.innerHTML = '<span class="text-amber-600">vA &lt; vB (vB is newer)</span>';
          detailsEl.textContent = (window.MTH_T?window.MTH_T("Version B has higher precedence than Version A."):'Version B has higher precedence than Version A.');
        }
      }

      [v1In, v2In].forEach(el => el.addEventListener('input', update));

      document.querySelectorAll('.btn-bump').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.dataset.type;
          const p = parseSemver(v1In.value);
          if (!p) return;
          if (type === 'major') v1In.value = `${p.major + 1}.0.0`;
          if (type === 'minor') v1In.value = `${p.major}.${p.minor + 1}.0`;
          if (type === 'patch') v1In.value = `${p.major}.${p.minor}.${p.patch + 1}`;
          update();
        });
      });

      update();
    