# Repozytorium towarzyszące: Kurs Tailwind CSS v4 (`www-kurs-tailwind-css`)

To repozytorium zawiera gotowe przykłady kodu, projekt strony produktowej z rozdziału 17, osiem wzorców interfejsu z rozdziału 19, dziesięć ćwiczeń startowych z rozwiązaniami oraz automatyczne testy dla kursu **[Tailwind CSS w praktyce - kompletny kurs od podstaw](https://radzikow.ski/kursy/tailwind-css/)** w serwisie [radzikow.ski](https://radzikow.ski/).

## Zweryfikowane wersje (grudzień 2026)

| Narzędzie                                  | Wersja             |
| ------------------------------------------ | ------------------ |
| `tailwindcss`                              | `4.3.5`            |
| `@tailwindcss/vite`                        | `4.3.5`            |
| `@tailwindcss/cli`                         | `4.3.5`            |
| `@tailwindcss/postcss`                     | `4.3.5`            |
| `@tailwindcss/typography`                  | `0.5.20`           |
| `vite`                                     | `8.4.6`            |
| `tailwind-merge`                           | `3.7.3`            |
| `prettier` / `prettier-plugin-tailwindcss` | `3.10.3` / `0.8.1` |
| Node.js                                    | `26 LTS`           |

## Struktura katalogów

- `src/app.css` - główny arkusz stylów z dyrektywami `@import "tailwindcss"`, `@theme`, `@custom-variant dark`, `@plugin "@tailwindcss/typography"`, `@layer base` i `@utility`.
- `project/index.html` - kompletna responsywna strona produktowa z cennikiem (rozdział 17).
- `examples/minimal/` - minimalny przykład z `@theme` do pomiaru kompilacji CLI.
- `examples/features/` - test kompilacji funkcji Tailwind CSS v4 (`@container`, `subgrid`, `starting:`, `has-[:checked]:`, `peer-invalid:`, `!`, `prose`).
- `recipes/` - osiem gotowych wzorców interfejsu (rozdział 19).
- `exercises/` - pliki startowe do dziesięciu ćwiczeń praktycznych (rozdział 20).
- `solutions/` - wzorcowe rozwiązania wszystkich ćwiczeń (rozdział 20).
- `tests/` - testy automatyczne (`node:test` + `linkedom`).

## Uruchomienie lokalne

```bash
npm install
npm run dev       # serwer deweloperski Vite 8
npm run build     # budowanie produkcyjne przez @tailwindcss/vite
npm run build:cli # kompilacja i minifikacja przez @tailwindcss/cli
npm run check     # pełna weryfikacja: build + build:cli + testy node:test
```

## Powiązane strony kursu

> **Uwaga o testach:** `npm run test:starters` sprawdza integralność plików startowych w `exercises/` (przed ich uzupełnieniem), a nie gotowe rozwiązania użytkownika.

- [Strona główna kursu Tailwind CSS](https://radzikow.ski/kursy/tailwind-css/)
- [Glosariusz pojęć Tailwind CSS](https://radzikow.ski/kursy/tailwind-css/glosariusz)
- [Projekt strony produktowej (rozdział 17)](https://radzikow.ski/kursy/tailwind-css/kompletny-projekt-responsywna-strona-produktowa-i-cennik)
- [Osiem gotowych wzorców interfejsu (rozdział 19)](https://radzikow.ski/kursy/tailwind-css/osiem-gotowych-wzorcow-interfejsu-w-tailwind-v4)
- [Ćwiczenia praktyczne i rozwiązania (rozdział 20)](https://radzikow.ski/kursy/tailwind-css/cwiczenia-praktyczne-z-tailwind-css-i-rozwiazania)

## Pytania i uwagi

Jeśli zauważysz błąd w przykładzie lub nieaktualną klasę, otwórz zgłoszenie w zakładce **Issues** w tym repozytorium.

## Autor i współpraca

Autorem kursu i repozytorium jest Krzysztof Radzikowski ([radzikow.ski](https://radzikow.ski/)). Kod udostępniany jest na licencji MIT (plik `LICENSE`).
