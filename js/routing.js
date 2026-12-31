/**
 * js/routing.js
 * Moduł kalkulacji tras, odległości geodezyjnych, opłat drogowych i paliwa.
 */

const TripRouting = (function () {
  function isInsideRegionsFolder() {
    return window.location.pathname.includes('/regions/') ||
           window.location.href.includes('/regions/') ||
           document.body.dataset.inRegions === 'true' ||
           Boolean(document.querySelector('link[href^="../"], script[src^="../"]'));
  }

  function getRegionUrl(targetKey) {
    const inSub = isInsideRegionsFolder();
    const rootFiles = {
      garda: 'garda_kempingi_2027_1.html',
      pisa: 'pisa.html',
      venice: 'venice.html',
      istria: 'istria.html',
      sardinia: 'sardynia.html'
    };
    if (rootFiles[targetKey]) {
      return inSub ? `../${rootFiles[targetKey]}` : rootFiles[targetKey];
    }
    return inSub ? `${targetKey}.html` : `regions/${targetKey}.html`;
  }

  function haversineDistanceKm(coords1, coords2) {
    if (!coords1 || !coords2) return 450;
    const [lat1, lon1] = coords1;
    const [lat2, lon2] = coords2;
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 1.32); // współczynnik krętości dróg autostradowych
  }

  function getRegionCountry(key) {
    if (!key) return 'IT';
    if (key.includes('istria')) return 'HR';
    if (key.includes('bled') || key.includes('slowenia')) return 'SI';
    if (key.includes('balaton')) return 'HU';
    if (key.includes('maggiore') || key.includes('szwajcaria')) return 'CH';
    if (key.includes('lazurowe') || key.includes('francja')) return 'FR';
    if (key.includes('karyntia') || key.includes('austria')) return 'AT';
    return 'IT';
  }

  function generateDynamicCorridorTransfer(reg1, reg2, s1Key, s2Key) {
    const c1 = getRegionCountry(s1Key);
    const c2 = getRegionCountry(s2Key);
    const r1Name = reg1.shortName || reg1.name || s1Key;
    const r2Name = reg2.shortName || reg2.name || s2Key;
    const dist = haversineDistanceKm(reg1.mapCenter, reg2.mapCenter);
    const hours = Math.floor(dist / 82);
    const mins = Math.round(((dist % 82) / 82) * 60);

    let tollEur = Math.max(15, Math.round(dist * 0.078));
    let corridorText = '';
    let notes = [];

    if (c1 === 'IT' && c2 === 'IT') {
      corridorText = `${r1Name} ➔ włoskie autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 zależnie od kierunku) ➔ ${r2Name}. Płatność biletowa na bramkach autostradowych.`;
    } else if ((c1 === 'IT' && c2 === 'FR') || (c1 === 'FR' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ przejście graniczne Ventimiglia ➔ autostrada A10 (Włochy) / A8 la Provençale (Francja) ➔ ${r2Name}. Odcinek z wieloma tunelami i wiaduktami wzdłuż Riwiery.`;
      tollEur += 22;
      notes.push('Bramki autostradowe we Francji i Włoszech');
    } else if ((c1 === 'IT' && c2 === 'CH') || (c1 === 'CH' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ granica Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 ➔ ${r2Name}.`;
      notes.push('Szwajcaria: obowiązkowa winieta autostradowa (40 CHF / ~180 zł)');
    } else if ((c1 === 'IT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ przejście Triest / Fernetti ➔ słoweńska autostrada A1/H4 ➔ ${r2Name}.`;
      notes.push('Słowenia: wymagana e-winieta');
    } else if ((c1 === 'IT' && c2 === 'HR') || (c1 === 'HR' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ tranzyt przez Wenecję Euganejską / Triest ➔ krótki tranzyt przez Słowenię ➔ granica Kaštel/Dragonja ➔ chorwacki Ipsilon Istriano (A9) ➔ ${r2Name}.`;
      notes.push('Chorwacja: bramki Bina-Istra + winieta Słowenia');
    } else if ((c1 === 'HU' && c2 === 'HR') || (c1 === 'HR' && c2 === 'HU')) {
      corridorText = `${r1Name} ➔ autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez Zagrzeb ➔ A6 Rijeka ➔ Tunel Učka ➔ ${r2Name}. Płynny tranzyt bez wjazdu do Słowenii!`;
      notes.push('Węgierska e-matrica + chorwackie autostrady A4/A6/A9');
    } else {
      corridorText = `Tranzyt międzynarodowy: ${r1Name} ➔ korytarz autostradowy przez kraje tranzytowe Europy Środkowej ➔ ${r2Name}.`;
    }

    return {
      name: `Transfer Etap 1 ➔ Etap 2: ${r1Name} ➔ ${r2Name}`,
      distanceKm: dist,
      durationHours: `${hours}h ${mins > 0 ? mins + ' min' : ''}`,
      tollEur: tollEur,
      routeDesc: `${corridorText}${notes.length ? ' Wskazówki: ' + notes.join(' · ') : ''}`
    };
  }

  function getReturnRouteInfo(reg2, s2Key) {
    const t = (typeof REGIONS_DATA !== 'undefined' && REGIONS_DATA.transfers) || {};
    const returnKey = `${s2Key}_to_poland`;
    const altKey = `${s2Key.replace(/-/g, '_')}_to_poland`;

    if (t[returnKey]) return t[returnKey];
    if (t[altKey]) return t[altKey];
    if (reg2.returnToPoland) return reg2.returnToPoland;

    const r2Name = reg2.shortName || reg2.name || s2Key;
    const retDist = reg2.distanceOneWay || 1350;
    const hours = Math.round(retDist / 88);
    const c2 = getRegionCountry(s2Key);
    let desc = `Powrót z ${reg2.name} optymalnym korytarzem autostradowym w kierunku granicy w Gorzyczkach / Cieszynie i dalej A1/A2 do węzła w Piastowie.`;
    if (c2 === 'IT') desc = `${r2Name} ➔ autostrada A23 Tarvisio ➔ Austria A2 (Wiedeń) ➔ Czechy D1 (Ostrawa) ➔ Polska A1/A2 Piastów.`;
    if (c2 === 'FR') desc = `${r2Name} ➔ A8 Nicea ➔ Genua/Mediolan ➔ Tarvisio ➔ Austria ➔ Czechy ➔ Polska A1/A2.`;

    return {
      name: `Powrót do Polski: ${r2Name} ➔ Piastów`,
      distanceKm: retDist,
      durationHours: `ok. ${hours}h`,
      tollEur: Math.round(retDist * 0.027),
      routeDesc: desc
    };
  }

  function calculateTripRoute(s1Key, s2Key, isMulti, eurPlnRate, fuelConsumption, fuelPricePln) {
    const rate = eurPlnRate || 4.285;
    const cons = fuelConsumption || 7.0;
    const pricePln = fuelPricePln || 6.65;

    const reg1 = (typeof REGIONS_DATA !== 'undefined' && REGIONS_DATA[s1Key]) || (REGIONS_DATA && REGIONS_DATA.garda) || {};
    const distPolandToS1 = reg1.distanceOneWay || 1315;

    if (!isMulti) {
      const roundtripKm = reg1.distanceRoundtrip || distPolandToS1 * 2;
      const fuelCostPln = Math.round((roundtripKm / 100) * cons * pricePln);
      return {
        isMulti: false,
        reg1,
        distPolandToS1,
        distTransfer: 0,
        distReturn: distPolandToS1,
        totalKm: roundtripKm,
        transferInfo: null,
        returnInfo: {
          name: `Powrót: ${reg1.shortName || reg1.name} ➔ Piastów`,
          distanceKm: distPolandToS1,
          durationHours: `ok. ${Math.round(distPolandToS1 / 90)}h`,
          tollEur: Math.round(distPolandToS1 * 0.025),
          routeDesc: `Bezpośrednia trasa powrotna z regionu ${reg1.name} do Piastowa.`
        },
        totalTollsPln: Math.round(distPolandToS1 * 0.25),
        fuelCostPln,
        tollsText: reg1.tollHtml || `Opłaty drogowe i winiety w obie strony: ok. ${Math.round(distPolandToS1 * 0.25)} zł.`
      };
    }

    const reg2 = (typeof REGIONS_DATA !== 'undefined' && REGIONS_DATA[s2Key]) || (REGIONS_DATA && REGIONS_DATA.pisa) || {};
    let transferInfo = null;
    const t = (typeof REGIONS_DATA !== 'undefined' && REGIONS_DATA.transfers) || {};
    const transferKey = `${s1Key}_to_${s2Key}`;

    if (t[transferKey]) {
      transferInfo = t[transferKey];
    } else if (s1Key === 'garda' && reg2.transferFromGarda) {
      transferInfo = reg2.transferFromGarda;
    } else {
      transferInfo = generateDynamicCorridorTransfer(reg1, reg2, s1Key, s2Key);
    }

    const returnInfo = getReturnRouteInfo(reg2, s2Key);

    const totalKm = distPolandToS1 + transferInfo.distanceKm + returnInfo.distanceKm;
    const totalTollsPln = Math.round((28 + (transferInfo.tollEur || 25) + (returnInfo.tollEur || 30)) * rate + 100);
    const fuelCostPln = Math.round((totalKm / 100) * cons * pricePln);

    return {
      isMulti: true,
      reg1,
      reg2,
      distPolandToS1,
      distTransfer: transferInfo.distanceKm,
      distReturn: returnInfo.distanceKm,
      totalKm,
      transferInfo,
      returnInfo,
      totalTollsPln,
      fuelCostPln
    };
  }

  return {
    isInsideRegionsFolder,
    getRegionUrl,
    haversineDistanceKm,
    calculateTripRoute
  };
})();

if (typeof window !== 'undefined') {
  window.TripRouting = TripRouting;
}