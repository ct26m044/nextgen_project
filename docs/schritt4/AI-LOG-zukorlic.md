# AI-Log Schritt 4: AI-Workflow & Dokumentation von Armin Zukorlic
KI-Tool: Claude (mit Zugriff auf unser Git-Repository)  
Verantwortungsbereiche: Aufgabe A (Barrierefreiheit der Session-Liste)

## 1. Aufgabe analysieren und Erweiterung auswählen  
Datum: 09.12.2026  
Tool: Claude  
Prompt: „Kannst du mir bei der aufgabe helfen. kannst du auf das git repository zugreifen das ist das projekt https://github.com/ct26m044/nextgen_project.git. Erklär mir mal alles was gemacht werden muss. Ich würde Aufgabe A machen.“  
Kontext: Aufgabenstellung und Link zum Repository, sowie die Erklärung der Aufgabe.  
Zweck: Den Stand des Projekts mit der Aufgabe abgleichen und eine passende, klar abgegrenzte Erweiterung für A finden.  
Übernommen: Die Wahl des Barrierefreiheitspunktes. Begründung der AI: Den Level-Filter gibt es schon (in `useSessionFilter.ts` werden Track, Tag und Level bereits kombiniert). Diese Option würde also kaum etwas Neues bringen.  
Korrigiert/Abgelehnt: Die AI hat zuerst A und B zusammen umgesetzt. Laut Aufgabenteilung ist B, aber Davids Teil. Deshalb habe ich nur den Barrierefreiheitspunkt übernommen. Die Linter Aufgabe habe ich an David weitergegeben, damit er es selbst prüft und committet. David und ich haben uns davor schon geeinigt, wer welchen Teil erledigt und auch, ob der Barrierefreiheitspunkt in Ordnung ist.  
Prüfmethode: Manuelles Review: useSessionFilter.ts und ProgramView.vue geöffnet und kontrolliert, dass der Level-Filter, mit der Aufgabe übereinstimmt und alles bereits erfüllt.  
  
## 2. Barrierefreiheit der Session-Liste umsetzen
Datum: 09.12.2026  
Tool: Claude  
Prompt: „Was muss für die barrierefreiheitsaufgabe alles geändert werden?“  
Zweck: Verstehen, welche Dateien sich ändern und warum, und dann den Code für Tastatur-Navigation und ARIA-Labels der Session-Liste bekommen.  
Übernommen:
- src/composables/useListKeyboardNav.ts
- src/views/ProgramView.vue
- src/components/feature/program/SessionCard.vue
- src/style.css
  
Korrigiert/Abgelehnt: Die AI hat den Code zuerst als Patch-Datei geliefert. Ich habe ihn mir stattdessen als vollständige Dateien im Chat geben lassen, damit ich jede Änderung selbst sehe und einzeln einfüge, statt ein Patch ungelesen anzuwenden.   
Prüfmethode:
- Runtime-Check mit npm run dev unter /program: Track „Rendering & Performance“, Tag 15.09.2026 und Level „Fortgeschritten“ kombiniert. Es wird „1 Session gefunden“ und der Tastatur-Hinweis angezeigt (Screenshot assets/filter-live.png und assets/session-card.png).
- npm run build ohne Fehler
- Zusätzlich hat die AI in ihrer eigenen Umgebung einen Playwright-Test und einen axe-core-Scan laufen lassen: Pfeiltasten funktionieren, axe meldet vorher und nachher 0 Verstöße. Dieses Ergebnis habe ich nur gelesen und mit meinen eigenen Tests gegengeprüft
  
## 3. Prüftests planen und durchführen
Datum: 09.12.2026  
Tool: Claude  
Prompt: „Und welchen prüftest mache ich bzw welche? Und wie mache ich die“  
Zweck: Herausfinden, wie man Barrierefreiheit sinnvoll überprüft und wie ich die Tests selbst durchführe  
Übernommen: Zwei Testarten: Tastatur-Test und automatischer Scan mit Lighthouse (vorher/nachher). Dazu die Schritte zur Durchführung in den Chrome DevTools.  
Korrigiert/Abgelehnt: Den Screenreader-Test habe ich noch nicht durchgeführt, da ich extra was installieren müsste von einer Website  
Prüfmethode:
- **Tastatur-Test (Chrome):** Mit Tab in die Liste, dann ↓, ↑, Pos1 und Ende. Der Fokus springt richtig und bleibt an der ersten bzw. letzten Session stehen. Der Reset-Button beim Leerzustand ist per Tab erreichbar.
- **Lighthouse (Accessibility):** Auf dem alten Stand und auf dem neuen Stand jeweils **100 %** (Screenshots assets/lighthouse-vorher.png und assets/lighthouse-nachher.png).
  
Erkenntnis: Lighthouse erkennt die Verbesserungen (Pfeiltasten, Ansage der Trefferzahl, Listensemantik) nicht. Sie lassen sich nur durch manuelles Testen nachweisen.
  
## Bewusst nicht mit AI erzeugt  
Nicht mit AI erzeugt ist die Auswahl der Testkombinationen und das Durchführen der Tests selbst. Außerdem die Texte für Nutzer, weil ich selbst beurteilen muss, ob sie verständlich sind. Die Antworten auf die Reflexionsfragen in D, weil es um meine eigene Sicht geht.  
Stelle: Diverse Screenshots in schritt4/assets und in der README File.