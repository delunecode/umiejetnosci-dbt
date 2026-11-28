# Umiejętności DBT – wytyczne dla Claude

Aplikacja webowa (PWA) do nauki i ćwiczenia umiejętności z treningu DBT dla grup Cognito – Centrum Zdrowia Psychicznego i Rozwoju. Właściciel projektu: Michał (trener DBT, nie programista). Rozmawiamy po polsku, prostym językiem, bez żargonu.

## Najważniejsze zasady

- **Prywatność:** nie ma kont ani serwera. Wszystkie dane użytkownika zostają w `localStorage` urządzenia pod kluczami `dbt.*` (przez helper `S.get/S.set` w `app.js`). Nigdy nie dodawaj wysyłania danych, analityki ani zewnętrznych usług.
- **Aplikacja wspiera trening, nie zastępuje terapii.** Treści kliniczne (teksty umiejętności, kroki ćwiczeń) pochodzą od Michała – nie zmieniaj ich merytorycznie bez jego zgody.
- **Pracujemy paczkami:** Michał zbiera zmiany w dokumencie „Umiejętności DBT: propozycje zmian”. Gdy napisze „zrób paczkę”: przeczytaj dokument, oceń każdą pozycję, zaplanuj i **zapytaj przed wprowadzeniem**. Pilne poprawki można robić od razu.
- **Każda paczka:** osobna gałąź z `main` → commit → push → pull request (przez `gh api repos/delunecode/umiejetnosci-dbt/pulls`, GraphQL jest niedostępny) → Michał klika „Merge”. Nie łącz PR samodzielnie.
- **Przy każdej wersji podbij numer** w dwóch miejscach: `VERSION` w `sw.js` (inaczej telefony nie pobiorą nowych plików) i „Wersja X.Y.Z (testowa)” w `app.js` (ekran O aplikacji). Dopisz wersję w tabeli „Wydane wersje” w dokumencie propozycji i ustaw statusy pozycji na „Wydana” po połączeniu PR.

## Pliki

| Plik | Co zawiera |
|---|---|
| `index.html` | Szkielet strony, symbol lilii (`#lily`) w ukrytym SVG |
| `app.js` | Cała aplikacja: moduły (`MODS`), umiejętności (`SK`), teksty teorii (`TXT`, HTML wygenerowany z dokumentu tekstów), ćwiczenia, kreatory (`WZ`), ekrany, nawigacja |
| `styles.css` | Wygląd |
| `sw.js` | Działanie bez internetu (cache), numer `VERSION` |
| `manifest.webmanifest`, `icons/` | Instalacja na telefonie, ikona „Medalion” |
| `tests/e2e.js` | Test przeglądarkowy głównych scenariuszy |

## Jak działa kod (skrót)

- Stan nawigacji w `st` (`tab`: start/umiej/cw/zap, `view`, `skill`, `ptab` teoria/praktyka, `hist` – historia linków między umiejętnościami). `go({...})` zmienia stan i renderuje ekran.
- `SK[id].pr` mówi, jakie ćwiczenie ma umiejętność: `breath`, `timer`, `madry`, `zip`, `please`, `dear`, `lists` (listy z `LISTS`) albo nazwa kreatora z `WZ`.
- Kreatory (`WZ`): kroki z polami `type` (text, emo, emo2, yesno, choice, list, pick, info), `opt` (może zostać puste), `wait` (sekundy blokady „Dalej”), `min`, `reorder`, `show`, `when`, `link/links`. Po ostatnim kroku zawsze jest ekran przeglądu odpowiedzi. `adl` (A długotrwałe) ma tryb celów z listą kroków do odhaczania.
- Przycisk cofania telefonu: `guard()` / `appBack()` (History API).
- Minutniki i oddech: 5 s „Usiądź wygodnie”, potem misa tybetańska (`bowl()`, dźwięk syntetyzowany Web Audio), na końcu misa.

## Wygląd

- Kolory: krem `#FDFAED`, girlanda `#3F5B4E`, ochra `#C69C44`, lilia `#C9A9D6`/`#D8BEE3`. Moduły: Uważność petrol `#004550`, Tolerancja śliwka `#4E3F55`, Regulacja zieleń `#33433B`, Skuteczność ochra `#5C4516` (pełne palety w `MODS`).
- Czcionka Mulish. Girlanda z liliami u góry każdego ekranu. Lilia ma żółty środek.
- Tekst minimum ok. 13–14 px, przyciski min. 40–44 px wysokości. Ekran Start ma się mieścić bez przewijania (sprawdzaj 390×844 i 375×667).

## Testowanie

```bash
python3 -m http.server 8765
```

```bash
node tests/e2e.js
```

Playwright i Chromium są w środowisku chmurowym. Test zakłada serwer na porcie 8765.

## Dokumenty i linki

- Aplikacja: https://delunecode.github.io/umiejetnosci-dbt/
- Propozycje zmian (lista paczek, statusy, dziennik wersji): https://claude.ai/artifact/6WLWvAUHJSoAhj6ucxabfB
- Teksty teorii (źródło treści `TXT`): https://claude.ai/artifact/XrTH2mHvhet8GfxLFCuVSC
- Plan aplikacji i archiwum decyzji: https://claude.ai/artifact/VyXkRr6RXKMaQZNkYmXddF
- Podgląd paczki przed zatwierdzeniem: https://claude.ai/artifact/P3f9GBmEb3esRjahSX4HBw
- Projekty ikony: https://claude.ai/artifact/Q2Bbrr4HER4LLb4q8J5LFh

## Otwarte decyzje

- Tryb nocny i PIN – zaplanowane na osobną paczkę „ustawienia”.
- Przeniesienie na konto Cognito albo własny adres (np. dbt.cognito.pl) – zdecydować **przed** testem w grupie, bo zmiana adresu wymaga ponownej instalacji u wszystkich.
