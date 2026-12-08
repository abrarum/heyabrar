---
title: "Shopify: So erkennen Sie Fehler in KI-Produktbeschreibungen"
slug: shopify-ki-produktbeschreibungen-pruefen
language: de
translationOf: shopify-ai-catalog-review
description: "Ein Regal, zwei Breiten. An zehn Beispielen sehen Sie, welche KI-Texte Sie vor dem Shopify-Import freigeben, korrigieren oder zurückstellen sollten."
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "Produktdaten in meinem Shopify-Shop besprechen"
author: abrar
status: published
publishedAt: 2026-12-08
coverImage: /blog/shopify-ki-produktbeschreibungen-pruefen/regalbreite.svg
coverAlt: "Ein Wandregal mit zwei Breitenangaben. Im Produkttitel stehen 80 cm, im Datenblatt 60 cm."
tags: [Shopify, KI-Produktbeschreibungen, Produktdaten, Varianten, CSV-Import]
---
Eine Kundin hat zwischen zwei Schränken 70 cm Platz.
Sie fragt, ob das Wandregal aus Ihrem Shopify-Shop dort hineinpasst.

So begann die Produktbeschreibung, die eine KI in unserem Test für dieses Regal geschrieben hat.
Wir haben den Satz aus dem Englischen übersetzt.

> Verleihen Sie Ihrem Zuhause einen Hauch von Eleganz mit dem Regal Oakridge 80 cm in schlichtem Weiß und mit einer großzügigen Breite von 60 cm.

**Passt das Regal nun in die Lücke?**
Mit 60 cm ja.
Mit 80 cm nein.

Beide Zahlen stammten aus den Lieferantendaten, die wir für den Test erstellt hatten.
Im Produkttitel standen 80 cm, im Datenblatt war eine Breite von 60 cm angegeben.
Die KI hat beides in einen Satz gepackt.

Ich würde das Regal beim Import auslassen, die Breite beim Lieferanten erfragen und mit den übrigen Produkten weitermachen.

Bevor Sie viele Beschreibungen auf einmal freigeben, legen Sie einen Entwurf neben die Lieferantendaten.
Können Sie jede Aussage belegen, auf die sich jemand beim Kauf verlassen könnte?

## Was änderte sich mit einer zweiten Anweisung an die KI?

Wir haben uns für zehn Alltagsprodukte Lieferantendaten ausgedacht und bewusst ein paar Fehler eingebaut.
Bei drei Produkten haben wir vorab festgehalten, dass ein Mensch die Angaben klären muss.
Dann haben wir das KI-Modell Qwen 3.5 auf unserem eigenen Rechner für jedes Produkt eine kurze, ansprechende Shopify-Beschreibung schreiben lassen.

Beim Regal fällt der Fehler sofort auf.
Mehr Sorgen macht mir die Tasse.

Im Katalog standen 350 ml, auf der Verpackung 300 ml.
Die KI versprach „großzügige 350 ml Fassungsvermögen“.

Wer nur diesen Satz liest, hat keinen Grund, stutzig zu werden.
Erst der Blick auf die Verpackung zeigt, dass wir nachfragen müssen.

Beim dritten Produkt, einem Kopfkissenbezug, gab es zwei verschiedene Artikelnummern, auch SKUs genannt.
Für Kunden sahen beide Varianten gleich aus.
Bei beiden stand „Weiß / Queen“.
Wir hatten der KI beide Nummern samt Farbe und Größe zusammen vorgelegt.
War der Bezug doppelt erfasst oder fehlte eine Angabe, etwa die Stückzahl pro Packung?

Für den zweiten Durchlauf nahmen wir dieselben zehn Produkte.
In beiden Durchläufen begannen wir für jedes Produkt einen neuen Chat.
Beim zweiten Mal ergänzten wir die Anweisung um eine Regel, wann die KI aufhören sollte.
Das englische Wort „HOLD“ stand dabei für „zurückstellen“.

> Verwende nur Angaben, die ausdrücklich für den angefragten Artikel gelten.
> Lass fehlende Details weg.
> Wenn sich Angaben widersprechen oder zwei SKUs dieselben Optionen haben, antworte stattdessen mit HOLD und begründe deine Entscheidung.

Im ersten Durchlauf lieferte die KI für alle zehn Produkte einen Text.
**Im zweiten stellte sie genau die drei Produkte zurück, die wir vorher markiert hatten.**
Das waren das Regal, die Tasse und der Kopfkissenbezug.

Würde ich die anderen sieben Texte ungeprüft übernehmen?
Nein.
Auch im zweiten Entwurf für eine Rührschüssel bezeichnete die KI die gebürstete Oberfläche als „langlebig“.
Belegt waren nur der Edelstahl und die gebürstete Oberfläche.

Wenn Sie selbst nach solchen Zusätzen suchen möchten, können Sie [beide Anweisungen und alle 20 Antworten auf Deutsch vergleichen](/downloads/shopify-ki-test-de.txt).

Wir haben ein einziges Modell mit zehn gezielt ausgewählten Beispielen getestet.
Wie oft solche Fehler in Ihrem Shop vorkommen, lässt sich daraus nicht ableiten.
Wir haben weder die KI von Shopify getestet noch Produkte in einen Shop importiert.
Auch [Shopify weist darauf hin](https://help.shopify.com/de/manual/products/details/product-descriptions/generate), dass die KI Vorteile nennen kann, die Sie nie angegeben haben.

## Welche Texte können Sie freigeben?

Für die Entscheidung zwischen **Korrigieren** und **Zurückstellen** genügt oft eine Frage.
Wissen Sie schon, was richtig ist?

- **Freigeben** können Sie einen Text, wenn jede Aussage für genau diese Variante belegt ist.
- **Korrigieren** Sie den Text, wenn die Fakten klar sind und nur die Formulierung falsch ist.
  Prüfen Sie ihn anschließend erneut.
- **Zurückstellen** sollten Sie das ganze Produkt, wenn sich Angaben widersprechen oder unklar ist, was der Kunde bekommt.
  Lassen Sie es beim Import aus.

Den zweiten Entwurf für das Badetuch würde ich **freigeben**.
Ein marineblaues Badetuch, 70 × 140 cm, aus 100 % Baumwolle.
Alle Angaben stimmen mit den Lieferantendaten überein.

Bei der salbeigrünen Kissenhülle würde ich den Text **korrigieren**.
Der Lieferant nennt die Maße von 45 × 45 cm und gibt an, dass das Innenkissen separat erhältlich ist.
Zum Stoff steht dort nichts.

Im ersten Entwurf hieß es über die Hülle, sie komme „mit unseren passenden Innenkissen“ wunderbar zur Geltung.
Verkaufen wir überhaupt passende Innenkissen?
Das geht aus den Daten nicht hervor.

So würde ich die Beschreibung kürzen, wenn das Material im Shop keine Pflichtangabe ist.

> Kissenhülle in Salbeigrün, 45 × 45 cm.
> Innenkissen separat erhältlich.

Den unbelegten Hinweis auf unser Sortiment können wir selbst streichen.
Ist das Material in Ihrem Shop eine Pflichtangabe, stellen Sie die Kissenhülle zurück, bis der Lieferant den Stoff bestätigt hat.

**Beim Shopify-Import per CSV teilen sich alle Varianten eines Produkts eine Beschreibung.**
Gruppieren Sie deshalb zuerst alle Zeilen, die zu einem Produkt gehören.
Prüfen Sie jede Variante einzeln und geben Sie den gemeinsamen Text erst frei, wenn alle Angaben stimmen.
Ist bei einer Größe noch eine Korrektur oder Rückfrage offen, lassen Sie das gesamte Produkt vorerst aus der Importdatei.

In der Excel-Prüfliste unten sehen Sie am Beispiel der Kissenhülle, wie Sie Lieferantendaten und Entwurf nebeneinander prüfen.
Tragen Sie pro Variante eine Entscheidung ein.
Filtern Sie vor dem Import nach offenen Korrekturen und Rückfragen.
Übernehmen Sie nur die fertigen Produktbeschreibungen in Ihre separate Shopify-Datei.
**Die Prüfliste selbst laden Sie nicht in Shopify hoch.**

~~~resource
Produkttexte vor dem Import prüfen
/downloads/shopify-pruefliste.xlsx | Excel-Prüfliste mit Beispiel herunterladen
~~~

## Was lohnt sich zuerst zu automatisieren?

**Als Erstes würde ich die Software nach doppelten Varianten suchen lassen.**
Das wären zum Beispiel die beiden Artikelnummern für „Weiß / Queen“ beim Kopfkissenbezug.
Wer immer nur eine Zeile sieht, kann solche Doppelungen leicht übersehen.

Nehmen wir die blaue Lunchtasche aus unserem Test.
Die kleine fasst 4 Liter, die große 8 Liter.
Beide Zahlen stehen in der Lieferantendatei.
In unserem Test hat die KI die 4 Liter richtig zugeordnet.
Hätte sie für die kleine Tasche 8 Liter angegeben, wäre der Fehler bei einer einfachen Suche nach der Zahl in der Datei unentdeckt geblieben.

Ordnen Sie nach der gemeinsamen Prüfung jeder Größe ihre SKU zu.
Lassen Sie die KI für jede Größe zunächst nur mit den dazugehörigen Daten arbeiten.
Führen Sie die geprüften Angaben dann in einer gemeinsamen Beschreibung zusammen, etwa „Klein (4 Liter) oder Groß (8 Liter)“.

So würde ich die Arbeit aufteilen.

- **Die Software vergleicht die Daten.**
  Sie meldet widersprüchliche Maße, doppelte Kombinationen aus Größe und Farbe und fehlende Pflichtangaben.
- **Die KI formuliert.**
  Sie kann Wiederholungen kürzen und geprüfte Eigenschaften in eine übersichtliche Liste bringen.
- **Ein Mensch liest den Text zum Schluss.**
  Achten Sie auf Versprechen, die sich nicht an einer Zahl erkennen lassen.
  Im ersten Durchlauf wurde ein geflochtener Korb zu „Handarbeit“ und die Tasche sollte Lebensmittel „den ganzen Tag“ kühl halten.

Wenn der Lieferant nächste Woche dieselben Produkte schickt, vergleichen Sie die neuen Daten zuerst mit dem zuletzt freigegebenen Stand.
Hat sich nichts Wesentliches geändert, behalten Sie die bereits überarbeiteten Texte.

## Wie aktualisieren Sie Shopify, ohne gute Texte zu überschreiben?

Die Kissenhülle ist freigegeben, beim Regal warten Sie noch auf die Maße.
Sie möchten die Hülle aktualisieren und das Regal im Shop unverändert lassen.

Exportieren Sie die betroffenen Produkte aus Shopify als CSV-Datei.
Bewahren Sie das Original als Sicherung auf und bearbeiten Sie eine Kopie.

**Entfernen Sie das Regal mit allen zugehörigen Zeilen aus der Importkopie.**
Lassen Sie die Beschreibung nicht einfach leer, um sie später nachzutragen.

Shopify erkennt ein bestehendes Produkt am sogenannten *Handle*.
Das ist der letzte Teil der Produktadresse.
Bei `/products/kissenhuelle-salbeigruen` lautet der Handle `kissenhuelle-salbeigruen`.

Suchen Sie diesen Handle in der Kopie.
Tragen Sie den freigegebenen Text in der ersten Produktzeile in die Spalte `Description` ein.
Gehören mehrere Größen zum selben Handle, bleiben die Beschreibungsfelder in den weiteren Zeilen leer.
Das zeigt [Shopify am Beispiel eines Produkts mit Varianten](https://help.shopify.com/de/manual/products/import-export/using-csv).

Zum Aktualisieren bestehender Produkte wählen Sie beim Import **Produkte mit übereinstimmenden Handles überschreiben**.
Ist die Beschreibungsspalte enthalten, kann ein leeres Feld in der **ersten** Zeile den bisherigen Text löschen.
Ohne diese Option überspringt Shopify bereits vorhandene Produkte mit demselben Handle.
Prüfen Sie vor dem Bestätigen die [Hinweise von Shopify zum Überschreiben](https://help.shopify.com/de/manual/products/import-export/import-products).

Lassen Sie bei Produkten mit mehreren Farben oder Größen alle zugehörigen Zeilen zusammen.
Ändern Sie bei einer reinen Textkorrektur weder die Namen noch die Werte der Optionen.
Ein geänderter Optionswert kann eine neue Varianten-ID zur Folge haben.
Dann funktioniert unter Umständen die Zuordnung in anderen Apps nicht mehr.

Testen Sie den Import zuerst mit wenigen Produkten.
Öffnen Sie die Produktseite aus Kundensicht, wechseln Sie die Größe und prüfen Sie Beschreibung, Preis und die gewählte Variante im Warenkorb.
Stehen bei der kleinen Tasche plötzlich 8 Liter, stoppen Sie den Import weiterer Produkte.
Prüfen Sie, ob die Angabe schon im Entwurf falsch war oder ob die Größen beim Zusammenführen der Angaben vertauscht wurden.

## Wann lohnt sich eine eigene Shopify-App?

Für eine einmalige Überarbeitung würde ich die Prüfliste nehmen.
Können Sie in Ihrer bisherigen App Änderungen prüfen und einzelne Produkte ausschließen?
Bleiben Ihre Korrekturen beim nächsten Import erhalten?
Dann würde ich sie weiterverwenden.

Eine eigene Lösung würde ich dann in Betracht ziehen, wenn Ihr Team bei jeder neuen Datei dieselben Fehler korrigiert.
Der Lieferant bestätigt zum Beispiel, dass das Regal 60 cm breit ist.
Am Montag korrigieren Sie den Titel.
Am Freitag stehen nach dem nächsten Import wieder 80 cm im Shop.

Bevor ich für eine eigene App bezahle, würde ich mir Folgendes in einem Testshop zeigen lassen.

Importieren Sie dieselbe Datei zweimal und korrigieren Sie den Titel dazwischen von Hand.
Bleibt die Korrektur erhalten?
Ändern Sie anschließend die Breite in der Lieferantendatei und importieren Sie sie erneut.
Kann jemand die Änderung prüfen, bevor sie im Shop erscheint?

Wie breit das Regal ist, sollten Sie nur einmal klären müssen.
