
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('font-input');
        const container = document.getElementById('font-results');

        const mapBold = '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵';
        const mapItalic = '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻0123456789';
        const mapDouble = '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡';
        const mapScript = '𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝒥𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏0123456789';
        const mapGothic = '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷0123456789';
        const mapCircled = 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ⓪①②③④⑤⑥⑦⑧⑨';

        const standard = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        function transform(str, targetMap) {
          const mapArr = Array.from(targetMap);
          return Array.from(str).map(ch => {
            const idx = standard.indexOf(ch);
            return idx !== -1 ? mapArr[idx] : ch;
          }).join('');
        }

        function renderFonts() {
          const val = input.value || 'MultiTools Hub';
          const styles = [
            { name: 'Bold Sans', res: transform(val, mapBold) },
            { name: 'Italic Sans', res: transform(val, mapItalic) },
            { name: 'Double-Struck (Math Outline)', res: transform(val, mapDouble) },
            { name: 'Cursive Script', res: transform(val, mapScript) },
            { name: 'Gothic / Fraktur', res: transform(val, mapGothic) },
            { name: 'Circled Letters', res: transform(val, mapCircled) }
          ];

          container.innerHTML = '';
          styles.forEach(item => {
            const row = document.createElement('div');
            row.className = 'p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex items-center justify-between gap-3';
            row.innerHTML = `
              <div class="min-w-0 flex-1">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">${item.name}</span>
                <span class="text-base text-slate-900 dark:text-white font-medium truncate block">${item.res}</span>
              </div>
              <button type="button" class="btn-copy-font px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-semibold text-xs hover:bg-indigo-100 flex-shrink-0">
                Copy
              </button>
            `;
            row.querySelector('.btn-copy-font').addEventListener('click', () => {
              window.copyToClipboard(item.res, 'Copied ' + item.name + ' to clipboard!');
            });
            container.appendChild(row);
          });
        }

        input.addEventListener('input', renderFonts);
        renderFonts();
      });
    