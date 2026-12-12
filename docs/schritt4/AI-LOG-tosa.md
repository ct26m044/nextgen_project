# AI-Log Schritt 4: AI-Workflow & Dokumentation von David Tosa
KI-Tool: Claude Code (VS Code Extension, mit Zugriff auf das lokale Repository)  
Verantwortungsbereiche: Aufgabe B (ESLint als Quality Gate mit Pre-Commit-Hook und CI-Check)

## 1. ESLint und Pre-Commit-Hook einrichten
Datum: 12.12.2026  
Tool: Claude Code  
Prompt: „how can I set up eslint for this typescript vue project, to serve as a quality gate for both AI-generated and human-written code (rather than just acting as a local development aid)? At a minimum, this should include: a rule prohibiting `any` or missing types; rules targeting common AI-generated "code smells" (e.g., `no-unused-vars` or rules against "magic numbers," if available); and a CI check or pre-commit hook that actively blocks (rather than merely warns) when linting errors are detected. For TypeScript projects, using `tsc --noEmit` is also recommended.“  
Kontext: Das Projekt (Vue 3 + TypeScript + Vite) hatte bisher keinen Linter.  
Zweck: ESLint so einrichten, dass fehlerhafter Code (egal ob von der AI oder von uns geschrieben) nicht committet werden kann, statt nur im Editor angezeigt zu werden.  
Übernommen:
- eslint.config.js mit `typescript-eslint` (strictTypeChecked) und `eslint-plugin-vue`. Alle Regeln sind auf `error` gesetzt, u. a. `no-explicit-any`, `no-unsafe-*`, `explicit-function-return-type`, `no-unused-vars`, `no-magic-numbers`, `no-console`, `no-floating-promises` und Komplexitätsgrenzen
- npm-Scripts `lint` (mit `--max-warnings=0`, damit auch Warnungen blockieren), `lint:fix`, `typecheck` (`vue-tsc -b --noEmit`) und `check`
- Pre-Commit-Hook mit husky und lint-staged (.husky/pre-commit): ESLint auf den gestagten Dateien, danach Typecheck
- GitHub-Actions-Workflow .github/workflows/quality-gate.yml (Typecheck, Lint und Build bei jedem Push auf main und bei jedem PR)
- src/shims-vue.d.ts, damit ESLint `.vue`-Imports in `.ts`-Dateien auflösen kann
- Korrekturen am bestehenden Code, weil der Linter beim ersten Durchlauf 19 Fehler gefunden hat (fehlende Rückgabetypen in den Composables, Non-Null-Assertion in main.ts, Reihenfolge der Attribute in SpeakerDetailView.vue)

Korrigiert/Abgelehnt: Reine Formatierungsregeln von eslint-plugin-vue (z. B. `vue/max-attributes-per-line`) sind deaktiviert, weil Zeilenumbrüche im Template keinen Commit blockieren sollen. Den Vorschlag, auf GitHub eine Branch Protection einzurichten, habe ich nicht umgesetzt (siehe Punkt 3).  
Prüfmethode:
- `npm ls eslint typescript-eslint eslint-plugin-vue husky lint-staged` und `npx eslint --version`, um zu prüfen, ob alles installiert ist
- `npm run lint` und `npm run typecheck` laufen ohne Fehler durch
- `npm run build` ohne Fehler
- Manuelles Review der Änderungen am bestehenden Code (siehe Punkt 2)

## 2. Verständnisfragen zu den Änderungen am bestehenden Code
Datum: 12.12.2026  
Tool: Claude Code  
Prompt: „why was this export added?“ (markiert war das neue Interface `ConferenceData` in useConferenceData.ts)  
Zweck: Nachvollziehen, warum die AI bestehende Dateien verändert hat, statt die Änderungen ungelesen zu übernehmen.  
Übernommen: Die Erklärung, dass die Regeln `explicit-function-return-type` und `explicit-module-boundary-types` einen Rückgabetyp verlangen. Bei 12 zurückgegebenen Funktionen und Werten ist ein benanntes Interface übersichtlicher als ein Inline-Typ. Das Interface ist der „Vertrag“ des Composables: Wenn jemand etwas aus dem Rückgabeobjekt entfernt, meldet TypeScript den Fehler direkt im Composable. Auf dieselbe Art habe ich mir auch die Änderungen in main.ts (Non-Null-Assertion entfernt, Klammern bei Arrow Functions) und in SpeakerDetailView.vue (Reihenfolge von `v-if` und `class`) erklären lassen.  
Korrigiert/Abgelehnt: Nichts, die Änderungen ändern das Verhalten der App nicht.  
Prüfmethode: Manuelles Review der geänderten Dateien, danach `npm run typecheck` und `npm run build` ohne Fehler.

## 3. Branch Protection auf GitHub
Datum: 12.12.2026  
Tool: Claude Code  
Prompt: „does it make sense to add this, if only me and one colleague are working on this project, and we always use the main branch (we coordinate our pushes)?“  
Zweck: Die AI hat empfohlen, auf GitHub eine Branch Protection mit verpflichtendem Status-Check einzurichten. Ich wollte wissen, ob das für unseren Workflow sinnvoll ist.  
Übernommen: Die Begründung, dass ein verpflichtender Status-Check nur das Mergen von Pull Requests blockiert. Da wir direkt auf main pushen, würde er uns praktisch zu Pull Requests zwingen. Der Pre-Commit-Hook ist bei uns das eigentliche blockierende Gate, der CI-Check auf GitHub dient als Absicherung, falls der Hook umgangen wird (z. B. mit `--no-verify`).  
Korrigiert/Abgelehnt: Die Branch Protection wurde nicht eingerichtet, weil sie für zwei Personen, die ihre Pushes absprechen, nur zusätzlichen Aufwand bedeutet.  
Prüfmethode: Keine technische Prüfung, Entscheidung nach Abwägung der Erklärung.

## 4. Veraltete Config-Definition refactoren
Datum: 12.12.2026  
Tool: Claude Code  
Prompt: „refactor the export config, since The signature '(...configs: InfiniteDepthConfigWithExtends[]): ConfigArray' of 'tseslint.config' is deprecated.ts(6387). ESLint core now provides this functionality via defineConfig(), which is now the recommended version“  
Kontext: VS Code hat `tseslint.config(...)` in eslint.config.js als deprecated markiert.  
Zweck: Die Konfiguration auf die aktuell empfohlene Variante umstellen.  
Übernommen:
- `tseslint.config(...)` durch `defineConfig(...)` aus `eslint/config` ersetzt
- `{ ignores: [...] }` durch `globalIgnores([...])` ersetzt
- Die `...`-Spreads der Presets entfernt, weil `defineConfig` verschachtelte Arrays direkt annimmt
- `...tseslint.configs.disableTypeChecked` durch `extends: [...]` ersetzt

Korrigiert/Abgelehnt: Nichts.  
Prüfmethode: Die Deprecation-Warnung in VS Code ist verschwunden. `npm run lint` läuft weiterhin ohne Fehler durch.

## 5. Fehlerhaften Commit zum Testen des Hooks erstellen
Datum: 12.12.2026  
Tool: Claude Code  
Prompt: „help me create some changes for a commit that would be blocked by the pre commit hook, for testing purposes“  
Zweck: Nachweisen, dass der Pre-Commit-Hook einen Commit mit Lint-Fehlern tatsächlich blockiert und nicht nur warnt.  
Übernommen: Zwei Demo-Dateien mit typischen AI-Code-Smells:
- src/lintGateDemo.ts: `any`, fehlende Rückgabetypen, ungenutzte Variable, `console.log`, `==`, Magic Numbers, nicht abgewartetes `fetch()`, Non-Null-Assertion, TODO-Kommentar
- src/components/LintGateDemo.vue: ungenutzter Komponenten-Import, untypisiertes `defineProps`, ungenutzte Props und Variablen, `any`-Parameter, `debugger`, Magic Number

![Demo-Datei lintGateDemo.ts](assets/lint-demo-ts.png)
![Demo-Datei LintGateDemo.vue](assets/lint-demo-vue.png)

Korrigiert/Abgelehnt: Die Demo-Dateien wurden nach dem Test wieder gelöscht und nicht committet.  
Prüfmethode: Nur die beiden Demo-Dateien gestaged und versucht, sie zu committen. Der Hook hat 37 Probleme (34 Fehler, 3 Warnungen) gemeldet und den Commit abgebrochen.

![Blockierter Commit, Terminal-Ausgabe Teil 1](assets/pre-commit-blocked-1.png)
![Blockierter Commit, Terminal-Ausgabe Teil 2](assets/pre-commit-blocked-2.png)
