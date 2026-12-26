---
title: "Kann KI ein Angebot erstellen, wenn Ihre Artikelnummern fehlen?"
slug: angebotsanfragen-automatisieren
language: de
translationOf: automate-quote-requests
description: "Ein Kunde möchte ein Angebot für drei Packungen Klammern. Meint er 60 oder 150 Stück? Wann können Sie einen Preis nennen und wann müssen Sie nachfragen?"
category: ai-automation
service: ai-automation
caseStudy: adac-rag-semantic-search
ctaLabel: "Automatisierung im Vertrieb besprechen"
author: abrar
status: published
publishedAt: 2026-12-26
coverImage: /blog/angebotsanfragen-automatisieren/angebotsanfragen-automatisieren.svg
coverAlt: "Drei Packungen mit je 20 Klammern ergeben 60 Stück. Bei 50 Klammern pro Packung sind es 150 Stück."
tags: [Angebotsanfragen, Großhandel, Vertriebsinnendienst, Artikelzuordnung, KI im Vertrieb]
---
In einem guten Angebotsentwurf der KI kann ein Preisfeld leer bleiben.
Die KI findet vielleicht anhand der Beschreibung genau die richtigen Klammern.
Welche Packungsgröße der Kunde möchte, weiß sie damit noch lange nicht.

Nehmen Sie eine alte Angebotsanfrage und blenden Sie das fertige Angebot, die Bestellung und alle Antworten aus.
**Markieren Sie die erste Position, zu der noch zwei Artikel oder Packungsgrößen passen.**
Könnte Ihr erfahrenster Mitarbeiter im Vertrieb die Frage mit den Unterlagen von damals klären?

Wenn ja, lassen Sie sich die entsprechende Stelle direkt neben dem Artikelvorschlag anzeigen.
Wenn nur der Kunde die Antwort kennt, würde ich die KI für diese Position eine Rückfrage formulieren lassen.

## Für welche dieser drei Positionen würden Sie einen Preis nennen?

Stellen Sie sich vor, ein Stammkunde schickt einem Großhändler für Bürobedarf diese fiktive E-Mail.

> Bitte machen Sie uns ein Angebot für folgende Artikel zur Abholung am 8. Januar in Ihrer Filiale West.
>
> 1. 12 Rollen von unserem T7
> 2. 3 Packungen mit schwarzen Foldback-Klammern, 19 mm breit
> 3. 2 rote A4-Ordner mit Hebelmechanik, Rückenbreite 75 mm

Prüfen Sie zuerst, zu welchem Kundenkonto die Anfrage gehört.
Bei einem anderen Kunden kann T7 für etwas ganz anderes stehen.
Bewahren Sie die ursprüngliche E-Mail und alle Anhänge in der Fassung auf, die Sie erhalten haben.
Lassen Sie sich neben jedem Artikelvorschlag den genauen Wortlaut der Anfrage anzeigen.

Für diesen Kunden und den gewünschten Abholtermin findet Ihr Vertrieb im Beispiel folgende Angaben.

| Quelle | Angaben |
| --- | --- |
| Kundenliste | T7 entspricht dem Klebeband C48, transparent, 48 mm × 66 m, Verkauf pro Rolle |
| Aktuelle Preisliste | C48 ab 10 Rollen zu je 2 € netto |
| Katalog für Klammern | Schwarze Foldback-Klammern, 19 mm breit, je 20 Stück (B20) oder 50 Stück (B50) pro Packung |
| Katalog für Ordner | A4-Ordner mit Hebelmechanik, 75 mm Rückenbreite, rot (R75) oder blau (B75) |
| Filiale West | 18 Rollen C48 zur Abholung verfügbar, R75 vergriffen, nächster Wareneingang offen |

**Für das Klebeband würde ich den Preis nennen.**
Bei zwölf Rollen gilt für diesen Kunden der Staffelpreis ab zehn Rollen.
Allein für das Klebeband sind das 12 × 2 € = **24 € netto**.

Um T7 dem richtigen Artikel zuzuordnen, reicht eine einfache Liste.
In der ersten Spalte steht die Artikelnummer des Kunden, in der zweiten Ihre eigene.
In Microsoft Dynamics 365 Business Central können zum Beispiel [Artikelreferenzen](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-use-item-cross-refs) die Beschreibung, die Einheit oder die Variante ergänzen, sobald jemand im Vertrieb die Artikelnummer des Kunden eingibt.

**Bei den Klammern würde ich das Preisfeld leer lassen.**
Drei Packungen mit je 20 Klammern ergeben 60 Stück.
Bei 50 Klammern pro Packung sind es 150 Stück.
Gibt es mit dem Kunden eine feste Vereinbarung über 50er-Packungen, ist die Frage geklärt.
Dass er letzte Woche 50er-Packungen bestellt hat, reicht dafür nicht aus.
Hier wissen wir nur, dass er drei Packungen möchte.
Packungsgröße, Einzelpreis und Gesamtpreis der Position bleiben deshalb offen.

**Wegen der roten Ordner würde ich beim Einkauf nachfragen.**
Der Artikel lässt sich anhand der Beschreibung eindeutig bestimmen.
Die Filiale kann den Abholtermin aber noch nicht bestätigen.
Lassen Sie den Einkauf klären, ab wann zwei rote Ordner in der Filiale West bereitliegen können.
Sind für diesen Kunden Alternativen zulässig, prüfen Sie Ausführung, Preis und Verfügbarkeit der blauen Ordner.
Bieten Sie diese gesondert an und ändern Sie die Farbe erst, wenn der Kunde zugestimmt hat.

## Was können Sie dem Kunden schon jetzt schreiben?

Während der Einkauf den Abholtermin für die Ordner klärt, würde ich den Kunden nach der Packungsgröße fragen.
So könnte die Antwort aussehen.

> Die 12 Rollen T7 können Sie am 8. Januar für insgesamt 24 € netto in unserer Filiale West abholen.
> Möchten Sie bei den schwarzen Foldback-Klammern mit 19 mm Breite drei Packungen zu je 20 Stück (insgesamt 60) oder zu je 50 Stück (insgesamt 150)?
> Die roten A4-Ordner mit 75 mm Rückenbreite sind in der Filiale West derzeit vergriffen.
> Ich kläre gerade, wann Sie beide Ordner frühestens abholen können.
> Sobald ich diese Angaben habe, schicke ich Ihnen das vollständige Angebot.

Sobald der Kunde die Packungsgröße bestätigt hat, prüfen Sie, ob die Filiale drei Packungen dieser Größe vorrätig hat.
Schlagen Sie den Preis für genau diese Packungsgröße und Menge nach.
In Business Central kann der [Preis für einen Kunden von der Einheit, der Mindestmenge und dem Datum abhängen](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements).

Vor dem Versand sollte jemand aus dem Vertrieb alle drei Positionen mit der ursprünglichen Anfrage und der Antwort des Kunden abgleichen.
Prüfen Sie noch einmal die Preise, die Konditionen und was die Filiale zum vereinbarten Termin tatsächlich bereitstellen kann.
Sind die roten Ordner erst später verfügbar, teilen Sie dem Kunden den bestätigten Abholtermin dafür gesondert mit.
Verschicken Sie nur die Fassung, die der Vertrieb freigegeben hat.

## Spart Ihr Team mit KI überhaupt Zeit?

Wenn die meisten Anfragen so eindeutig sind wie die nach dem Klebeband, würde ich bei der Kundenliste bleiben.
KI würde ich ausprobieren, wenn Ihr Team morgens lange nach denselben Artikeln sucht, weil Kunden sie auf ein halbes Dutzend verschiedene Arten beschreiben.
Lassen Sie sich von der KI die passenden Katalogeinträge anzeigen und den entscheidenden Unterschied zwischen ihnen nennen.

Nutzen Sie für den Vergleich eine freigegebene Testumgebung, in der der Versand deaktiviert ist.
Verwenden Sie nur Unterlagen, die Sie dort weitergeben dürfen.

1. Stellen Sie für eine Produktgruppe eine typische Auswahl an Anfragen zusammen.
   Nehmen Sie auch einfache Anfragen auf, die immer wieder vorkommen.
   Geben Sie zwei Mitarbeitern dieselben E-Mails und für jede Anfrage den damaligen Stand von Katalog, Kundendaten, Preisen und Beständen.
   Weder die beiden Mitarbeiter noch die Software dürfen spätere Informationen sehen.
2. Ein Mitarbeiter nutzt die Kundenliste und die übliche Katalogsuche, der andere zusätzlich die KI.
   Bei der nächsten E-Mail tauschen die beiden die Rollen.
   Jeder Mitarbeiter sieht dieselbe Anfrage nur einmal.
3. Messen Sie die Arbeitszeit bis zur geprüften ersten Antwort.
   Rechnen Sie die Suche, die Preisprüfung, alle Korrekturen und das Formulieren der Rückfragen mit ein.
   Teilen Sie für jede Methode die gesamten Arbeitsminuten durch die Zahl der Anfragen.
   Erfassen Sie Wartezeiten getrennt.

Bevor jemand die Bestellung sieht, zählen Sie die fehlenden Positionen und die Positionen, die ohne Beleg als geklärt gelten.
Zählen Sie auch, wie viele Rückfragen Ihr Team anhand der Unterlagen selbst hätte beantworten können.
Prüfen Sie dafür die ersten Entwürfe und die Antworten, die Ihr Team verschicken würde.
Wer jeden falschen Vorschlag abfängt, hat womöglich mehr Arbeit als vorher.

Sehen Sie sich erst jetzt die späteren Antworten und die Bestellung an.
Angenommen, der Kunde hat sich für die 50er-Packungen entschieden und 150 Klammern bestellt.
**Ein Entwurf, der die 150 Stück nur erraten hat, ist trotzdem durchgefallen.**
Zur ersten E-Mail hätten 60 Stück genauso gut gepasst.
Und wenn der Kunde sich später für blaue Ordner entschieden hat, lag Ihr Vertrieb mit den roten Ordnern anfangs trotzdem richtig.

Nehmen wir für eine Überschlagsrechnung an, Ihr Team braucht mit der Liste acht Minuten pro Anfrage und mit KI einschließlich aller Korrekturen sechs.
Bei 120 vergleichbaren Anfragen im Monat würden Sie damit 240 Minuten sparen, also vier Stunden.
Wären Ihnen diese vier Stunden die einmaligen Einrichtungskosten und die monatlichen Gebühren wert?

Für mich käme die Investition nur infrage, wenn die geprüften Antworten weiterhin jede Position berücksichtigen und Ihr Team jede Zusage belegen kann.

Wenn Sie noch nicht wissen, wo Ihr Team die meiste Zeit verliert, bringen Sie eine anonymisierte Anfrage und die passenden Katalogeinträge zu unserem Gespräch mit.
Gemeinsam können wir entscheiden, bei welcher Suche es sich zuerst lohnt, die Zeit zu messen.
