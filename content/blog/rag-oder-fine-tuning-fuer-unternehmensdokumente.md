---
title: "RAG oder Fine-Tuning für Unternehmensdokumente?"
slug: rag-oder-fine-tuning-fuer-unternehmensdokumente
language: de
translationOf: rag-vs-fine-tuning
description: "Wann reicht die Suche in Ihren Richtlinien, wann hilft RAG und wann lohnt sich Fine-Tuning? So prüfen Sie es mit Anfragen aus Ihrem Einkauf."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
ctaLabel: "RAG-Beratung für die interne Suche"
author: abrar
status: published
publishedAt: 2026-12-11
coverImage: /blog/rag-oder-fine-tuning-fuer-unternehmensdokumente/kaufanfrage.svg
coverAlt: "Kaufanfrage für einen Bürostuhl für 800 Euro. Muss die Finanzabteilung zustimmen?"
tags: [RAG, Fine-Tuning, Unternehmenssuche, Unternehmensdokumente, KI-Assistent, Einkauf]
---
Ein Mitarbeiter möchte einen Bürostuhl für 800 € bestellen.
Braucht er dafür die Freigabe der Finanzabteilung?

Angenommen, Ihr Unternehmen hat die Freigabegrenze für Büroausstattung gerade von 500 € auf 1.000 € angehoben.
Gestern hätte die Finanzabteilung zustimmen müssen.
Heute kann der Mitarbeiter den Stuhl ohne ihre Freigabe bestellen.
Ihr Einkaufsassistent sollte am Tag der Änderung schon die neue Regel finden.

Im Postfach des Einkaufs wartet eine andere Aufgabe.
Eine Kollegin schreibt: „Für das Grafikprogramm vom letzten Jahr brauchen wir sechs weitere Lizenzen.“
Ein erfahrener Einkäufer sieht im Lieferantenstamm nach und leitet die Anfrage an die Person weiter, die den laufenden Vertrag betreut.
Der Assistent schickt solche Anfragen immer wieder an das Team für neue Lieferanten.
Er kennt die richtige Richtlinie, trotzdem muss jemand die Anfragen von Hand umverteilen.

Für den Bürostuhl soll der Assistent vor der Antwort die aktuelle Richtlinie nachschlagen.
Dieses Verfahren heißt **Retrieval-Augmented Generation (RAG)**.
Für die Anfragen im Postfach kommt **Fine-Tuning** infrage.
Dabei lernt ein Modell anhand früherer Anfragen, die der Einkauf richtig zugeordnet hat.
Für das Training würde ich erst bezahlen, wenn ein einfacherer Ansatz im Vergleich schlechter abschneidet und die eingesparte Arbeitszeit die Mehrkosten deckt. [AWS zum Vergleich von RAG und Fine-Tuning](https://docs.aws.amazon.com/de_de/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html)

## Wann reicht die vorhandene Suche?

Schauen Sie sich mit jemandem aus dem Einkauf die letzten Anfragen an.
Suchen Beschäftigte meistens ein Formular oder die aktuelle Richtlinie?
Dann ist die Aufgabe womöglich schon mit einem Treffer erledigt, der direkt zur richtigen Seite führt.

Fragen die Kollegen regelmäßig, wie eine Regel auf einen konkreten Kauf anzuwenden ist, lassen Sie den Anbieter das vorführen.
Legen Sie eine fiktive Richtlinie für Büroausstattung in einem Testordner Ihres eigenen Dokumentensystems ab.
Nutzen Sie dieselbe Anbindung und dieselben Benutzergruppen wie im späteren Betrieb.
Fragen Sie nach dem Bürostuhl, heben Sie die Freigabegrenze an, archivieren Sie die alte Seite und stellen Sie die Frage erneut.

Eine gute Antwort sagt, ob die Freigabe nötig ist, und verlinkt die gültige Textstelle.
Lassen Sie sich zeigen, welchen Abschnitt das Modell erhalten hat, wie lange die Aktualisierung gedauert hat und wer sie überwacht.
Klären Sie mit der für die Richtlinie zuständigen Person, welche Verzögerung vertretbar ist.
Erhält der Assistent beide Fassungen, ohne erkennen zu können, welche gilt, sollten Sie zuerst die Suche korrigieren.

Ich habe das mit einer lokalen Stichwortsuche und zwei fiktiven Freigabegrenzen ausprobiert.
Mit Archiv lieferte die Suche beide Beträge.
Beschränkte ich sie auf aktuelle Seiten, die Beschäftigte lesen durften, blieb nur die Grenze von 1.000 €.
Geprüft habe ich damit die Suchtreffer.
Ob der Assistent daraus die richtige Antwort ableitet, können Sie in der Vorführung testen.

Probieren Sie anschließend echte Fragen aus, die der Anbieter noch nicht kennt, und wählen Sie Dokumente aus, die den Arbeitsalltag abdecken.
Nehmen Sie ähnliche Richtlinien für zwei Standorte und eine Frage dazu, die in den Unterlagen offenbleibt.
Lassen Sie den Einkauf vorab festhalten, welche Textstelle gilt oder wann eine Rückfrage nötig ist.
Bearbeiten die Beschäftigten dieselben Aufgaben mit der Suche und mit dem Assistenten, können Sie ihre Entscheidungen und den Zeitaufwand vergleichen.
Lassen Sie sich auch die Einrichtung der Dokumentenanbindung, deren laufende Pflege und die Kosten pro Antwort anbieten.
Dann können Sie prüfen, ob der Zeitgewinn gegenüber der vorhandenen Suche den Aufpreis für RAG rechtfertigt.

## Was erfährt jemand nach einem Rollenwechsel noch?

Hinterlegen Sie in einer fiktiven internen Notiz, wer im Streitfall über einen Rabatt entscheidet.
Nur der Einkauf darf die Notiz lesen.
Nehmen Sie ein Testkonto in die Benutzergruppe des Einkaufs auf und stellen Sie die Frage.
Lassen Sie die Administration das Konto anschließend über die übliche Benutzerverwaltung aus der Gruppe entfernen.
Messen Sie, wann die Änderung greift, und fragen Sie in einem neuen Chat erneut nach.

Die allgemeine Richtlinie für Büroausstattung soll weiterhin auffindbar sein.
Die interne Notiz darf bei einer neuen Anfrage weder beim Assistenten ankommen noch in der Antwort auftauchen.
Sehen Sie sich die Suchtreffer für dieses Konto an.
Dass am Schluss ein Quellenlink fehlt, sagt wenig darüber aus, was das Modell gelesen hat.
Wiederholen Sie den Test in einem bestehenden Chat und vereinbaren Sie, wie mit früheren Nachrichten und gespeicherten Antworten nach einem Rollenwechsel umgegangen wird. [Microsoft zu Zugriffsrechten auf Dokumentebene](https://learn.microsoft.com/de-de/azure/search/search-document-level-access-overview)

Das gilt auch, wenn der Anbieter Ihnen ein Training vorschlägt.
Informationen, die nur der Einkauf lesen darf, gehören ins Dokumentensystem mit seinen Zugriffsrechten.
Entfernen Sie eine Person aus einer Gruppe, kann das Modell eine antrainierte Information nicht gezielt für diese Person vergessen.

## Welche Arbeit könnte Fine-Tuning dem Einkauf abnehmen?

Sehen Sie sich die letzten Anfragen an, die beim falschen Team gelandet sind.
Stehen im Bestellformular bereits die korrekte Lieferantennummer und die Vertragsnummer, kann eine einfache Regel die Anfrage der zuständigen Person zuweisen.
Das würde ich ausprobieren, bevor ich ein Trainingsangebot einhole.

Interessant wird es bei frei formulierten Nachrichten.
So könnte der Einkauf in unserem Beispiel drei Anfragen bearbeiten.

| Nachricht an den Einkauf | Sinnvoller nächster Schritt |
| --- | --- |
| „Für das Grafikprogramm vom letzten Jahr brauchen wir sechs weitere Lizenzen.“ | Im Lieferantenstamm prüfen, ob ein Vertrag läuft. Falls ja, an die Person weiterleiten, die ihn betreut. |
| „Wir möchten die Software eines für uns neuen Anbieters testen.“ | An das Team weiterleiten, das neue Lieferanten prüft. |
| „Können wir sechs Grafiksoftware-Lizenzen bekommen?“ | Nach Programm und Anbieter fragen. Für eine Zuordnung fehlen Angaben. |

Geben Sie dem vorhandenen Modell die aktuellen Regeln zur Weiterleitung, die freigegebenen Lieferantendaten und einige gelöste Beispiele.
Prüfen Sie dann an anderen Anfragen, wo Fehler bleiben.
Sind die Einkäufer uneins, wer zuständig ist, klären Sie zuerst die Regel.
Fehlen dem Assistenten die Vertragsdaten, prüfen Sie den Zugriff.
Ein Trainingsversuch lohnt sich, wenn der Einkauf sich einig ist, die Daten vorliegen und dieselbe Art von Fehlzuordnung immer wieder Arbeit verursacht.

Lassen Sie den Einkauf dafür frühere Anfragen mit dem richtigen Zielteam oder der nötigen Rückfrage versehen.
Verwenden Sie nur Beispiele, die Sie für das Training nutzen dürfen.
Steht in einer Anfrage ein vertraulicher Vertragsrabatt, entfernen Sie ihn aus dem Trainingsbeispiel.
Für die richtige Zuordnung kann schon die Angabe „Zusatzlizenzen zu einem bestehenden Vertrag“ genügen.
Halten Sie für den Vergleich Anfragen aus späteren Wochen zurück, darunter auch ungewöhnliche Fälle.
Kopien derselben Anfrage gehören zusammen, damit das Modell seine Testfälle nicht schon im Training gesehen hat.

Geben Sie dem ursprünglichen und dem nachtrainierten Modell dieselben Testanfragen, Anweisungen, Daten und Werkzeuge.
Der Einkauf beurteilt die Empfehlungen beider Modelle, bevor eine Anfrage weitergeleitet wird.
Zählen Sie, wie oft jemand korrigieren muss, und messen Sie die benötigte Zeit.
Erfassen Sie gesondert, ob ein vorgeschriebener Prüfschritt übersprungen würde.
Sonst sieht eine Empfehlung gerade deshalb schnell aus, weil eine wichtige Kontrolle fehlt. [Google zum überwachten Fine-Tuning](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini-use-supervised-tuning?hl=de)

Hier können sich beide Verfahren ergänzen.
Mit RAG erhält das Modell den aktuellen Vertragsstand und die gültige Richtlinie.
Durch das Training kann es besser erkennen, welchen nächsten Schritt eine Nachricht verlangt.
Für die verbindliche Freigabe ist weiterhin Ihr Einkaufssystem zuständig.

## Ab wann rechnet sich das Training?

So können Sie mit eigenen Zahlen prüfen, ob sich ein Angebot rechnet.
Alle Beträge im folgenden Beispiel sind fiktive Nettobeträge.
Angenommen, der Einkauf prüft beide Modelle anhand derselben 100 neuen Anfragen.
Beim ursprünglichen Modell muss das Team 18 Weiterleitungen korrigieren, beim nachtrainierten sechs.
Beide erfüllen in diesem Beispiel die Anforderungen an vorgeschriebene Prüfungen.

Bei 1.000 vergleichbaren Anfragen im Monat wären das **120 Korrekturen weniger**.
Kostet jede Korrektur fünf Minuten, gewinnt der Einkauf zehn Stunden.
Bewerten Sie eine Arbeitsstunde mit 40 €, entspricht das **400 € pro Monat**.

Angenommen, das Aufbereiten der Beispiele, das Training und der Test kosten einmalig 2.000 €.
Gegenüber der einfacheren Lösung fallen für den Modellbetrieb, die Prüfung neuer Beispiele und erneute Tests nach Änderungen zusätzlich 150 € pro Monat an.
Vom Wert der gewonnenen Arbeitszeit bleiben monatlich 250 €.
Die einmalige Investition rechnet sich damit **nach acht Monaten**.

Ich würde die nachtrainierte Variante bei diesem Volumen kaufen, wenn der Einkauf die zehn Stunden sinnvoll nutzen kann, die Qualität bei neuen Anfragen anhält und das Modell lange genug im Einsatz bleibt.
Bei 250 Anfragen im Monat wäre die gewonnene Zeit nur 100 € wert.
Schon die laufenden Mehrkosten von 150 € wären mir dann zu hoch.

Nehmen Sie zum Anbietergespräch eine kürzlich geänderte Richtlinie und einige falsch weitergeleitete Anfragen mit.
An der Richtlinie sehen Sie, wie schnell eine Änderung in der Antwort ankommt.
An den Anfragen können Sie mit Ihrem Einkauf messen, wie viel Arbeit eine bessere Zuordnung tatsächlich sparen würde.
