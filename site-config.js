/*
  ÚDAJE K DOPLNĚNÍ OD MARTINA
  ---------------------------
  Dokud je hodnota null, false nebo prázdná, web ji nezobrazí a místo ní použije
  neutrální text („Cenu řeknu po telefonu“). Nic se tak nevymýšlí.
  Po doplnění stačí soubor uložit a obnovit stránku.
*/
window.SITE_CONFIG = {
  // Ceny v Kč (celé číslo), např. 1500
  cenaPrvniLekce: null,
  cenaBalicku: null,
  pocetLekciVBalicku: null,      // např. 5

  // Délka jedné lekce v minutách, např. 60
  delkaLekceMinut: null,

  // true jen pokud se opravdu platí až na místě
  platbaNaMiste: null,

  // true jen pokud Martin garanci první lekce opravdu chce dodržet
  // (zobrazí sekci Garance, otázku ve FAQ a zmínku pod tlačítky)
  garancePrvniLekce: false,

  // Hodnocení z Google, např. { prumer: 4.9, pocet: 23, odkaz: "https://g.page/..." }
  googleHodnoceni: null,

  // Skutečné recenze žáků (se svolením), např.
  // { jmeno: "Petr N.", kontext: "začátečník", text: "…", hvezdy: 5 }
  recenze: [],

  // IČO pro patičku, např. "12345678"
  ico: null
};
