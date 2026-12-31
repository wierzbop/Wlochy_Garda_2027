const REGIONS_DATA = {
  transfers: {
    garda_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Piza / Toskania",
      distanceKm: 263,
      durationHours: "3h 12 min",
      tollEur: 21,
      routeDesc: "Garda ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Piza / Toskania. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    garda_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Wenecja",
      distanceKm: 201,
      durationHours: "2h 27 min",
      tollEur: 16,
      routeDesc: "Garda ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Wenecja. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    garda_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Istria (Chorwacja)",
      distanceKm: 312,
      durationHours: "3h 48 min",
      tollEur: 24,
      routeDesc: "Garda ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Istria (Chorwacja).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    garda_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Bled (Słowenia)",
      distanceKm: 376,
      durationHours: "4h 35 min",
      tollEur: 29,
      routeDesc: "Garda ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Bled (Słowenia).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    garda_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Balaton (Węgry)",
      distanceKm: 748,
      durationHours: "9h 7 min",
      tollEur: 58,
      routeDesc: "Garda ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Balaton (Węgry).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "garda_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 215,
      durationHours: "2h 37 min",
      tollEur: 17,
      routeDesc: "Garda ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    garda_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 464,
      durationHours: "5h 40 min",
      tollEur: 58,
      routeDesc: "Garda ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Lazurowe Wybrzeże (Francja). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    garda_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Karyntia (Austria)",
      distanceKm: 402,
      durationHours: "4h 54 min",
      tollEur: 31,
      routeDesc: "Garda ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Karyntia (Austria).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    garda_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Apulia / Bari (Włochy)",
      distanceKm: 949,
      durationHours: "11h 34 min",
      tollEur: 74,
      routeDesc: "Garda ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia / Bari (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    garda_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Garda ➔ Apulia (Włochy)",
      distanceKm: 978,
      durationHours: "11h 56 min",
      tollEur: 76,
      routeDesc: "Garda ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    pisa_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Garda",
      distanceKm: 263,
      durationHours: "3h 12 min",
      tollEur: 21,
      routeDesc: "Piza / Toskania ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Garda. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    pisa_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Wenecja",
      distanceKm: 351,
      durationHours: "4h 17 min",
      tollEur: 27,
      routeDesc: "Piza / Toskania ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Wenecja. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    pisa_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Istria (Chorwacja)",
      distanceKm: 410,
      durationHours: "5h ",
      tollEur: 32,
      routeDesc: "Piza / Toskania ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Istria (Chorwacja).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    pisa_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Bled (Słowenia)",
      distanceKm: 551,
      durationHours: "6h 43 min",
      tollEur: 43,
      routeDesc: "Piza / Toskania ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Bled (Słowenia).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    pisa_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Balaton (Węgry)",
      distanceKm: 891,
      durationHours: "10h 52 min",
      tollEur: 69,
      routeDesc: "Piza / Toskania ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Balaton (Węgry).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "pisa_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 394,
      durationHours: "4h 48 min",
      tollEur: 31,
      routeDesc: "Piza / Toskania ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    pisa_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 344,
      durationHours: "4h 12 min",
      tollEur: 49,
      routeDesc: "Piza / Toskania ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Lazurowe Wybrzeże (Francja). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    pisa_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Karyntia (Austria)",
      distanceKm: 586,
      durationHours: "7h 9 min",
      tollEur: 46,
      routeDesc: "Piza / Toskania ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Karyntia (Austria).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    pisa_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Apulia / Bari (Włochy)",
      distanceKm: 830,
      durationHours: "10h 7 min",
      tollEur: 65,
      routeDesc: "Piza / Toskania ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia / Bari (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    pisa_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Piza / Toskania ➔ Apulia (Włochy)",
      distanceKm: 854,
      durationHours: "10h 25 min",
      tollEur: 67,
      routeDesc: "Piza / Toskania ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    venice_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Garda",
      distanceKm: 201,
      durationHours: "2h 27 min",
      tollEur: 16,
      routeDesc: "Wenecja ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Garda. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    venice_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Piza / Toskania",
      distanceKm: 351,
      durationHours: "4h 17 min",
      tollEur: 27,
      routeDesc: "Wenecja ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Piza / Toskania. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    venice_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Istria (Chorwacja)",
      distanceKm: 116,
      durationHours: "1h 25 min",
      tollEur: 15,
      routeDesc: "Wenecja ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Istria (Chorwacja).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    venice_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Bled (Słowenia)",
      distanceKm: 200,
      durationHours: "2h 26 min",
      tollEur: 16,
      routeDesc: "Wenecja ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Bled (Słowenia).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    venice_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Balaton (Węgry)",
      distanceKm: 560,
      durationHours: "6h 50 min",
      tollEur: 44,
      routeDesc: "Wenecja ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Balaton (Węgry).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "venice_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 402,
      durationHours: "4h 54 min",
      tollEur: 31,
      routeDesc: "Wenecja ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    venice_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 639,
      durationHours: "7h 48 min",
      tollEur: 72,
      routeDesc: "Wenecja ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Lazurowe Wybrzeże (Francja). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    venice_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Karyntia (Austria)",
      distanceKm: 235,
      durationHours: "2h 52 min",
      tollEur: 18,
      routeDesc: "Wenecja ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Karyntia (Austria).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    venice_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Apulia / Bari (Włochy)",
      distanceKm: 811,
      durationHours: "9h 53 min",
      tollEur: 63,
      routeDesc: "Wenecja ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia / Bari (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    venice_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Wenecja ➔ Apulia (Włochy)",
      distanceKm: 841,
      durationHours: "10h 15 min",
      tollEur: 66,
      routeDesc: "Wenecja ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    istria_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Garda",
      distanceKm: 312,
      durationHours: "3h 48 min",
      tollEur: 24,
      routeDesc: "Istria (Chorwacja) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Garda.",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    istria_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Piza / Toskania",
      distanceKm: 410,
      durationHours: "5h ",
      tollEur: 32,
      routeDesc: "Istria (Chorwacja) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Piza / Toskania.",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    istria_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Wenecja",
      distanceKm: 116,
      durationHours: "1h 25 min",
      tollEur: 15,
      routeDesc: "Istria (Chorwacja) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Wenecja.",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    istria_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Bled (Słowenia)",
      distanceKm: 175,
      durationHours: "2h 8 min",
      tollEur: 15,
      routeDesc: "Istria (Chorwacja) ➔ chorwacki Ipsilon Istriano A9 ➔ granica Kaštel/Dragonja ➔ słoweńska droga ekspresowa H5/A1 przez Postojną ku obwodnicy Lublany ➔ autostrada A2 ➔ Bled (Słowenia).",
      vignettes: "Chorwacja: bramki Bina-Istra na A9 (~5 €). Słowenia: obowiązkowa e-winieta tygodniowa (16 €).",
      fuelTips: "Zarówno w Chorwacji, jak i w Słowenii ceny paliw na stacjach pozamiejskich są urzędowo regulowane – tankuj poza głównymi autostradami."
    },
    istria_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Balaton (Węgry)",
      distanceKm: 481,
      durationHours: "5h 52 min",
      tollEur: 38,
      routeDesc: "Istria (Chorwacja) ➔ węgierska autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez obwodnicę Zagrzebia (A3/A1) ➔ A6 Rijeka ➔ Tunel Učka ➔ A9 ➔ Balaton (Węgry). Trasa w 100% autostradowa bez wjeżdżania do Słowenii!",
      vignettes: "Węgry: e-matrica M7 (10-dniowa ok. 6 400 HUF). Chorwacja: opłaty na bramkach autostrad A4/A6 oraz Tunelu Učka/A9 (płatność kartą/gotówką w EUR).",
      fuelTips: "Zatankuj na Węgrzech w miastach wzdłuż M7 (Siófok, Nagykanizsa) lub po stronie chorwackiej na stacjach INA/Petrol w cenach regulowanych."
    },
    "istria_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 518,
      durationHours: "6h 19 min",
      tollEur: 40,
      routeDesc: "Istria (Chorwacja) ➔ Słowenia H5 ➔ Włochy autostrada A4 przez Nizinę Padańską (Wenecja ➔ Werona ➔ Mediolan) ➔ przejście graniczne Chiasso / Stabio ➔ Szwajcaria autostrada A2 ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Włochy: bilet autostradowy A4 (~34 €). Szwajcaria: roczna winieta 40 CHF (~180 zł).",
      fuelTips: "Zatankuj w Chorwacji do pełna. We Włoszech unikaj drogich stacji przy A4, a w Szwajcarii tankuj dopiero w razie konieczności poza korytarzem A2."
    },
    istria_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 726,
      durationHours: "8h 51 min",
      tollEur: 57,
      routeDesc: "Istria (Chorwacja) ➔ Słowenia H5 ➔ Włochy A4 (Wenecja ➔ Brescia) ➔ A21/A7 Genua ➔ autostrada A10 dei Fiori ➔ granica Ventimiglia ➔ Francja autostrada A8 la Provençale ➔ Lazurowe Wybrzeże (Francja).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta. Włochy: bramki A4 i A10 (~56 €). Francja: bramki péage na A8.",
      fuelTips: "Trasa liczy ponad 700 km. Tankuj w Słowenii, a we Włoszech zjedź na stacje podmiejskie (np. Piacenza, Asti) w trybie samoobsługowym Self."
    },
    istria_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Karyntia (Austria)",
      distanceKm: 213,
      durationHours: "2h 36 min",
      tollEur: 17,
      routeDesc: "Istria (Chorwacja) ➔ Istria A9 ➔ Słowenia H5 Koper ➔ A1 Lublana ➔ Tunel Karawanki (lub autostrada przez Maribor/Graz) ➔ Austria A2 / A11 do Karyntii ➔ Karyntia (Austria).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Austria: e-winieta (11,50 €). Tunel Karawanki: ok. 8,20 €.",
      fuelTips: "Przed wjazdem do Austrii zatankuj do pełna w Słowenii lub w Chorwacji na stacji INA / Petrol."
    },
    istria_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Apulia / Bari (Włochy)",
      distanceKm: 715,
      durationHours: "8h 43 min",
      tollEur: 56,
      routeDesc: "Istria (Chorwacja) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Apulia / Bari (Włochy).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    istria_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Istria (Chorwacja) ➔ Apulia (Włochy)",
      distanceKm: 746,
      durationHours: "9h 6 min",
      tollEur: 58,
      routeDesc: "Istria (Chorwacja) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Apulia (Włochy).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    slowenia_bled_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Garda",
      distanceKm: 376,
      durationHours: "4h 35 min",
      tollEur: 29,
      routeDesc: "Bled (Słowenia) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Garda.",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    slowenia_bled_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Piza / Toskania",
      distanceKm: 551,
      durationHours: "6h 43 min",
      tollEur: 43,
      routeDesc: "Bled (Słowenia) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Piza / Toskania.",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    slowenia_bled_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Wenecja",
      distanceKm: 200,
      durationHours: "2h 26 min",
      tollEur: 16,
      routeDesc: "Bled (Słowenia) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Wenecja.",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    slowenia_bled_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Istria (Chorwacja)",
      distanceKm: 175,
      durationHours: "2h 8 min",
      tollEur: 15,
      routeDesc: "Bled (Słowenia) ➔ chorwacki Ipsilon Istriano A9 ➔ granica Kaštel/Dragonja ➔ słoweńska droga ekspresowa H5/A1 przez Postojną ku obwodnicy Lublany ➔ autostrada A2 ➔ Istria (Chorwacja).",
      vignettes: "Chorwacja: bramki Bina-Istra na A9 (~5 €). Słowenia: obowiązkowa e-winieta tygodniowa (16 €).",
      fuelTips: "Zarówno w Chorwacji, jak i w Słowenii ceny paliw na stacjach pozamiejskich są urzędowo regulowane – tankuj poza głównymi autostradami."
    },
    slowenia_bled_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Balaton (Węgry)",
      distanceKm: 373,
      durationHours: "4h 33 min",
      tollEur: 29,
      routeDesc: "Bled (Słowenia) ➔ węgierska M7/M70 / granica Tornyiszentmiklós-Pince ➔ słoweńska autostrada A5 (Maribor) i A1 (Lublana) ➔ Balaton (Węgry).",
      vignettes: "Węgry: e-matrica M7. Słowenia: e-winieta tygodniowa (16 €) na evinjeta.dars.si.",
      fuelTips: "Słowenia oferuje bardzo dobre ceny paliw poza autostradą – zjedź w okolicach Mariboru lub Murskiej Soboty."
    },
    "slowenia_bled_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 542,
      durationHours: "6h 37 min",
      tollEur: 42,
      routeDesc: "Bled (Słowenia) ➔ autostrada A1/H4 ku granicy z Włochami ➔ autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ zjazd na Como/Chiasso ➔ Szwajcaria A2 ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Słowenia: e-winieta. Włochy: bramki A4 (~30 €). Szwajcaria: roczna winieta A2 (40 CHF).",
      fuelTips: "Zatankuj do pełna w Słowenii przed wjazdem do Włoch. Zaoszczędzisz ok. 1,20 zł na litrze względem stacji włoskich i szwajcarskich."
    },
    slowenia_bled_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 833,
      durationHours: "10h 10 min",
      tollEur: 65,
      routeDesc: "Bled (Słowenia) ➔ Słowenia H4/A1 ➔ Włochy A4 przez Nizinę Padańską ➔ A21/A7 Genua ➔ A10 Riwiera Liguryjska ➔ Ventimiglia ➔ Francja A8 Nicea/Cannes/Fréjus ➔ Lazurowe Wybrzeże (Francja).",
      vignettes: "Słowenia: e-winieta. Włochy: autostrady A4/A10. Francja: opłaty biletowe na A8.",
      fuelTips: "Zatankuj przed granicą w Słowenii (Ajdovščina/Nova Gorica). We Francji zjedź z A8 do stacji marketowych (E.Leclerc / Carrefour)."
    },
    slowenia_bled_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Karyntia (Austria)",
      distanceKm: 38,
      durationHours: "0h 28 min",
      tollEur: 20,
      routeDesc: "Bled (Słowenia) ➔ austriacka A2 / A11 ➔ Tunel Karawanki (granica AT/SI) ➔ słoweńska A2 ➔ Karyntia (Austria).",
      vignettes: "Austria: e-winieta 10-dniowa (11,50 €). Słowenia: e-winieta (16 €). Dodatkowo płatny przejazd Tunelem Karawanki (ok. 8,20 €).",
      fuelTips: "Taniej zatankujesz po stronie słoweńskiej przed wjazdem do tunelu lub w Austrii na stacji miejskiej w Villach."
    },
    slowenia_bled_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Apulia / Bari (Włochy)",
      distanceKm: 842,
      durationHours: "10h 16 min",
      tollEur: 66,
      routeDesc: "Bled (Słowenia) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Apulia / Bari (Włochy).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    slowenia_bled_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Bled (Słowenia) ➔ Apulia (Włochy)",
      distanceKm: 874,
      durationHours: "10h 40 min",
      tollEur: 68,
      routeDesc: "Bled (Słowenia) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Apulia (Włochy).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    balaton_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Garda",
      distanceKm: 748,
      durationHours: "9h 7 min",
      tollEur: 58,
      routeDesc: "Balaton (Węgry) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Garda.",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    balaton_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Piza / Toskania",
      distanceKm: 891,
      durationHours: "10h 52 min",
      tollEur: 69,
      routeDesc: "Balaton (Węgry) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Piza / Toskania.",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    balaton_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Wenecja",
      distanceKm: 560,
      durationHours: "6h 50 min",
      tollEur: 44,
      routeDesc: "Balaton (Węgry) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Wenecja.",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    balaton_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Istria (Chorwacja)",
      distanceKm: 481,
      durationHours: "5h 52 min",
      tollEur: 38,
      routeDesc: "Balaton (Węgry) ➔ węgierska autostrada M7 / granica Letenye-Goričan ➔ chorwacka autostrada A4 przez obwodnicę Zagrzebia (A3/A1) ➔ A6 Rijeka ➔ Tunel Učka ➔ A9 ➔ Istria (Chorwacja). Trasa w 100% autostradowa bez wjeżdżania do Słowenii!",
      vignettes: "Węgry: e-matrica M7 (10-dniowa ok. 6 400 HUF). Chorwacja: opłaty na bramkach autostrad A4/A6 oraz Tunelu Učka/A9 (płatność kartą/gotówką w EUR).",
      fuelTips: "Zatankuj na Węgrzech w miastach wzdłuż M7 (Siófok, Nagykanizsa) lub po stronie chorwackiej na stacjach INA/Petrol w cenach regulowanych."
    },
    balaton_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Bled (Słowenia)",
      distanceKm: 373,
      durationHours: "4h 33 min",
      tollEur: 29,
      routeDesc: "Balaton (Węgry) ➔ węgierska M7/M70 / granica Tornyiszentmiklós-Pince ➔ słoweńska autostrada A5 (Maribor) i A1 (Lublana) ➔ Bled (Słowenia).",
      vignettes: "Węgry: e-matrica M7. Słowenia: e-winieta tygodniowa (16 €) na evinjeta.dars.si.",
      fuelTips: "Słowenia oferuje bardzo dobre ceny paliw poza autostradą – zjedź w okolicach Mariboru lub Murskiej Soboty."
    },
    "balaton_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 911,
      durationHours: "11h 7 min",
      tollEur: 71,
      routeDesc: "Balaton (Węgry) ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ Chiasso ➔ Szwajcaria A2 ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Węgry: e-matrica M7. Słowenia: e-winieta (16 €). Włochy: bramki A4 (~30 €). Szwajcaria: winieta 40 CHF.",
      fuelTips: "Zatankuj na Węgrzech lub w Słowenii – unikaj zakupu paliwa na włoskich MOP-ach autostradowych i w Szwajcarii."
    },
    balaton_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 1198,
      durationHours: "14h 37 min",
      tollEur: 93,
      routeDesc: "Balaton (Węgry) ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy A4 ➔ Genua A10 dei Fiori ➔ granica Ventimiglia ➔ Francja A8 la Provençale ➔ Lazurowe Wybrzeże (Francja).",
      vignettes: "Węgry: e-matrica. Słowenia: e-winieta. Włochy: bramki A4/A10. Francja: bramki A8.",
      fuelTips: "Bardzo długa trasa tranzytowa (~1 200 km). Tankuj w Słowenii oraz we Włoszech na stacjach przymarketowych zjeżdżając z A21/A10."
    },
    balaton_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Karyntia (Austria)",
      distanceKm: 353,
      durationHours: "4h 18 min",
      tollEur: 28,
      routeDesc: "Balaton (Węgry) ➔ Balaton M7 ➔ droga ekspresowa M8/droga 8 w stronę granicy Rábafüzes/Heiligenkreuz ➔ Austria Fürstenfelder Schnellstraße S7 / A2 Süd Autobahn ➔ Karyntia (Austria).",
      vignettes: "Węgry: e-matrica M7. Austria: e-winieta 10-dniowa (11,50 €).",
      fuelTips: "Paliwo na Węgrzech i w austriackich miasteczkach Karyntii (stacje Hofer / Jet w Villach) jest w bardzo zbliżonych, korzystnych cenach."
    },
    balaton_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Apulia / Bari (Włochy)",
      distanceKm: 854,
      durationHours: "10h 25 min",
      tollEur: 67,
      routeDesc: "Balaton (Węgry) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Apulia / Bari (Włochy).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    balaton_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Balaton (Węgry) ➔ Apulia (Włochy)",
      distanceKm: 883,
      durationHours: "10h 46 min",
      tollEur: 69,
      routeDesc: "Balaton (Węgry) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Apulia (Włochy).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "szwajcaria-maggiore_to_garda": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Garda",
      distanceKm: 215,
      durationHours: "2h 37 min",
      tollEur: 17,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Garda.",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    "szwajcaria-maggiore_to_pisa": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Piza / Toskania",
      distanceKm: 394,
      durationHours: "4h 48 min",
      tollEur: 31,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Piza / Toskania.",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    "szwajcaria-maggiore_to_venice": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Wenecja",
      distanceKm: 402,
      durationHours: "4h 54 min",
      tollEur: 31,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Wenecja.",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    "szwajcaria-maggiore_to_istria": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Istria (Chorwacja)",
      distanceKm: 518,
      durationHours: "6h 19 min",
      tollEur: 40,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ Słowenia H5 ➔ Włochy autostrada A4 przez Nizinę Padańską (Wenecja ➔ Werona ➔ Mediolan) ➔ przejście graniczne Chiasso / Stabio ➔ Szwajcaria autostrada A2 ➔ Istria (Chorwacja).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Włochy: bilet autostradowy A4 (~34 €). Szwajcaria: roczna winieta 40 CHF (~180 zł).",
      fuelTips: "Zatankuj w Chorwacji do pełna. We Włoszech unikaj drogich stacji przy A4, a w Szwajcarii tankuj dopiero w razie konieczności poza korytarzem A2."
    },
    "szwajcaria-maggiore_to_slowenia_bled": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Bled (Słowenia)",
      distanceKm: 542,
      durationHours: "6h 37 min",
      tollEur: 42,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ autostrada A1/H4 ku granicy z Włochami ➔ autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ zjazd na Como/Chiasso ➔ Szwajcaria A2 ➔ Bled (Słowenia).",
      vignettes: "Słowenia: e-winieta. Włochy: bramki A4 (~30 €). Szwajcaria: roczna winieta A2 (40 CHF).",
      fuelTips: "Zatankuj do pełna w Słowenii przed wjazdem do Włoch. Zaoszczędzisz ok. 1,20 zł na litrze względem stacji włoskich i szwajcarskich."
    },
    "szwajcaria-maggiore_to_balaton": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Balaton (Węgry)",
      distanceKm: 911,
      durationHours: "11h 7 min",
      tollEur: 71,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy autostrada A4 (Wenecja ➔ Werona ➔ Mediolan) ➔ Chiasso ➔ Szwajcaria A2 ➔ Balaton (Węgry).",
      vignettes: "Węgry: e-matrica M7. Słowenia: e-winieta (16 €). Włochy: bramki A4 (~30 €). Szwajcaria: winieta 40 CHF.",
      fuelTips: "Zatankuj na Węgrzech lub w Słowenii – unikaj zakupu paliwa na włoskich MOP-ach autostradowych i w Szwajcarii."
    },
    "szwajcaria-maggiore_to_lazurowe_wybrzeze": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 417,
      durationHours: "5h 5 min",
      tollEur: 33,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ Szwajcaria A2 ➔ Włochy autostrada A8 / A26 w kierunku Genui ➔ autostrada A10 dei Fiori ➔ Ventimiglia ➔ Francja A8 Nicea / Fréjus ➔ Lazurowe Wybrzeże (Francja).",
      vignettes: "Szwajcaria: roczna winieta A2. Włochy: bramki A26/A10 (~32 €). Francja: bramki péage na A8.",
      fuelTips: "Paliwo najkorzystniej zatankować we Włoszech zjeżdżając z autostrady na stację miejską Self w rejonie Alessandrii."
    },
    "szwajcaria-maggiore_to_austria_karyntia_jeziora": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Karyntia (Austria)",
      distanceKm: 558,
      durationHours: "6h 48 min",
      tollEur: 44,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ Szwajcaria A2 ➔ Włochy A8/A4 (Mediolan ➔ Brescia ➔ Werona ➔ Wenecja) ➔ autostrada A23 Tarvisio ➔ Austria A2 Süd Autobahn (Villach) ➔ Karyntia (Austria).",
      vignettes: "Szwajcaria: winieta 40 CHF. Włochy: bramki A4/A23 (~36 €). Austria: e-winieta 10-dniowa (11,50 €).",
      fuelTips: "Zatankuj w Austrii w Villach lub Arnoldstein zjeżdżając 1 km z autostrady A2 (stacje Jet, Hofer Diskont)."
    },
    "szwajcaria-maggiore_to_bari_apulia": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Apulia / Bari (Włochy)",
      distanceKm: 1159,
      durationHours: "14h 8 min",
      tollEur: 90,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Apulia / Bari (Włochy).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    "szwajcaria-maggiore_to_wlochy_apulia": {
      name: "Transfer Etap 1 ➔ Etap 2: Jezioro Maggiore (Szwajcaria) ➔ Apulia (Włochy)",
      distanceKm: 1187,
      durationHours: "14h 29 min",
      tollEur: 93,
      routeDesc: "Jezioro Maggiore (Szwajcaria) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Apulia (Włochy).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    lazurowe_wybrzeze_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Garda",
      distanceKm: 464,
      durationHours: "5h 40 min",
      tollEur: 58,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Garda. Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    lazurowe_wybrzeze_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Piza / Toskania",
      distanceKm: 344,
      durationHours: "4h 12 min",
      tollEur: 49,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Piza / Toskania. Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    lazurowe_wybrzeze_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Wenecja",
      distanceKm: 639,
      durationHours: "7h 48 min",
      tollEur: 72,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Wenecja. Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    lazurowe_wybrzeze_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Istria (Chorwacja)",
      distanceKm: 726,
      durationHours: "8h 51 min",
      tollEur: 57,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ Słowenia H5 ➔ Włochy A4 (Wenecja ➔ Brescia) ➔ A21/A7 Genua ➔ autostrada A10 dei Fiori ➔ granica Ventimiglia ➔ Francja autostrada A8 la Provençale ➔ Istria (Chorwacja).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta. Włochy: bramki A4 i A10 (~56 €). Francja: bramki péage na A8.",
      fuelTips: "Trasa liczy ponad 700 km. Tankuj w Słowenii, a we Włoszech zjedź na stacje podmiejskie (np. Piacenza, Asti) w trybie samoobsługowym Self."
    },
    lazurowe_wybrzeze_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Bled (Słowenia)",
      distanceKm: 833,
      durationHours: "10h 10 min",
      tollEur: 65,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ Słowenia H4/A1 ➔ Włochy A4 przez Nizinę Padańską ➔ A21/A7 Genua ➔ A10 Riwiera Liguryjska ➔ Ventimiglia ➔ Francja A8 Nicea/Cannes/Fréjus ➔ Bled (Słowenia).",
      vignettes: "Słowenia: e-winieta. Włochy: autostrady A4/A10. Francja: opłaty biletowe na A8.",
      fuelTips: "Zatankuj przed granicą w Słowenii (Ajdovščina/Nova Gorica). We Francji zjedź z A8 do stacji marketowych (E.Leclerc / Carrefour)."
    },
    lazurowe_wybrzeze_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Balaton (Węgry)",
      distanceKm: 1198,
      durationHours: "14h 37 min",
      tollEur: 93,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ Węgry M7 ➔ Słowenia A5/A1 ➔ Włochy A4 ➔ Genua A10 dei Fiori ➔ granica Ventimiglia ➔ Francja A8 la Provençale ➔ Balaton (Węgry).",
      vignettes: "Węgry: e-matrica. Słowenia: e-winieta. Włochy: bramki A4/A10. Francja: bramki A8.",
      fuelTips: "Bardzo długa trasa tranzytowa (~1 200 km). Tankuj w Słowenii oraz we Włoszech na stacjach przymarketowych zjeżdżając z A21/A10."
    },
    "lazurowe_wybrzeze_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 417,
      durationHours: "5h 5 min",
      tollEur: 33,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ Szwajcaria A2 ➔ Włochy autostrada A8 / A26 w kierunku Genui ➔ autostrada A10 dei Fiori ➔ Ventimiglia ➔ Francja A8 Nicea / Fréjus ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: roczna winieta A2. Włochy: bramki A26/A10 (~32 €). Francja: bramki péage na A8.",
      fuelTips: "Paliwo najkorzystniej zatankować we Włoszech zjeżdżając z autostrady na stację miejską Self w rejonie Alessandrii."
    },
    lazurowe_wybrzeze_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Karyntia (Austria)",
      distanceKm: 863,
      durationHours: "10h 31 min",
      tollEur: 67,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ Francja A8 ➔ Ventimiglia ➔ Włochy A10 dei Fiori ➔ A21 Piacenza ➔ Brescia ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 Süd Autobahn ➔ Karyntia (Austria).",
      vignettes: "Francja: bramki A8. Włochy: bramki A10/A4/A23 (~62 €). Austria: e-winieta (11,50 €).",
      fuelTips: "Zatankuj w Karyntii w Austrii (Villach/Arnoldstein) tuż przed wjazdem do Włoch – omijaj drogie stacje przy autostradach we Włoszech i Francji."
    },
    lazurowe_wybrzeze_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Apulia / Bari (Włochy)",
      distanceKm: 1144,
      durationHours: "13h 57 min",
      tollEur: 111,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Apulia / Bari (Włochy). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    lazurowe_wybrzeze_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Lazurowe Wybrzeże (Francja) ➔ Apulia (Włochy)",
      distanceKm: 1166,
      durationHours: "14h 13 min",
      tollEur: 113,
      routeDesc: "Lazurowe Wybrzeże (Francja) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Apulia (Włochy). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    austria_karyntia_jeziora_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Garda",
      distanceKm: 402,
      durationHours: "4h 54 min",
      tollEur: 31,
      routeDesc: "Karyntia (Austria) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Garda.",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    austria_karyntia_jeziora_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Piza / Toskania",
      distanceKm: 586,
      durationHours: "7h 9 min",
      tollEur: 46,
      routeDesc: "Karyntia (Austria) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Piza / Toskania.",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    austria_karyntia_jeziora_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Wenecja",
      distanceKm: 235,
      durationHours: "2h 52 min",
      tollEur: 18,
      routeDesc: "Karyntia (Austria) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Wenecja.",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    austria_karyntia_jeziora_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Istria (Chorwacja)",
      distanceKm: 213,
      durationHours: "2h 36 min",
      tollEur: 17,
      routeDesc: "Karyntia (Austria) ➔ Istria A9 ➔ Słowenia H5 Koper ➔ A1 Lublana ➔ Tunel Karawanki (lub autostrada przez Maribor/Graz) ➔ Austria A2 / A11 do Karyntii ➔ Istria (Chorwacja).",
      vignettes: "Chorwacja: bramki A9. Słowenia: e-winieta (16 €). Austria: e-winieta (11,50 €). Tunel Karawanki: ok. 8,20 €.",
      fuelTips: "Przed wjazdem do Austrii zatankuj do pełna w Słowenii lub w Chorwacji na stacji INA / Petrol."
    },
    austria_karyntia_jeziora_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Bled (Słowenia)",
      distanceKm: 38,
      durationHours: "0h 28 min",
      tollEur: 20,
      routeDesc: "Karyntia (Austria) ➔ austriacka A2 / A11 ➔ Tunel Karawanki (granica AT/SI) ➔ słoweńska A2 ➔ Bled (Słowenia).",
      vignettes: "Austria: e-winieta 10-dniowa (11,50 €). Słowenia: e-winieta (16 €). Dodatkowo płatny przejazd Tunelem Karawanki (ok. 8,20 €).",
      fuelTips: "Taniej zatankujesz po stronie słoweńskiej przed wjazdem do tunelu lub w Austrii na stacji miejskiej w Villach."
    },
    austria_karyntia_jeziora_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Balaton (Węgry)",
      distanceKm: 353,
      durationHours: "4h 18 min",
      tollEur: 28,
      routeDesc: "Karyntia (Austria) ➔ Balaton M7 ➔ droga ekspresowa M8/droga 8 w stronę granicy Rábafüzes/Heiligenkreuz ➔ Austria Fürstenfelder Schnellstraße S7 / A2 Süd Autobahn ➔ Balaton (Węgry).",
      vignettes: "Węgry: e-matrica M7. Austria: e-winieta 10-dniowa (11,50 €).",
      fuelTips: "Paliwo na Węgrzech i w austriackich miasteczkach Karyntii (stacje Hofer / Jet w Villach) jest w bardzo zbliżonych, korzystnych cenach."
    },
    "austria_karyntia_jeziora_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 558,
      durationHours: "6h 48 min",
      tollEur: 44,
      routeDesc: "Karyntia (Austria) ➔ Szwajcaria A2 ➔ Włochy A8/A4 (Mediolan ➔ Brescia ➔ Werona ➔ Wenecja) ➔ autostrada A23 Tarvisio ➔ Austria A2 Süd Autobahn (Villach) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: winieta 40 CHF. Włochy: bramki A4/A23 (~36 €). Austria: e-winieta 10-dniowa (11,50 €).",
      fuelTips: "Zatankuj w Austrii w Villach lub Arnoldstein zjeżdżając 1 km z autostrady A2 (stacje Jet, Hofer Diskont)."
    },
    austria_karyntia_jeziora_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 863,
      durationHours: "10h 31 min",
      tollEur: 67,
      routeDesc: "Karyntia (Austria) ➔ Francja A8 ➔ Ventimiglia ➔ Włochy A10 dei Fiori ➔ A21 Piacenza ➔ Brescia ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 Süd Autobahn ➔ Lazurowe Wybrzeże (Francja).",
      vignettes: "Francja: bramki A8. Włochy: bramki A10/A4/A23 (~62 €). Austria: e-winieta (11,50 €).",
      fuelTips: "Zatankuj w Karyntii w Austrii (Villach/Arnoldstein) tuż przed wjazdem do Włoch – omijaj drogie stacje przy autostradach we Włoszech i Francji."
    },
    austria_karyntia_jeziora_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Apulia / Bari (Włochy)",
      distanceKm: 870,
      durationHours: "10h 37 min",
      tollEur: 68,
      routeDesc: "Karyntia (Austria) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Apulia / Bari (Włochy).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    austria_karyntia_jeziora_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Karyntia (Austria) ➔ Apulia (Włochy)",
      distanceKm: 901,
      durationHours: "10h 59 min",
      tollEur: 70,
      routeDesc: "Karyntia (Austria) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Apulia (Włochy).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    bari_apulia_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Garda",
      distanceKm: 949,
      durationHours: "11h 34 min",
      tollEur: 74,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Garda. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    bari_apulia_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Piza / Toskania",
      distanceKm: 830,
      durationHours: "10h 7 min",
      tollEur: 65,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Piza / Toskania. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    bari_apulia_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Wenecja",
      distanceKm: 811,
      durationHours: "9h 53 min",
      tollEur: 63,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Wenecja. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    bari_apulia_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Istria (Chorwacja)",
      distanceKm: 715,
      durationHours: "8h 43 min",
      tollEur: 56,
      routeDesc: "Apulia / Bari (Włochy) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Istria (Chorwacja).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    bari_apulia_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Bled (Słowenia)",
      distanceKm: 842,
      durationHours: "10h 16 min",
      tollEur: 66,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Bled (Słowenia).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    bari_apulia_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Balaton (Węgry)",
      distanceKm: 854,
      durationHours: "10h 25 min",
      tollEur: 67,
      routeDesc: "Apulia / Bari (Włochy) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Balaton (Węgry).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "bari_apulia_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 1159,
      durationHours: "14h 8 min",
      tollEur: 90,
      routeDesc: "Apulia / Bari (Włochy) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    bari_apulia_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 1144,
      durationHours: "13h 57 min",
      tollEur: 111,
      routeDesc: "Apulia / Bari (Włochy) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Lazurowe Wybrzeże (Francja). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    bari_apulia_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Karyntia (Austria)",
      distanceKm: 870,
      durationHours: "10h 37 min",
      tollEur: 68,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Karyntia (Austria).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    bari_apulia_to_wlochy_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia / Bari (Włochy) ➔ Apulia (Włochy)",
      distanceKm: 31,
      durationHours: "0h 23 min",
      tollEur: 15,
      routeDesc: "Apulia / Bari (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    wlochy_apulia_to_garda: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Garda",
      distanceKm: 978,
      durationHours: "11h 56 min",
      tollEur: 76,
      routeDesc: "Apulia (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Garda. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    wlochy_apulia_to_pisa: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Piza / Toskania",
      distanceKm: 854,
      durationHours: "10h 25 min",
      tollEur: 67,
      routeDesc: "Apulia (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Piza / Toskania. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    wlochy_apulia_to_venice: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Wenecja",
      distanceKm: 841,
      durationHours: "10h 15 min",
      tollEur: 66,
      routeDesc: "Apulia (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Wenecja. Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    wlochy_apulia_to_istria: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Istria (Chorwacja)",
      distanceKm: 746,
      durationHours: "9h 6 min",
      tollEur: 58,
      routeDesc: "Apulia (Włochy) ➔ włoska A4 w kierunku Triestu ➔ krótki tranzyt przez Słowenię drogą H5/H6 koło Koper ➔ granica Dragonja/Kaštel ➔ chorwacki Ipsilon Istriano (A9) ➔ Istria (Chorwacja).",
      vignettes: "Włochy: bramki A4. Słowenia: e-winieta tygodniowa (16 €) na H5 wokół Koper. Chorwacja: system biletowy Bina-Istra na autostradzie A9.",
      fuelTips: "Nie tankuj na włoskich autostradach. W Chorwacji ceny paliw są urzędowo regulowane (stacje INA, Petrol, Crodux) i dużo niższe niż we Włoszech – zatankuj po wjeździe na Istrię."
    },
    wlochy_apulia_to_slowenia_bled: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Bled (Słowenia)",
      distanceKm: 874,
      durationHours: "10h 40 min",
      tollEur: 68,
      routeDesc: "Apulia (Włochy) ➔ autostrada A4 / przejście graniczne Triest / Fernetti ➔ słoweńska droga ekspresowa H4 i autostrada A1 ➔ Bled (Słowenia).",
      vignettes: "Włochy: opłaty biletowe A4. Słowenia: obowiązkowa e-winieta tygodniowa kat. 2A (16 € na evinjeta.dars.si) przed wjazdem na H4/A1.",
      fuelTips: "Zatankuj po stronie słoweńskiej 1-2 km poza autostradą (np. Ajdovščina, Postojna) – ceny paliw w Słowenii są regulowane i znacznie niższe niż we Włoszech."
    },
    wlochy_apulia_to_balaton: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Balaton (Węgry)",
      distanceKm: 883,
      durationHours: "10h 46 min",
      tollEur: 69,
      routeDesc: "Apulia (Włochy) ➔ włoska A4 (Werona / Wenecja / Triest) ➔ Słowenia A1 (Lublana ➔ Maribor) ➔ węgierska autostrada M7 wzdłuż południowego brzegu Balatonu ➔ Balaton (Węgry).",
      vignettes: "Włochy: opłaty biletowe A4 (~14–26 €). Słowenia: e-winieta tygodniowa (16 €). Węgry: e-matrica M7 (ok. 6 400 HUF / ~16 €).",
      fuelTips: "Nie tankuj na włoskiej A4. Najtańsze paliwo kupisz w Słowenii tuż po zjeździe z A1 w Mariborze lub na stacjach marketowych na Węgrzech."
    },
    "wlochy_apulia_to_szwajcaria-maggiore": {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Jezioro Maggiore (Szwajcaria)",
      distanceKm: 1187,
      durationHours: "14h 29 min",
      tollEur: 93,
      routeDesc: "Apulia (Włochy) ➔ przejście graniczne Como/Chiasso lub Stabio ➔ szwajcarska autostrada A2 przez kanton Ticino (Lugano ➔ Bellinzona) ➔ Jezioro Maggiore (Szwajcaria).",
      vignettes: "Szwajcaria: obowiązkowa roczna winieta autostradowa (40 CHF / ~180 zł) na A2 (e-winieta lub naklejka). Włochy: bramki A8/A9/A4.",
      fuelTips: "Paliwo w Szwajcarii jest drogie. Przed wjazdem do Szwajcarii zatankuj do pełna we Włoszech w trybie 'Self' poza autostradą."
    },
    wlochy_apulia_to_lazurowe_wybrzeze: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Lazurowe Wybrzeże (Francja)",
      distanceKm: 1166,
      durationHours: "14h 13 min",
      tollEur: 113,
      routeDesc: "Apulia (Włochy) ➔ przejście graniczne Ventimiglia ➔ autostrada A10 dei Fiori (Włochy) / A8 la Provençale (Francja) ➔ Lazurowe Wybrzeże (Francja). Malownicza trasa wzdłuż Riwiery z licznymi tunelami i wiaduktami.",
      vignettes: "Brak winiet. Włochy: bramki A10. Francja: bramki péage na autostradzie A8 (płatność kartą lub gotówką).",
      fuelTips: "Paliwo na A8 i A10 jest bardzo drogie. Zjedź na stacje przymarketowe (np. Carrefour / E.Leclerc) w miastach Nicea, Cannes lub Fréjus przed wjazdem na autostradę."
    },
    wlochy_apulia_to_austria_karyntia_jeziora: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Karyntia (Austria)",
      distanceKm: 901,
      durationHours: "10h 59 min",
      tollEur: 70,
      routeDesc: "Apulia (Włochy) ➔ autostrada A23 / przejście Tarvisio-Arnoldstein ➔ austriacka A2 Süd Autobahn przez Villach i Klagenfurt ➔ Karyntia (Austria).",
      vignettes: "Włochy: bramki A23/A4. Austria: e-winieta 10-dniowa (11,50 €) na asfinag.at.",
      fuelTips: "Zjedź 1 km z autostrady A2 w Villach lub Arnoldstein (stacje Jet, Hofer) przed wjazdem do Włoch – zaoszczędzisz 40-50 zł na baku."
    },
    wlochy_apulia_to_bari_apulia: {
      name: "Transfer Etap 1 ➔ Etap 2: Apulia (Włochy) ➔ Apulia / Bari (Włochy)",
      distanceKm: 31,
      durationHours: "0h 23 min",
      tollEur: 15,
      routeDesc: "Apulia (Włochy) ➔ autostrady Autostrade per l'Italia (A1 / A14 / A4 / A11 / A12 / A22 zależnie od korytarza) ➔ Apulia / Bari (Włochy). Szybki tranzyt po włoskiej sieci autostrad.",
      vignettes: "Włochy: brak winiet. System biletowy na bramkach autostradowych (płatność kartą w pasach niebieskich Carte lub gotówką).",
      fuelTips: "Bezwzględnie unikaj tankowania na autostradzie. Tankuj wyłącznie poza autostradą w trybie samoobsługowym 'Self' (dystrybutory 'Servito' z obsługą doliczają do +0,35 €/l)."
    },
    garda_to_poland: {
      name: "Powrót do Polski: Garda ➔ Piastów",
      distanceKm: 1315,
      durationHours: "14h 00 min",
      tollEur: 45,
      routeDesc: "Peschiera del Garda ➔ autostrada A4 ➔ węzeł Palmanova ➔ A23 Udine/Tarvisio ➔ Austria A2 Süd Autobahn (Villach ➔ Wiedeń) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Włochy: bramki A4/A23 (~28 €) · Austria: e-winieta 10-dniowa (11,50 €) · Czechy: e-winieta (~48 zł / 270 CZK).",
      fuelTips: "Zatankuj do pełna przed granicą z Włochami na stacji miejskiej w Villach lub Arnoldstein w Austrii. W Czechach nie tankuj przy autostradzie D1."
    },
    pisa_to_poland: {
      name: "Powrót do Polski: Piza / Toskania ➔ Piastów",
      distanceKm: 1480,
      durationHours: "15h 30 min",
      tollEur: 55,
      routeDesc: "Piza A11 ➔ Florencja ➔ A1 przez Apeniny (tunel Variante di Valico) ➔ Bolonia ➔ A13 Padwa ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 (Villach ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Włochy: bramki A11/A1/A13/A4/A23 (~44 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Nie tankuj na włoskiej autostradzie. Zatankuj w Karyntii w Austrii (Arnoldstein/Villach) zjeżdżając 1 km z A2."
    },
    venice_to_poland: {
      name: "Powrót do Polski: Wenecja ➔ Piastów",
      distanceKm: 1240,
      durationHours: "13h 00 min",
      tollEur: 38,
      routeDesc: "Cavallino/Jesolo ➔ zjazd San Donà di Piave na A4 ➔ A23 Tarvisio ➔ Austria A2 (Wiedeń S1) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Włochy: bramki A4/A23 (~18 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Najkrótszy powrót z Włoch. Zatankuj na stacji miejskiej w Villach w Austrii."
    },
    istria_to_poland: {
      name: "Powrót do Polski: Istria (Chorwacja) ➔ Piastów",
      distanceKm: 1240,
      durationHours: "13h 30 min",
      tollEur: 42,
      routeDesc: "Istria A9 ➔ granica Kaštel/Dragonja ➔ Słowenia H5 Koper ➔ A1 Postojna/Lublana/Maribor ➔ granica Spielfeld ➔ Austria A2 (Graz ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Chorwacja: bramki A9 (~5 €) · Słowenia: e-vinjeta (16 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Zatankuj do pełna w Chorwacji po cenach urzędowo regulowanych (stacje INA, Petrol). W Austrii zjedź na stację miejską w Leibnitz tuż za granicą."
    },
    slowenia_bled_to_poland: {
      name: "Powrót do Polski: Bled (Słowenia) ➔ Piastów",
      distanceKm: 1020,
      durationHours: "10h 45 min",
      tollEur: 32,
      routeDesc: "Bled ➔ A2 Jesenice ➔ Tunel Karawanki (granica SI/AT) ➔ Austria A11/A2 (Villach ➔ Wiedeń) ➔ Czechy D1 (Brno ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Tunel Karawanki (8,20 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Zatankuj w Słowenii na stacji w Lesce przed wjazdem na autostradę A2."
    },
    balaton_to_poland: {
      name: "Powrót do Polski: Balaton (Węgry) ➔ Piastów",
      distanceKm: 720,
      durationHours: "7h 30 min",
      tollEur: 32,
      routeDesc: "Siófok/Zamárdi M7 ➔ Budapeszt obwodnica M0 ➔ Słowacja D1/R1 (Żylina) ➔ granica Zwardoń/Skalité ➔ Polska A1 ➔ A2 Piastów.",
      vignettes: "Węgry: e-matrica M7 · Słowacja: e-winieta 10-dniowa (12 € / ~52 zł). Najkrótszy powrót z całego planera!",
      fuelTips: "Zatankuj do pełna na Węgrzech przed wjazdem na M7 – 1 pełny bak wystarczy niemal do Warszawy."
    },
    "szwajcaria-maggiore_to_poland": {
      name: "Powrót do Polski: Jezioro Maggiore (Szwajcaria) ➔ Piastów",
      distanceKm: 1220,
      durationHours: "12h 30 min",
      tollEur: 45,
      routeDesc: "Locarno/Bellinzona A2 ➔ Tunel San Gottardo (lub A13 San Bernardino) ➔ Bregenz (Austria) ➔ Niemcy A96/A9 (Monachium ➔ Norymberga) ➔ Czechy D5/D1 (Pilzno ➔ Praga ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Szwajcaria: roczna winieta A2 (40 CHF) · Austria: odcinek tranzytowy A14 · Niemcy: brak opłat dla aut osobowych · Czechy: e-winieta (~48 zł / 270 CZK).",
      fuelTips: "Zatankuj w Niemczech na stacjach typu 'Autohof' tuż przy zjazdach z autostrad A96/A9. Unikaj drogich stacji w Szwajcarii i na czeskiej D1."
    },
    lazurowe_wybrzeze_to_poland: {
      name: "Powrót do Polski: Lazurowe Wybrzeże (Francja) ➔ Piastów",
      distanceKm: 1550,
      durationHours: "15h 15 min",
      tollEur: 82,
      routeDesc: "Fréjus/Nicea A8 ➔ granica Ventimiglia ➔ Włochy A10 Genua ➔ A26/A4 Mediolan/Brescia ➔ Wenecja ➔ A23 Udine/Tarvisio ➔ Austria A2 (Wiedeń) ➔ Czechy D1 (Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Francja: bramki A8 (~12 €) · Włochy: bramki A10/A4/A23 (~58 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Zatankuj we Francji na stacji przymarketowej w Nicei lub Cannes przed wjazdem na A8. Następne tankowanie zaplanuj w Austrii w Villach/Arnoldstein zjeżdżając z A2."
    },
    austria_karyntia_jeziora_to_poland: {
      name: "Powrót do Polski: Karyntia (Austria) ➔ Piastów",
      distanceKm: 890,
      durationHours: "9h 15 min",
      tollEur: 24,
      routeDesc: "Villach/Klagenfurt A2 Süd Autobahn ➔ Graz ➔ Wiedeń obwodnica S1/A5 ➔ Czechy D2/D1 (Brno ➔ Ołomuniec ➔ Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów. Jeden z najprostszych i najkrótszych powrotów tranzytowych!",
      vignettes: "Austria: e-winieta 10-dniowa (11,50 € na asfinag.at) · Czechy: e-winieta 10-dniowa (~48 zł / 270 CZK na edalnice.cz).",
      fuelTips: "Zatankuj do pełna w Karyntii na stacji miejskiej w Villach lub Klagenfurcie (Jet, Hofer). W Czechach przejedź bez tankowania aż do polskiego MOP Gorzyczki na A1."
    },
    bari_apulia_to_poland: {
      name: "Powrót do Polski: Apulia / Bari (Włochy) ➔ Piastów",
      distanceKm: 1840,
      durationHours: "18h 30 min",
      tollEur: 72,
      routeDesc: "Bari autostrada A14 Autostrada Adriatica na północ (Foggia ➔ Pescara ➔ Ankona ➔ Rimini ➔ Bolonia) ➔ A13 Padwa ➔ A4 Wenecja ➔ A23 Tarvisio ➔ Austria A2 (Villach ➔ Wiedeń) ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Włochy: bramki autostradowe A14/A13/A4/A23 (~62 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Tankuj w miastach wzdłuż A14 (zjazdy na stacje miejskie Conad / Eni Self). Rekomendowany nocleg tranzytowy w połowie trasy w rejonie Rimini/Cesenatico."
    },
    wlochy_apulia_to_poland: {
      name: "Powrót do Polski: Apulia (Włochy) ➔ Piastów",
      distanceKm: 1880,
      durationHours: "19h 00 min",
      tollEur: 74,
      routeDesc: "Brindisi/Monopoli droga ekspresowa SS379/SS16 ➔ Bari ➔ autostrada A14 Adriatica na północ ➔ Bolonia ➔ A13 Padwa ➔ A23 Tarvisio ➔ Austria A2 ➔ Czechy D1 ➔ Polska A1 Gorzyczki ➔ A2 Piastów.",
      vignettes: "Włochy: bramki A14/A13/A4/A23 (~64 €) · Austria: e-winieta (11,50 €) · Czechy: e-winieta (~48 zł).",
      fuelTips: "Tankuj wyłącznie poza autostradą w trybie samoobsługowym Self. Warto zaplanować nocleg tranzytowy w rejonie środkowego Adriatyku."
    }
  },
  garda: {
    name: 'Jezioro Garda',
    shortName: 'Garda',
    title: 'Jezioro Garda · Cennik i Kempingi',
    routeTarget: 'Jezioro Garda (południowe wybrzeże)',
    distanceOneWay: 1315,
    distanceRoundtrip: 2630,
    mapCenter: [45.50, 10.65],
    mapZoom: 10,
    tollHeader: '🎟️ Winiety i opłaty (dla 1 auta w obie strony)',
    tollHtml: `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Czechy:</b> e-winieta 10-dniowa ok. <b>270 CZK (~48 zł)</b>.</li>
        <li><b>Austria:</b> e-winieta 10-dniowa ok. <b>11,50 € (~50 zł)</b>.</li>
        <li><b>Włochy:</b> autostrada A4 granica Tarvisio – Peschiera ok. <b>28 € w 1 stronę (~240 zł w 2 strony)</b>.</li>
        <li><b>Razem opłaty drogowe:</b> ok. <b>340 – 360 zł / auto</b> w obie strony.</li>
      </ul>`,
    timelineHtml: `
      <div class="route-step"><h4>1. Polska: Piastów → A2 → A1 Gorzyczki (granica CZ)</h4><p>~375 km · ok. 3.5h płynnej jazdy. <b>Tankowanie do pełna:</b> MOP Mszana / Gorzyczki na A1 (ostatnia stacja przed granicą – najtańsze paliwo na trasie!).</p></div>
      <div class="route-step"><h4>2. Czechy: Ostrawa → Ołomuniec → Brno → Mikulov</h4><p>~215 km · ok. 2h 15 min. Wymagana e-winieta (edalnice.cz). Płynny tranzyt bez tankowania przy autostradzie.</p></div>
      <div class="route-step"><h4>3. Austria: Wiedeń (S1) → Graz (A2) → Villach → Tarvisio (Włochy)</h4><p>~425 km · ok. 4.5h. E-winieta (asfinag.at). Autostrada A2 przez Karyntię omija korki Brenneru. <b>Strategiczny zjazd na tankowanie:</b> zjedź 1–2 km z A2 w Villach lub Arnoldstein (stacje Jet / Hofer / Turmöl) przed wjazdem do Włoch.</p></div>
      <div class="route-step last"><h4>4. Włochy: Tarvisio → Udine → Wenecja → Werona → Jezioro Garda</h4><p>~300 km · ok. 3h. Autostrada A4 płatna na bramkach. Zjazd Peschiera del Garda lub Desenzano. Tankowanie we Włoszech tylko na dystrybutorach <i>Self</i>.</p></div>`,
    fuelTipsHtml: `
      <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
        <li><b>⛽ Krok 1 – Polska (do pełna):</b> Zatankuj do pełna na A1 na MOP Mszana / Gorzyczki przed samą granicą CZ. W Polsce paliwo jest tańsze o 1,20–1,50 zł/l niż w Austrii i Włoszech.</li>
        <li><b>🇨🇿 Czy tankować w Czechach? NIE WARTO:</b> Tranzyt przez Czechy to tylko ~215 km (~15 l paliwa). Paliwo na czeskiej autostradzie D1 bywa drogie (ponad 7 zł/l). Z polskim pełnym bakiem spokojnie przejedziecie Czechy i dojedziecie w głąb Austrii bez tankowania!</li>
        <li><b>🚫 Krok 2 – Austria (nie tankuj przy autostradzie A2!):</b> Stacje bezpośrednio przy austriackiej autostradzie narzucają marże wyższe o <b>0,30–0,45 €/litr</b> (~1,50–2,00 zł/l drożej!).</li>
        <li><b>💡 Krok 3 – Zjazd w Karyntii (oszczędność 50–70 zł na baku):</b> Zjedź 1–2 km z A2 na stację miejską tuż przed granicą z Włochami:
          <br>• Węzeł <b>Villach-Faaker See:</b> stacje <i>Jet</i> lub <i>Hofer Diskont</i> (ul. Maria Gailer Str.)
          <br>• Węzeł <b>Arnoldstein:</b> stacja <i>Turmöl</i> (ostatni zjazd przed granicą Tarvisio).</li>
        <li><b>🇮🇹 Krok 4 – Włochy (Self vs Servito):</b> We Włoszech unikaj dystrybutorów z obsługą (<b>Servito</b> – dopłata nawet +0,30 €/l!). Podjeżdżaj wyłącznie pod dystrybutory samoobsługowe (<b>Self</b>).</li>
      </ul>`,
    sites: [
      {
        isEurocamp: true,
        eurocampCode: 'IL019',
        directVendor: 'Booking.com / kemping bezpośrednio',
        directFactor: 1.12,
        name: 'Camping Bella Italia',
        city: 'Peschiera del Garda',
        lat: 45.4445,
        lon: 10.6765,
        desc: 'Największy i najbardziej znany kemping na południu Gardy. Ogromny kompleks basenów, bezpośrednie zejście do jeziora i promenady do centrum.',
        unit: 'Happy Premium / Lago Family (2 sypialnie)',
        tag: 'Rodzinny · baseny',
        color: '#096c88',
        verdict: 'Super baseny w cenie · Sprzątanie własne bez opłat (OK) · Kaucja zwrotna 100 €',
        minEur: 115,
        maxEur: 155,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 50 €; pościel: ~12–15 €/os.; kaucja: 100 €',
        linen: '<b>Opcjonalnie płatna:</b> ok. 12–15 € / zestaw pojedynczy, ręczniki ok. 8–10 €/os. <br>💡 <b>Rekomendacja:</b> Przywieźcie z domu własne poszewki i prześcieradła (0 zł).',
        deposit: '<b>100 €</b> (gotówka lub preautoryzacja). Zwracana po oddaniu czystego aneksu kuchennego i wyrzuceniu śmieci.',
        seasonCurve: [75, 110, 135, 210, 260, 95],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 € zamraża gotówkę na czas wyjazdu', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalnie płatna (własna z domu = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Sprzątanie własne w cenie (brak przymusowej opłaty)', pts: +6 },
          { type: 'bonus', text: 'Olbrzymia infrastruktura wodno-basenowa w cenie', pts: +14 },
          { type: 'bonus', text: 'Bezpośrednie wyjście na promenadę do centrum Peschiera', pts: +8 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/jezioro-garda/camping-bella-italia'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IL020',
        directVendor: 'Booking.com / Albatross Reisen',
        directFactor: 1.08,
        name: 'Camping Cisano & San Vito',
        city: 'Bardolino / Cisano',
        lat: 45.5193,
        lon: 10.7303,
        desc: 'Położony tuż przy malowniczej promenadzie pieszo-rowerowej łączącej Lazise z Bardolino. Prywatna plaża trawiasto-piaskowa i baseny.',
        unit: 'Mobile Home Mars / Comfort (2 sypialnie)',
        tag: 'Plaża · promenada',
        color: '#e67e22',
        verdict: 'Super promenada i plaża · W Albatross klimatyzacja w cenie!',
        minEur: 110,
        maxEur: 145,
        extras: 'Klimatyzacja: w cenie (Albatross); sprzątanie: 60 € doliczane przy rezerwacji; kaucja: 100 €',
        linen: '<b>Opcjonalnie płatna:</b> wypożyczenie ok. 13–16 €/os. lub własne komplety z domu (0 zł).',
        deposit: '<b>100 €</b> przy odbiorze kluczy.',
        seasonCurve: [70, 100, 125, 195, 240, 85],
        penalties: [
          { type: 'penalty', text: 'Sprzątanie końcowe: 60 € doliczane przez operatora Albatross', pts: -14 },
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku (w ofercie Albatross)', pts: +14 },
          { type: 'bonus', text: 'Wspaniała lokalizacja przy promenadzie Bardolino-Lazise', pts: +12 },
          { type: 'bonus', text: 'Własna plaża trawiasto-piaskowa nad jeziorem', pts: +8 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/jezioro-garda/camping-cisano-san-vito'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IL022',
        directVendor: 'Booking.com / Del Garda Village Direct',
        directFactor: 1.10,
        name: 'Campeggio del Garda',
        city: 'Peschiera del Garda',
        lat: 45.4443,
        lon: 10.7040,
        desc: 'Spokojniejsza alternatywa w Peschierze, bezpośrednio nad brzegiem jeziora. Nowoczesne domki z zadaszonymi tarasami.',
        unit: 'Mobile Home Le Rose Deluxe',
        tag: 'Komfort · jezioro',
        color: '#27ae60',
        verdict: '🚨 SPADEK W RANKINGU: Narzucona opłata 50 € za sprzątanie płatna ZAWSZE',
        minEur: 105,
        maxEur: 135,
        extras: 'Sprzątanie: OBOWIĄZKOWE 50 €/domek (100 € za 2 domki!); pościel: 12 €/os.; kaucja: 100 €',
        linen: '<b>Opcjonalnie płatna:</b> wypożyczenie pościeli ok. 12 €/os. lub własna z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [65, 95, 120, 180, 220, 80],
        penalties: [
          { type: 'penalty', text: 'BEZWZGLĘDNA OPŁATA ZA SPRZĄTANIE: 50 €/domek (100 € za 2 domki)', pts: -25 },
          { type: 'penalty', text: 'Kaucja 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalnie płatna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Bardzo atrakcyjna cena wyjściowa za nocleg', pts: +12 },
          { type: 'bonus', text: 'Nowoczesny standard domków Le Rose Deluxe', pts: +8 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/jezioro-garda/camping-del-garda'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Booking.com / Strona resortu 5★',
        directFactor: 1.0,
        name: 'San Francesco Camping Village',
        city: 'Desenzano del Garda',
        lat: 45.4602,
        lon: 10.5886,
        desc: 'Obiekt 5-gwiazdkowy u nasady półwyspu Sirmione. Najwyższy standard wyposażenia, park wodny i bliskość zamku Scaligerich.',
        unit: 'Garda Comfort / Superior 4+1',
        tag: 'Standard 5★ · Sirmione',
        color: '#8e44ad',
        verdict: 'Standard 5★ i klimatyzacja w cenie · Brak opłat za sprzątanie (OK)',
        minEur: 130,
        maxEur: 180,
        extras: 'Sprzątanie: w cenie (0 zł); klimatyzacja: w cenie; pościel: ~13 €/os.; kaucja: 100 €',
        linen: 'Pakiety pościeli podwyższonego standardu (~13–15 €/os.) lub własne z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [95, 130, 155, 240, 295, 115],
        penalties: [
          { type: 'penalty', text: 'Najwyższa cena bazowa (130–180 €)', pts: -18 },
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalnie płatna', pts: -2 },
          { type: 'bonus', text: 'Sprzątanie końcowe w cenie domku', pts: +6 },
          { type: 'bonus', text: 'Klimatyzacja BEZPŁATNA i wliczona w stawkę', pts: +18 },
          { type: 'bonus', text: 'Standard 5-gwiazdkowy i lokalizacja pod Sirmione', pts: +14 }
        ],
        url: 'https://www.campingsanfrancesco.com/en/'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Baia Holiday Direct (baiaholiday.com)',
        directFactor: 1.0,
        name: 'Baia Holiday Garda See',
        city: 'Moniga del Garda',
        lat: 45.5316,
        lon: 10.5387,
        desc: 'Kameralny kemping po zachodniej stronie jeziora, położony w gaju oliwnym z łagodnym zejściem do wody. Cisza i relaks.',
        unit: 'Baia Comfort / Sunêlia Classic',
        tag: 'Spokój · gaj oliwny',
        color: '#16a085',
        verdict: 'Najtańszy pobyt bazowy · Sprzątanie własne (OK) · Kameralny klimat',
        minEur: 100,
        maxEur: 140,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 45–50 €; kaucja: 100 €',
        linen: 'Komplety pościeli opcjonalne (ok. 12–14 €/os.) lub własne z Polski.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [60, 90, 120, 175, 215, 75],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalnie płatna', pts: -2 },
          { type: 'bonus', text: 'Sprzątanie własne w cenie (0 zł)', pts: +6 },
          { type: 'bonus', text: 'Najniższa cena bazowa (od 100 €)', pts: +16 },
          { type: 'bonus', text: 'Kameralna atmosfera w gaju oliwnym', pts: +10 }
        ],
        url: 'https://www.mybookingsite.io/inst/#home?propertyId=541NWwy5pRKgD3Gk7kQRzjLiz2xccBaTYxOTMz&JDRN=Y&lang=en&checkIn=2027-06-19&checkOut=2027-06-24&noofrooms=1&adult0=2&child0=1&RoomID=BLTEN,BLUXY,BNPRP,BNPR4'
      }
    ]
  },
  pisa: {
    name: 'Piza & Wybrzeże Toskanii',
    shortName: 'Piza / Toskania',
    title: 'Piza & Wybrzeże Toskanii · Kempingi nad Morzem',
    routeTarget: 'Piza & Wybrzeże Tyrreńskie (Marina di Pisa / Viareggio)',
    distanceOneWay: 1480,
    distanceRoundtrip: 2960,
    mapCenter: [43.72, 10.35],
    mapZoom: 10,
    tollHeader: '🎟️ Winiety i opłaty drogowe (1 auto w obie strony)',
    tollHtml: `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Czechy:</b> e-winieta 10-dniowa ok. <b>270 CZK (~48 zł)</b>.</li>
        <li><b>Austria:</b> e-winieta 10-dniowa ok. <b>11,50 € (~50 zł)</b>.</li>
        <li><b>Włochy:</b> autostrada Tarvisio – Padwa – Bolonia – Florencja – Piza ok. <b>44 € w 1 stronę (~380 zł w 2 strony)</b>.</li>
        <li><b>Razem opłaty drogowe:</b> ok. <b>470 – 490 zł / auto</b> w obie strony.</li>
      </ul>`,
    timelineHtml: `
      <div class="route-step"><h4>1. Polska: Piastów → A2 → A1 Gorzyczki (granica CZ)</h4><p>~375 km · ok. 3.5h. Wyjazd A1 na południe. <b>Tankowanie do pełna:</b> MOP Mszana / Gorzyczki tuż przed granicą.</p></div>
      <div class="route-step"><h4>2. Czechy: Ostrawa → Ołomuniec → Brno → Mikulov</h4><p>~215 km · ok. 2h 15 min. Czeska e-winieta (edalnice.cz). Płynny tranzyt bez tankowania przy autostradzie.</p></div>
      <div class="route-step"><h4>3. Austria: Wiedeń (S1) → Graz (A2) → Villach → Tarvisio</h4><p>~425 km · ok. 4.5h. Austriacka e-winieta (asfinag.at). <b>Strategiczne tankowanie:</b> zjedź 1–2 km z A2 na stację miejską w Villach lub Arnoldstein (Jet / Hofer) – zaoszczędzisz 50–70 zł na baku przed wjazdem do Włoch!</p></div>
      <div class="route-step"><h4>4. Włochy Północne: Tarvisio → Udine → Padwa → Bolonia (A13)</h4><p>~330 km · ok. 3.5h. Przejazd przez Nizinę Padańską autostradą A23/A4/A13 do węzła Bolonia.</p></div>
      <div class="route-step last"><h4>5. Apeniny & Toskania: Bolonia → Florencja (A1) → Piza / Wybrzeże (A11)</h4><p>~135 km · ok. 1.5h. Nowoczesny tunel Variante di Valico przez Apeniny, zjazd A11 prosto na kempingi nad morzem (Viareggio / Marina di Pisa / Tirrenia).</p></div>`,
    fuelTipsHtml: `
      <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
        <li><b>⛽ Krok 1 – Polska (do pełna):</b> Ostatnie tankowanie po polskich stawkach na MOP Mszana / Gorzyczki (A1).</li>
        <li><b>🇨🇿 Czy tankować w Czechach? NIE WARTO:</b> Odcinek czeski to zaledwie ~215 km. Czeskie stacje autostradowe są drogie – tankuj w Polsce do pełna i jedź bez zatrzymywania na stacjach aż do Karyntii.</li>
        <li><b>🚫 Krok 2 – Austria (omijaj MOP-y przy A2):</b> Ceny przy autostradzie w Austrii są wyższe nawet o 0,35–0,45 €/l (~1,50–2,00 zł/l).</li>
        <li><b>💡 Krok 3 – Zjazd w Karyntii (Villach / Arnoldstein):</b> Zjedź 1–2 km z autostrady A2 na stację <i>Jet</i> lub <i>Hofer Diskont</i> w Villach lub <i>Turmöl</i> w Arnoldstein. Zatankuj do pełna przed granicą włoską!</li>
        <li><b>🇮🇹 Krok 4 – Włochy (Toskania):</b> Na autostradach A1/A11 paliwo przekracza 1.90 €/l. Zjedź na stacje podmiejskie (np. Conad, Eni Self) i tankuj wyłącznie na dystrybutorach <b>Self</b>.</li>
      </ul>`,
    sites: [
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Booking.com / Recepcja Paradiso',
        directFactor: 1.0,
        name: 'Camping Paradiso',
        city: 'Torre del Lago / Viareggio',
        lat: 43.8322,
        lon: 10.2785,
        desc: 'Położony w sercu parku krajobrazowego w cieniu lasu piniowego, 18 km na północ od Pizy. Darmowy bus dowozi na szeroką, bezpłatną piaszczystą plażę.',
        unit: 'Mobile Home Comfort 4+1 (2 sypialnie)',
        tag: 'Piaszczysta plaża · las piniowy',
        color: '#096c88',
        verdict: 'Wspaniała piaszczysta plaża · Basen z brodzikiem · 20 min autem do Krzywej Wieży',
        minEur: 110,
        maxEur: 150,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 50 €; pościel: 12 €/os.; kaucja: 100 €; darmowy bus na plażę',
        linen: '<b>Opcjonalnie:</b> 12 €/osoba lub bezpłatnie własne prześcieradła i poszewki z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej przy zameldowaniu.',
        seasonCurve: [70, 105, 130, 205, 255, 90],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna z domu = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Szeroka, darmowa piaszczysta plaża z łagodnym wejściem', pts: +14 },
          { type: 'bonus', text: 'Bezpłatny bus plażowy co 15 minut spod recepcji', pts: +8 },
          { type: 'bonus', text: 'Tylko 18 km od Piazza dei Miracoli (Piza)', pts: +10 }
        ],
        url: 'https://campeggioparadisoviareggio.com/'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Recepcja kempingu St. Michael',
        directFactor: 1.0,
        name: 'Camping Village St. Michael',
        city: 'Marina di Pisa / Tirrenia',
        lat: 43.6492,
        lon: 10.3015,
        desc: 'Kemping najbliżej Pizy (zaledwie 14 km!). Usytuowany w prywatnym lesie dębowo-sosnowym, oferuje prywatną plażę i spokój z dala od miejskiego gwaru.',
        unit: 'Mobile Home Riviera (2 sypialnie)',
        tag: 'Najbliżej Pizy (14 km) · prywatna plaża',
        color: '#27ae60',
        verdict: 'Lokalizacyjny hit: 15 minut do centrum Pizy i plaża na miejscu',
        minEur: 105,
        maxEur: 145,
        extras: 'Klimatyzacja: w cenie; sprzątanie: 50 € lub własne; pościel: 12 €/os.; kaucja: 100 €',
        linen: 'Komplety pościeli 12 €/os. lub przywieziona własna bielizna pościelowa.',
        deposit: '<b>100 €</b> kaucji zwrotnej w gotówce.',
        seasonCurve: [65, 100, 125, 195, 240, 85],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Błyskawiczny dojazd do Pizy (14 km / 18 min)', pts: +16 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +12 },
          { type: 'bonus', text: 'Kameralna plaża i cień wiekowych sosen', pts: +8 }
        ],
        url: 'https://www.campingstmichael.eu/'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Booking.com / Calambrone Direct',
        directFactor: 1.0,
        name: 'Camping Mare e Sole',
        city: 'Calambrone / Tirrenia',
        lat: 43.6015,
        lon: 10.3002,
        desc: 'Położony bezpośrednio przy wydmach morskich w Calambrone. Z domków wychodzi się prosto na piaszczystą plażę bez przekraczania ruchliwej drogi.',
        unit: 'Mobile Home Sole Classic (4 os.)',
        tag: 'Bezpośrednio na plaży · basen',
        color: '#e67e22',
        verdict: 'Bezpieczne dojście na plażę dla dzieci · Bardzo dobra relacja ceny do standardu',
        minEur: 95,
        maxEur: 135,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 45 €; pościel: 11 €/os.; kaucja: 100 €; parking w cenie',
        linen: 'Możliwość wypożyczenia (11 €/os.) lub własna pościel.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [60, 90, 115, 180, 225, 80],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Wyjście bezpośrednio na plażę bez przechodzenia przez ulicę', pts: +16 },
          { type: 'bonus', text: 'Najniższa cena za nocleg w rejonie Pizy (od 95 €)', pts: +14 },
          { type: 'bonus', text: 'Duży basen pływacki i brodzik dla dzieci', pts: +8 }
        ],
        url: 'https://www.campingmareesole.it/'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Booking.com / Versilia Direct',
        directFactor: 1.0,
        name: 'Camping Village Internazionale Versilia',
        city: 'Marina di Massa',
        lat: 44.0221,
        lon: 10.1085,
        desc: 'Kemping na słynnej Riwierze Versilia, 35 km na północ od Pizy z widokiem na Alpy Apuańskie. Szeroka plaża z drobnym, jasnym piaskiem.',
        unit: 'Mobile Home Deluxe Versilia 4 os.',
        tag: 'Riwiera Versilia · płytkie morze',
        color: '#8e44ad',
        verdict: 'Wysoki standard domków · Piaszczysta plaża Versilia z łagodnym zejściem',
        minEur: 115,
        maxEur: 160,
        extras: 'Klimatyzacja: w cenie; sprzątanie: 50 € lub własne; kaucja: 100 €',
        linen: 'Opcja wypożyczenia pościeli (13 €/os.) lub zabrania własnej.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [75, 110, 135, 215, 265, 95],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +12 },
          { type: 'bonus', text: 'Znakomita, piaszczysta plaża z bardzo płytką wodą przy brzegu', pts: +12 },
          { type: 'bonus', text: 'Elegancka promenada z kawiarniami i lodziarniami', pts: +8 }
        ],
        url: 'https://www.campingversiliamare.it/'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IN022',
        directVendor: 'Human Company Direct (huopenair.com)',
        directFactor: 1.14,
        name: 'Hu Park Albatros Village',
        city: 'San Vincenzo (Wybrzeże Etruskie)',
        lat: 43.0235,
        lon: 10.5367,
        desc: 'Najsłynniejszy megakemping Toskanii. Ogromny kompleks basenów laguna z miękkim dnem, park linowy, 80 km na południe od Pizy przy dziewiczych plażach Rimigliano.',
        unit: 'Hu stay Easy / Smart L (2 sypialnie)',
        tag: 'Mega Aquapark · TOP Toskania',
        color: '#d35400',
        verdict: 'Najlepsze baseny w Toskanii · Idealna baza na Pizę, Florencję i Elbę',
        minEur: 135,
        maxEur: 195,
        extras: 'Sprzątanie: w cenie domku; klimatyzacja: w cenie; pościel: w cenie w wybranych pakietach; kaucja: 100 €',
        linen: 'Pościel dostępna w pakietach operatora lub bezpłatnie własna.',
        deposit: '<b>100 €</b> (blokada na karcie).',
        seasonCurve: [90, 130, 160, 250, 310, 110],
        penalties: [
          { type: 'penalty', text: 'Wyższa stawka bazowa (od 135 €)', pts: -16 },
          { type: 'penalty', text: 'Dystans do plaży (ok. 800m pieszo przez las lub ciuchcią)', pts: -6 },
          { type: 'bonus', text: 'Bezkonkurencyjny kompleks basenów z lagunami dla dzieci', pts: +18 },
          { type: 'bonus', text: 'Klimatyzacja i sprzątanie końcowe w cenie', pts: +14 },
          { type: 'bonus', text: 'Dziewicza plaża Parku Naturalnego Rimigliano', pts: +10 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/toskania-i-elba/camping-hu-park-albatros-village'
      }
    ]
  },
  sardinia: {
    name: 'Sardynia (prom z Livorno)',
    shortName: 'Sardynia',
    title: 'Sardynia · Rajskie Plaże i Prom (8 osób)',
    routeTarget: 'Sardynia (dojazd przez port Livorno + prom)',
    distanceOneWay: 1520,
    distanceRoundtrip: 3040,
    mapCenter: [40.50, 9.20],
    mapZoom: 8,
    tollHeader: '🎟️ Winiety, autostrady i prom na Sardynię (dla 1 auta)',
    tollHtml: `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Winiety CZ + AT:</b> ok. <b>100 zł</b> w obie strony.</li>
        <li><b>Autostrada Włochy (Tarvisio → Livorno):</b> ok. <b>44 € w 1 stronę (~380 zł w 2 strony)</b>.</li>
        <li><b>Prom nocny Livorno ⇄ Olbia / Golfo Aranci:</b> ok. <b>320 – 460 € w obie strony</b> za 1 auto + kabinę sypialną 4-osobową.</li>
        <li><b>Łączny koszt dojazdu (opłaty + prom):</b> ok. <b>1 900 – 2 400 zł / auto</b> w obie strony.</li>
      </ul>`,
    timelineHtml: `
      <div class="route-step"><h4>1. Polska → Austria → Włochy: Piastów → Tarvisio</h4><p>~1 015 km · ok. 10.5h. Przejazd do granicy włoskiej A1/A2.</p></div>
      <div class="route-step"><h4>2. Włochy ląd: Tarvisio → Bolonia → Port Livorno</h4><p>~470 km · ok. 4.5h. Zjazd prosto do terminalu promowego w Livorno (Porto Mediceo).</p></div>
      <div class="route-step"><h4>3. Nocny prom morski: Livorno → Olbia / Golfo Aranci</h4><p>Wypłynięcie ok. 21:30–22:30. Nocleg w klimatyzowanej 4-osobowej kabinie z prysznicem. Przypłynięcie rano ok. 06:30–07:00.</p></div>
      <div class="route-step last"><h4>4. Sardynia: Olbia → Kemping</h4><p>~30 – 80 km · ok. 40–60 min malowniczą trasą na wybrzeże.</p></div>`,
    sites: [
      {
        isEurocamp: true,
        eurocampCode: 'SA011',
        directVendor: 'Baia Holiday Direct (baiaholiday.com)',
        directFactor: 1.10,
        name: 'Camping Village Baia Blu La Tortuga',
        city: 'Vignola Mare / Aglientu',
        lat: 41.1305,
        lon: 9.0602,
        desc: 'Położony w stuletnim lesie piniowym tuż przy lazurowej zatoce z białym piaskiem. Nowy park wodny z basenem z falami i zjeżdżalniami.',
        unit: 'Baia Comfort / Blu Romantic (2 sypialnie)',
        tag: 'Północna Sardynia · biały piasek',
        color: '#096c88',
        verdict: 'Karaibski kolor wody · Nowy aquapark z falami · Bezpośrednio przy plaży',
        minEur: 125,
        maxEur: 175,
        extras: 'Klimatyzacja: w cenie; sprzątanie: własne (0 zł) · opcjonalnie 50 €; pościel: 13 €/os.; kaucja: 100 €',
        linen: 'Komplety pościeli opcjonalnie (13 €/os.) lub bezpłatnie własne z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [80, 115, 145, 230, 280, 100],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +14 },
          { type: 'bonus', text: 'Znakomity park wodny z basenem z falami', pts: +14 },
          { type: 'bonus', text: 'Bezpośrednie wyjście na lazurową plażę z białym piaskiem', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/sardynia/camping-baia-blu-la-tortuga'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Baia Holiday Direct (baiaholiday.com)',
        directFactor: 1.0,
        name: 'Centro Vacanze Isuledda',
        city: 'Cannigione / Costa Smeralda',
        lat: 41.1352,
        lon: 9.4385,
        desc: 'Usytuowany na prywatnym półwyspie w sercu Szmaragdowego Wybrzeża, otoczony krystalicznymi zatoczkami z widokiem na archipelag La Maddalena.',
        unit: 'Mobile Home Baia Sardinia / Superior',
        tag: 'Costa Smeralda · widok na wyspy',
        color: '#2980b9',
        verdict: 'Luksusowe otoczenie Costa Smeralda · Własna marina i plaże z 3 stron',
        minEur: 140,
        maxEur: 210,
        extras: 'Klimatyzacja: w cenie; sprzątanie: w cenie lub własne; kaucja: 100 €; centrum SPA',
        linen: 'Pakiety pościeli dostępne na miejscu lub własne komplety.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [95, 135, 170, 260, 320, 120],
        penalties: [
          { type: 'penalty', text: 'Najwyższa cena bazowa na Sardynii (od 140 €)', pts: -18 },
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Niezrównane położenie na prywatnym cyplu Costa Smeralda', pts: +16 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę', pts: +12 },
          { type: 'bonus', text: 'Kilka piaszczystych zatoczek wokół kempingu', pts: +12 }
        ],
        url: 'https://www.baiaholiday.com/en/destinations/sardinia/centro-vacanze-isuledda/'
      },
      {
        isEurocamp: true,
        eurocampCode: 'SA021',
        directVendor: 'Baia Holiday Direct (baiaholiday.com)',
        directFactor: 1.08,
        name: 'Camping Village Laguna Blu',
        city: 'Alghero / Fertilia',
        lat: 40.5985,
        lon: 8.2815,
        desc: 'Położony naprzeciwko rezerwatu przyrody i plaży z białym piaskiem na Riwierze Koralowej. Park wodny ze strefą wellness i grami wodnymi.',
        unit: 'Baia Relax / Comfort Plus (2 sypialnie)',
        tag: 'Alghero · aquapark & wellness',
        color: '#16a085',
        verdict: 'Świetna baza wypadowa do zabytkowego Alghero i jaskiń Neptuna',
        minEur: 115,
        maxEur: 165,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 50 €; klimatyzacja: w cenie; kaucja: 100 €',
        linen: 'Wypożyczenie pościeli lub własne poszewki bez opłat.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [75, 110, 138, 220, 270, 95],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Nowoczesny aquapark ze strefą hydromasaży', pts: +14 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę', pts: +12 },
          { type: 'bonus', text: 'Bliskość urokliwego miasteczka Alghero (kataloński klimat)', pts: +8 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/sardynia/camping-laguna-blu'
      },
      {
        isEurocamp: true,
        eurocampCode: 'SA015',
        directVendor: 'Booking.com Direct',
        directFactor: 1.07,
        name: 'Camping Bella Sardinia',
        city: 'Torre del Pozzo / Oristano',
        lat: 40.0982,
        lon: 8.4985,
        desc: 'Otoczony naturalnym lasem sosnowym nad długą piaszczystą plażą Is Arenas. Bardzo autentyczny, spokojny sardyński klimat z dala od tłumów.',
        unit: 'Mobile Home Acqua / Natura 4 os.',
        tag: 'Dzika przyroda · plaża Is Arenas',
        color: '#27ae60',
        verdict: 'Najtańszy pobyt na Sardynii · Dzika, niezatłoczona plaża i sosnowy cień',
        minEur: 95,
        maxEur: 140,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 45 €; pościel: 11 €/os.; kaucja: 100 €',
        linen: 'Komplety pościeli 11 €/os. lub własne z Polski.',
        deposit: '<b>100 €</b> kaucji zwrotnej w gotówce.',
        seasonCurve: [60, 90, 118, 185, 230, 80],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Najniższa cena za domek na Sardynii (od 95 €)', pts: +16 },
          { type: 'bonus', text: 'Kilometry piaszczystej, dzikiej plaży Is Arenas', pts: +12 },
          { type: 'bonus', text: 'Głęboki cień sosnowego lasu (idealne w upały)', pts: +8 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/sardynia/camping-village-bella-sardinia'
      },
      {
        isEurocamp: true,
        eurocampCode: 'SA022',
        directVendor: 'Recepcja 4 Mori Direct',
        directFactor: 1.12,
        name: '4 Mori Family Village',
        city: 'Muravera / Costa Rei',
        lat: 39.3685,
        lon: 9.6102,
        desc: 'Wioska rodzinna nad bajeczną plażą Costa Rei na południowym wschodzie. Krystaliczna, płytka woda i drobny piasek – absolutny raj dla dzieci.',
        unit: 'Mobile Home Gabbiano / Ginepro 4 os.',
        tag: 'Costa Rei · raj dla dzieci',
        color: '#8e44ad',
        verdict: 'Jedna z najpiękniejszych plaż Europy · Znakomite animacje i baseny',
        minEur: 130,
        maxEur: 190,
        extras: 'Sprzątanie: w cenie; klimatyzacja: w cenie; pościel: w cenie w wybranych ofertach; kaucja: 100 €',
        linen: 'Dostępne pakiety pościeli lub własna z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [85, 125, 155, 245, 305, 110],
        penalties: [
          { type: 'penalty', text: 'Wyższa cena wyjściowa (od 130 €)', pts: -14 },
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Plaża Costa Rei z turkusową, płytką wodą (idealna dla dzieci)', pts: +18 },
          { type: 'bonus', text: 'Klimatyzacja i sprzątanie końcowe w cenie', pts: +14 },
          { type: 'bonus', text: 'Wzorowa infrastruktura rodzinna i basenowa', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/sardynia/camping-4-mori-family-village'
      }
    ]
  },
  venice: {
    name: 'Wenecja & Riwiera Adriatyku',
    shortName: 'Wenecja',
    title: 'Wenecja & Riwiera Adriatyku · Kempingi nad Morzem',
    routeTarget: 'Riwiera Wenecka (Cavallino / Jesolo / Caorle)',
    distanceOneWay: 1240,
    distanceRoundtrip: 2480,
    mapCenter: [45.50, 12.60],
    mapZoom: 10,
    tollHeader: '🎟️ Winiety i opłaty drogowe (1 auto w obie strony)',
    tollHtml: `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Czechy:</b> e-winieta 10-dniowa ok. <b>270 CZK (~48 zł)</b>.</li>
        <li><b>Austria:</b> e-winieta 10-dniowa ok. <b>11,50 € (~50 zł)</b>.</li>
        <li><b>Włochy:</b> autostrada A23/A4 granica Tarvisio – San Donà di Piave / Mestre ok. <b>18 € w 1 stronę (~155 zł w 2 strony)</b>.</li>
        <li><b>Razem opłaty drogowe:</b> ok. <b>255 – 275 zł / auto</b> w obie strony (najtańszy dojazd ze wszystkich regionów!).</li>
      </ul>`,
    timelineHtml: `
      <div class="route-step"><h4>1. Polska: Piastów → A2 → A1 Gorzyczki (granica CZ)</h4><p>~375 km · ok. 3.5h. Szybki przejazd autostradą A1. <b>Tankowanie:</b> MOP Gorzyczki przed granicą czeską.</p></div>
      <div class="route-step"><h4>2. Czechy: Ostrawa → Ołomuniec → Brno → Mikulov</h4><p>~215 km · ok. 2h 15 min. E-winieta czeska (edalnice.cz). Płynny tranzyt bez tankowania na MOP-ach.</p></div>
      <div class="route-step"><h4>3. Austria: Wiedeń (S1) → Graz (A2) → Villach → Tarvisio</h4><p>~425 km · ok. 4.5h. E-winieta austriacka (asfinag.at). <b>Główne tankowanie tranzytowe:</b> zjazd 1–2 km z A2 w Villach lub Arnoldstein (Jet / Hofer / Turmöl) tuż przed wjazdem do Włoch.</p></div>
      <div class="route-step last"><h4>4. Włochy: Tarvisio → Udine → San Donà di Piave → Cavallino / Caorle</h4><p>~225 km · ok. 2h 15 min. Autostrada A23/A4 (bramki ~18 €). Zjazd San Donà/Noventa omija zatory Mestre i prowadzi prosto na półwysep Cavallino i do Caorle.</p></div>`,
    fuelTipsHtml: `
      <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
        <li><b>⛽ Krok 1 – Polska (do pełna):</b> Zatankuj do pełna na MOP Gorzyczki (A1) przed granicą z Czechami.</li>
        <li><b>🇨🇿 Czy tankować w Czechach? NIE WARTO:</b> Od granicy PL do granicy AT jest tylko ~215 km. Na pełnym baku z Polski dojedziecie aż pod włoską granicę (Villach/Arnoldstein).</li>
        <li><b>🚫 Krok 2 – Austria (nie tankuj na autostradzie):</b> Ceny przy A2 w Austrii mają narzut rzędu 0,35–0,45 €/l.</li>
        <li><b>💡 Krok 3 – Tani zjazd w Villach / Arnoldstein:</b> Zjedź 1–2 km z A2 na stację miejską <i>Jet</i> lub <i>Hofer</i> w Villach lub <i>Turmöl</i> w Arnoldstein. Zatankowany bak wystarczy na dojazd nad Adriatyk i powrót!</li>
        <li><b>🇮🇹 Krok 4 – Wybrzeże Weneckie:</b> Na miejscu w Cavallino, Jesolo i Caorle tankuj na lokalnych stacjach samoobsługowych (<b>Self</b>), np. Eni, Beyfin.</li>
      </ul>`,
    sites: [
      {
        isEurocamp: true,
        eurocampCode: 'IA022',
        directVendor: 'Marina di Venezia Direct',
        directFactor: 1.15,
        name: 'Camping Marina di Venezia',
        city: 'Punta Sabbioni / Cavallino-Treporti',
        lat: 45.4328,
        lon: 12.4332,
        desc: 'Jeden z najbardziej luksusowych 5★ kempingów w Europie. Położony przy szerokiej piaszczystej plaży z kompleksem AquaMarina Park. Zaledwie 2 km od przystani Punta Sabbioni, skąd tramwaj wodny (vaporetto) płynie 35 min prosto pod Plac św. Marka w Wenecji!',
        unit: 'Mobile Home Azure Lounge / Comfort (2-3 sypialnie)',
        tag: '5★ Aquapark · 35 min do Wenecji',
        color: '#096c88',
        verdict: 'TOP 1 w Europie · Własna promenada handlowa · Bezstresowy rejs do Wenecji',
        minEur: 125,
        maxEur: 180,
        extras: 'Sprzątanie: własne (0 zł) · opcjonalnie 50 €; klimatyzacja: w cenie; kaucja: 100 €; wstęp do aquaparku w cenie',
        linen: '<b>Opcjonalnie:</b> wypożyczenie pościeli (ok. 13–16 €/os.) lub własne komplety z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej przy zameldowaniu.',
        seasonCurve: [80, 115, 145, 235, 290, 100],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Olbrzymi aquapark z podgrzewanymi basenami i falami', pts: +18 },
          { type: 'bonus', text: 'Błyskawiczny rejs do Wenecji (Punta Sabbioni 2 km)', pts: +16 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +14 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/adriatyk/camping-marina-di-venezia'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IA015',
        directVendor: 'Booking.com / Ca Savio Direct',
        directFactor: 1.08,
        name: 'Camping Ca Savio',
        city: 'Cavallino-Treporti',
        lat: 45.4520,
        lon: 12.4645,
        desc: 'Klasyczny, zielony kemping w naturalnym lesie piniowym tuż przy szerokiej, piaszczystej plaży z łagodnym zejściem do Adriatyku. Spokojna atmosfera, 2 kompleksy basenowe i tylko 4 km do Punta Sabbioni.',
        unit: 'Mobile Home Azure / Classic (2 sypialnie)',
        tag: 'Piaszczysta plaża · naturalny cień',
        color: '#27ae60',
        verdict: 'Super relacja ceny do jakości · Cień sosen · Świetna baza na Wenecję',
        minEur: 100,
        maxEur: 140,
        extras: 'Klimatyzacja: w cenie; sprzątanie: własne (0 zł) lub 45 €; pościel: 12 €/os.; kaucja: 100 €',
        linen: 'Możliwość wypożyczenia pościeli (12 €/os.) lub zabrania własnej.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [65, 95, 120, 185, 230, 80],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Bardzo atrakcyjna cena wyjściowa za domek', pts: +14 },
          { type: 'bonus', text: 'Bezpośrednie wyjście na szeroką plażę bez ulicy', pts: +14 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/adriatyk/camping-ca-savio'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IA012',
        directVendor: 'Pra delle Torri Direct',
        directFactor: 1.14,
        name: 'Centro Vacanze Pra delle Torri',
        city: 'Caorle / Duna Verde (~50 km od Wenecji)',
        lat: 45.5786,
        lon: 12.8122,
        desc: 'Legendarny mega-resort rodzinny nad samym morzem. Imponujący park wodny 34 000 m² z wyspą piratów i zjeżdżalniami, Activity Park dla młodzieży, pole golfowe i piaszczysta plaża.',
        unit: 'Mobile Home Azure Plus / Premium (3 sypialnie)',
        tag: 'Mega Aquapark 34 000 m² · TOP Caorle',
        color: '#d35400',
        verdict: 'Najlepszy park wodny na północnym Adriatyku · Niezrównana infrastruktura sportowa',
        minEur: 135,
        maxEur: 195,
        extras: 'Sprzątanie: w cenie domku; klimatyzacja: w cenie; kaucja: 100 €; wstęp do parku wodnego w cenie',
        linen: 'Pościel dostępna w pakietach operatora lub własna z domu.',
        deposit: '<b>100 €</b> (blokada na karcie).',
        seasonCurve: [90, 130, 160, 250, 310, 110],
        penalties: [
          { type: 'penalty', text: 'Wyższa cena bazowa (od 135 €)', pts: -16 },
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Bezkonkurencyjny park wodny 34 000 m² w cenie', pts: +18 },
          { type: 'bonus', text: 'Klimatyzacja i sprzątanie końcowe w cenie', pts: +14 },
          { type: 'bonus', text: 'Wzorowa strefa plażowa i sportowa', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/adriatyk/camping-pra-delle-torri'
      },
      {
        isEurocamp: true,
        eurocampCode: 'IA038',
        directVendor: 'Booking.com / San Francesco Caorle',
        directFactor: 1.10,
        name: 'Camping Village San Francesco',
        city: 'Caorle (~55 km od Wenecji)',
        lat: 45.5842,
        lon: 12.8365,
        desc: 'Pięciogwiazdkowy ośrodek wypoczynkowy w Caorle. Posiada aż 9 basenów, park wodny ze zjeżdżalniami, bogaty program animacji i bezpośrednie zejście na zadbaną plażę. Tylko 10 minut do historycznego centrum Caorle.',
        unit: 'Mobile Home Comfort Plus / Azure (2 sypialnie)',
        tag: 'Standard 5★ · 9 basenów',
        color: '#8e44ad',
        verdict: 'Wysoki standard 5★ · Dużo basenów · Blisko malowniczego miasteczka Caorle',
        minEur: 120,
        maxEur: 170,
        extras: 'Klimatyzacja: w cenie; sprzątanie: w cenie; pościel: 13 €/os.; kaucja: 100 €',
        linen: 'Komplety pościeli na recepcji lub bezpłatnie własne prześcieradła.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [75, 110, 135, 220, 270, 95],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Standard 5★ i aż 9 basenów w cenie', pts: +14 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w stawkę domku', pts: +12 },
          { type: 'bonus', text: 'Piękne, zabytkowe miasteczko Caorle tuż obok', pts: +10 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/wlochy/adriatyk/camping-villaggio-san-francesco'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Booking.com / Isaholidays Direct',
        directFactor: 1.0,
        name: 'Isamar Holiday Village',
        city: 'Isolaverde di Chioggia (~55 km od Wenecji)',
        lat: 45.1762,
        lon: 12.3218,
        desc: 'Rozległa wioska wakacyjna położona na południowym skraju Laguny Weneckiej. Prywatna szeroka plaża, aquapark z 8 basenami, centrum jeździeckie i bliskość zabytkowej Chioggii, skąd odpływają bezpośrednie statki do Wenecji.',
        unit: 'Mobile Home Giove / Comfort 4 os.',
        tag: 'Prywatna plaża · Chioggia',
        color: '#16a085',
        verdict: 'Świetna baza na południe laguny · Spokojniejsza okolica · Blisko Małej Wenecji (Chioggia)',
        minEur: 105,
        maxEur: 150,
        extras: 'Klimatyzacja: w cenie; sprzątanie: 50 € lub własne; pościel: 12 €/os.; kaucja: 100 €; parking w cenie',
        linen: 'Możliwość wypożyczenia pościeli (12 €/os.) lub własna pościel.',
        deposit: '<b>100 €</b> kaucji zwrotnej w gotówce.',
        seasonCurve: [65, 100, 125, 195, 245, 85],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Szeroka prywatna plaża ze strefami sportowymi', pts: +14 },
          { type: 'bonus', text: 'Atrakcyjna cena za domek w szczycie czerwca', pts: +12 },
          { type: 'bonus', text: 'Urokliwy klimat portowego miasteczka Chioggia', pts: +8 }
        ],
        url: 'https://www.villaggioisamar.com/'
      }
    ]
  },
  istria: {
    name: 'Chorwacja · Półwysep Istria',
    shortName: 'Istria (Chorwacja)',
    title: 'Chorwacja · Istria · Kempingi nad Morzem',
    routeTarget: 'Chorwacja · Istria (Poreč / Umag / Rovinj)',
    distanceOneWay: 1240,
    distanceRoundtrip: 2480,
    mapCenter: [45.22, 13.65],
    mapZoom: 10,
    tollHeader: '🎟️ Winiety i opłaty drogowe (1 auto w obie strony)',
    tollHtml: `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Czechy:</b> e-winieta 10-dniowa ok. <b>270 CZK (~48 zł)</b>.</li>
        <li><b>Austria:</b> e-winieta 10-dniowa ok. <b>11,50 € (~50 zł)</b>.</li>
        <li><b>Słowenia:</b> e-winieta tygodniowa <b>16 €</b> lub miesięczna <b>32 € (~140 zł)</b>.</li>
        <li><b>Chorwacja (Ipsilon Istriano):</b> autostrada A9 Bina Istra ok. <b>4 – 7 € w 1 stronę (~45 zł w 2 strony)</b>.</li>
        <li><b>Razem opłaty drogowe:</b> ok. <b>280 – 320 zł / auto</b> w obie strony (strefa Schengen – brak kontroli granicznych).</li>
      </ul>`,
    timelineHtml: `
      <div class="route-step"><h4>1. Polska: Piastów → A2 → A1 Gorzyczki (granica CZ)</h4><p>~375 km · ok. 3.5h. <b>Tankowanie do pełna:</b> MOP Mszana / Gorzyczki tuż przed granicą.</p></div>
      <div class="route-step"><h4>2. Czechy: Ostrawa → Ołomuniec → Brno → Mikulov</h4><p>~215 km · ok. 2h 15 min. Czeska e-winieta (edalnice.cz). Płynny tranzyt bez tankowania przy autostradzie.</p></div>
      <div class="route-step"><h4>3. Austria: Wiedeń (S1) → Graz (A2) → Spielfeld (granica SLO)</h4><p>~310 km · ok. 3h 15 min. Austriacka e-winieta (asfinag.at). Tani zjazd na tankowanie miejskie w Graz/Leibnitz.</p></div>
      <div class="route-step"><h4>4. Słowenia: Maribor → Lublana → Koper (A1)</h4><p>~220 km · ok. 2.5h. Słoweńska e-winieta (evinjeta.dars.si). Nowoczesna autostrada przez Alpy Julijskie.</p></div>
      <div class="route-step last"><h4>5. Chorwacja (Istria): Dragonja → Umag / Poreč / Vrsar (A9)</h4><p>~40–70 km · ok. 45 min. Autostrada Ipsilon Istriano prosto do resortów nad Adriatykiem.</p></div>`,
    fuelTipsHtml: `
      <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
        <li><b>⛽ Krok 1 – Polska (do pełna):</b> MOP Gorzyczki na A1.</li>
        <li><b>🇨🇿 Czechy:</b> Przejazd tranzytowy ~215 km bez tankowania na drogich stacjach D1.</li>
        <li><b>🇦🇹 Austria:</b> Zjazd 1 km z autostrady przed granicą w Leibnitz (stacje Hofer / Jet) pozwala zaoszczędzić ok. 1,50 zł na litrze.</li>
        <li><b>🇭🇷 Chorwacja:</b> Ceny paliw w Chorwacji są regulowane urzędowo co 2 tygodnie (ok. 1.45–1.52 €/l na stacjach INA / Petrol).</li>
      </ul>`,
    sites: [
      {
        isEurocamp: true,
        eurocampCode: 'CA014',
        directVendor: 'Plava Laguna Direct',
        directFactor: 1.12,
        name: 'Camping Bijela Uvala',
        city: 'Poreč / Funtana',
        lat: 45.1920,
        lon: 13.5975,
        desc: 'Jeden z najbardziej utytułowanych kempingów w Chorwacji. Otoczony lasem dębowym, z 4 słodkowodnymi kompleksami basenowymi, plażą Błękitnej Flagi i promenadą do urokliwego Poreča.',
        unit: 'Mobile Home Comfort / Azure (2 sypialnie)',
        tag: 'Poreč · 4 baseny · Błękitna Flaga',
        color: '#096c88',
        verdict: 'Wzorowa czystość morza · Genialne baseny w cenie · Cień sosen i dębów',
        minEur: 110,
        maxEur: 155,
        extras: 'Klimatyzacja: w cenie; sprzątanie: własne (0 zł) lub 50 €; pościel: 12 €/os.; kaucja: 100 €',
        linen: 'Wypożyczenie na recepcji lub własna pościel z domu (0 zł).',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [70, 105, 130, 210, 260, 90],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna (własna = 0 zł)', pts: -2 },
          { type: 'bonus', text: 'Krystaliczne morze z certyfikatem Błękitnej Flagi', pts: +16 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +14 },
          { type: 'bonus', text: 'Aż 4 zespoły basenowe ze strefami relaksu', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/chorwacja/istria/camping-bijela-uvala'
      },
      {
        isEurocamp: true,
        eurocampCode: 'CA011',
        directVendor: 'Valamar Direct',
        directFactor: 1.15,
        name: 'Lanterna Premium Camping Resort',
        city: 'Tar / Poreč',
        lat: 45.2975,
        lon: 13.5950,
        desc: 'Megakemping sieci Valamar na zalesionym półwyspie. Ogromny aquapark ze statkiem pirackim, kilometry zróżnicowanych plaż, strefa rodzinna Maro i bogata oferta gastronomiczna.',
        unit: 'Mobile Home Azure Lounge / Comfort Plus',
        tag: 'Mega Aquapark · Valamar 4★',
        color: '#d35400',
        verdict: 'TOP 1 dla rodzin z dziećmi na Istrii · Statek piracki i zjeżdżalnie',
        minEur: 125,
        maxEur: 185,
        extras: 'Sprzątanie: w cenie; klimatyzacja: w cenie; wstęp do aquaparku w cenie; kaucja: 100 €',
        linen: 'Pakiety pościeli dostępne lub własne poszewki.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [85, 120, 150, 240, 295, 105],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Jeden z najlepszych aquaparków rodzinnych w Chorwacji', pts: +18 },
          { type: 'bonus', text: 'Klimatyzacja i sprzątanie końcowe w cenie', pts: +14 },
          { type: 'bonus', text: 'Ogromna przestrzeń na półwyspie w sosnowym lesie', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/chorwacja/istria/camping-lanterna'
      },
      {
        isEurocamp: true,
        eurocampCode: 'CA023',
        directVendor: 'Plava Laguna Direct',
        directFactor: 1.10,
        name: 'Camping Park Umag',
        city: 'Umag / Karigador',
        lat: 45.3675,
        lon: 13.5480,
        desc: 'Położony najbliżej granicy ze Słowenią (najkrótszy dojazd!). Wielki kompleks basenowy o powierzchni 1700 m² z repliką statku piratów, eko-park i łagodne zatoczki kąpielowe.',
        unit: 'Mobile Home Classic / Comfort (2 sypialnie)',
        tag: 'Najbliższy dojazd · kompleks basenów',
        color: '#27ae60',
        verdict: 'Błyskawiczny dojazd od strony Słowenii · Super baseny dla dzieci',
        minEur: 105,
        maxEur: 150,
        extras: 'Klimatyzacja: w cenie; sprzątanie: własne (0 zł) lub 45 €; pościel: 12 €/os.; kaucja: 100 €',
        linen: 'Możliwość wypożyczenia lub własna pościel.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [65, 95, 125, 195, 245, 85],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Najszybszy dojazd (tuż za granicą w Umagu)', pts: +16 },
          { type: 'bonus', text: 'Kompleks basenowy 1700 m² w cenie pobytu', pts: +14 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę domku', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/chorwacja/istria/camping-park-umag'
      },
      {
        isEurocamp: true,
        eurocampCode: 'CA037',
        directVendor: 'Maistra Direct',
        directFactor: 1.10,
        name: 'Camping Valkanela',
        city: 'Vrsar / Funtana',
        lat: 45.1680,
        lon: 13.6060,
        desc: 'Spokojny, zielony kemping w zacisznej zatoce naprzeciwko wysepek Vrsaru. Szeroka gama plaż żwirowych i piaszczysto-skalnych oraz nowoczesny basen ze strefą dla maluchów.',
        unit: 'Mobile Home Comfort / Azure (2 sypialnie)',
        tag: 'Urokliwa zatoka · widok na wysepki',
        color: '#8e44ad',
        verdict: 'Malownicza zatoka · Cicha lokalizacja · Spacerem do portu w Vrsarze',
        minEur: 100,
        maxEur: 145,
        extras: 'Klimatyzacja: w cenie; sprzątanie: w cenie lub własne; kaucja: 100 €',
        linen: 'Komplety pościeli opcjonalne lub własne z domu.',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [65, 95, 120, 190, 240, 80],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'penalty', text: 'Pościel opcjonalna', pts: -2 },
          { type: 'bonus', text: 'Bardzo atrakcyjna stawka bazowa za domek', pts: +14 },
          { type: 'bonus', text: 'Spokojna, bezpieczna zatoka z łagodną wodą', pts: +12 },
          { type: 'bonus', text: 'Klimatyzacja wliczona w cenę', pts: +12 }
        ],
        url: 'https://www.eurocamp.pl/nasze-campingi/chorwacja/istria/camping-valkanela'
      },
      {
        isEurocamp: false,
        eurocampCode: null,
        directVendor: 'Aminess Hotels & Resorts (aminess.com)',
        directFactor: 1.0,
        name: 'Aminess Maravea Camping Resort',
        city: 'Novigrad',
        lat: 45.3420,
        lon: 13.5410,
        desc: 'Nowoczesny resort 4★ z designerskimi wioskami tematycznymi (Mediterranean / Istrian Premium Village). Basen infinity z morską wodą tuż przy brzegu i malownicza promenada.',
        unit: 'Premium Holiday Home (2 sypialnie)',
        tag: 'Designerski 4★ · basen infinity',
        color: '#16a085',
        verdict: 'Nowoczesny design domków · Basen z widokiem na morze · Czysty Adriatyk',
        minEur: 115,
        maxEur: 165,
        extras: 'Klimatyzacja: w cenie; sprzątanie: w cenie; pościel i ręczniki: w cenie (0 zł); kaucja: 100 €',
        linen: 'Komplety pościeli i ręczników wliczone w cenę rezerwacji (standard hotelowy).',
        deposit: '<b>100 €</b> kaucji zwrotnej.',
        seasonCurve: [75, 110, 138, 225, 275, 95],
        penalties: [
          { type: 'penalty', text: 'Kaucja zwrotna 100 €', pts: -10 },
          { type: 'bonus', text: 'Pościel, ręczniki i sprzątanie końcowe GRATIS w cenie', pts: +16 },
          { type: 'bonus', text: 'Zjawiskowy basen infinity z widokiem na otwarte morze', pts: +14 },
          { type: 'bonus', text: 'Nowoczesne, doskonale wyposażone domki 4-gwiazdkowe', pts: +12 }
        ],
        url: 'https://www.aminess.com/en/aminess-maravea-camping-resort'
      }
    ]
  }
,
  slowenia_bled: {
    "key": "slowenia_bled",
    "name": "Słowenia · Jezioro Bled i Alpy Julijskie",
    "shortName": "Bled (Słowenia)",
    "routeTarget": "Jezioro Bled, Alpy Julijskie oraz dolina rzeki Socza",
    "distanceOneWay": 1050,
    "distanceRoundtrip": 2100,
    "mapCenter": [
      46.3692,
      14.1136
    ],
    "mapZoom": 11,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Słowenia Jezioro Bled",
      "distanceKm": 390,
      "durationHours": "4h 15 min",
      "tollEur": 35,
      "routeDesc": "Autostrada A4 z rejonu Gardy (Werona/Wenecja) w kierunku Triestu, dalej wjazd do Słowenii autostradą A1/H4 na Lublanę i odbicie na autostradę A2 w stronę Jesenic/Kranja, zjazd na Bled. Wymagana słoweńska winieta autostradowa."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Słowenia Jezioro Bled ➔ Piastów",
      "distanceKm": 1050,
      "durationHours": "11h 15 min",
      "tollEur": 30,
      "routeDesc": "Trasa powrotna z Bledu przez tunel Karawanki (Austria), następnie autostradą A10 przez Villach, Salzburg w kierunku Wiednia i dalej autostradą A5 do Czech (Brno), stamtąd przez Ostrawę i Katowice autostradą A1 do węzła z A2 w kierunku Piastowa."
    },
    "sites": [
      {
        "name": "Camping Bled",
        "city": "Bled",
        "lat": 46.3578,
        "lon": 14.0783,
        "desc": "Malowniczo położony kemping tuż nad brzegiem Jeziora Bled, otoczony lasem sosnowym i szczytami Alp Julijskich. Idealna baza wypadowa do wąwozu Vintgar oraz na wędrówki piesze.",
        "unit": "Glamping Tent / Mobile Home Premium",
        "tag": "Nad jeziorem",
        "color": "#096c88",
        "verdict": "Najlepsza lokalizacja bezpośrednio nad jeziorem z pełną infrastrukturą kempingową.",
        "minEur": 120,
        "maxEur": 180,
        "extras": "Klimatyzacja: w cenie; Wi-Fi: w cenie; taksa klimatyczna: płatna na miejscu",
        "url": "https://www.sava-hotels-resorts.com/en/camping-bled"
      },
      {
        "name": "River Camping Bled",
        "city": "Bled / Lesce",
        "lat": 46.3452,
        "lon": 14.1421,
        "desc": "Nowoczesny, ekologiczny kemping nad brzegiem rzeki Sawy. Oferuje podgrzewany basen, nowoczesne zaplecze sanitarne oraz wysoki standard domków i stanowisk kamperowych.",
        "unit": "Mobile Home Deluxe (2 sypialnie)",
        "tag": "Eko & Basen",
        "color": "#2e7d32",
        "verdict": "Świetna alternatywa dla zatłoczonych miejsc nad samym jeziorem, wysoki standard.",
        "minEur": 110,
        "maxEur": 165,
        "extras": "Klimatyzacja: w cenie; basen: w cenie; ładowanie EV: opcja dodatková",
        "url": "https://www.rivercampingbled.si"
      }
    ]
  },
  balaton: {
    "key": "balaton",
    "name": "Węgry · Jezioro Balaton i region winiarski",
    "shortName": "Balaton (Węgry)",
    "routeTarget": "Węgierskie Morze",
    "distanceOneWay": 920,
    "distanceRoundtrip": 1840,
    "tollHeader": "🎟️ Winiety i opłaty (dla 1 auta w obie strony)",
    "tollHtml": `
      <ul style="margin:6px 0 0;padding-left:18px">
        <li><b>Czechy (lub Słowacja):</b> e-winieta 10-dniowa ok. <b>270 CZK (~48 zł)</b> lub słowacka <b>12 € (~52 zł)</b>.</li>
        <li><b>Węgry:</b> e-matrica 10-dniowa ok. <b>6 400 HUF (~72 zł)</b>.</li>
        <li><b>Razem opłaty drogowe:</b> ok. <b>170 – 210 zł / auto</b> w obie strony (najtańszy dojazd w całym zestawieniu).</li>
      </ul>`,
    "timelineHtml": `
      <div class="route-step"><h4>1. Polska: Piastów → A2 → A1 Gorzyczki (lub Zwardoń)</h4><p>~375 km · ok. 3.5h płynnej jazdy. <b>Tankowanie do pełna:</b> MOP Mszana / Gorzyczki na A1.</p></div>
      <div class="route-step"><h4>2. Czechy / Słowacja: Ołomuniec → Brno → Bratysława</h4><p>~230 km · ok. 2.5h. Szybki tranzyt autostradowy z e-winietą.</p></div>
      <div class="route-step last"><h4>3. Węgry: Győr (M1) → Székesfehérvár (droga 81) → Balaton (M7)</h4><p>~170 km · ok. 1h 45 min. Zjazd prosto do resortów Siófok i Zamárdi.</p></div>`,
    "fuelTipsHtml": `
      <ul style="margin:6px 0 0;padding-left:18px;line-height:1.55">
        <li><b>⛽ Krok 1 – Polska (do pełna):</b> Zatankuj na A1 przed granicą. Dystans do Balatonu to zaledwie ~720 km – na 1 pełnym baku dojedziecie niemal do samego celu!</li>
        <li><b>🇸🇰 Słowacja / Czechy:</b> Unikaj tankowania na stacjach autostradowych D1.</li>
        <li><b>🇭🇺 Węgry:</b> Na Węgrzech opłaca się zjechać na stacje marketowe (np. Auchan / Tesco) w miastach Győr lub Székesfehérvár.</li>
      </ul>`,
    "mapCenter": [
      46.85,
      17.75
    ],
    "mapZoom": 10,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Balaton",
      "distanceKm": 590,
      "durationHours": "5h 45 min",
      "tollEur": 55,
      "routeDesc": "Z Peschiera del Garda autostradą A4 na wschód przez Weronę, Padwę i Wenecję, następnie przez Triest do Słowenii (autostrada A1 przez Lublanę w kierunku Mariboru) i dalej węgierską autostradą M7 bezpośrednio nad południowy brzeg Balatonu."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Balaton ➔ Piastów",
      "distanceKm": 720,
      "durationHours": "7h 30 min",
      "tollEur": 35,
      "routeDesc": "Z rejonu Balatonu autostradą M7 na północ do Budapesztu, dalej trasą M0 wokół stolicy i autostradą M1 do granicy słowackiej. Przez Słowację trasą R1/D1 na Żylinę, przejście w Skalitem i polską autostradą A1 oraz A2 bezpośrednio do węzła w Pruszkowie/Piastowie."
    },
    "sites": [
      {
        "name": "Aranypart Camping",
        "city": "Siófok",
        "lat": 46.9112,
        "lon": 18.0435,
        "desc": "Rozległy i popularny kemping położony bezpośrednio nad brzegiem Balatonu z szeroką plażą, zjeżdżalniami wodnymi, animacjami dla dzieci oraz bogatą infrastrukturą gastronomiczną i sportową.",
        "unit": "Mobile Home Sun (2 sypialnie, taras)",
        "tag": "Życie nocne i rodziny",
        "color": "#096c88",
        "verdict": "Świetny wybór dla rodzin z dziećmi szukających aktywności i bliskości tętniącego życiem Siófok.",
        "minEur": 95,
        "maxEur": 145,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 40 €; kaucja zwrotna: 100 €",
        "url": "https://www.aranypartcamping.hu"
      },
      {
        "name": "Mirabella Camping",
        "city": "Zamárdi",
        "lat": 46.8834,
        "lon": 17.9512,
        "desc": "Kemping z podgrzewanym basenem, bezpośrednim dostępem do jeziora, płytką wodą idealną dla najmłodszych oraz pięknym widokiem na Półwysep Tihany.",
        "unit": "Mobile Home Comfort Plus",
        "tag": "Widok na Tihany",
        "color": "#2e7d32",
        "verdict": "Najlepsza panorama na półwysep i spokojniejsza atmosfera niż w sąsiednim Siófok.",
        "minEur": 100,
        "maxEur": 155,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: w cenie przy pobycie > 5 nocy; kaucja: 100 €",
        "url": "https://www.mirabellacamping.hu"
      }
    ]
  },
  "szwajcaria-maggiore": {
    "key": "szwajcaria-maggiore",
    "name": "Szwajcaria · Jezioro Maggiore i Doliny Alpejskie",
    "shortName": "Jezioro Maggiore (Szwajcaria)",
    "routeTarget": "Eksploracja regionu Jezioro Maggiore, Locarno, Ascona oraz dolin Verzasca i Maggia",
    "distanceOneWay": 1280,
    "distanceRoundtrip": 2560,
    "mapCenter": [
      46.1667,
      8.7833
    ],
    "mapZoom": 11,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Szwajcaria Jezioro Maggiore",
      "distanceKm": 290,
      "durationHours": "3h 30 min",
      "tollEur": 22,
      "routeDesc": "Z Peschiera del Garda autostradą A4 na zachód w kierunku Mediolanu, dalej obwodnicą A50/A8 w stronę Varese i przejścia granicznego Chiasso lub Stabio, a następnie szwajcarską autostradą A2 do Bellinzony i drogą A13 do Locarno."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Szwajcaria Jezioro Maggiore ➔ Piastów",
      "distanceKm": 1220,
      "durationHours": "12h 30 min",
      "tollEur": 45,
      "routeDesc": "Z rejonu Jeziora Maggiore przez Szwajcarię (wymagana wnetta autostradowa 40 CHF) przez tunel św. Gotarda lub przełęcz, dalej autostradą A13 przez Bregenz (Austria) do Niemiec (autostrada A96/A9) i przez Czechy/Niemcy do węzła A2 w Piastowie."
    },
    "sites": [
      {
        "name": "Camping Campofelice",
        "city": "Tenero",
        "lat": 46.1825,
        "lon": 8.8614,
        "desc": "Luksusowy kemping bezpośrednio nad brzegiem Jeziora Maggiore, z prywatną plażą, dużym parkiem wodnym, boiskami sportowymi i nowoczesnym zapleczem sanitarnym.",
        "unit": "Bungalow Deluxe (2 sypialnie)",
        "tag": "Standard Premium",
        "color": "#096c88",
        "verdict": "Najlepszy wybór dla rodzin z dziećmi szukających wysokiego komfortu nad wodą.",
        "minEur": 140,
        "maxEur": 210,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 60 €; kaucja zwrotna: 150 €; podatek turystyczny płatny na miejscu",
        "seasonCurve": [80, 115, 140, 210, 260, 95],
        "penalties": [{ "type": "bonus", "text": "Wysoki standard i plaża nad jeziorem", "pts": 14 }],
        "url": "https://www.campofelice.ch"
      },
      {
        "name": "Camping Lido Mappo",
        "city": "Minusio",
        "lat": 46.1732,
        "lon": 8.8245,
        "desc": "Spokojny kemping położony tuż obok Locarno, oferujący bezpośredni dostęp do jeziora, własną przystań oraz doskonałą bazę wypadową do dolin Verzasca i Maggia.",
        "unit": "Mobile Home Lake View",
        "tag": "Widok na Jezioro",
        "color": "#1b4d3e",
        "verdict": "Idealna lokalizacja dla miłośników zwiedzania i pieszych wędrówek w Alpy.",
        "minEur": 125,
        "maxEur": 190,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 50 €; kaucja zwrotna: 100 €",
        "seasonCurve": [70, 105, 125, 190, 240, 85],
        "penalties": [{ "type": "bonus", "text": "Spokojne położenie blisko szlaków górskich", "pts": 12 }],
        "url": "https://www.lidomappo.ch"
      }
    ]
  },
  lazurowe_wybrzeze: {
    "key": "lazurowe_wybrzeze",
    "name": "Francja · Lazurowe Wybrzeże i Prowansja",
    "shortName": "Lazurowe Wybrzeże (Francja)",
    "routeTarget": "Wybrzeże Morza Śródziemnego od Cannes po Menton",
    "distanceOneWay": 1330,
    "distanceRoundtrip": 2660,
    "mapCenter": [
      43.58,
      7.12
    ],
    "mapZoom": 10,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Francja Lazurowe Wybrzeże",
      "distanceKm": 440,
      "durationHours": "4h 45 min",
      "tollEur": 42,
      "routeDesc": "Z Peschiera del Garda autostradą A4 na zachód w kierunku Mediolanu, dalej A7 na Genuę, a następnie malowniczą i wymagającą włoską A10 oraz francuską A8 w kierunku Nicei i Cannes."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Francja Lazurowe Wybrzeże ➔ Piastów",
      "distanceKm": 1550,
      "durationHours": "14h 30 min",
      "tollEur": 95,
      "routeDesc": "Z Lazurowego Wybrzeża autostradą A8 przez Aix-en-Provence, dalej północną trasą A7/A6 przez Lyon, dolinę Rodanu, tunel pod Mont Blanc do Włoch (lub przez Szwajcarię z winietą), a stamtąd na północ przez Austrię i Czechy do węzła A1/A2 pod Warszawą."
    },
    "sites": [
      {
        "name": "Camping Holiday Green",
        "city": "Fréjus",
        "lat": 43.4623,
        "lon": 6.7421,
        "desc": "Luksusowy kemping w lesie piniowym niedaleko Fréjus, znany z ogromnego kompleksu basenów w stylu karaibskim, strefy spa oraz bliskości złotych plaż Lazurowego Wybrzeża.",
        "unit": "Mobile Home VIP (2 sypialnie, taras)",
        "tag": "Kompleks basenów",
        "color": "#096c88",
        "verdict": "Świetna baza wypadowa do Saint-Tropez i Cannes z doskonałą infrastrukturą dla rodzin.",
        "minEur": 130,
        "maxEur": 220,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 80 € lub we własnym zakresie; kaucja zwrotna: 150 €",
        "url": "https://www.holidaygreen.com"
      },
      {
        "name": "Camping Les Criques de Porteils",
        "city": "Collioure",
        "lat": 42.5261,
        "lon": 3.0954,
        "desc": "Kemping położony bezpośrednio nad brzegiem morza, w malowniczej zatoce z prywatnym dostępem do kamienistych plaż i krystalicznej wody. Spokojna atmosfera i niesamowite widoki.",
        "unit": "Mobile Home Vista (z widokiem na morze)",
        "tag": "Bezpośrednio nad morzem",
        "color": "#128277",
        "verdict": "Idealne miejsce dla miłośników nurkowania, spokojnego wypoczynku i malowniczych krajobrazów.",
        "minEur": 140,
        "maxEur": 240,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 70 €; kaucja zwrotna: 200 €",
        "url": "https://www.lescriquesdeporteils.com"
      }
    ]
  },
  "austria_karyntia_jeziora": {
    "key": "austria_karyntia_jeziora",
    "name": "Austria · Karyntia i malownicze jeziora",
    "shortName": "Karyntia (Austria)",
    "routeTarget": "Wortsee, Villach i ciepłe alpejske jeziora Karyntii",
    "distanceOneWay": 750,
    "distanceRoundtrip": 1500,
    "mapCenter": [
      46.61,
      14.26
    ],
    "mapZoom": 10,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Austria Karyntia jeziora",
      "distanceKm": 390,
      "durationHours": "4h 15 min",
      "tollEur": 35,
      "routeDesc": "Autostrada A22 z Gardy na północ, przez Prze Brenner lub Tarvisio (A23/A2) w kierunku Villach i Klagenfurtu."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Austria Karyntia jeziora ➔ Piastów",
      "distanceKm": 1050,
      "durationHours": "11h 0 min",
      "tollEur": 38,
      "routeDesc": "Trasa przez Austria (A10 Tauern Autobahn lub A2 na Wiedeń), Czechy (Brno) oraz Ostrawę do granicy w Gorzyczkach, dalej autostradą A1 do węzła z S2/A2 pod Warszawą."
    },
    "sites": [
      {
        "name": "Camping Arneitz",
        "city": "Faak am See",
        "lat": 46.5783,
        "lon": 13.9242,
        "desc": "Doskonale wyposażony kemping tuż nad brzegiem turkusowego jeziora Faaker See. Oferuje świetną infrastrukturę sanitarną, restauracje, sklepy oraz bezpośredni dostęp do plaży.",
        "unit": "AlpejskiDomek / Pitch Standard",
        "tag": "Nad jeziorem Faaker See",
        "color": "#096c88",
        "verdict": "Idealna baza wypadowa na kąpiele w najcieplejszym jeziorze Karyntii i wycieczki w Alpy Gailtalskie.",
        "minEur": 95,
        "maxEur": 150,
        "extras": "Prąd: w cenie; opłata klimatyczna: płatna na miejscu; pies: dozwolony",
        "url": "https://www.arneitz.at"
      },
      {
        "name": "Schluga Camping Hermagor",
        "city": "Hermagor",
        "lat": 46.6275,
        "lon": 13.3711,
        "desc": "Luksusowy kemping z krytym basenem, nowoczesną strefą spa oraz panoramicznym widokiem na góry. Położony w dolinie Gailtal, blisko jeziora Pressegger See.",
        "unit": "Glamping / Comfort Pitch",
        "tag": "Basen i Spa",
        "color": "#1b8a5a",
        "verdict": "Najwyższy standard sanitarny w regionie, doskonały na każdą pogodę dzięki krytemu basenowi.",
        "minEur": 110,
        "maxEur": 170,
        "extras": "Basen kryty: w cenie; wellness: za dopłatą; Wi-Fi: gratis",
        "url": "https://www.schluga.com"
      }
    ]
  },
  bari_apulia: {
    "key": "bari_apulia",
    "name": "Włochy · Apulia i Wybrzeże Bari",
    "shortName": "Apulia / Bari (Włochy)",
    "routeTarget": "Apulia, Bari, Polignano a Mare oraz dolina Itria (Alberobello)",
    "distanceOneWay": 1840,
    "distanceRoundtrip": 3680,
    "mapCenter": [
      41.05,
      17.10
    ],
    "mapZoom": 10,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Bari (Apulia)",
      "distanceKm": 810,
      "durationHours": "7h 45 min",
      "tollEur": 62,
      "routeDesc": "Peschiera del Garda ➔ A22 Werona/Mantua ➔ A1 Modena/Bolonia ➔ A14 Autostrada Adriatica (Rimini ➔ Ankona ➔ Pescara ➔ Foggia) ➔ Bari. Płynny tranzyt wzdłuż wschodniego wybrzeża Włoch."
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Bari ➔ Piastów",
      "distanceKm": 1840,
      "durationHours": "18h 30 min",
      "tollEur": 72,
      "routeDesc": "Bari ➔ A14 na północ do Bolonii ➔ A13 Padwa ➔ A4/A23 Udine/Tarvisio ➔ Austria (A2 Villach/Wiedeń) ➔ Czechy (Brno/Ostrawa) ➔ Polska A1 Gorzyczki ➔ A2 Piastów (rekomendowany nocleg tranzytowy w okolicy Rimini/Ankony)."
    },
    "sites": [
      {
        "name": "Camping Atlantide Monopoli",
        "city": "Monopoli / Capitolo",
        "lat": 40.9125,
        "lon": 17.3480,
        "desc": "Kemping położony bezpośrednio przy piaszczystych zatoczkach Capitolo, na południe od Monopoli. Znakomita baza wypadowa na klify Polignano a Mare i słynne domki Trulli w Alberobello.",
        "unit": "Mobile Home Deluxe Mare (2 sypialnie)",
        "tag": "Piaszczyste zatoczki · Klify",
        "color": "#096c88",
        "verdict": "Piaszczyste zatoczki i doskonała baza do zwiedzania najpiękniejszych miasteczek Apulii.",
        "minEur": 110,
        "maxEur": 170,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: 50 €; kaucja: 100 €; basen na miejscu",
        "seasonCurve": [70, 105, 130, 210, 260, 90],
        "penalties": [
          { "type": "bonus", "text": "Bezpośrednie sąsiedztwo piaszczystych zatoczek Morza Adriatyckiego", "pts": 14 },
          { "type": "bonus", "text": "Bliskość Polignano a Mare (15 km) i Alberobello (25 km)", "pts": 12 },
          { "type": "penalty", "text": "Kaucja zwrotna 100 € przy zameldowaniu", "pts": -10 }
        ],
        "url": "https://www.campingatlantide.it"
      },
      {
        "name": "Camping Village San Giorgio",
        "city": "Bari / Torre a Mare",
        "lat": 41.0850,
        "lon": 17.0010,
        "desc": "Ośrodek zlokalizowany tuż nad brzegiem morza, kilkanaście minut od zabytkowego centrum Bari (Bari Vecchia, bazylika św. Mikołaja). Dysponuje basenem olimpijskim i prywatnym zejściem do wody.",
        "unit": "Bungalow / Mobile Home Superior (2 sypialnie)",
        "tag": "Blisko Bari · Basen olimpijski",
        "color": "#27ae60",
        "verdict": "Najlepsza baza na zwiedzanie stolicy Apulii (Bari) oraz wypady wzdłuż riwiery.",
        "minEur": 105,
        "maxEur": 160,
        "extras": "Klimatyzacja: w cenie; sprzątanie końcowe: własne (0 zł) lub 45 €; kaucja zwrotna: 100 €",
        "seasonCurve": [65, 100, 125, 195, 245, 85],
        "penalties": [
          { "type": "bonus", "text": "Szybki dojazd do zabytkowego centrum Bari (ok. 12 km)", "pts": 14 },
          { "type": "bonus", "text": "Duży basen pływacki i dostęp do morza", "pts": 10 },
          { "type": "penalty", "text": "Kaucja zwrotna 100 €", "pts": -10 }
        ],
        "url": "https://www.sangiorgiovillage.it"
      }
    ]
  },
  "wlochy_apulia": {
    "key": "wlochy_apulia",
    "name": "Włochy · Apulia, Bari i Wybrzeże Adriatyku",
    "shortName": "Apulia (Włochy)",
    "routeTarget": "Wybrzeże Adriatyku, klify Polignano a Mare, Monopoli oraz Valle d'Itria z domkami trulli",
    "distanceOneWay": 1880,
    "distanceRoundtrip": 3760,
    "mapCenter": [
      40.85,
      17.2
    ],
    "mapZoom": 9,
    "transferFromGarda": {
      "name": "Transfer Etap 1 ➔ Etap 2: Garda ➔ Włochy Apulia Bari i Wybrzeże Adriatyku",
      "distanceKm": 845,
      "durationHours": "8h 15 min",
      "tollEur": 66,
      "routeDesc": "Peschiera del Garda ➔ A22 Brennero w stronę Modeny ➔ węzeł z A1 w kierunku Bolonii ➔ A14 Autostrada Adriatica wzdłuż morza (Rimini, Ankona, Pescara, Foggia, Bari)"
    },
    "returnToPoland": {
      "name": "Powrót do Polski: Włochy Apulia Bari i Wybrzeże Adriatyku ➔ Piastów",
      "distanceKm": 1890,
      "durationHours": "19h 30 min",
      "tollEur": 115,
      "routeDesc": "A14 (Bari ➔ Bolonia) ➔ A13 (Padwa) ➔ A4/A23 (Tarvisio) ➔ Austria A2 (Graz, Wiedeń) ➔ Czechy (Brno, Ostrawa) ➔ Polska A1 (Gliwice, Łódź) ➔ A2 (Piastów)"
    },
    "sites": [
      {
        "name": "Camping Atlantide Monopoli",
        "city": "Monopoli (Bari)",
        "lat": 40.9142,
        "lon": 17.3385,
        "desc": "Kemping położony bezpośrednio przy piaszczystych zatoczkach Morza Adriatyckiego w dzielnicy Capitolo. Posiada dwa baseny, zaplecze animacyjne oraz doskonałą lokalizację do zwiedzania Polignano a Mare i Alberobello.",
        "unit": "Mobile Home Superior (2 sypialnie, taras, AC)",
        "tag": "Baza wypadowa",
        "color": "#096c88",
        "verdict": "Bardzo dobra lokalizacja bezpośrednio nad morzem, zaledwie 45 km na południe od Bari.",
        "minEur": 120,
        "maxEur": 185,
        "extras": "Klimatyzacja: w cenie; pościel i ręczniki: opcja (15 €/os.); sprzątanie końcowe: w cenie lub 40 €; kaucja: 100 €",
        "url": "https://www.campingatlantide.it",
        "seasonCurve": [
          70,
          100,
          125,
          190,
          240,
          85
        ],
        "penalties": [
          {
            "type": "bonus",
            "text": "Sprawdzona lokalizacja kempingowa",
            "pts": 12
          },
          {
            "type": "penalty",
            "text": "Kaucja zwrotna ok. 100 € przy zameldowaniu",
            "pts": -10
          }
        ]
      },
      {
        "name": "Meditur Village",
        "city": "Carovigno (Brindisi)",
        "lat": 40.7516,
        "lon": 17.7121,
        "desc": "Duży resort wakacyjny przy rezerwacie przyrody Torre Guaceto z bezpośrednim dostępem do plaży, kompleksem basenów olimpijskich, bogatym programem animacji i boiskami sportowymi.",
        "unit": "Bungalow / Mobile Home Comfort (2 sypialnie)",
        "tag": "Rodzinny kurort",
        "color": "#28a745",
        "verdict": "Świetna infrastruktura basenowa i łatwy dojazd z autostrady SS379, idealny na dłuższy relaks.",
        "minEur": 130,
        "maxEur": 210,
        "extras": "Tessera Club (animacje/basen): w cenie pobytu; klimatyzacja: w cenie; kaucja: 150 €",
        "url": "https://www.mediturvillage.it",
        "seasonCurve": [
          70,
          100,
          125,
          190,
          240,
          85
        ],
        "penalties": [
          {
            "type": "bonus",
            "text": "Sprawdzona lokalizacja kempingowa",
            "pts": 12
          },
          {
            "type": "penalty",
            "text": "Kaucja zwrotna ok. 100 € przy zameldowaniu",
            "pts": -10
          }
        ]
      },
      {
        "name": "Camping Spiaggia Lunga",
        "city": "Vieste (Gargano)",
        "lat": 41.9056,
        "lon": 16.1264,
        "desc": "Jeden z najbardziej renomowanych kempingów półwyspu Gargano, położony w zatoce Santa Maria di Merino. Oferuje strefę morską oraz zadrzewioną strefę na wzgórzu, baseny, szkółkę windsurfingu i korty tenisowe.",
        "unit": "Mobile Home Gargano Top (2 sypialnie, duża weranda)",
        "tag": "Szeroka plaża",
        "color": "#e07a5f",
        "verdict": "Kultowy wybór w północnej części Apulii dla miłośników piaszczystych plaż i sportów wodnych.",
        "minEur": 105,
        "maxEur": 175,
        "extras": "Serwis plażowy (parasol + 2 leżaki): w cenie; klimatyzacja: w cenie; kaucja: 100 €",
        "url": "https://www.spiaggialunga.it",
        "seasonCurve": [
          70,
          100,
          125,
          190,
          240,
          85
        ],
        "penalties": [
          {
            "type": "bonus",
            "text": "Sprawdzona lokalizacja kempingowa",
            "pts": 12
          },
          {
            "type": "penalty",
            "text": "Kaucja zwrotna ok. 100 € przy zameldowaniu",
            "pts": -10
          }
        ]
      }
    ]
  }
};
