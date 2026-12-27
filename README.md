# Ile ciągnie lodówka

Kalkulator zużycia prądu lodówki. Wpisujesz markę, rocznik i litry, a strona szacuje kWh na rok, klasę energetyczną, koszt w taryfie Tauron G11 lub C11 i czas zwrotu nowej lodówki.

Strona: https://kjurkiew.github.io/ile-ciagnie-lodowka/

## Pliki

- `index.html`: treść i style
- `strona.js`: wzory, ceny prądu, lista lodówek i wykresy
- `rysunki.js`: rysunki lodówek i licznika
- `film.mp4`, `plakat.jpg`: film o Mińsku w taryfie C11 i jego okładka
- `adventor.woff`: podzbiór kroju TeX Gyre Adventor (GUST Font License)

## Zmiany

Strona nie wymaga budowania. Push do gałęzi `main` odświeża ją na GitHub Pages w ciągu kilku minut.

Ceny prądu są w funkcji `cenaT`, a nowe lodówki w tablicy `NOWE`, obie w `strona.js`. Źródła liczb są na dole strony.

Commity trzymają się [Conventional Commits](https://www.conventionalcommits.org/pl/v1.0.0/). Przed pushem hook szuka kluczy i haseł. Włącz go raz po sklonowaniu:

```sh
git config core.hooksPath .githooks
```

Lokalnie: `python3 -m http.server`, potem http://localhost:8000
