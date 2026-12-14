---
title: "App-Prüfung bei Shopify pausiert. Was jetzt?"
slug: shopify-app-pruefung-pausiert
language: de
translationOf: shopify-app-review-paused
description: "In der Demo funktioniert Ihre App. Das Prüfteam von Shopify kommt nicht weiter. Wann können Sie die App erneut einreichen und wann lohnt sich eine zweite Meinung?"
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "App-Prüfung besprechen"
author: abrar
status: published
publishedAt: 2026-12-14
coverImage: /blog/shopify-app-pruefung-pausiert/zwei-shops.svg
coverAlt: "Dieselbe App exportiert im Demoshop vier Bestellungen. In einem neuen Shop bleibt die Tabelle leer."
tags: [Shopify, Shopify App Store, App-Prüfung, App erneut einreichen, Testshop, Testanleitung]
---
Stellen Sie sich vor, Ihre Shopify-App exportiert Bestellungen in eine Tabelle.
Shopify unterbricht die Prüfung für den App Store, weil beim Test nur eine leere Datei herauskam.
Ihr Entwickler schickt Ihnen ein Video.
Er klickt auf dieselbe Schaltfläche und in der Tabelle stehen vier Bestellungen.

Würden Sie die App jetzt erneut einreichen?

Ich würde noch warten.
**Wie viele Bestellungen gab es vor dem Export in den beiden Shops?**

Im Demoshop waren vielleicht schon Testbestellungen vorhanden.
Im neuen Shop womöglich keine einzige.
Lesen Sie zuerst, was Shopify von Ihnen verlangt.
Lassen Sie dann jemanden die App neu installieren und den beanstandeten Schritt ohne Hilfe wiederholen.

## Können Sie die App heute schon wieder einreichen?

Öffnen Sie im Partner-Dashboard von Shopify Ihre App und wählen Sie **Distribution**.
Vergleichen Sie den Statushinweis mit der letzten Nachricht des Prüfteams.
Der Status „Paused“ allein sagt Ihnen noch nicht, wann Sie es wieder versuchen können.

**Schauen Sie zuerst nach einem Datum.**
Prüfen Sie in der Nachricht, ob Shopify bis zu einem bestimmten Tag eine Antwort erwartet.
Steht dagegen im Dashboard, dass Sie die App erst ab einem bestimmten Tag wieder einreichen können, gilt eine Wartefrist.
Sie können die App in der Zwischenzeit korrigieren und testen.

War Ihre App noch nie veröffentlicht, müssen Sie sie nach der Wartefrist [wie eine neue App einreichen](https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review).
Die Prüfung läuft dann nicht automatisch weiter.
Für diesen Fall gelten zwei Bedingungen.

- **Ist schon eine andere neue App Ihrer Organisation in Prüfung?** Dann müssen Sie warten. Shopify prüft pro Organisation nur eine neue App gleichzeitig. Der Platz wird zum Beispiel frei, wenn die andere App veröffentlicht wird oder selbst in eine Wartefrist kommt.
- **Haben Sie bereits Apps veröffentlicht?** Jede davon muss in mindestens zehn aktiven Shops mit kostenpflichtigem Shopify-Tarif installiert sein. Testshops und Shops in der kostenlosen Testphase zählen nicht mit.

Solange eine dieser Bedingungen nicht erfüllt ist, zeigt das Dashboard „Submission limited“ an.
Wenn Sie nur Korrekturen im Rahmen einer laufenden Prüfung einreichen, gelten diese beiden Grenzen nicht.

**Welche Änderungen verlangt Shopify?**
Shopify kann die [Prüfung auch unterbrechen, wenn sich die App nicht weiter testen lässt](https://shopify.dev/docs/apps/launch/app-store-review/review-process).
Sehen Sie die Schaltfläche **Submit fixes**, beheben Sie erst alle beanstandeten Punkte, bevor Sie die Korrekturen darüber einreichen.
Bittet Shopify Sie ausdrücklich um eine Antwort per E-Mail, damit die Prüfung weitergehen kann, antworten Sie direkt auf diese Nachricht.

Sie finden die Rückmeldung nicht?
Prüfen Sie das Postfach der E-Mail-Adresse, die im App-Eintrag für die Einreichung hinterlegt ist.
Das kann die Adresse der Person sein, die die App ursprünglich eingereicht hat.

## Wo kam das Prüfteam nicht weiter?

Greifen Sie einen Punkt aus der Rückmeldung heraus.
Notieren Sie, was das Prüfteam getan hat, was es hätte sehen sollen und was stattdessen passiert ist.
Falls Sie eine Bildschirmaufnahme haben, suchen Sie die erste Stelle, an der sich der Ablauf von Ihrer Demo unterscheidet.

Fragen Sie Ihren Entwickler, welche Version Shopify getestet hat und wo die Korrektur schon verfügbar ist.
Eine gelungene Demo auf seinem Laptop sagt wenig aus, wenn sich über den Installationslink noch die alte Version öffnet.

Bitten Sie eine Kollegin, die Ihre App noch nie benutzt hat, um einen Test.
Lassen Sie sie in einem neuen Shopify-Testshop genau die Version installieren, die Sie einreichen möchten.
Geben Sie ihr dieselbe Anleitung, die auch Shopify bekommen hat.
Schauen Sie zu, während sie ihren Bildschirm teilt.

Sie würden am liebsten eingreifen und sagen „Ach, vorher müssen Sie noch …“?
Schreiben Sie genau diesen Schritt auf.

Zurück zur leeren Tabelle.
Bitten Sie Ihre Kollegin, im Shop die Bestellungen für denselben Zeitraum aufzurufen, den sie in der App ausgewählt hat.
Vergleichen Sie die Liste mit der Datei und prüfen Sie, was Sie im Shopify App Store versprechen.

- **Im gewählten Zeitraum gab es keine Bestellungen.** Erklärt die App, warum die Datei leer ist? Wer die Demo vorbereitet, sollte zeigen, wie sich der Export mit [Testdaten von Shopify](https://shopify.dev/docs/apps/build/stores/generated-test-data) ausprobieren lässt.
- **Eine Bestellung fehlt in der Datei.** Lassen Sie Ihren Entwickler nachverfolgen, wo sie beim Export verloren geht. Warten Sie mit der Einreichung, bis die richtige Bestellung mit dem richtigen Betrag in der Datei steht.
- **Die Bestellung stimmt, aber die Steuern sind nicht aufgeschlüsselt.** Verspricht der App-Eintrag eine solche Aufschlüsselung, ergänzen Sie die Funktion oder korrigieren Sie die Angaben im Text, in den Bildschirmfotos und im Video.

## Wann reicht eine bessere Anleitung?

Fehlt nur der Hinweis, wo sich eine Testbestellung finden lässt, genügt vielleicht eine Ergänzung in der Anleitung.
Fragen Sie sich aber auch, **ob ein zahlender Händler an derselben Stelle hängen bleiben würde**.

Ein App-Entwickler schildert im [Entwicklerforum von Shopify](https://community.shopify.dev/t/app-store-review-paused/39283) einen solchen Fall.
Er dachte zunächst, das Prüfteam hätte ein Pflichtfeld leer gelassen.
Tatsächlich konnte man etwas eingeben und den Text im Feld sehen.
Die App übernahm die Eingabe aber erst, wenn man die Eingabetaste drückte.
Der Entwickler änderte das Feld so, dass die App den Wert automatisch übernimmt.

Wie viele Händler lesen wohl die Testanleitung, die Sie an Shopify geschickt haben?

Auch den Zugang können Sie selbst prüfen.
Öffnen Sie am Tag der geplanten Einreichung ein privates Browserfenster und folgen Sie Ihrer eigenen Anleitung.
Falls eine Anmeldung nötig ist, erreichen Sie mit dem Testkonto alle Funktionen?
Und was passiert, wenn der Anmeldecode auf dem Handy Ihres Entwicklers landet?

An dieser Stelle kommt das Prüfteam allein nicht weiter.
Lassen Sie den Testzugang vor der nächsten Einreichung korrigieren.
Prüfen Sie auch, ob das Demovideo die Einrichtung und die wichtigsten Funktionen auf Englisch oder mit englischen Untertiteln zeigt.
[Shopifys Vorgaben zu Video und Testzugang](https://shopify.dev/docs/apps/launch/shopify-app-store/app-store-requirements) finden Sie in den Abschnitten 4.5.3 bis 4.5.5.

## Was tun, wenn der Fehler bei Ihnen nicht auftritt?

Welche einzelne Information würde Ihren nächsten Test verändern?
Beim Export würde ich fragen, ob das Prüfteam für den gewählten Zeitraum in Shopify überhaupt Bestellungen sehen konnte.

Gibt es im Dashboard ein Kommentarfeld zu diesem Prüfpunkt, beschreiben Sie dort kurz Ihren Test und stellen Sie Ihre Frage.
Fehlt das Feld und nennt die Nachricht keinen Antwortweg, melden Sie sich im [Shopify Help Center](https://help.shopify.com/de/partners/help-support/getting-support) an.
Wählen Sie Ihre Partnerorganisation und fragen Sie im Support-Chat, wie Sie die Rückfrage zum Prüfpunkt an das zuständige Team richten können.
Solange Sie den Punkt nicht überprüfen können, lassen Sie ihn offen und warten mit der erneuten Einreichung.

Vermuten Sie, dass dem Prüfteam bei einem bestimmten Schritt ein Fehler unterlaufen ist?
Für diesen Fall [empfiehlt Shopify im Entwicklerforum](https://community.shopify.dev/t/app-review-rejections/39677), sich mit dem Partnerkonto anzumelden und den Support zu kontaktieren.

Nennen Sie die strittige Anforderung.
Schicken Sie die ursprüngliche Anleitung und ein Bildschirmfoto oder ein kurzes Video aus der Version mit, die Shopify geprüft hat.
Zeigen Sie genau, ab welchem Schritt die Ergebnisse voneinander abweichen.
Eine angezeigte Wartefrist gilt auch während der Klärung weiter.

## Für welche Tests lohnt es sich zu bezahlen?

Kann Ihr Team erklären, was schiefging, und die Korrektur in einem neuen Shop vorführen, würde ich zunächst nur die betroffene Funktion gezielt nachtesten lassen.

Fragen Sie Ihr Team, worauf sich die Änderung noch auswirken könnte.
Angenommen, Ihr Team hat das Problem mit der leeren Datei gelöst, indem die App jetzt einfach alle Bestellungen exportiert.
Die Tabelle ist voll.
Sie enthält aber auch Bestellungen vom letzten Monat, obwohl Sie nur die von gestern angefordert haben.

**Lassen Sie den Export mit zwei Bestellungen testen.**
Eine gehört in die Datei, die andere darf darin nicht auftauchen.
Erst mit der zweiten fällt auf, dass der Datumsfilter nicht mehr greift.

Das gleiche Prinzip hilft an anderen Stellen.
Hat das Team die Einrichtung geändert, [deinstallieren Sie die App im Testshop und installieren Sie sie erneut](https://shopify.dev/docs/apps/launch/app-store-review/pass-app-review).
Hat sich die Zahlungsseite geändert, probieren Sie im Testmodus für die Abrechnung beide Fälle aus.
Was passiert, wenn ein Händler einen Tarif annimmt, und was passiert, wenn er ihn ablehnt?

Für eine unabhängige Prüfung würde ich bezahlen, wenn bei jeder Einreichung ein anderes Problem auftaucht oder die App nur in einem eigens vorbereiteten Shop funktioniert.

Bitten Sie um einen Prüfbericht zu den Anforderungen, die für Ihre App gelten.
Aus dem Bericht sollte hervorgehen, welche Punkte die App erfüllt, welche sie verfehlt und was sich nicht prüfen ließ.
Lassen Sie sich begründen, warum einzelne Anforderungen für Ihre App entfallen.
Für jeden Fehler brauchen Sie die Schritte zum Nachstellen, ein Bildschirmfoto oder Video und eine klare Zuständigkeit für die Korrektur.
Klären Sie vor der Beauftragung, ob der Preis einen weiteren Test nach der Korrektur einschließt.

## Was schreiben Sie Shopify zurück?

Erklären Sie für jeden beanstandeten Punkt, was sich geändert hat und wie sich das Ergebnis prüfen lässt.
Angenommen, Ihre App zeigt jetzt einen Hinweis an, wenn es im gewählten Zeitraum keine Bestellungen gibt.
Ihr Team hat das in einem neuen Shop überprüft.
Dann könnte Ihre Antwort so aussehen.

> Wählen Sie einen Tag ohne Bestellungen und klicken Sie auf „Exportieren“.
> Statt einer leeren Datei sehen Sie jetzt die Meldung „Keine Bestellungen gefunden“ und können den Zeitraum ändern.
> Wählen Sie als Nächstes einen Tag mit genau einer Testbestellung.
> Falls der Shop noch leer ist, zeigt unser aktualisiertes Video, wie Sie eine Testbestellung anlegen.
> Klicken Sie erneut auf „Exportieren“.
> Die Datei sollte nur diese eine Bestellung enthalten.
> Bestellnummer und Gesamtbetrag sollten mit den Angaben in Shopify übereinstimmen.

Lassen Sie jemanden die überarbeitete Anleitung mit genau der Version durchspielen, die Sie einreichen wollen.
Prüfen Sie, ob App-Eintrag, Video und Testkonto dazu passen.
Markieren Sie jeden beanstandeten Punkt im [Prüfbereich des Dashboards](https://shopify.dev/changelog/posts/new-app-submission-experience-in-the-partner-dashboard) erst dann als erledigt, wenn Sie die Korrektur überprüft haben.

Ich würde die App wieder einreichen, sobald alle beanstandeten Mängel behoben sind, eine neue Testperson die Aufgabe ohne Hilfe schafft und das Dashboard die Einreichung zulässt.
Beginnt die Demo immer noch mit „Ich richte Ihnen das kurz ein“, würde ich mir genau diesen Teil zuerst zeigen lassen.
