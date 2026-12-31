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
    if (key.includes('grecja') || key.includes('greece') || key.includes('chalkidiki')) return 'GR';
    if (key.includes('holandia') || key.includes('netherlands') || key.includes('amsterdam')) return 'NL';
    if (key.includes('dania') || key.includes('denmark') || key.includes('jutland')) return 'DK';
    if (key.includes('hiszpania') || key.includes('spain') || key.includes('brava')) return 'ES';
    if (key.includes('niemcy') || key.includes('germany') || key.includes('bawaria')) return 'DE';
    if (key.includes('czechy') || key.includes('czech')) return 'CZ';
    if (key.includes('slowacja') || key.includes('slovakia')) return 'SK';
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
    let vignettes = '';
    let fuelTips = '';

    if (c1 === 'IT' && c2 === 'IT') {
      corridorText = `${r1Name} ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ ${r2Name}. Szybki tranzyt po włoskiej sieci autostrad.`;
      vignettes = "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).";
      fuelTips = "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l).";
    } else if ((c1 === 'IT' && c2 === 'FR') || (c1 === 'FR' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ ${r2Name}. Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.`;
      tollEur += 22;
      vignettes = "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).";
      fuelTips = "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę.";
    } else if ((c1 === 'IT' && c2 === 'CH') || (c1 === 'CH' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ ${r2Name}.`;
      vignettes = "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.";
      fuelTips = "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą.";
    } else if ((c1 === 'IT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ ${r2Name}.`;
      vignettes = "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.";
      fuelTips = "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech.";
    } else if ((c1 === 'IT' && c2 === 'HR') || (c1 === 'HR' && c2 === 'IT')) {
      corridorText = `${r1Name} ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ ${r2Name}.`;
      vignettes = "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.";
      fuelTips = "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię.";
    } else if ((c1 === 'HU' && c2 === 'HR') || (c1 === 'HR' && c2 === 'HU')) {
      corridorText = `${r1Name} ➔ węgierska autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez obwodnicę Zagrzebia (A3/A1) ➔ A6 Rijeka ➔ Tunel Učka ➔ A9 ➔ ${r2Name}. Trasa w 100% autostradowa bez wjeżdżania do Słowenii!`;
      vignettes = "Węgry: e-matrica M7 (10-dniowa ok. 6 400 HUF). Chorwacja: opłaty na bramkach autostrad A4/A6 oraz Tunelu Učka/A9 (płatność kartą/gotówką w EUR).";
      fuelTips = "Zatankuj na Węgrzech w miastach wzdłuż M7 (Siófok, Nagykanizsa) lub po stronie chorwackiej na stacjach INA/Petrol w cenach regulowanych.";
    } else if ((c1 === 'HU' && c2 === 'SI') || (c1 === 'SI' && c2 === 'HU')) {
      corridorText = `${r1Name} ➔ węgierska M7/M70 / granica Tornyiszentmiklós-Pince ➔ słoweńska autostrada A5 (Maribor) i A1 (Lublana) ➔ ${r2Name}.`;
      vignettes = "Węgry: e-matrica M7. Słowenia: e-winieta tygodniowa (16 €) na evinjeta.dars.si.";
      fuelTips = "Słowenia oferuje bardzo dobre ceny paliw poza autostradą – zjedź w okolicach Mariboru lub Murskiej Soboty.";
    } else if ((c1 === 'AT' && c2 === 'SI') || (c1 === 'SI' && c2 === 'AT')) {
      corridorText = `${r1Name} ➔ austriacka A2 / A11 ➔ Tunel Karawanki (granica AT/SI) ➔ słoweńska A2 ➔ ${r2Name}.`;
      tollEur = 20;
      vignettes = "Austria: e-winieta 10-dniowa (11,50 €). Słowenia: e-winieta (16 €). Dodatkowo płatny przejazd Tunelem Karawanki (ok. 8,20 €).";
      fuelTips = "Taniej zatankujesz po stronie słoweńskiej przed wjazdem do tunelu lub w Austrii na stacji miejskiej w Villach.";
    } else if ((c1 === 'AT' && c2 === 'IT') || (c1 === 'IT' && c2 === 'AT')) {
      corridorText = `${r1Name} ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ ${r2Name}.`;
      vignettes = "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.";
      fuelTips = "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku.";
  } else if ((c1 === 'SI' && c2 === 'FR') || (c1 === 'FR' && c2 === 'SI')) {
    corridorText = `${r1Name} ➔ Słowenia H4/A1 ➔ Włochy A4 przez Nizinę Padańską ➔ A21/A7 Genua ➔ A10 Riwiera Liguryjska ➔ Ventimiglia ➔ Francja A8 Nicea/Cannes/Fréjus ➔ ${r2Name}.`;
    vignettes = "Słowenia: e-winieta. Włochy: autostrady A4/A10. Francja: opłaty biletowe na A8.";
    fuelTips = "Zatankuj przed granicą w Słowenii (Ajdovščina/Nova Gorica). We Francji zjedź z A8 do stacji marketowych (E.Leclerc / Carrefour).";
  } else if ((c1 === 'HU' && c2 === 'AT') || (c1 === 'AT' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Balaton M7 ➔ droga ekspresowa M8/droga 8 w stronę granicy Rábafüzes/Heiligenkreuz ➔ Austria Fürstenfelder Schnellstraße S7 / A2 Süd Autobahn ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica M7. Austria: e-winieta 10-dniowa (11,50 €).";
    fuelTips = "Paliwo na Węgrzech i w austriackich miasteczkach Karyntii (stacje Hofer / Jet w Villach) jest w bardzo zbliżonych, korzystnych cenach.";
  } else if ((c1 === 'HU' && c2 === 'CH') || (c1 === 'CH' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ Chiasso ➔ Szwajcaria A2 ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica M7. Słowenia: e-winieta (16 €). Włochy: bramki A4 (~30 €). Szwajcaria: winieta 40 CHF.";
    fuelTips = "Zatankuj na Węgrzech lub w Słowenii – unikaj zakupu paliwa na włoskich MOP-ach autostradowych i w Szwajcarii.";
  } else if ((c1 === 'HU' && c2 === 'FR') || (c1 === 'FR' && c2 === 'HU')) {
    corridorText = `${r1Name} ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy A4 ➔ Genua A10 dei Fiori ➔ granica Ventimiglia ➔ Francja A8 la Provençale ➔ ${r2Name}.`;
    vignettes = "Węgry: e-matrica. Słowenia: e-winieta. Włochy: bramki A4/A10. Francja: bramki A8.";
    fuelTips = "Bardzo długa trasa tranzytowa (~1 200 km). Tankuj w Słowenii oraz we Włoszech na stacjach przymarketowych zjeżdżając z A21/A10.";
  } else if ((c1 === 'CH' && c2 === 'FR') || (c1 === 'FR' && c2 === 'CH')) {
    corridorText = `${r1Name} ➔ Szwajcaria A2 ➔ Włochy autostrada A8 / A26 w kierunku Genui ➔ autostrada A10 dei Fiori ➔ Ventimiglia ➔ Francja A8 Nicea / Fréjus ➔ ${r2Name}.`;
    vignettes = "Szwajcaria: roczna winieta A2. Włochy: bramki A26/A10 (~32 €). Francja: bramki péage na A8.";
    fuelTips = "Paliwo najkorzystniej zatankować we Włoszech zjeżdżając z autostrady na stację miejską Self w rejonie Alessandrii.";
  } else if ((c1 === 'CH' && c2 === 'AT') || (c1 === 'AT' && c2 === 'CH')) {
    corridorText = `${r1Name} ➔ Szwajcaria A2 ➔ Włochy A8/A4 (Mediolan ➔ Brescia ➔ Werona ➔ Wenecja) ➔ autostrada A23 Tarvisio ➔ Austria A2 Süd Autobahn (Villach) ➔ ${r2Name}.`;
    vignettes = "Szwajcaria: winieta 40 CHF. Włochy: bramki A4/A23 (~36 €). Austria: e-winieta 10-dniowa (11,50 €).";
    fuelTips = "Zatankuj w Austrii w Villach lub Arnoldstein zjeżdżając 1 km z autostrady A2 (stacje Jet, Hofer Diskont).";
  } else if ((c1 === 'FR' && c2 === 'AT') || (c1 === 'AT' && c2 === 'FR')) {
    corridorText = `${r1Name} ➔ Francja A8 ➔ Ventimiglia ➔ Włochy A10 dei Fiori ➔ A21 Piacenza ➔ Brescia ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 Süd Autobahn ➔ ${r2Name}.`;
    vignettes = "Francja: bramki A8. Włochy: bramki A10/A4/A23 (~62 €). Austria: e-winieta (11,50 €).";
    fuelTips = "Zatankuj w Karyntii w Austrii (Villach/Arnoldstein) tuż przed wjazdem do Włoch – omijaj drogie stacje przy autostradach we Włoszech i Francji.";
  } else if (c1 === 'DE' || c2 === 'DE' || c1 === 'NL' || c2 === 'NL' || c1 === 'DK' || c2 === 'DK') {
    corridorText = `${r1Name} ➔ korytarze autostradowe Europy Północno-Zachodniej (niemieckie Autobahny A1 / A7 / A9 bez opłat dla aut osobowych) ➔ ${r2Name}.`;
    vignettes = "Niemcy/Holandia: bezpłatne autostrady dla aut osobowych. Dania: płatny przejazd mostem Storebælt.";
    fuelTips = "W Niemczech unikaj stacji przy Autobahnach. Tankuj na stacjach 'Autohof' tuż przy zjazdach.";
  } else if (c1 === 'GR' || c2 === 'GR') {
    corridorText = `${r1Name} ➔ korytarz bałkański (Węgry/Serbia/Macedonia lub prom z Ankony/Bari do Igoumenitsy/Patras) ➔ ${r2Name}.`;
    vignettes = "Grecja: bramki autostradowe Egnatia Odos / A1. W przypadku trasy lądowej: winiety/winiety tranzytowe Serbii i Macedonii.";
    fuelTips = "Paliwo w Macedonii Północnej jest najtańsze w regionie – warto zatankować przed wjazdem do Grecji.";
  } else if (c1 === 'ES' || c2 === 'ES') {
    corridorText = `${r1Name} ➔ tranzyt przez południową Francję autostradą A8/A9 ➔ granica La Jonquera ➔ hiszpańska AP-7 ➔ ${r2Name}.`;
    vignettes = "Francja: bramki péage na A8/A9. Hiszpania: większość odcinków AP-7 w Katalonii jest obecnie bezpłatna.";
    fuelTips = "Paliwo w Hiszpanii jest zauważalnie tańsze niż we Francji – zaplanuj tankowanie tuż za granicą w La Jonquera.";
    } else {
      corridorText = `Tranzyt międzynarodowy: ${r1Name} ➔ korytarz autostradowy przez kraje tranzytowe Europy Środkowej ➔ ${r2Name}.`;
      vignettes = "Wymagane winiety autostradowe i bramki zależnie od państw tranzytowych na trasie.";
      fuelTips = "Unikaj stacji autostradowych; wybieraj stacje miejskie i przymarketowe 1-2 km od zjazdu.";
    }

    return {
      name: `Transfer Etap 1 ➔ Etap 2: ${r1Name} ➔ ${r2Name}`,
      distanceKm: dist,
      durationHours: `${hours}h ${mins > 0 ? mins + ' min' : ''}`,
      tollEur: tollEur,
      routeDesc: corridorText,
      vignettes: vignettes,
      fuelTips: fuelTips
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