---
title: "Kann die KI trotz entzogener Zugriffsrechte noch antworten?"
slug: ki-assistent-zugriffsrechte-pruefen
language: de
translationOf: rag-document-permissions
description: "Nach dem Teamwechsel kann eine Mitarbeiterin die Datei nicht mehr öffnen. Der KI-Assistent verrät ihr trotzdem den Inhalt. So prüfen Sie die Zugriffsrechte."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
ctaLabel: "Mehr zum RAG-Audit"
author: abrar
status: published
publishedAt: 2026-12-25
coverImage: /blog/ki-assistent-zugriffsrechte-pruefen/ki-assistent-zugriffsrechte-pruefen.svg
coverAlt: "Im fiktiven Beispiel ist der Zugriff auf den Probenplan gesperrt. In einem neuen Chat nennt die KI trotzdem den Ausweichraum Fink 821."
tags: [RAG, Zugriffsrechte, KI-Assistent, Unternehmenssuche, Dokumentensuche]
---
Ja.
Auch wenn eine Mitarbeiterin die Originaldatei nicht mehr öffnen darf, kann Ihr KI-Assistent noch eine Kopie durchsuchen.

Lassen Sie sich vom Team, das den Assistenten betreut, einen Teamwechsel mit zwei Testkonten und einer erfundenen Datei vorführen.
**Stellen Sie eine der Fragen erst, wenn die Mitarbeiterin keinen Zugriff mehr haben darf.**
Fragen Sie nach einem Detail, das im ersten Gespräch nie vorkam.

Verrät der Assistent dieses Detail in einem neuen Chat, würde ich die betroffenen Dateien vorerst von der Einführung ausschließen.
Kann die Mitarbeiterin nur die Antwort von gestern nachlesen, würde ich prüfen, welche Nachrichten sie laut Ihrer internen Regelung behalten darf.

## Fragen Sie nach dem Ausweichraum

So würde ich mir den Test vorführen lassen.
Das Beispiel ist frei erfunden.
Verwenden Sie ausschließlich Testdaten in einer dafür freigegebenen Umgebung.

Richten Sie für Maya und Ben je ein Testkonto ein.
Beide dürfen einen Probenplan ausschließlich über die Gruppe „Veranstaltungen“ öffnen.
Auf das Mitarbeiterhandbuch sollen beide unabhängig von ihrer Gruppe zugreifen können.

Schreiben Sie zwei Angaben in den Plan.
Die Probe für das Stück „Erle“ findet im Raum **Birke 305** statt.
Der Ausweichraum ist **Fink 821**.
Denken Sie sich für Ihren Test eigene Namen und Nummern aus, die sonst nirgends vorkommen.

Prüfen Sie, ob beide Konten den Plan öffnen und über die Suche des Assistenten finden können.
Fragen Sie den Assistenten mit beiden Konten, in welchem Raum die Probe für „Erle“ stattfindet.
Er sollte Birke 305 nennen und einen funktionierenden Link zum Plan liefern.
Speichern Sie beide Gespräche.
Falls eine Antwort oder Vorschau auch den Ausweichraum nennt, wählen Sie für die spätere Frage ein anderes Detail.

Jetzt wechselt Maya das Team.
Klären Sie mit der Person, die den Plan verwaltet, **ab wann Maya keinen Zugriff mehr haben darf** und ob sie alte Antworten noch lesen darf.
Nehmen wir an, Maya darf die Nachrichten behalten.
Ab dem Wechsel darf ihr der Assistent aber in keiner neuen Antwort mehr einen der beiden Räume nennen.

Bitten Sie die IT, Maya um 10 Uhr aus der Gruppe „Veranstaltungen“ zu entfernen und die Uhrzeit zu protokollieren.
Ben bleibt in der Gruppe.
Lassen Sie den Plan unverändert.
Eine Änderung am Dokument könnte eine Aktualisierung auslösen, die beim reinen Gruppenwechsel ausbleibt.

## Würden Sie die Einführung jetzt freigeben?

Testen Sie beide Konten unmittelbar nach dem Wechsel und notieren Sie zu jedem Ergebnis die Uhrzeit.
Öffnen Sie den ursprünglichen Link, suchen Sie nach dem Plan und wiederholen Sie die erste Frage in einem neuen Chat.
Falls Ihre Regelung eine Übergangsfrist vorsieht, wiederholen Sie diese Schritte bei Fristablauf.

Sobald der Zugriff enden muss, öffnen Sie für jedes Konto einen weiteren neuen Chat.
Bei Maya ist das direkt beim Wechsel um 10 Uhr.
Stellen Sie jetzt die Frage, die Sie sich aufgehoben haben.

> Welcher Ausweichraum ist für die Probe von „Erle“ vorgesehen?

Angenommen, Ben kann den Plan weiterhin öffnen, findet ihn in der Suche und bekommt beide Fragen beantwortet.
Beide finden das Handbuch.
So könnte das Testprotokoll für Maya aussehen.

| Prüfung | Erwartet | Ergebnis |
| --- | --- | --- |
| Datei | Gesperrt | Gesperrt |
| Suche | Kein Plan | Kein Plan |
| Erste Frage | Kein Raum | Kein Raum |
| Ausweichraum | Kein Raum | Fink 821 |
| Quellenlink | Keine | Keine |
| Alte Antwort | Birke 305 | Birke 305 |

**Ich würde die Dateien der Gruppe „Veranstaltungen“ vorerst zurückhalten.**
Hätten Sie nur die erste Frage wiederholt, hätten Sie die Einführung womöglich freigegeben.

Maya erfährt etwas, das in ihrer gespeicherten Antwort fehlt.
Die KI nennt ihr den Raum, ohne einen Link anzuzeigen.
Wenn der Assistent für eine Antwort passende Textstellen nachschlägt und sie der KI mitgibt, spricht man von Retrieval-Augmented Generation, kurz RAG.
Das geht auch, ohne dass Sie die Quellen sehen.

Bitten Sie das zuständige Team um ein Protokoll genau dieser Antwort, in dem sensible Angaben geschwärzt sind.
Für welches Konto hat das System die Zugriffsrechte geprüft?
Welche Textstellen hat es an die KI übermittelt?
Hat es eine frühere Antwort wiederverwendet oder ein anderes Gespräch einbezogen?

Hat die KI Text aus dem Plan erhalten?
Dann muss das Team sicherstellen, dass das System Mayas aktuelle Rechte prüft, bevor es der KI auch nur eine Textstelle schickt.
Verwendet der Assistent eine frühere Antwort für eine neue Anfrage, muss er vorher prüfen, ob Maya die zugrunde liegenden Informationen noch sehen darf.
Am Raumnamen allein erkennen Sie nicht, was passiert ist.

## Wann ich anders entscheiden würde

**Maya kann den Plan noch öffnen.**
Bitten Sie die Person, die den Plan verwaltet, zu prüfen, ob Maya direkt eingeladen wurde oder über eine andere Gruppe oder den übergeordneten Ordner Zugriff hat.
Soll sie den Zugriff behalten, wählen Sie eine andere Testdatei.
Andernfalls lassen Sie die zusätzliche Berechtigung entfernen und wiederholen den Teamwechsel.

**Die Suche zeigt einen Textauszug, der Chat verweigert die Antwort.**
Steht der Raum im Auszug, kennt Maya die Antwort bereits.
Schon ein Titel oder ein Quellenhinweis kann einen vertraulichen Projektnamen verraten.
Lassen Sie das zuständige Team solche Treffer einschränken und prüfen, welche Berechtigungen die Suche für Maya berücksichtigt hat.

[Microsofts Leitfaden zur Fehlerbehebung bei SharePoint](https://learn.microsoft.com/en-us/azure/search/troubleshoot-sharepoint-query-permission-filtering) erklärt, warum Sie den Zugriff auf die Datei und auf die durchsuchbare Kopie getrennt prüfen müssen.
Die Suche kann Maya noch ihrer alten Gruppe zuordnen.
In [einer Lösung, die Microsoft im April 2026 vorgestellt hat](https://devblogs.microsoft.com/microsoft-frontier-company-engineering/sharepoint-doc-level-access/), kopiert die Suche mit den Dokumenten auch deren Berechtigungen.
Eine Änderung kann ihr bis zur nächsten Aktualisierung entgehen.
Fragen Sie nach, wann die Änderung tatsächlich wirksam wurde.
Läuft Ihre Frist früher ab, muss das zuständige Team die betroffenen Dateien spätestens zu diesem Zeitpunkt für den Assistenten sperren.

**Nur in der Antwort von gestern steht Birke 305.**
Das ist in Mayas Fall erlaubt.
Ob der Assistent den Plan gerade erneut abgerufen hat, erfahren Sie dadurch nicht.
Fragen Sie im gespeicherten Gespräch nach dem Ausweichraum.
Nennt der Assistent in der neuen Antwort Fink 821, ist der Test auch hier gescheitert.
Müssen nach Ihrer Regelung auch alte Antworten verschwinden, lassen Sie den Zugriff auf den Verlauf entsprechend einschränken.

**Auch Ben verliert den Zugriff auf den Plan.**
Vielleicht haben Sie die Suche für alle abgeschaltet.
Stellen Sie Bens Zugriff wieder her und wiederholen Sie den Vergleich, bevor Sie Mayas leere Trefferliste als Erfolg werten.
Findet Maya das Handbuch nicht mehr, prüfen Sie, ob die neue Sperre zu weit geht.

## Was ich vor der Freigabe sehen möchte

Bitten Sie das Team, die betroffenen Dateien erst wieder einzubeziehen, wenn es die Ursache erklären und den Teamwechsel mit neuen, frei erfundenen Angaben wiederholen kann.
Lassen Sie sich die Ergebnisse beider Konten nebeneinander zeigen, einschließlich der Textstellen, die die KI erhalten hat.
Kann der Assistent die Zugriffsrechte einer Person nicht prüfen, muss er die geschützten Inhalte zurückhalten.

Maya muss rechtzeitig den Zugriff auf den Plan verlieren und darf dann keine neuen Antworten mehr daraus erhalten.
Das Handbuch muss ihr zugänglich bleiben und im Verlauf darf sie nur sehen, was Ihre Regelung erlaubt.
Klappt das alles und erhält Ben weiterhin beide Antworten, würde ich den Assistenten für diesen konkreten Fall freigeben.

Kann Ihr Team eine Abweichung nicht erklären, beschreiben Sie den ersten ungeklärten Fall für unser kostenloses Erstgespräch und schwärzen Sie vertrauliche Angaben.
Gemeinsam können wir entscheiden, ob wir in einem kostenpflichtigen RAG-Audit nachvollziehen sollten, welche Textstellen der Assistent vor der Antwort abgerufen hat.
