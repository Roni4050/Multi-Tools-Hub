
      const ruleIn = document.getElementById('inco-rule');
      const sellerList = document.getElementById('inco-seller-list');
      const buyerList = document.getElementById('inco-buyer-list');

      const terms = {
        EXW: {
          seller: ['Packaging goods at factory warehouse'],
          buyer: ['Loading onto truck', 'Export customs clearance', 'Main international freight', 'Import customs & duties', 'Final destination delivery']
        },
        FCA: {
          seller: ['Export packaging', 'Export customs clearance', 'Delivery to named carrier'],
          buyer: ['Main international freight', 'Cargo marine insurance', 'Import tariffs & clearance', 'Final delivery to warehouse']
        },
        FOB: {
          seller: ['Warehouse loading', 'Export customs clearance', 'Terminal port handling', 'Loading onto ship vessel'],
          buyer: ['International sea freight', 'Marine insurance', 'Destination port unloading', 'Import customs duties & taxes', 'Inland trucking']
        },
        CIF: {
          seller: ['Export clearance', 'Port terminal handling', 'International ocean freight', 'Basic marine insurance policy'],
          buyer: ['Import customs clearance', 'Import duties, tariffs, and VAT', 'Destination terminal handling', 'Final inland transport']
        },
        DAP: {
          seller: ['Full transit to destination place', 'Export customs & ocean/air freight', 'Unloading risk at destination terminal'],
          buyer: ['Import customs clearance', 'Import duties, tariffs, and local VAT']
        },
        DDP: {
          seller: ['Door-to-door transit', 'Export customs clearance', 'International ocean/air freight', 'Import customs clearance & tariffs', 'Local VAT and delivery to buyer doorstep'],
          buyer: ['Unloading goods at destination warehouse']
        }
      };

      function update() {
        const item = terms[ruleIn.value];
        sellerList.innerHTML = item.seller.map(s => `<li>${s}</li>`).join('');
        buyerList.innerHTML = item.buyer.map(b => `<li>${b}</li>`).join('');
      }

      ruleIn.addEventListener('change', update);
      update();
    