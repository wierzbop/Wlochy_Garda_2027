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
      const dist = haversineDistanceKm(reg1.mapCenter, reg2.mapCenter);
      const hours = Math.floor(dist / 85);
      const mins = Math.round(((dist % 85) / 85) * 60);
      const tollEur = Math.max(10, Math.round(dist * 0.07));
      transferInfo = {
        name: `Transfer Etap 1 ➔ Etap 2: ${reg1.shortName || reg1.name} ➔ ${reg2.shortName || reg2.name}`,
        distanceKm: dist,
        durationHours: `${hours}h ${mins > 0 ? mins + ' min' : ''}`,
        tollEur: tollEur,
        routeDesc: `Płynny transfer z regionu ${reg1.name} do ${reg2.name}. Trasa autostradowa z uwzględnieniem lokalnych winiet i bramek.`
      };
    }

    let returnInfo = null;
    const returnKey = `${s2Key}_to_poland`;
    if (t[returnKey]) {
      returnInfo = t[returnKey];
    } else if (reg2.returnToPoland) {
      returnInfo = reg2.returnToPoland;
    } else {
      const retDist = reg2.distanceOneWay || 1350;
      returnInfo = {
        name: `Powrót do Polski: ${reg2.shortName || reg2.name} ➔ Piastów`,
        distanceKm: retDist,
        durationHours: `ok. ${Math.round(retDist / 90)}h`,
        tollEur: Math.round(retDist * 0.026),
        routeDesc: `Powrót z ${reg2.name} przez autostrady tranzytowe w kierunku granicy w Gorzyczkach i A1/A2 do Piastowa.`
      };
    }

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