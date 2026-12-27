# Dagens gamle ord

Et gammelt eller usædvanligt dansk ord hver dag.

- **Webapp:** https://jbb42.github.io/dagens-ord/
- **Android:** hent APK-filen under [Releases](https://github.com/jbb42/dagens-ord/releases)
- **Alle ord:** [ORDLISTE.md](ORDLISTE.md)

## Indhold

- `web/` er hele webappen. Den har intet byggetrin og kan køres med `python3 -m http.server -d web`.
- `android/` er en lille Android-app, der viser filerne fra `web/`.
- `build-apk.sh` bygger APK-filen. `TOOLCHAIN` skal pege på en mappe med `jdk/`, `gradle-dist/` og `android-sdk/` (scriptet er skrevet til macOS). Med egen JDK 17, Gradle og Android SDK 35 kan man i stedet køre `gradle -p android :app:assembleRelease`.

Ændringer i `web/` på `main` udgives automatisk på GitHub Pages.

## Licens

Koden er fri software under [GNU General Public License v3.0](LICENSE).

Følgende er lavet af andre og har egne licenser:

- **Ordlisten** (`web/words.js` og `ORDLISTE.md`) er under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.da). Definitioner og eksempler er fra [DanNet](https://wordnet.dk/dannet) © Det Danske Sprog- og Litteraturselskab og Center for Sprogteknologi, Københavns Universitet. Ordene er udvalgt, og nogle betydninger er udeladt. Supplerende forklaringer er fra [dansk Wiktionary](https://da.wiktionary.org).
- **Skrifttypen EB Garamond** (`web/fonts/`) er under SIL Open Font License, se [web/fonts/LICENSE.txt](web/fonts/LICENSE.txt).
