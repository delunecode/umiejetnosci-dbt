# Umiejętności DBT

Aplikacja do nauki i ćwiczenia umiejętności z treningu DBT (uważność, tolerancja na dolegliwości psychiczne, regulacja emocji, skuteczność interpersonalna). Przygotowana dla grup treningowych Cognito – Centrum Zdrowia Psychicznego i Rozwoju.

Aplikacja wspiera trening umiejętności, ale nie zastępuje terapii ani pracy z trenerem.

## Jak to działa

- To aplikacja webowa (PWA): otwiera się w przeglądarce i można ją dodać do ekranu głównego telefonu.
- Działa bez internetu po pierwszym otwarciu.
- Nie ma kont ani serwera. Notatki i zapisy zostają tylko na urządzeniu użytkownika. Kopię zapasową można zapisać do pliku w sekcji „O aplikacji”.

## Instalacja na telefonie

**iPhone (Safari):** otwórz adres aplikacji → przycisk „Udostępnij” (kwadrat ze strzałką) → „Do ekranu początkowego” → „Dodaj”.

**Android (Chrome):** otwórz adres aplikacji → menu ⋮ → „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.

## Pliki

| Plik | Co zawiera |
|---|---|
| `index.html` | Strona aplikacji |
| `app.js` | Działanie aplikacji, teksty umiejętności, ćwiczenia |
| `styles.css` | Wygląd |
| `manifest.webmanifest` | Nazwa, kolory i ikony do instalacji na telefonie |
| `sw.js` | Działanie bez internetu. Przy nowej wersji zmień w nim numer `VERSION` |
| `icons/` | Ikony aplikacji (lilia) |

## Publikacja

Aplikacja jest publikowana przez GitHub Pages z gałęzi `main` (Settings → Pages → Branch: `main`, folder `/ (root)`).
