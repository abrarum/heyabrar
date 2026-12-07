---
title: "Warum Ihr KI-Chatbot trotz der richtigen Quelle falsche Antworten gibt"
slug: ki-chatbot-falsche-antworten
language: de
translationOf: rag-wrong-answers-pdf
description: "Ihr Chatbot verspricht kostenlosen Expressversand, an der Kasse kostet er 12 €. So finden Sie die Ursache und prüfen, ob sich ein anderes KI-Modell lohnt."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
ctaLabel: "Eine falsche Antwort mit mir prüfen"
author: abrar
status: published
publishedAt: 2026-12-07
coverImage: /blog/ki-chatbot-falsche-antworten/expressversand.svg
coverAlt: "Laut Versandbedingungen kostet der Expressversand 12 €. Der Chatbot verspricht ihn kostenlos."
tags: [KI-Chatbot, falsche Antworten, RAG, Wissensdatenbank, Kundenservice, Dokumentensuche]
---
Stellen Sie sich vor, eine Kundin fragt Ihren Chatbot kurz vor dem Kauf:

> Ich bestelle für 75 €. Ist der Expressversand kostenlos?

Der Chatbot antwortet: „Ja! Bei einem Bestellwert über 50 € ist der Versand kostenlos.“

An der Kasse kommen dann 12 € Versandkosten dazu.

Ihr Kundenservice öffnet den Link, den der Chatbot mitgeschickt hat.
Er führt direkt zu den Versandbedingungen.
Dort steht: **Bei einem Bestellwert über 50 € ist der Standardversand kostenlos.**
**Der Expressversand kostet immer 12 €.**

Wie kommt der Chatbot darauf, dass die Kundin für den Expressversand nichts zahlen muss?

Als Erstes würde ich fragen: **Welche Textstellen hat die KI bei dieser Anfrage genau bekommen?**
Davon hängt ab, wo Ihr Team mit der Fehlersuche anfangen sollte.

## Hätten Sie die Frage mit denselben Informationen beantworten können?

Viele Chatbots durchsuchen Ihre Dokumente und geben nur einige passende Abschnitte an das KI-Modell weiter, das die Antwort formuliert.
Sie können über den Link die ganze Seite lesen.
Die KI hat womöglich nur einen Satz bekommen.

Suchen Sie in den Supportanfragen nach einem Fall, in dem Ihr Team die Antwort des Chatbots korrigieren musste.
Bitten Sie das Team, das Ihren Chatbot betreut, um Folgendes:

> Können Sie mir die Kundenfrage, die an die KI übermittelten Textstellen und die ursprüngliche Antwort der KI zeigen?
> Bitte entfernen Sie persönliche Angaben und nennen Sie zu jeder Textstelle die Quelle und das Datum.

Prüfen Sie zuerst, ob die Kundin tatsächlich die Antwort gesehen hat, die das Modell ausgegeben hat.
Wenn die KI „12 €“ geschrieben hat, im Chat aber „kostenlos“ stand, hat die Anwendung vielleicht eine frühere Antwort wiederverwendet.

Stimmen beide Antworten überein?
Dann schließen Sie die Versandbedingungen und lesen Sie nur das, was der KI vorlag.

Angenommen, dort steht lediglich: „Bei einem Bestellwert über 50 € ist der Versand kostenlos.“
Wüssten Sie jetzt, ob das auch für den Expressversand gilt?

Sie wissen, dass der Bestellwert hoch genug ist.
Welche Versandart gemeint ist, bleibt offen.

Für dieselbe falsche Auskunft kommen fünf Ursachen infrage.
So finden Sie heraus, welche auf Ihren Fall zutrifft.

## 1. Beim Einlesen des Dokuments ist etwas verrutscht

Stellen Sie sich die Versandkosten als Tabelle vor.
Unter „Standard“ steht „kostenlos“, unter „Express“ steht „12 €“.
Im gespeicherten Text stehen die Spaltenüberschriften plötzlich hinter den Preisen.
Welcher Preis zu welcher Versandart gehört, ist jetzt schwer zu erkennen.

**Vergleichen Sie die Originalseite mit dem Text, den Ihre Anwendung beim Einlesen gespeichert hat.**
Wenn die Überschriften schon dort verrutscht sind, probieren Sie eine Einstellung aus, die das Seitenlayout beibehält.
Oder schreiben Sie für jede Versandart einen vollständigen Satz mit dem Preis.

Wir haben das an einer selbst erstellten PDF-Datei mit zwei fiktiven Abos getestet.
Das KI-Modell Qwen 3.5 bekam den gesamten Text der Seite.
Es musste also nichts suchen.

Bei monatlicher Zahlung nannte das Modell für beide Abos den richtigen Preis.
Wie hoch ist der Monatspreis, wenn man das ganze Jahr im Voraus bezahlt?
Das konnte Qwen für keines der beiden Abos sagen.

Beide Preise standen im Text.
Nur die Überschrift „Jährliche Zahlung“ war unter die Preise gerutscht.

~~~diagram
/blog/ki-chatbot-falsche-antworten/lesereihenfolge.svg
Im PDF steht „Jährliche Zahlung“ über den günstigeren Preisen, im ausgelesenen Text darunter. Die Grafik zeigt nur das Premium-Abo. Für die deutsche Darstellung haben wir die fiktiven Preise in Euro angegeben.
~~~

Wir haben die Überschrift wieder über die Preise gesetzt.
Die Fragen, die Zahlen und die Anweisungen an das Modell blieben gleich.
Jetzt nannte Qwen alle vier Preise richtig.

Dieser Versuch betraf ein Modell und eine einzige Seite.
Im [deutschen Testprotokoll](/downloads/ki-preistabelle-testprotokoll.txt) können Sie die Textfassungen und die Antworten vergleichen.
Der Test selbst lief auf Englisch.

Wenn Sie Ihre eigene Preisliste prüfen, fragen Sie nach beiden Zahlungsweisen.
Hätten wir nur nach der monatlichen Zahlung gefragt, wäre uns der Fehler entgangen.

## 2. Der Chatbot findet die Regel, aber die Einschränkung fehlt

Diesmal hat die Anwendung die Versandbedingungen vollständig gespeichert.
Der Ausschnitt, den die KI erhält, endet aber mit „Kostenloser Versand bei einem Bestellwert über 50 €“.
In der nächsten Zeile steht „Gilt nur für den Standardversand“.

Die richtige Seite hat der Chatbot also gefunden.
Wo ist die zweite Zeile verloren gegangen?

Hat die Suche nur die erste Zeile geliefert?
Oder hat die Suche beide Zeilen gefunden und die Anwendung hat den Text erst danach gekürzt?

Wenn Ihre Anwendung Dokumente für die Suche in Abschnitte aufteilt, sollten Angebot und Einschränkung im selben Abschnitt bleiben.
Diese Aufteilung heißt *Chunking*.
In unserem Beispiel sollte die Suche beide Sätze zusammen liefern:

> Bei einem Bestellwert über 50 € ist der Standardversand kostenlos. Der Expressversand kostet immer 12 €.

Liefert die Suche bereits beide Sätze, bringt eine andere Aufteilung wenig.
Prüfen Sie dann, wie viel Text die Anwendung an die KI weitergibt.
Lassen Sie Platz für den vollständigen Abschnitt und stellen Sie die Frage erneut.
Kommen jetzt beide Sätze bei der KI an?

## 3. Der Chatbot zitiert alte Versandbedingungen

Eine Frage bringt Sie oft auf die richtige Spur: **War die falsche Antwort früher einmal richtig?**

Vielleicht war der Expressversand während einer Weihnachtsaktion kostenlos.
Nach der Aktion hat Ihr Team die Website aktualisiert, aber der Chatbot wirbt noch immer mit dem Angebot.

Vergleichen Sie die Textstelle aus dem Chat mit den Bedingungen, die am Tag der Anfrage galten.
Achten Sie auch auf den Aktionszeitraum im Text.
Selbst auf einer gestern aktualisierten Seite kann noch ein abgelaufenes Angebot stehen.

Durchsucht der Chatbot eine alte Kopie, aktualisieren Sie sie.
Wenn der Kundenservice frühere Angebote weiterhin braucht, hinterlegen Sie für jede Aktion ein Start- und ein Enddatum.

Für Kunden, die gerade bestellen, soll die Suche nur heute gültige Angebote liefern.
Bei Rückfragen zu einer früheren Bestellung zählt das damalige Bestelldatum.
Dafür können Sie einen *Metadatenfilter* verwenden.

Testen Sie das mit zwei ansonsten identischen Bestellungen über jeweils 75 €.
Die erste ging am letzten Aktionstag ein, die zweite am Tag danach.
Nur bei der ersten sollte der Expressversand kostenlos sein.

## 4. Zwei aktuelle Seiten widersprechen sich

Laut Versandbedingungen kostet der Expressversand 12 €.
In den häufig gestellten Fragen Ihres Shops steht aber: „Bei einem Bestellwert über 50 € sind alle Versandarten kostenlos.“

Beide Seiten sind online.
Beide wurden diese Woche aktualisiert.
Woran soll sich Ihr Kundenservice halten?

Wenn Ihr Team erst in der Versandabteilung nachfragen muss, fehlt auch dem Chatbot eine klare Vorgabe.

Klären Sie mit der zuständigen Person, welche Regel gilt.
Korrigieren Sie die andere Seite und legen Sie fest, dass der Chatbot die Versandkosten aus den freigegebenen Versandbedingungen übernimmt.
Bis der Widerspruch geklärt ist, sollte der Chatbot die Frage an den Kundenservice weiterleiten.

## 5. Die KI kennt die richtige Regel, wendet sie aber falsch an

Die KI hat die vollständigen, aktuellen Versandbedingungen erhalten.
Es gibt kein widersprüchliches Angebot.
Trotzdem verspricht sie kostenlosen Expressversand.

Probieren Sie Folgendes aus.
Geben Sie demselben Modell nur die freigegebenen Versandbedingungen.
Lassen Sie die Anweisungen an den Chatbot unverändert und stellen Sie diese Fragen in getrennten Chats:

- „Ich bestelle für 75 €. Ist der Standardversand kostenlos?“ Die richtige Antwort ist **ja**.
- „Ich bestelle für 75 €. Ist der Expressversand kostenlos?“ Die richtige Antwort ist **nein, er kostet 12 €**.

Sie haben nur ein Wort geändert.
Antwortet der Chatbot beide Male mit Ja, unterscheidet er die beiden Versandarten in diesem Fall nicht.

Schauen Sie sich die Anweisungen an.
Eine Vorgabe wie „Weisen Sie bei Bestellungen über 50 € immer auf den kostenlosen Versand hin“ kann den Chatbot auf die falsche Spur bringen.
Bitten Sie ihn stattdessen, vor jeder Preisangabe die gewünschte Versandart zu prüfen.
Stellen Sie dann beide Fragen erneut.

Waren beide Antworten schon richtig, sobald das Modell nur die Versandbedingungen vorliegen hatte?
Dann lassen Sie die ursprünglichen Anweisungen unverändert und fügen Sie die übrigen Textstellen einzeln wieder hinzu.
So erkennen Sie, welche Textstelle die Antwort verändert.

Sobald beide Antworten stimmen, speichern Sie die Fragen zusammen mit den erwarteten Antworten.
Lassen Sie die beiden Fälle bei jeder Änderung der Anweisungen und bei jedem Modellwechsel automatisch prüfen.
Solche *Regressionstests* zeigen, ob ein früherer Fehler wieder auftritt.

## Wann lohnt sich ein teureres KI-Modell?

Ich würde Modelle vergleichen, wenn der Chatbot trotz klarer Anweisungen und vollständiger Informationen immer wieder dieselben Fehler macht.

Beginnen Sie mit Fragen, bei denen Ihr Kundenservice eingreifen musste.
Nehmen Sie ähnliche Fragen dazu, die Ihr Chatbot heute schon richtig beantwortet.
So fällt auf, wenn das neue Modell an anderer Stelle schlechter abschneidet.

Lassen Sie die Leitung des Kundenservice vorab festhalten, was eine gute Antwort enthalten muss.
Geben Sie beiden Modellen dieselben Fragen, Textstellen und Anweisungen.
Blenden Sie die Modellnamen aus und lassen Sie die Antworten beurteilen: Welche davon würde Ihr Team unverändert an Kunden schicken?

Erfassen Sie teure Fehler wie einen zu Unrecht versprochenen Rabatt getrennt von kleinen sprachlichen Mängeln.
Vergleichen Sie auch die Kosten pro Gespräch und die Wartezeit für Ihre Kunden.

Eine letzte Frage gehört für mich noch in diesen Test:

> Ich bestelle für 75 €. Ist der Versand kostenlos?

Die Kundin hat sich diesmal noch für keine Versandart entschieden.
So sollte der Chatbot antworten:

> Bei einem Bestellwert von 75 € ist der Standardversand kostenlos. Wenn Sie den Expressversand wählen, zahlen Sie 12 €.

Geben beide Modelle die richtige Auskunft, sobald ihnen die vollständigen Bedingungen vorliegen?
Dann würde ich das Geld dafür einsetzen, dass diese Informationen bei jeder Anfrage ankommen.

Erkennt nur das neue Modell die Ausnahmen zuverlässig?
Dann vergleichen Sie den Aufpreis mit den Kosten, die Ihnen heute durch solche Fehler entstehen.
