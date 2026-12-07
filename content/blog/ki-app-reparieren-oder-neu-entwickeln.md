---
title: "App mit KI erstellt: Reicht eine Reparatur oder muss alles neu?"
slug: ki-app-reparieren-oder-neu-entwickeln
language: de
translationOf: ai-mvp-audit
description: "Ihr Entwickler will die ganze App neu schreiben? So finden Sie heraus, ob eine Reparatur reicht und welche Kosten im Angebot fehlen."
category: ai-architecture
service: ai-architecture
caseStudy: marc-o-polo-cms-migration
ctaLabel: Zweitmeinung einholen
author: abrar
status: published
publishedAt: 2026-12-07
coverImage: /blog/ai-mvp-audit/entscheidung.svg
coverAlt: "Was zuverlässig funktioniert, kann bleiben. Einzelne Fehler lassen sich gezielt beheben. Bei grundlegenden Problemen lohnt sich ein Kostenvergleich."
featured: true
tags: [Lovable, KI-App, MVP, Vibe Coding, Softwareentwicklung, Kosten]
---
Sie haben mit Lovable eine App gebaut und sie den ersten Kunden gezeigt.
Jetzt soll ein Entwickler die App für den Start vorbereiten.
Sein Angebot sieht sechs Wochen für eine komplette Neuentwicklung vor.

**Bevor Sie zusagen, lassen Sie sich zeigen, wo das Problem liegt und was es kosten würde, nur diesen Fehler sicher zu beheben.**
Ich würde behalten, was Ihre Kunden bereits zuverlässig nutzen.
Eine Neuentwicklung würde ich erst erwägen, wenn das Problem fast die gesamte App betrifft und sich so sicherer oder günstiger lösen lässt.

## Was kann bleiben, was muss sich ändern?

Denken Sie an die letzte Änderung, die Sie auf Wunsch eines Kunden eingebaut haben.
Vielleicht können Kunden jetzt ihren Termin selbst verschieben.
Oder das Team am Empfang sieht auf einen Blick, wer noch eine Erinnerung bekommen soll.

Solche Details fehlen leicht im Angebot für eine neue App.
Dann bezahlen Sie womöglich ein zweites Mal für etwas, das Sie gemeinsam mit Ihren Kunden längst herausgefunden haben.

Nehmen Sie sich vor dem nächsten Gespräch fünf Minuten Zeit.
Schreiben Sie drei Dinge auf, die auch nach der Umstellung unbedingt funktionieren müssen.
Lassen Sie sich diese Punkte in beiden Angeboten bestätigen.

| Was Sie beobachten | Was ich tun würde |
| --- | --- |
| Alles funktioniert sicher. Der Entwickler arbeitet lieber mit einer anderen Plattform. | **Beibehalten.** Fragen Sie, welche geplante Änderung auf der bisherigen Plattform unmöglich wäre. |
| Ein bestimmter Schritt schlägt fehl. | **Reparieren.** Lassen Sie sich den Preis nennen und anschließend die Lösung zeigen. |
| Dieselbe Funktion fällt immer wieder aus. Der Rest läuft. | **Einen Teil neu entwickeln.** Prüfen Sie, ob sich nur die betroffene Funktion ersetzen lässt. |
| Das Problem betrifft fast die gesamte App. | **Eine Neuentwicklung kalkulieren.** Vergleichen Sie die Kosten mit einem schrittweisen Austausch. Rechnen Sie die Übernahme der Kundendaten mit ein. |

## Sieben Warnzeichen, die Sie selbst erkennen können

**Pausieren Sie die betroffene Funktion und holen Sie sofort Hilfe**, wenn einer dieser Fälle eintritt.

1. Kunden können private Daten anderer Personen sehen.
2. Kunden zahlen, erhalten aber weder ihre Bestellung noch eine Buchungsbestätigung oder den versprochenen Zugang.

Bei einem Datenschutzvorfall sollten Sie den Zugriff einschränken und fachkundig prüfen lassen, welche Daten offengelegt wurden.
Die [Sicherheitsprüfungen von Lovable](https://docs.lovable.dev/features/security) können Hinweise auf Schwachstellen liefern.
Auch ein unauffälliger Prüfbericht sagt Ihnen allerdings nicht, wer welche Daten gesehen hat.

**Bevor Sie weitere Reparaturen bezahlen**, lohnt sich bei diesen Anzeichen ein genauerer Blick.

3. Sie ändern etwas an der Kasse und plötzlich funktioniert die Anmeldung nicht mehr.
4. Sie haben die KI mehrmals um eine Korrektur gebeten, doch derselbe Fehler tritt wieder auf.
5. Sie trauen sich kaum noch, Änderungen zu veröffentlichen, weil Sie die Folgen nicht abschätzen können.
6. Niemand kann Ihnen zeigen, wie sich verlorene Kundendaten wiederherstellen lassen.
7. Kleine Änderungen dauern immer länger und kosten immer mehr.

Schon ein einzelnes Warnzeichen ist ein guter Anlass nachzufragen.
Wie viel Sie tatsächlich ersetzen müssen, zeigt sich erst bei der Prüfung.

## Zwei Kunden buchen denselben Termin. Wo liegt der Fehler?

Stellen Sie sich vor, Sie betreiben ein kleines Fitnessstudio.
Zwei Kunden buchen für Dienstag um 10 Uhr.
Beide bekommen eine Bestätigung, obwohl nur ein Trainer zur Verfügung steht.

Rufen Sie beide an, um die Überschneidung zu klären.
Sperren Sie betroffene Termine für weitere Buchungen, bis die Ursache geklärt ist.

**Ich würde mir zuerst den Kalender des Trainers zeigen lassen.**

Steht dort **nur ein Termin**, hat der zweite Kunde vielleicht irrtümlich eine Bestätigung erhalten.
Lassen Sie sich zeigen, wann die App diese Nachricht verschickt.

Stehen dort **zwei Buchungen**, hilft eine Änderung am E-Mail-Versand allein wenig.
Bitten Sie den Entwickler, mit zwei Testkonten auf zwei Handys gleichzeitig denselben Termin zu buchen.

Sie können jetzt genau beschreiben, woran Sie eine erfolgreiche Reparatur erkennen.
Ein Kunde bekommt den Termin.
Der andere sieht, dass der Termin vergeben ist, und kann eine andere Uhrzeit wählen.
Im Kalender des Trainers steht genau ein Name.

Damit können Sie ein Angebot für die Reparatur einholen.
Falls Doppelbuchungen trotz mehrerer Reparaturen wiederkehren, fragen Sie nach einer Zwischenlösung.
Was würde es kosten, nur den Kalender zu ersetzen und ihn wieder mit den Kundenprofilen, Erinnerungen und Anwesenheitslisten zu verbinden?

## Wann würde ich eine Neuentwicklung ernsthaft erwägen?

Angenommen, Sie möchten Ihre App jetzt auch anderen Studios anbieten.
Jeder Betreiber darf nur die eigenen Kunden sehen.

Bei einer Vorführung mit zwei Teststudios findet ein Betreiber über die Suche Kunden des anderen Studios.
Dann tauchen dieselben Namen auch in den Erinnerungsmails und den heruntergeladenen Teilnehmerlisten auf.

**An diesem Punkt würde ich den Start in weiteren Studios stoppen.**
Ein fehlerfreier Kalender hilft einem Kunden wenig, dessen Daten beim falschen Empfänger landen.

Jetzt kommt es auf eine Frage an.

> Können Sie an einer zentralen Stelle festlegen, wer welche Kundendaten sehen darf?
> Oder müssen Sie jede Ansicht, jede E-Mail und jeden Download einzeln ändern?

Wenn eine zentrale Änderung genügt, lassen Sie sich das an allen drei Beispielen zeigen.
Falls jede Funktion einzeln angepasst werden muss, lassen Sie zunächst eine davon in einer Testumgebung ändern.
Anhand des tatsächlichen Aufwands lässt sich besser abschätzen, ob ein schrittweiser Austausch oder eine Neuentwicklung günstiger ist.

## Wie ich einen Systemwechsel vorab getestet habe

Fünf Monate nach Beginn eines Relaunchs bei [Marc O’Polo](/de/projekte/marc-o-polo-cms-umstellung) brauchte das Marketing für alltägliche Änderungen im Shop immer noch Hilfe aus der Entwicklung.
Ein Wechsel des Redaktionssystems würde 37 Shops in sechs Sprachen betreffen.

Innerhalb von 48 Stunden baute ich eine typische Startseite im vorgeschlagenen System nach.
Die Redaktion konnte direkt ausprobieren, wie sich eine Kampagne ändern und vor der Veröffentlichung prüfen ließ.
Dieser Vergleich half dem Team, sich für den Wechsel zu entscheiden.
Anschließend stellten wir alle 37 Shops innerhalb von 14 Tagen um.

Für Ihre Buchungs-App können Sie dieselbe Idee nutzen.
Lassen Sie einen einzigen Termin im neuen Kalender testweise buchbar machen.
Bitten Sie den Empfang, die Buchung zu verschieben, die Erinnerungen zu prüfen und den Termin zu stornieren.
Falls das im neuen Kalender umständlicher ist, erfahren Sie es, bevor Sie für den Umzug aller Buchungen bezahlt haben.

Manchmal lohnt es sich vor allem, die vertraute Arbeitsweise zu bewahren.
Bei [MintFit](/de/projekte/mintfit-ki-coaching) erstellte die KI fachlich gute Trainingspläne.
Die Trainer mussten sie trotzdem überarbeiten, weil die KI andere Übungsnamen verwendete als die im Studio seit 15 Jahren üblichen Kürzel.
Erst mit den vertrauten Begriffen konnten die Trainer die Entwürfe direkt nutzen.

## Wie Sie zwei Angebote vergleichbar machen

Angenommen, Sie haben 6.000 Euro zur Verfügung.
Ein Anbieter veranschlagt 4.000 Euro für die Reparatur, der andere 6.000 Euro für eine neue App.
Auf den ersten Blick passen beide Angebote ins Budget.

Fragen Sie beide Anbieter, was es insgesamt kostet, bis Ihre Kunden wieder buchen können.
In diesem Rechenbeispiel sind alle Beträge frei gewählt und enthalten die Mehrwertsteuer.

| Leistung | Reparatur | Neue App |
| --- | ---: | ---: |
| Entwicklung | 4.000 € | 6.000 € |
| Buchungen und Kundendaten übertragen | Entfällt | 1.500 € |
| Erinnerungen und Stornierungen testen | Inklusive | 750 € |
| Betreuung beim Wechsel | 500 € | 500 € |
| **Gesamt** | **4.500 €** | **8.750 €** |

Die neue App kostet insgesamt **4.250 Euro mehr** als die Reparatur und liegt **2.750 Euro über Ihrem Budget**.
Wenn beide Lösungen gleich sicher sind und alles Nötige leisten, würde ich mich hier für die Reparatur entscheiden.

Prüfen Sie bei Ihren eigenen Angeboten, ob beide Preise die Mehrwertsteuer enthalten.
Vergleichen Sie Nettopreise mit Nettopreisen oder Bruttopreise mit Bruttopreisen.

Wie lange können Ihre Kunden während der Umstellung keine Termine buchen?
Wer nimmt in dieser Zeit Buchungen entgegen?
Bleibt das offen, fehlt Ihnen noch ein Kostenpunkt.

Soll die neue App spätere Änderungen günstiger machen?
Lassen Sie beide Anbieter dieselbe Erweiterung kalkulieren, etwa eine Warteliste.

## Checkliste für die Prüfung Ihrer ersten App-Version

Die erste Version, mit der Kunden eine konkrete Aufgabe erledigen können, wird oft als MVP bezeichnet.
Bei einer technischen Prüfung, auch Audit genannt, geht es darum, was davon bleiben kann und wo Sie investieren sollten.

Nutzen Sie die Liste im Gespräch mit dem Entwickler.
Haken Sie einen Punkt ab, sobald Sie die Antwort einem Geschäftspartner erklären könnten.
Die offenen Punkte sind Ihre Fragen für das nächste Gespräch.

~~~checklist
Was weiß ich über meine App?
Ich kann die Abläufe nennen, die für meine Kunden erhalten bleiben müssen.
Ich habe gesehen, was fehlschlägt oder welche Funktion fehlt.
Ich weiß, wer betroffen ist und was wir vorerst stoppen sollten.
Ich weiß, wer die App verwaltet und wie ich eine Kopie unserer Kundendaten bekomme.
Ich kenne den Preis einer kleineren Reparatur oder weiß, warum sie zu riskant wäre.
Ich weiß, wie wir das Ergebnis vor dem Start gemeinsam testen.
~~~

Beim Neuladen der Seite werden die Häkchen zurückgesetzt.
Wenn Sie Ihre Antworten behalten möchten, öffnen Sie die folgende Vorlage in einem Texteditor.
Tragen Sie vor dem Gespräch die Aufgabe Ihrer Kunden ein und vergleichen Sie anschließend die drei Varianten.
Das Buchungsbeispiel zeigt, wie Sie den ersten Abschnitt ausfüllen können.

~~~resource
Angebote vergleichen
/downloads/ki-app-angebote.txt | Bearbeitbare Vorlage mit Fragen herunterladen (TXT)
~~~

## Welches Angebot sollten Sie jetzt einholen?

~~~decision
Ihr nächster Schritt
Kann Ihnen der Entwickler zeigen, wo Ihre Kunden in der App nicht weiterkommen? | next | Bitten Sie um ein konkretes Beispiel, bevor Sie eine Neuentwicklung beauftragen.
Lässt sich das Problem mit einer kleinen Änderung sicher beheben? | Lassen Sie die Reparatur kalkulieren und vereinbaren Sie, wie Sie das Ergebnis prüfen. | next
Kann die betroffene Funktion einzeln ersetzt werden? | Holen Sie ein Angebot für diese Funktion ein. Testen Sie das Zusammenspiel mit den bestehenden Funktionen. | next
Wurde gezeigt, warum das Problem fast die ganze App betrifft? | Vergleichen Sie einen schrittweisen Austausch mit einer Neuentwicklung. Berücksichtigen Sie Datenübernahme, Tests, Ausfallzeit und Betreuung. | Vereinbaren Sie zunächst einen festen Preis für die Prüfung der betroffenen Funktion.
~~~

Diese Nachricht können Sie direkt an den Anbieter schicken.

> Bevor ich den Auftrag erteile, könnten Sie mir bitte an einem Beispiel zeigen, was für meine Kunden heute nicht funktioniert?
> Welche Teile würden Sie behalten und was würde es kosten, nur den betroffenen Bereich zu reparieren?
> Falls das zu riskant oder teurer wäre, könnten Sie mir den Grund zeigen?
> Bitte berücksichtigen Sie im Angebot auch die Übernahme der Daten, die Tests, mögliche Ausfallzeiten und die Betreuung bei der Umstellung.
> Wie prüfen wir gemeinsam, ob das Problem behoben ist?

## Kann ein Entwickler meine Lovable-App übernehmen?

Ja, Sie können Lovable oft sogar weiterverwenden.
Über die [GitHub-Anbindung von Lovable](https://docs.lovable.dev/integrations/github) kann der Entwickler am gemeinsamen Code arbeiten und Änderungen mit Lovable synchronisieren.
Vereinbaren Sie, wer Änderungen vornimmt, wer sie prüft und wer sie veröffentlichen darf.
Lassen Sie zunächst den Text einer Buchungsbestätigung ändern und sich die Änderung in Lovable zeigen.

**Wenn Sie nur den Code übertragen, bleiben die Kundendaten im bisherigen System.**
Wenn im Angebot „Umzug von Lovable“ steht, fragen Sie nach, ob Datenbank, hochgeladene Dateien und Anmeldung eingeschlossen sind.
Im [Leitfaden von Lovable zum Hosting](https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership) erfahren Sie, welche Teile Sie einzeln übertragen können.
Prüfen Sie vor dem Wechsel, ob sich ein Testkunde anmelden, seine alte Buchung finden und den Termin ändern kann.

## Häufige Fragen vor der Auftragsvergabe

~~~faq
Muss ich meine App neu entwickeln lassen, weil ich Lovable verwendet habe?
Nein.
Entscheidend ist, ob Ihre Kunden die App sicher nutzen können und ob sie sich warten lässt.
Lassen Sie eine kleine Änderung in einer Testkopie vornehmen und prüfen Sie anschließend, ob bestehende Buchungen noch funktionieren.
~~~

~~~faq
Wann sollte ich die Fehlersuche einem Entwickler überlassen?
Wenn derselbe Fehler immer wieder auftritt oder jede Korrektur neue Probleme verursacht, dokumentieren Sie ein Beispiel und lassen Sie die Ursache prüfen.
Bei Abrechnungs- oder Datenschutzproblemen sollten Sie die betroffene Funktion sofort pausieren und Hilfe holen.
~~~

~~~faq
Ist eine Prüfung ohne echte Kundendaten möglich?
Für den Einstieg reichen oft eine Bildschirmfreigabe und eine Kopie der App mit erfundenen Kundendaten.
Lassen Sie festhalten, was geprüft wurde und welche Fragen nur im laufenden System zu klären sind.
Fragen Sie bei zusätzlichen Zugriffsrechten nach dem konkreten Zweck.
~~~

~~~faq
Gehen bei einer Neuentwicklung die Kundenkonten verloren?
Das hängt davon ab, wie die Konten übertragen werden.
Klären Sie vorab schriftlich, ob Kunden ihr Passwort zurücksetzen müssen, wie die Daten geprüft werden und wie der Betrieb nach einem fehlgeschlagenen Wechsel wieder aufgenommen wird.
~~~

~~~faq
Wann lohnt sich eine zweite Meinung?
Ich würde sie einholen, wenn die Neuentwicklung fast mein ganzes Budget verbrauchen würde und ich immer noch nicht erklären könnte, warum eine kleinere Reparatur ausscheidet.
Vereinbaren Sie vorab, was die Prüfung kosten darf, und verlangen Sie einen schriftlichen Bericht, den Sie auch einem anderen Entwickler zeigen können.
~~~

## Liegt Ihnen schon ein Angebot vor?

Bringen Sie das Angebot und ein kurzes Beispiel für den Ablauf mit, der Ihnen Sorgen macht.
Entfernen Sie vorher persönliche und vertrauliche Angaben.
Ich gebe Ihnen eine unabhängige Einschätzung, was bleiben kann, was dringend geändert werden muss und wo ich vor der Unterschrift nachhaken würde.
