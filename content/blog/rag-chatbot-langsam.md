---
title: "RAG-Chatbot zu langsam? Was Sie zuerst prüfen sollten"
slug: rag-chatbot-langsam
language: de
translationOf: slow-rag-chatbot
description: "Ein Gast wartet zwölf Sekunden auf eine Antwort. Lohnt sich ein schnelleres KI-Modell? So finden Sie heraus, wo die Zeit verloren geht."
category: rag
service: rag
caseStudy: adac-rag-semantic-search
ctaLabel: "Mehr zum RAG-Audit"
author: abrar
status: published
publishedAt: 2026-12-13
coverImage: /blog/rag-chatbot-langsam/wartezeit.svg
coverAlt: "Ein Hotelgast fragt im Chat, ob er kostenlos stornieren kann. Auf dem Bildschirm sind immer noch drei Punkte zu sehen."
tags: [RAG, KI-Chatbot, Antwortzeit, Dokumentensuche, Latenz, Zeitüberschreitung]
---
Stellen Sie sich vor, ein Hotelgast fragt Ihren Chatbot: „Kann ich kostenlos stornieren?“
Zwölf Sekunden später kommt die Antwort.
Ihr Entwickler schlägt ein KI-Modell vor, das doppelt so schnell schreibt.

Muss der Gast dann nur noch sechs Sekunden warten?

Angenommen, der Chatbot braucht neun Sekunden, um die Stornobedingungen zu finden, und drei, um die Antwort zu formulieren.
Selbst wenn sich die Schreibzeit halbiert, wartet der Gast immer noch 10,5 Sekunden.

**Bitten Sie Ihr Team, eine schnelle und eine langsame Anfrage zu vergleichen.**
Lassen Sie sich zeigen, wo die zusätzliche Zeit verloren geht, bevor Sie für ein schnelleres Modell bezahlen.

## Wo bleiben die zwölf Sekunden?

Wenn Ihr Chatbot Fragen anhand Ihrer Dokumente beantwortet, sucht er zunächst die passenden Textstellen heraus.
Ein KI-Modell formuliert daraus die Antwort.
Das ist das Prinzip von Retrieval-Augmented Generation, kurz RAG.

So könnten drei Versuche mit derselben Frage zur selben Buchung aussehen.
Die Zeiten sind fiktiv.
Der Chatbot kennt in diesem Beispiel die Buchungsdaten schon und zeigt die Antwort erst an, wenn sie vollständig ist.
Nach 15 Sekunden bricht er ab.

| Suche | Schreiben | Im Chat |
| --- | --- | --- |
| 1 Sek. | 3 Sek. | Antwort nach 4 Sek. |
| 9 Sek. | 3 Sek. | Antwort nach 12 Sek. |
| Läuft noch | Nicht begonnen | Fehler nach 15 Sek. |

Für beide Antworten brauchte das Modell jeweils drei Sekunden.
Die Suche dauerte beim zweiten Versuch neun Sekunden statt einer.
Damit sind alle acht zusätzlichen Sekunden erklärt.
Beim dritten Versuch kam die Frage gar nicht erst beim Modell an.

Für Ihren eigenen Chatbot brauchen Sie zunächst die Uhrzeit der Anfrage und eine Kopie der Frage ohne personenbezogene Daten.
So würde ich das Entwicklungsteam um einen Vergleich bitten.

> Können Sie diese Anfrage mit einer ähnlichen vergleichen, die der Chatbot schnell beantwortet hat?
> Wie lange musste die Anfrage warten, bevor das System mit der Bearbeitung begann?
> Wie lange dauerte die Suche?
> Wann hat das Modell die Stornobedingungen bekommen und wann hat es angefangen zu schreiben?
> Ab wann konnte der Gast die Gebühr und die Frist sehen?
> Wann war die Antwort vollständig?
> Welcher Schritt lief beim Abbruch noch?

Fehlen diese Angaben, lassen Sie bei den nächsten Anfragen [Beginn und Ende jedes Schritts aufzeichnen](https://docs.nvidia.com/rag/latest/query-to-answer-pipeline.html).
In der Softwareentwicklung heißt eine solche Aufzeichnung „Trace“.
Auch die Wartezeit auf andere Systeme gehört dazu, etwa beim Abruf der Buchungsdaten.
Laufen zwei Schritte gleichzeitig, zählen Sie die gemeinsame Zeit nur einmal.

## Warum dauert es nur manchmal so lange?

Prüfen Sie, was die langsamen Anfragen gemeinsam haben.

**Zu Stoßzeiten stauen sich die Anfragen.**
Wie lange müssen sie warten, bevor die Suche überhaupt beginnt?
Falls sich die Warteschlange immer dann bildet, wenn das System den Dokumentenbestand aktualisiert, verlegen Sie die Aktualisierung testweise in eine ruhigere Zeit.
Wächst die Warteschlange weiter, testen Sie, ob mehr Kapazität hilft.
Lassen Sie dabei genauso viele Anfragen gleichzeitig eingehen wie zuvor.

**Das Problem besteht seit einem Update.**
Vergleichen Sie, wie die alte und die neue Version dieselbe Frage bearbeiten.
Startet die neue Version eine zweite Suche oder fragt sie einen weiteren Dienst ab?
Machen Sie in einer Testumgebung nur diese Änderung rückgängig.
Prüfen Sie anschließend, wie schnell die Antwort kommt und ob sie stimmt.

**Der Chat bricht immer nach 15 Sekunden ab.**
Dann greift vermutlich ein Zeitlimit, ein sogenannter Timeout.
Fragen Sie, welcher Teil des Systems aufgehört hat zu warten und welcher noch gearbeitet hat.
Lief bereits eine zweite Suche, während die erste noch nicht fertig war?
Schalten Sie die automatische Wiederholung für einen Test aus.
[Wiederholte Anfragen können einen ausgelasteten Dienst zusätzlich belasten](https://aws.amazon.com/de/builders-library/timeouts-retries-and-backoff-with-jitter/).
Ist die Suche regelmäßig nach 16 Sekunden fertig, kann ein längeres Zeitlimit die Fehlermeldung verhindern.
Der Gast wartet trotzdem mindestens 16 Sekunden.

## Welche Änderung lohnt sich?

Wenn die Antworten selbst an einem ruhigen Vormittag auf sich warten lassen, verfolgen Sie eine Anfrage von der Suche bis zur Anzeige im Chat.

**Die Suche nach dem richtigen Dokument dauert am längsten.**
Durchsucht der Chatbot die Stornobedingungen aller Hotels, obwohl er weiß, in welchem Haus der Gast gebucht hat?
Beschränken Sie die Suche testweise auf die Regeln dieses Hotels und die Vorgaben der gesamten Kette.
Prüfen Sie, ob der Chatbot auch die abweichende Stornofrist eines Sondertarifs findet.

**Die Suche ist schnell erledigt, dann passiert erst einmal nichts.**
Wie viel Text bekommt das Modell zu lesen, bevor es zu schreiben beginnt?
Vielleicht erhält es das gesamte Hotelhandbuch.
[Bei sehr langen Texten kann es länger dauern, bis die ersten Wörter erscheinen](https://learn.microsoft.com/de-de/azure/foundry/openai/how-to/latency).
Geben Sie dem Modell testweise nur die relevanten Abschnitte samt Ausnahmen und messen Sie die Zeit bis zu den ersten Wörtern erneut.

**Das Formulieren der Antwort dauert am längsten.**
Lesen Sie die Antwort einmal durch.
Bekommt der Gast fünf Absätze mit Vertragsbedingungen?
Probieren Sie es mit einem Satz zu Frist und Gebühr und einem Link zu den Stornobedingungen.
Braucht das Modell selbst für eine kurze Antwort noch den größten Teil der Zeit, **würde ich ein schnelleres Modell testen**.
Verwenden Sie dafür dieselben Fragen und Textstellen.

**Das Modell schreibt schon, aber der Gast sieht noch nichts.**
Vergleichen Sie, wann der Server den Text verschickt und wann er auf dem Bildschirm erscheint.
Wartet der Chat bis zum letzten Wort, lassen Sie den Text versuchsweise Stück für Stück anzeigen, sobald er eintrifft.
Das nennt man Streaming.

## Wann kann der Gast entscheiden?

Ich habe auf einer Testseite im Browser zwei Varianten verglichen.
Für beide habe ich die Antwort vorab geschrieben und festgelegt, wann die einzelnen Sätze eintreffen.
Der Test zeigt also, was die Anzeige im Chat ausmacht.
Ein KI-Modell war daran nicht beteiligt.
Die englischen Sätze aus dem Test gebe ich hier auf Deutsch wieder.

In der ersten Variante erschien jeder Satz, sobald er eintraf.
Nach einer Sekunde stand im Chat: „Ich habe die Stornobedingungen geprüft.“
Nach zwei Sekunden kam hinzu: „Sie können heute bis 18 Uhr kostenlos stornieren.“
Der letzte Satz erklärte, wo der Gast stornieren kann.

Die zweite Variante wartete, bis alle drei Sätze vorlagen.
In allen drei Durchläufen war **die Frist in der ersten Variante nach rund zwei Sekunden zu sehen, in der zweiten erst nach vier**.
Vollständig waren beide Antworten nach vier Sekunden.

Deshalb messe ich sowohl die Zeit bis zur ersten brauchbaren Auskunft als auch die Zeit bis zur vollständigen Antwort.
Muss der Gast erst die genaue Stornogebühr kennen, hilft ihm eine frühere Begrüßung wenig.

## Woran erkennen Sie, ob die Änderung hilft?

Wie lange sind Ihre Kunden bereit zu warten?
Bei einer Stornierung würde ich die Zeit vom Absenden der Frage bis zu dem Moment messen, in dem der Gast die Frist und die Höhe der Gebühr kennt.

Sehen Sie sich frühere Chats an, in denen Gäste während der Wartezeit um Hilfe von einem Mitarbeiter gebeten haben.
Angenommen, nach acht Sekunden häufen sich diese Anfragen.
Dann würde ich versuchen, Frist und Gebühr innerhalb von sechs Sekunden anzuzeigen.
So bleiben dem Gast noch zwei Sekunden zum Lesen.
Anschließend würde ich prüfen, ob tatsächlich weniger Gäste zum Kundenservice wechseln.
Fehlen Ihnen solche Daten, beobachten Sie einige Kunden bei derselben Aufgabe.
Wann geben sie auf oder versuchen es auf einem anderen Weg?
Nehmen Sie diese Beobachtung als ersten Anhaltspunkt.

Sobald Sie ein Zeitziel haben, testen Sie beide Versionen mit denselben Fragen.
Nehmen Sie häufige Fragen, besonders langsame Anfragen und solche, bei denen der Chat bisher abgebrochen ist.
Ändern Sie immer nur eine Sache.
Werten Sie die Stunde mit den meisten Anfragen separat aus, damit schnelle Antworten in der Nacht die langen Wartezeiten zur Mittagszeit nicht verdecken.

Zählen Sie für jede Version vier Ergebnisse getrennt.
Wie viele Antworten waren **richtig und rechtzeitig**, wie viele richtig, aber zu spät, und wie viele falsch?
Wie oft brach der Chat wegen einer Zeitüberschreitung ab?

Wie leicht ein schnellerer Chatbot täuschen kann, zeigt dieses Beispiel.
Die alte Version beantwortet alle 100 Fragen richtig, 20 davon zu spät.
Die neue Version beantwortet 90 Fragen richtig und rechtzeitig, die übrigen zehn falsch.
Jetzt bekommen 90 statt 80 Menschen rechtzeitig eine richtige Antwort.
Zehn erhalten aber eine falsche Auskunft.

Prüfen Sie vor der Freigabe jede Frage, die der Chatbot früher richtig und jetzt falsch beantwortet.
Gehen Sie auch neuen Zeitüberschreitungen nach.
Beim Hotel würde ich dieselbe Frage für zwei Buchungen stellen.
Die eine lässt sich noch kostenlos stornieren, bei der anderen ist der Preis laut Tarif nicht erstattbar.
Bekommen beide Gäste ein schnelles „Ja“, fällt die neue Version durch.

Stimmen die Antworten und läuft der Chat zuverlässig, rechnen Sie nach.
Angenommen, das schnellere Modell kostet im Monat 200 € mehr und beantwortet in dieser Zeit 1.000 zusätzliche Fragen richtig und rechtzeitig.
Das sind 20 Cent pro zusätzlicher Antwort.
Sparen Sie damit genug Arbeitszeit oder verhindern Sie genug Buchungsabbrüche, um die Mehrkosten zu rechtfertigen?
