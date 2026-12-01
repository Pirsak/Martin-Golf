# Martin Konečný – prodejní stránka golfových lekcí

Jednostránkový web pro individuální golfové lekce v Golf Club Praha. Čisté HTML, CSS a JavaScript bez build kroku.

## Náhled

```bash
node tools/serve.js
```

Pak otevřete http://localhost:5173/

## Struktura

| Soubor / složka | Co obsahuje |
|---|---|
| `index.html` | Stránka |
| `styles.css` | Vzhled |
| `script.js` | Doplnění údajů z konfigurace, odhalení při scrollu, mobilní lišta |
| `site-config.js` | **Údaje k doplnění od Martina**: ceny, délka lekce, garance, recenze, IČO |
| `assets/photos` | Fotky (`originaly/` = neořezané zdroje) |
| `assets/fonts` | Písma Barlow Condensed a Inter (lokálně) |
| `navrh/` | Strategie a texty podle skillu prodejní stránky (`.md`) a designový návrh (`design.html`) |
| `tools/serve.js` | Jednoduchý lokální server pro náhled |

## Před spuštěním

- Doplnit `site-config.js`. Prázdné údaje se na webu nezobrazí, místo cen je „Cenu řeknu po telefonu“.
- Ověřit práva k fotkám z turnajů a souhlas hráček na společných fotkách.
- Nechat Martina schválit texty v první osobě.
