# Martin Konečný – prodejní stránka: struktura + copy

## Verze 3: zjednodušení podle reference Rychlovky (kurzypremkaforejta.cz)
Verze 2 byla přeplácaná. Vizuální návrh (`design.html`) je teď postavený jako reference: jeden úzký sloupec uprostřed a každá myšlenka v jedné zaoblené kartě. Nadpisy jsou velké úzké verzálky, texty krátké s tučným zvýrazněním. Tlačítko má jedinou barvu (zelenou) a pod ním je vždy krátká věta důvěry.

**Pořadí sekcí v3:**
1. Hero
2. Co říkají žáci
3. Problém (velká věta + 3 bubliny)
4. Co se naučíte
5. Od koho se učíte (koláž fotek z tour)
6. Garance
7. Nabídka (2 varianty)
8. Domluvit lekci (telefon + krátký formulář)
9. FAQ

**Odstraněno z verze 2:**
- běžící lišta,
- trojice čísel (zůstala jen jako 3 drobné štítky u Martina),
- srovnávací tabulka (nahradily ji 3 bubliny problému),
- ukázka rány,
- 3 kroky,
- přepínač témat (témata jsou teď body v „Co se naučíte“),
- třetí cenová varianta,
- objednávka v krocích.

Texty sekcí níže platí dál, jen ve zkrácené podobě podle `design.html`.

**K potvrzení Martinem:** věta „Na tour jsem viděl, že rány neztrácí jen švih. Ztrácí je i rozhodnutí.“ je napsaná v jeho první osobě. Použije se jen, pokud ji Martin schválí jako svou.

---

# Verze 2 (podrobná struktura a texty)

**Klient:** Martin Konečný, golfový trenér PGA  **Verze:** 2, kompletní předělání podle skillu (zatím jen design)  **Datum:** 30. 11. 2026
**Cílová akce:** domluvit si první individuální lekci v Golf Club Praha. Tlačítka vedou na objednávku v krocích přímo na stránce `#domluvit-lekci`, která končí telefonátem `tel:+420608938685`.
**Cílovka:** dospělí z Prahy a okolí:
- začátečníci, kteří nevědí, kde začít,
- hráči, kterým roky stojí skóre.

Přicházejí studení z Instagramu a z vyhledávání „golfový trenér Praha“.
**Tón:** sebevědomý, konkrétní, lidský. Vykání, Martin mluví v první osobě, krátké věty a golfové situace místo obecných slov.
Ukázka hlasu: *„Na tour jsem viděl, že rány neztrácí jen švih. Ztrácí je i rozhodnutí. Na lekci řešíme obojí.“*

**Hlavní vzor ze skillu:** Kuba English (osobní značka, studený traffic, vzorce 11/2026) a Komunita od Kuby (3 kroky s časem do první hodnoty). Z reference Street Food přebíráme autoritu přes řemeslo a příběh a námitku „zdarma na internetu“.

---

## 0. Strategie

- **Velký slib (výsledek + garance v jedné větě, vzorec 2):** *Po první lekci budete vědět, na čem pracovat. Jinak ji neplatíte.*
  - Druhá věta je `[ROZHODNUTÍ MARTINA]`.
  - Bez garance zůstane: *„Po první lekci budete vědět, na čem pracovat.“*
- **Nepřítel:** trénink naslepo. Koš míčků bez plánu, rady kamarádů, YouTube a AI, které nevidí, jak hrajete vy (vzorec 9: AI a nástroje zdarma jsou nový povinný nepřítel).
- **Mechanismus:** *Z tour na vaše hřiště.* Lekce má tři kroky:
  1. Diagnóza.
  2. Jedna priorita.
  3. Přenos na hřiště.

  Funguje to, protože technika trenéra PGA se spojuje se zkušeností z rozhodování na LPGA.
- **Páky a důkaz pro každou:**
  1. **Autorita:**
     - PGA of Czech Republic a PGA of Europe,
     - 10+ let na profesionálních tour,
     - caddy Kláry Spilkové (3 roky, přechod LET → LPGA) a Sandry Gal (2 sezóny na LPGA).

     Důkazem jsou skutečné fotky s bagy, na kterých jsou vidět jména hráček.
  2. **Konkrétnost:** trojice čísel pod úvodem a srovnávací tabulka.
  3. **Reciprocita:** ukázka jedné situace z lekce přímo na stránce (vzorec 10: produkt předvedený na stránce).
  4. **Risk reversal:** garance první lekce už v úvodu `[ROZHODNUTÍ]`.
  5. **Sociální důkaz hned druhý (vzorec 4):** recenze žáků `[DOPLNIT]`. Do té doby je tam pás „Na bagu“ s fotkami.
  6. **Odstranění tření:**
     - objednávka v krocích přímo na stránce (vzorec 1),
     - běžící lišta (vzorec 12),
     - plovoucí tlačítko na mobilu.
- **Námitky → kde odpovídáme:**
  - začátečník → úvod, srovnání, FAQ;
  - YouTube a AI zdarma → srovnání, FAQ;
  - cena → trojice čísel, ceník;
  - místo a délka → co dostanete, FAQ;
  - vlastní hole → FAQ;
  - co když nesedne → garance;
  - hraju roky → témata, FAQ.
- **Délka:** dlouhá stránka (14 sekcí), protože jde o studený traffic a službu za tisíce korun.
- **Vynecháno:**
  - bonusy (žádné reálné nemáme),
  - urgence (žádný reálný termín ani limit; podle skillu ji pak vynecháváme).

---

## Sekce

### 1. Běžící lišta + sticky hlavička
**Účel:** nabídka a tlačítko jsou vidět celou dobu (vzorec 12).
**Běžící lišta:** Individuální lekce v Golf Club Praha · i pro úplné začátečníky · trenér PGA s 10+ lety na tour · `[první lekce za X Kč]` · +420 608 938 685 ·
**Hlavička:** Martin Konečný · Tréninky · O Martinovi · Ceník · **[Chci první lekci]**
**Design:** lišta je žlutozelená s tmavým textem a jediná se pohybuje. Hlavička je tmavá.

### 2. Hero `#top`
**Účel:** do 5 sekund kdo, co, kde, jaký výsledek a jak se objednat.
**Předtitulek:** Martin Konečný · trenér PGA · 10+ let na LPGA, LET a DP World Tour
**Nadpis:** Po první lekci víte, **na čem pracovat.**
**Garance v úvodu `[ROZHODNUTÍ]`:** Když vám první lekce nic nedá, neplatíte.
**Podnadpis:** Individuální golfové lekce v Golf Club Praha s trenérem, který jako caddy rozhodoval rány na LPGA. Pro začátečníky i hráče, kterým stojí skóre.
**CTA:** „Chci první lekci“ → `#domluvit-lekci`. Sekundárně je číslo +420 608 938 685.
**Mikrodůvěra:** ★ `[DOPLNIT: hodnocení Google · počet recenzí]` · Platíte až na místě · Golf Club Praha
**Design:** vlevo text, vpravo velký portrét Martina. Přes roh portrétu je štítek „Na bagu Kláry Spilkové a Sandry Gal“ s malou fotkou z tour. Na mobilu je portrét nahoře přes šířku a pod ním nadpis s tlačítkem.

### 3. Trojice čísel (vzorec 3)
| Dlaždice | Číslo | Popisek |
|---|---|---|
| Zkušenost | **10+ let** | na profesionálních tour (LPGA, LET, DP World Tour) |
| Výsledek | **1 plán** | jasná priorita už po první lekci |
| Cena | **`[DOPLNIT]` Kč** | za lekci v balíčku · `[přepočet na běžnou věc, např. „cena jednoho greenfee“, jen pokud sedí]` |

### 4. Sociální důkaz hned druhý (vzorec 4)
**Nadpis:** Co říkají žáci
**Obsah:** 3 recenze. Každá má jméno, kontext („začátečník“, „HCP 24 → `[x]`“) a citaci. K tomu odkaz „Všechny recenze na Google“.
**Data:** `[DOPLNIT: skutečné recenze]`. Dokud nejsou, sekce zobrazí pás „Na bagu“: fotky z tour s popisem role caddyho. Výsledky žáků nevymýšlíme.
**CTA:** „Chci taky trénovat s Martinem“

### 5. Problém + srovnávací tabulka (vzorec 8)
**Nadpis:** Trénink naslepo vs. lekce s Martinem
| | Trénink naslepo | Lekce s Martinem |
|---|---|---|
| Kdo vidí vaši hru | nikdo, nebo kamarád z flightu | trenér PGA |
| Co trénujete | všechno najednou | jednu prioritu, která vám bere nejvíc ran |
| Rozhodování na hřišti | hádáte | zkušenost z rozhodování na LPGA |
| YouTube a AI | obecné rady pro všechny | rada pro váš švih a vaši hru |
| Po hodině | stejné chyby | plán, co trénovat sami |
| Cena | koš míčků a čas | `[DOPLNIT] Kč` za lekci |

**CTA:** „Chci trénovat s plánem“

### 6. Vyzkoušejte si jednu situaci z lekce (vzorec 10, reciprocita)
**Nadpis:** Jakou ránu byste zahráli?
**Obsah:** čárové schéma jamky ve stylu yardage knihy a dvě volby (Na green / Před vodu). Po výběru se ukáže trajektorie a vysvětlení: rozhoduje spolehlivá délka a prostor pro chybu. Neexistuje jedna správná odpověď.
**Pointa pod ukázkou:** Přesně tohle jsem jako caddy řešil na každé jamce. Na lekci to řešíme s vaší hrou.
**CTA:** „Chci se naučit rozhodovat“

### 7. Jak to funguje: 3 kroky s časem (vzorec 7)
1. **Zavoláte.** Dvě minuty, domluvíme termín.
2. **Vyberete téma.** První kroky, švih a krátká hra, nebo strategie.
3. **Odcházíte s plánem.** Diagnóza → jedna priorita → co trénovat sami. Už po první lekci.

### 8. Témata lekcí `#treninky`
Přepínač tří témat s Martinovou fotkou u každého:
- **První kroky:** „Začínám a chci vědět, co trénovat jako první.“
- **Švih a krátká hra:** „Chci jistější rány kolem greenu.“
- **Strategie na hřišti:** „Ztrácím rány špatnou volbou.“

Každé téma má jednu větu „proč s trenérem“ a vlastní CTA, které téma předvyplní do objednávky.

### 9. Od koho to kupujete `#o-martinovi`
**Nadpis:** Roky na tour. Teď trénuji vás.
**Text (ich-forma):**
- Jako caddy jsem stál u hráček na LPGA a Ladies European Tour při každé ráně.
- S Klárou Spilkovou jsem pracoval tři roky, včetně přechodu na LPGA přes Q-School. Sandře Gal jsem dvě sezóny dělal caddyho.
- Pracoval jsem v Evropě, USA, Asii i Jižní Americe.
- Jako trenér PGA tohle přenáším do lekcí.

**Osobní věta:** `[DOPLNIT od Martina]`
**Fakta:** 20+ let v golfu · PGA of Czech Republic + PGA of Europe · akademie Golf del Sur, Tenerife · Golf Club Praha
**Design:** mřížka fotek z tour (yardage kniha u bagu Kláry Spilkové, Women's Open, na turnaji, s bagem na rameni).
**CTA:** „Chci trénovat s Martinem“

### 10. Co dostanete
- ✓ Individuální lekci jen s Martinem, `[DOPLNIT délka]`
- ✓ Diagnózu vaší hry a jednu prioritu
- ✓ Plán, co trénovat sami do další lekce
- ✓ Golf Club Praha, `[DOPLNIT: driving / green / hřiště]`
- ✓ `[ROZHODNUTÍ: shrnutí nebo video švihu]`

### 11. Ceník `#cenik`
Tři varianty, uprostřed zvýrazněný „hrdina“:

| Varianta | Cena |
|---|---|
| **První lekce** | `[DOPLNIT]` Kč |
| **Balíček `[N]` lekcí (doporučujeme)** | `[DOPLNIT]` Kč = `[X]` Kč za lekci, výhoda jen v balíčku `[pokud existuje]` |
| **Lekce na hřišti (strategie)** | `[DOPLNIT]` Kč |

**Mikrodůvěra:** platíte až na místě · `[způsob platby]` · `[garance]`
**Kalkulace hodnoty (vzorec 5):** vynecháno, protože nemáme podložená čísla úspory.

### 12. Garance `[ROZHODNUTÍ]`
**Nadpis:** Když vám první lekce nic nedá, neplatíte.
**Text:** Řekněte mi to na konci lekce a nic nedlužíte. Bez vysvětlování.
**Design:** Martinův portrét a jeho jméno. Hned pod tím CTA „Vyzkoušet první lekci“.

### 13. FAQ (skeptik)
1. Nejsem na trenéra z tour moc velký začátečník?
2. V čem je to jiné než YouTube nebo rada od AI zdarma?
3. Kolik to stojí a co je v ceně? `[DOPLNIT]`
4. Jak dlouho lekce trvá a kde přesně? `[DOPLNIT]`
5. Potřebuju vlastní hole? `[DOPLNIT]`
6. Učíte i děti? `[DOPLNIT]`
7. Kde je háček v garanci? `[podle rozhodnutí]`
8. Hraju roky. Pomůžete i mně?

Každá odpověď končí posunem k objednávce.

### 14. Objednávka v krocích `#domluvit-lekci` (vzorec 1)
**Nadpis:** Domluvte si první lekci
- **Krok 1, téma:** První kroky / Švih a krátká hra / Strategie (předvyplněné z tlačítka).
- **Krok 2, varianta:** První lekce / Balíček / Lekce na hřišti.
- **Krok 3, zavolat:** velké tlačítko „Zavolat Martinovi“, číslo +420 608 938 685 a shrnutí volby („Řekněte: Strategie · Balíček“).
  - Formulář s polem jméno + telefon jen pokud bude skutečný příjem poptávek.

**Mikrodůvěra:** Platíte až na místě · Lekce i pro začátečníky · `[garance]`

### 15. Patička
Telefon, Instagram, `[IČO]`, GDPR (pokud bude formulář) a poznámka, že schéma jamky je ilustrační.

---

## Přehled CTA (11×, všechna na `#domluvit-lekci`)
| # | Sekce | Text | Mikrodůvěra |
|---|---|---|---|
| 1 | Hlavička | Chci první lekci | – |
| 2 | Hero | Chci první lekci | ★ recenze · platíte na místě |
| 3 | Recenze | Chci taky trénovat s Martinem | – |
| 4 | Srovnání | Chci trénovat s plánem | – |
| 5 | Ukázka | Chci se naučit rozhodovat | – |
| 6 | Témata (3×) | Chci lekci na tohle téma | téma se předvyplní |
| 7 | Martin | Chci trénovat s Martinem | – |
| 8 | Ceník (3×) | Vybrat tuto variantu | varianta se předvyplní |
| 9 | Garance | Vyzkoušet první lekci | garance |
| 10 | FAQ | Domluvit lekci | – |
| 11 | Objednávka | Zavolat Martinovi | číslo viditelné |

## Co je potřeba doplnit od klienta
- [DOPLNIT: ceny – první lekce, balíček (počet lekcí), lekce na hřišti]
- [DOPLNIT: délka lekce, místo v areálu, vlastní hole ano/ne, děti ano/ne, způsob platby]
- [DOPLNIT: 3+ skutečné recenze, ideálně z Google; Martin pošle žákům odkaz]
- [DOPLNIT: osobní věta od Martina, fotka Martina s žákem]
- [DOPLNIT: e-mail pro web, IČO]
- [ROZHODNUTÍ: garance první lekce; shrnutí nebo video po lekci]
- [POTVRDIT: souhlas hráček s fotkami; identita Martina na dvou méně zřetelných fotkách]

## Poznámky k měření
- **Události:**
  - klik na každé CTA zvlášť,
  - klik na `tel:`,
  - kroky objednávky (téma → varianta → zavolat),
  - použití ukázky lekce,
  - scroll 25/50/75/100 %.
- **A/B testy:**
  - nadpis s garancí vs. bez,
  - „Chci první lekci“ vs. „Zavolat Martinovi“,
  - pořadí: recenze nebo srovnání jako druhá sekce.

## Kontrola podle checklistu skillu
- ✓ Jedna cílová akce, 11 CTA na jednu kotvu, sticky lišta a plovoucí tlačítko na mobilu.
- ✓ Headline: měřitelný výsledek + garance (podle rozhodnutí).
- ✓ Nepřítel: trénink naslepo, YouTube a AI.
- ✓ Mechanismus ve 3 krocích.
- ✓ Žádná vymyšlená čísla. Použitá čísla 10+, 20+ a 4 kontinenty jsou z CV a plakátu.
- ✗ Ceník s rozpadem čeká na ceny.
- ◐ Garance čeká na rozhodnutí.
- ✓ Bonusy a urgence vynechány, protože nejsou reálné.
- ✓ FAQ jako skeptik, včetně AI a YouTube.
- ◐ Patička: chybí IČO.
