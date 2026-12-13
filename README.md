# Frontend Projekt von David Tosa und Armin Zukorlic  
  
## Anleitung  

Voraussetzung: Node.js und npm  
1. Repository downloaden/klonen  
Das Repository kann gedownloaded werden oder mit dieser URL geklont werden:  
https://github.com/ct26m044/nextgen_project.git  
  
2. Abhängigkeiten installieren:  
Der Projektordner muss im Terminal geöffnet werden und mit "npm install" die Abhängigkeiten installieren   
  
3. Server starten:  
Den localhost Server mit "npm run dev" starten  
  
4. Build erstellen:  
npm run build  
  
5. Localhost Server aufrufen  
Den Localhost Server im Browser öffnen "https://localhost:####"  
  
  
## Schritt 2: Rendering Strategie und Kernfunktionen  
Wir verwenden CSR mit Vue 3 und Vue Router. Die Konferenzdaten werden aus der lokalen conference-data.json importiert und zentral über useConferenceData() bereitgestellt.  
  
### Session Übersicht (B)  
Die Programmübersicht kann man unter /program erreichen und zeigt alle 20 Sessions.  
  
Die Sessions können nach Track, Konferenztag und Level gefiltert werden und können auch gemeinsam kombiniert angewendet werden und auch zurückgesetzt werden.  
Die Filterlogik befindet sich in useSessionFilter.ts und die Darstellung der einzelnen Sessions erfolgt über SessionCard.vue.  
  
Wir haben CSR gewählt, weil die Filterung reaktiv im Browser erfolgt und keine zusätzlichen Serveranfragen notwendig sind.  
  
### Speaker Profile (D)  
Die Speaker Profile sind über /speaker/:id erreichbar.  
  
Für alle 18 Speaker werden Name, Titel, Unternehmen, Biografie und die zugehörigen Sessions angezeigt.  
Die Sessions verlinken auf ihre jeweiligen Detailseiten und umgekehrt können die Speaker Profile über die Session Detailseiten aufgerufen werden.  
  
Auch hier verwenden wir CSR, da die Daten statisch vorliegen und über Vue Router anhand der jeweiligen Speaker ID dargestellt werden.  
  
### Rendering ADR  
Die Entscheidung zu den Rendering Strategien sind in docs/schritt2/01-rendering-strategie-adr.md dokumentiert.  
  
## Schritt 4: AI Reflexion  
### Person 1 - Armin Zukorlic  
Überrascht hat mich wie stark AI varriert. Wenn ein Prompt eher unüberlegt geschrieben wird, macht die AI alles Mögliche, um eine Lösung zu finden, egal ob mit einem richtigen oder falschen Weg. Gibt man der AI aber eine ungefähre Richtung ändert sich der Outcome komplett und dies kann entweder positive oder negative Folgen von sich ziehen.  
  
  Es gab keine konkrete Stelle wo ich Sachen abgelehnt oder stark verändert habe, jedoch habe ich jedes Mal, wo die AI begonnen hat zu halluzinieren, es bemerkt und versucht in Griff zu bekommen. Dies hat auch funktioniert. Natürlich gab es immer wieder Unstimmigkeiten, aber nie eine klare Ablehnung/Veränderung.  
  
AI würde ich in Zukunft nicht bei Test-Cases und bei der reinen Ideenfindung benutzen. Allerdings können diese Bereiche mit klaren Überlegungen auch gut funktionieren.

### Person 2 - David Tosa
Mich hat überrascht, dass AI fähig ist, einen konkreten ESLint und Pre-Commit-Hook von Grund auf einzurichten (zuerst die benötigten dependencies mittels Command im Terminal zum Projekt hinzugefügt, dann alle Regeln konfiguriert und den Code mit dem Linter überprüft), und trotzdem eine deprecated Config-Definition verwendet hat.

Nach dem Einrichten von ESLint, dem Pre-Commit-Hook und dem CI-Workflow hat die AI empfohlen, auf GitHub eine Branch Protection für main einzurichten. Dabei wird der CI-Check als Pflicht-Status-Check festgelegt. Diesen Vorschlag habe ich bewusst nicht umgesetzt. Auslöser war, dass er nicht zu unserem Workflow passt: Wir sind nur zu zweit, arbeiten direkt auf main und sprechen unsere Pushes ab. Auf meine Nachfrage hin stellte sich heraus, dass ein Pflicht-Status-Check direkte Pushes auf main ablehnen würde. Wir müssten also für jede Änderung einen Branch und einen Pull Request anlegen. Für unser kleines Team wäre das nur zusätzlicher Aufwand ohne echten Nutzen.

Ich würde in Zukunft bei der Gestaltung vom 'look and feel' einer App keine KI einsetzen, wenn das Ergebnis einzigartig und nicht generisch wirken soll. Außerdem würde ich keine KI verwenden, um etwas zu testen oder zu verifizieren, das von der KI selbst erstellt oder implementiert wurde (ich würde entweder KI einsetzen, um etwas zu verifizieren, das ich selbst implementiert habe, oder persönlich etwas überprüfen, das von einer KI implementiert wurde).

### Gemeinsame Schlussbemerkung
Wir sind uns einig, dass wir AI in Zukunft weder für den kreativen Prozess (Ideenfindung, Gestaltung des Look and Feel) noch für das Testen einsetzen würden. Bei beiden haben die Erfahrungen gezeigt, dass AI-Ergebnisse ohne klare Vorgaben und ohne Überprüfung durch uns nicht verlässlich sind, sei es durch Halluzinationen oder durch veraltete Lösungen. Unterschiedlich sehen wir nur, wie strikt diese Grenze ist: Armin hält AI in diesen Bereichen mit klaren Überlegungen durchaus für einsetzbar, David würde sie höchstens dafür nutzen, selbst geschriebenen Code zu überprüfen, aber nie, um ihre eigene Arbeit zu testen.