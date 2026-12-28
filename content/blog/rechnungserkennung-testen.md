---
title: "Rechnungserkennung testen, bevor Sie Kontrollen streichen"
slug: rechnungserkennung-testen
language: de
translationOf: invoice-extraction-evaluation
description: "Die Summe stimmt, obwohl die Software Menge und Einzelpreis vertauscht. So vergleichen Sie Anbieter und entscheiden, welche Felder Sie nachprüfen müssen."
category: ai-automation
service: ai-automation
caseStudy: adac-rag-semantic-search
ctaLabel: "Rechnungserfassung besprechen"
author: abrar
status: published
publishedAt: 2026-12-28
coverImage: /blog/rechnungserkennung-testen/rechnungserkennung-testen.svg
coverAlt: "Auf der fiktiven Rechnung stehen 8 Stück zu je 12 €. Die Software erfasst 12 Stück zu je 8 €. In beiden Fällen ergibt das 96 €."
tags: [Automatische Rechnungserkennung, Kreditorenbuchhaltung, Rechnungserfassung, OCR]
---
Bei der Vorführung einer Software zur Rechnungserkennung würde ich mir zuerst eine Mengenangabe zeigen lassen, die mein Team künftig ungeprüft übernehmen soll.

Geben Sie allen Anbietern dieselben Rechnungen, die sie noch nicht kennen.
Lassen Sie sich die Ergebnisse vor der ersten Korrektur zeigen, auch die leeren Felder.
Fragen Sie nach einer Liste der Felder, die Ihr Team nachprüfen soll.

**Geht eine falsche Menge ungeprüft durch, würde ich bei Rechnungen mit diesem Aufbau die Mengen weiter kontrollieren.**
Das gilt auch für Einzelpreise, selbst wenn die Summe mit Ihrer Bestellung übereinstimmt.

## Warum die Rechnung erst durch den Fehler zur Bestellung passt

Nehmen wir eine fiktive Bestellung über 12 Filter zu je 8 €.
Alle 12 sind bei Ihnen im Lager angekommen.

Auf der Rechnung des Lieferanten stehen **8 Filter zu je 12 €**.
Die Software erfasst **12 Filter zu je 8 €**.
Beides ergibt 96 €.

Vergleichen Sie die erfassten Werte mit der Bestellung und dem Wareneingang, scheint alles zu stimmen.
So fragt womöglich niemand nach, warum der Lieferant nur acht Filter zu einem höheren Stückpreis berechnet.

Und wenn die Software die acht Filter zu je 12 € richtig übernimmt?
Für die Rechnungserkennung würde ich die volle Punktzahl vergeben.
Die Rechnung selbst würde ich zurückstellen, bis die Abweichung geklärt ist.

Hier entscheiden Sie, ob jemand die erfassten Werte noch einmal mit dem Originalbeleg vergleichen muss.
Die Freigabe der Zahlung bleibt ein eigener Schritt.
Gleichen Sie heute schon die Preise mit der Bestellung und die Mengen mit dem Wareneingang ab, behalten Sie auch diesen [Drei-Wege-Abgleich](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching) bei.

## Können Sie die Rechnungsdaten direkt importieren?

Manche PDF-Dateien enthalten die [Rechnung zusätzlich in maschinenlesbarer Form](https://e-rechnung-bund.de/en/faq/) als XML-Datei.
Probieren Sie in diesem Fall zuerst den Import der XML-Datei in Ihre Buchhaltungssoftware aus.
Prüfen Sie, in welchen Feldern die Werte ankommen.

Achten Sie bei Scans und gewöhnlichen PDFs neben den Ziffern auch auf die Spalten.
Die Texterkennung (OCR) kann jede Ziffer auf einem Scan richtig lesen.
Welche Zahl in welches Feld gehört, muss die Software gesondert ermitteln.
Das gilt auch, wenn [eine Software beides erledigt](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice?view=doc-intel-4.0.0).

## Halten Sie ein Rechnungslayout für den Test zurück

Im [Testbericht von InvoiceParser Pro vom Oktober 2026](https://invoiceparserpro.com/accuracy) schreibt das Team, dass es zum Aufspüren und Beheben von Fehlern dieselben Belege verwendet hat.
Als Käufer würde mich auch interessieren, was bei der ersten Rechnung eines neuen Lieferanten passiert.

Für den Vergleich zweier Anbieter schlage ich folgenden Test vor.
Ich habe ihn selbst nicht durchgeführt.

1. Erstellen Sie 30 fiktive Rechnungen, je zehn in den Layouts A, B und C.
   Orientieren Sie sich an den üblichen Rechnungen Ihrer Lieferanten und den Fehlern, die Ihr Team entdeckt.
   Verteilen Sie Scans, gewöhnliche PDFs und knifflige Fälle möglichst gleichmäßig auf alle drei Layouts.
   Ein Beispiel wäre eine Zwischensumme am Seitenende vor der endgültigen Rechnungssumme.
2. Zur Einrichtung erhalten beide Anbieter dieselben fünf Rechnungen in Layout A und dieselben fünf in Layout B.
   Vereinbaren Sie, welche Felder die Software liefern soll und was Ihr Team bei welchem Hinweis prüft.
   Lassen Sie Einstellungen und Softwareversionen danach unverändert.
3. Werten Sie die übrigen 20 Rechnungen aus.
   Weisen Sie die Ergebnisse für die zehn neuen Rechnungen in den bekannten Layouts getrennt von den zehn Rechnungen in Layout C aus.
   Layout C hat keiner der Anbieter bei der Einrichtung gesehen.

Lassen Sie vor dem Test eine Person für jede Seite und Position festhalten, was tatsächlich auf der Rechnung steht.
Eine zweite Person prüft diese Angaben.
Geben Sie diese Liste nicht an die Anbieter weiter.
Erfassen Sie die Angaben aus Bestellung und Wareneingang sowie die vorgesehene Prüfung jeweils in eigenen Spalten.
Sonst bekommt bei den 96 € womöglich die falsche Variante die volle Punktzahl.

Legen Sie vorab fest, bei welchen Fehlern Sie auf die Nachkontrolle keinesfalls verzichten würden.
Kritisch wäre für mich ein Fehler, der eine Abweichung verdeckt oder ändern könnte, wer wann wie viel Geld erhält.
**Bleibt auch nur ein solcher Fehler unentdeckt, würde ich die betroffene Kontrolle beibehalten, egal wie gut das Gesamtergebnis ausfällt.**

## Werten Sie jedes Feld einzeln aus

Legen Sie für jeden Anbieter eine eigene Tabelle an.
So würde ich die fiktive Rechnungsposition mit den Filtern bewerten, wenn die Software sie ungeprüft durchlässt.

| Feld | Beleg | Erfasst | Ergebnis |
| --- | --- | --- | --- |
| Menge | 8 | 12 | Falsch |
| Einzelpreis | 12 € | 8 € | Falsch |
| Summe | 96 € | 96 € | Richtig |

Ergänzen Sie Dateinamen, Seite und Position.
Halten Sie fest, was die Software markiert und welche Felder Ihr Team tatsächlich mit dem Original vergleichen würde.
Ordnen Sie jede Position auf dem Beleg nur einmal zu.
Fehlt eine ganze Position im Ergebnis, zählen Sie für jedes erwartete Feld dieser Position einen fehlenden Wert.
Erfassen Sie doppelte und erfundene Positionen gesondert als zusätzliche Einträge.

Gehen Sie so jede Position einschließlich der Artikelnummer durch.
Bewerten Sie Lieferant, Rechnungsnummer, Bestellbezug, Rechnungsdatum, Fälligkeitsdatum, Währung, Steuer, Rechnungssumme und fälligen Betrag jeweils in einer eigenen Zeile.

[Microsofts Feldübersicht](https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing) unterscheidet zwischen den neu berechneten Beträgen und dem fälligen Betrag.
Nehmen Sie eine Rechnung in den Test auf, die noch einen offenen Betrag aus einer früheren Rechnung enthält.
So erkennen Sie, ob die Software beides verwechselt.

**Teilen Sie für jedes Feld die Zahl der richtig erfassten Werte durch die Zahl aller Werte, die für dieses Feld auf den Belegen stehen.**
Falsche und übersehene Werte zählen im Nenner mit, auch wenn das Einlesen eines Scans scheitert.
Angenommen, auf zehn Rechnungen steht ein Fälligkeitsdatum.
Übernimmt die Software neun Termine richtig und lässt das zehnte Feld leer, sind das 9 von 10.

Und wenn der Lieferant gar kein Fälligkeitsdatum angegeben hat?
Lassen Sie diese Rechnung bei der Quote für das Datum außen vor.
Ein leeres Feld gibt keinen Punkt.
Gibt die Software ein Datum fälschlich als Angabe auf dem Beleg aus, zählt es als zusätzlicher Eintrag.
Führen Sie berechnete Termine gesondert auf.
Braucht die Buchhaltung das fehlende Datum, muss es weiterhin jemand klären.

Sehen Sie sich auch bei voller Punktzahl die zusätzlichen Einträge an.
Die Software könnte sämtliche Beträge richtig übernehmen und noch Versandkosten hinzufügen, die der Lieferant nie berechnet hat.
Blieben diese Kosten unbemerkt, würde ich die einzelnen Positionen weiter prüfen.

## Wie viel Prüfarbeit sparen Sie?

Prüfen Sie, was aus jeder einzelnen Testdatei geworden ist.
Scheitert das Einlesen eines Scans oder lässt die Software einen Wert aus Unsicherheit offen, muss jemand den Beleg prüfen.
Verschwindet eine Datei ohne Ergebnis oder Hinweis, brechen Sie den Test ab und beheben Sie zuerst dieses Problem.

Angenommen, die Software legt fünf der 20 fiktiven Rechnungen zur vollständigen Prüfung vor.
Von den 15 übrigen enthält nur die Filterrechnung einen Erfassungsfehler.

**Ihr Team würde 5 von 20 Rechnungen prüfen.**
Zählen Sie jede Datei einmal, selbst wenn drei Felder zu korrigieren sind.

**Bei 1 von 15 ungeprüften Rechnungen bliebe ein kritischer Fehler unentdeckt.**
Das sind zwei falsche Felder auf einer Rechnung.

Jetzt markiert die Software auch die Filterrechnung, allerdings nur wegen des Fälligkeitsdatums.
Ihre Mitarbeiterin sieht das Datum, vergleicht es mit dem PDF und geht zur nächsten Rechnung über.

Jetzt hat Ihr Team mit sechs Rechnungen zu tun.
Alle 14 Rechnungen, die niemand öffnet, sind fehlerfrei.
Die Menge bleibt aber weiterhin bei 15 Rechnungen ungeprüft.
**Eine dieser 15 ist die Filterrechnung.**
Bei einer vollständigen Prüfung der sechsten Rechnung würde der Zahlentausch auffallen.
Wer nur das Datum prüft, übersieht ihn.

Zählen Sie bei beiden Anbietern ein Feld nur dann als geprüft, wenn Ihr Team es mit dem Original abgleichen würde.
Kontrolliert Ihr Team ausnahmslos alle Mengenangaben, bleibt offen, wie riskant ein Verzicht auf diese Kontrolle wäre.

Messen Sie auch, wie lange das Nachschlagen und Korrigieren dauert.
Ein paar schwierige Belege können mehr Zeit kosten, als Sie heute für die Prüfung aller 20 Rechnungen brauchen.

## Auf welche Kontrollen können Sie verzichten?

Nehmen wir an, beide Programme übersehen den Zahlentausch.
Eines übernimmt allerdings die Rechnungsnummern zuverlässig.
Bei diesem Layout würde ich Mengen und Preise weiter kontrollieren und einen Pilotversuch allein für die Rechnungsnummern erwägen.

Auch wenn alle erfundenen Rechnungen fehlerfrei durchlaufen, kennen Sie die Fehlerquote im Alltag noch nicht.
Vereinbaren Sie vor dem Pilotversuch mit der Buchhaltung, welche Fehlergrenzen gelten und wie viel Zeit Sie mindestens einsparen müssen.
Legen Sie für jedes Feld in jedem Layout eine **Mindestzahl unterschiedlicher echter Rechnungen** fest.
Orientieren Sie sich daran, was Sie ein Fehler kosten könnte.

Lassen Sie die Software parallel zum bisherigen Verfahren laufen.
Verwenden Sie eine dafür freigegebene Stichprobe mit Rechnungen Ihrer üblichen Lieferanten, seltenen Layouts und schlecht lesbaren Scans.
Lassen Sie Ihr Team jedes Ergebnis unabhängig überprüfen.

Welche Belege zählen für die Mindestzahl bei Rechnungsnummern in Layout A?
Nur solche, bei denen die Software keine Prüfung der Nummer verlangt hätte und Ihr Team die Nummer unabhängig mit dem Original abgeglichen hat.
Dieselbe Rechnung zählt auch nach zwei Durchläufen nur einmal.

Bei einem seltenen Layout erfüllen vielleicht nur drei Rechnungen diese Bedingungen.
Haben Sie eine höhere Mindestzahl vereinbart, prüfen Sie die Nummern bei diesem Layout weiter, bis genügend Beispiele vorliegen.
Das gilt selbst dann, wenn alle drei Nummern stimmen.

Streichen Sie die Nachkontrolle nur dort, wo Sie die Mindestzahl erreichen, die Fehlergrenzen einhalten und die Zeitersparnis die Kosten rechtfertigt.
Prüfen Sie weiterhin stichprobenartig Belege, die sonst niemand kontrolliert, und halten Sie fest, wie viele Minuten die Bearbeitung der Ausnahmen kostet.
Sobald ein kritischer Fehler durchrutscht oder sich das Layout ändert, führen Sie die Kontrolle wieder ein und testen Sie mit neuen Rechnungen.

## Was Sie beiden Anbietern schicken können

So würde ich die Anfrage vor der Vorführung formulieren.

> Bitte schicken Sie uns für jede Testrechnung die unkorrigierten Ergebnisse.
> Lassen Sie leere Felder sichtbar und listen Sie alle Dateien auf, die sich nicht verarbeiten ließen.
> Zeigen Sie uns für jeden Prüfhinweis, was unser Team zu sehen bekommt und welche Angaben es nachprüfen soll.
> Dokumentieren Sie die Softwareversionen, Einstellungen, Wiederholungsversuche und Kosten des Testlaufs.
> Wir wählen vorab eine Datei je Layout aus.
> Verarbeiten Sie diese Dateien ein zweites Mal und weisen Sie Abweichungen gesondert aus.
> Beginnen Sie die Vorführung mit einer Menge, die wir ungeprüft übernehmen sollen.

Wenn Sie den Pilotversuch mit mir planen möchten, schildern Sie mir im Gespräch eine erfundene Abweichung und sagen Sie mir, wer sie bei Ihnen zu sehen bekäme.
Dann können wir gemeinsam entscheiden, welche Kontrolle wir zuerst testen.
