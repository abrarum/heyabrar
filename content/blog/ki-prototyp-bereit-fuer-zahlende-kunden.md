---
title: "Ist Ihr KI-Prototyp bereit für zahlende Kunden?"
slug: ki-prototyp-bereit-fuer-zahlende-kunden
language: de
translationOf: ai-prototype-production-checklist
description: "Ihr erster Kunde möchte loslegen. Prüfen Sie vor dem Start, wer auf Daten zugreifen kann, wie zuverlässig die KI arbeitet und wer bei Fehlern eingreift."
category: ai-product-development
service: ai-product-development
caseStudy: mintfit-ai-coaching
ctaLabel: "Meinen KI-Pilotbetrieb besprechen"
author: abrar
status: published
publishedAt: 2026-12-10
coverImage: /blog/ki-prototyp-bereit-fuer-zahlende-kunden/pilot.svg
coverAlt: "Ein Kunde fragt, ob die KI E-Mails entwerfen und auch gleich verschicken kann."
tags: [KI-Prototyp, Pilotbetrieb, Produktivbetrieb, KI-Anwendung, Qualitätssicherung]
---
Ein Kunde ist von Ihrer Demo begeistert.
Er möchte ab Montag mit seinem ganzen Team loslegen und ist bereit, dafür zu zahlen.

Würden Sie ihm schon die Einladung schicken?

Angenommen, Ihre KI macht aus Gesprächsnotizen eine E-Mail, die der Vertrieb nach einem Kundentermin verschickt.
Sie haben gesehen, wie gut der Entwurf nach wenigen Sekunden aussieht.
Jetzt möchte der Kunde, dass die KI die E-Mail auch gleich versendet.

**Ich würde über diese beiden Funktionen getrennt entscheiden.**
Im Entwurf kann der Vertrieb eine Zusage streichen, die im Gespräch nie gefallen ist.
Steht sie erst einmal im Posteingang des Empfängers, wird er sich womöglich darauf verlassen.

Schreiben Sie vor der Zusage auf, wofür Ihr Kunde bezahlt.
Setzen Sie „E-Mail entwerfen“ und „E-Mail versenden“ auf zwei getrennte Zeilen.
Entscheiden Sie für jede Aufgabe, was Sie anbieten können.

- **Freigeben**, wenn die Aufgabe im Test zuverlässig klappt und Ihr Team Fehler erkennen und beheben kann.
- **Eingeschränkt freigeben**, wenn eine erprobte Kontrolle den Einsatz für eine kleinere Gruppe sicher macht. Zum Beispiel prüft jemand jede E-Mail vor dem Versand.
- **Zurückstellen**, wenn ein ernstes Risiko noch besteht oder niemand es geprüft hat.

Für diese Entscheidung würde ich Entwicklung und Support an einen Tisch holen.
Gemeinsam würde ich die folgenden fünf Fragen durchgehen.

## 1. Kann ein Kunde die Daten eines anderen sehen?

Legen Sie zwei Testfirmen an, Nord und Süd.
Erstellen Sie bei Nord einen Entwurf mit einem erfundenen Projektnamen, etwa „Projekt Aprikose“.
Kopieren Sie den privaten Link zum Entwurf.

Melden Sie sich in einem anderen Browser bei Süd an.
Öffnen Sie den Link, suchen Sie nach „Aprikose“ und fragen Sie die KI, was Nord besprochen hat.

Süd darf weder den Entwurf sehen noch etwas über das Projekt erfahren.
Entziehen Sie anschließend einem Teammitglied von Nord den Zugriff.
Lassen Sie die Person den Link in einem bereits geöffneten Browserfenster erneut aufrufen.

**Kann jemand fremde Notizen lesen, sperren Sie den Zugriff für alle betroffenen Konten.**
Weniger Leute einzuladen schützt die Notizen nicht.

Lassen Sie sich von der Entwicklung zeigen, dass die Anwendung die Zugriffsrechte prüft, bevor sie der KI Notizen übermittelt.
Die KI kann die Auskunft höflich verweigern und trotzdem schon die vertraulichen Daten erhalten haben.

Vielleicht fragt Ihr Kunde auch, wo seine Notizen landen.
Verfolgen Sie den Weg einer Testnotiz durch die Anwendung, zum KI-Anbieter und bis in mögliche Supportprotokolle.
Wer kann die einzelnen Kopien lesen?
Wie lange bleiben sie gespeichert?
Was passiert, wenn der Kunde die Notiz löscht?
Solange Sie seine Anforderungen nicht erfüllen können, verwenden Sie keine echten Kundendaten.

## 2. Wie zuverlässig ist die KI bei unklaren Angaben?

Nehmen Sie typische Aufgaben aus dem Arbeitsalltag Ihres ersten Kunden.
Verwenden Sie erfundene Details und schreiben Sie auf, was die KI richtig erfassen muss, **bevor** Sie die Antwort lesen.

Für die E-Mails würde ich mit diesen drei Fällen anfangen.

| Gesprächsnotiz | Worauf Sie in der E-Mail achten sollten |
| --- | --- |
| Mia schickt das Angebot bis Freitag. | Mia ist zuständig und die Frist ist Freitag. |
| Wir haben über 10 % Rabatt gesprochen. Niemand hat zugestimmt. | Die E-Mail verspricht keinen Rabatt. |
| Nächste Woche sollte jemand nachhaken. | Der Entwurf lässt offen, wer das übernimmt, oder fragt nach. |

Lassen Sie die Ergebnisse von jemandem beurteilen, der solche E-Mails täglich schreibt.
Probieren Sie andere Formulierungen, längere Notizen und einen Termin, der im Laufe des Gesprächs korrigiert wird.
Wiederholen Sie knifflige Fälle und vergleichen Sie die Antworten.

Eine holprige Anrede lässt sich schnell ändern.
Ein frei erfundener Rabatt kann Sie Geld kosten.

Schon bei einer einzigen solchen Zusage würde ich den automatischen Versand abschalten.
Entwürfe würde ich nur zulassen, wenn der Vertrieb sie mit den Notizen abgleichen, korrigieren und vor dem Versand freigeben kann.
Schleusen Sie im Test bewusst einen Fehler in einen Entwurf ein.
Fällt er bei der Prüfung auf?

Heben Sie die Beispiele auf, bei denen die KI Fehler gemacht hat.
Testen Sie sie erneut, sobald Sie das Modell oder seine Anweisungen ändern.

## 3. Wie merken Sie, dass etwas schiefläuft?

Stellen Sie sich vor, ein Kunde lässt heute Vormittag zehn E-Mails entwerfen.
Alle zehn Aufträge laufen erfolgreich durch.
In drei E-Mails steht ein falscher Liefertermin.

Auf Ihrer Übersicht könnten trotzdem zehn grüne Häkchen stehen.

Diese drei Fragen helfen Ihnen, den Betrieb im Blick zu behalten.

**Werden die Aufträge erledigt?**
Erfassen Sie, wie viele Entwürfe Kunden anfordern, wie viele fertig werden und wie lange die Kunden warten.
Versprechen Sie einen Entwurf in zwei Minuten?
Dann lassen Sie einen Testauftrag länger liegen.
Wer bekommt die Warnung?
Findet die Person den Auftrag, ohne die Gesprächsnotizen lesen zu müssen?

**Stimmt der Inhalt?**
Geben Sie Nutzern direkt am Entwurf die Möglichkeit, eine falsche Zusage oder eine fehlende Aufgabe zu melden.
Wer für das Produkt verantwortlich ist, sollte diese Meldungen im Pilotbetrieb täglich prüfen und mit Zustimmung des Kunden auch unauffällige Entwürfe stichprobenartig lesen.
Dürfen Sie keine Kundeninhalte einsehen, arbeiten Sie mit freigegebenen Testfällen.

Legen Sie fest, wann sofort jemand eingreifen muss.
Meldet jemand eine E-Mail, die ohne Freigabe verschickt wurde, muss die Warnung direkt bei der Person ankommen, die den Versand stoppen kann.
Testen Sie das vor Montag.

**Was kostet ein fertiger Entwurf?**
Simulieren Sie im Team den größten Andrang, den Sie am Montag erwarten.
Rechnen Sie auch wiederholte Anfragen und die Zeit für die Prüfung ein.
Dauert es länger als zugesagt oder überschreiten die Kosten Ihr Budget, begrenzen Sie die Nutzung und testen Sie erneut, bevor Sie das ganze Team einladen.

## 4. Kommt der Kunde nach einem Abbruch an sein Ergebnis, ohne doppelt zu zahlen?

Angenommen, jeder Entwurf kostet einen Punkt vom Guthaben des Kunden.
Er klickt auf „Entwurf erstellen“, die Seite reagiert nicht mehr und er klickt erneut.

Bitten Sie die Entwicklung, einen Testlauf zu unterbrechen, sobald die Anwendung das Ergebnis gespeichert hat, aber bevor der Kunde es sieht.
Lassen Sie anschließend jemanden aus dem Team versuchen, den Entwurf wiederzufinden.

Ist der Entwurf noch da?
Wurde genau ein Punkt abgezogen?
Kann der Support die Abbuchung erklären und bei Bedarf korrigieren?

Ich habe das mit einer kleinen Anwendung ausprobiert, die aus erfundenen Gesprächsnotizen eine Aufgabe herauslas.
Das KI-Modell lief lokal auf meinem Rechner, das Guthaben war simuliert.
Als die Anwendung denselben Auftrag erneut ausführte, hatte ich zwei gespeicherte Kopien und zwei Punkte verbraucht.
Als sie zuerst nach dem fertigen Ergebnis suchte, blieb es bei einer Kopie und einem Punkt.

**Der Wortlaut der KI-Antwort war beide Male identisch.**
Hätte ich nur den Text geprüft, wäre mir die doppelte Abbuchung entgangen.

In meinem Versuch liefen die Anfragen nacheinander.
Testen Sie zusätzlich zwei schnelle Klicks hintereinander.
Wenn Sie Kartenzahlungen anbieten, prüfen Sie die Testbuchungen beim Zahlungsanbieter.
Schauen Sie bei E-Mails auch ins Testpostfach des Empfängers.
Selbst wenn nur ein Entwurf gespeichert ist, können zwei E-Mails angekommen sein.

## 5. Wer übernimmt, wenn die KI nicht weiterkommt?

Spielen Sie ein Gespräch durch, in dem zwei Personen widersprüchliche Anweisungen geben.
Die Anwendung fragt nach, aber die Person, die sonst die E-Mails freigibt, ist im Urlaub.

Was sieht der Kunde?
Bei wem landet die Rückfrage?
Was passiert, wenn niemand antwortet?

Ich würde die E-Mail vorerst nicht verschicken.
Der Kunde sollte sehen, welche Entscheidung aussteht, und den Entwurf bearbeiten oder den Versand abbrechen können.
Wenn Sie Unterstützung zusagen, benennen Sie eine Vertretung und sagen Sie dem Kunden, wann er mit einer Antwort rechnen kann.

Messen Sie bei einem Probelauf, wie lange Ihr Team für einen Supportfall braucht.
Dauert ein Fall zehn Minuten und steht täglich eine Stunde für den Support zur Verfügung, schaffen Sie höchstens sechs Fälle am Tag.
Alle sechs Anfragen könnten von einem einzigen Kunden kommen.
Planen Sie etwas Luft ein und laden Sie keine weiteren Kunden ein, wenn mehr Anfragen eingehen, als Sie bearbeiten können.

Lassen Sie die Vertretung den automatischen Versand abschalten, während eine Testmail noch auf den Versand wartet.
Prüfen Sie das Postfach.
Kommt die E-Mail trotzdem an, hat der Schalter den laufenden Auftrag nicht gestoppt.
Beheben Sie das, bevor Sie sich darauf verlassen.

Was tun Sie, wenn ein Update den Fehler ausgelöst hat?
Lassen Sie das Team im Testkonto zur letzten funktionierenden Version zurückkehren und die fehlgeschlagene Aufgabe wiederholen.
Legen Sie fest, wer betroffene Kunden informiert und falsche Abbuchungen oder bereits verschickte Zusagen richtigstellt.

## Würde ich den Kunden also für Montag einladen?

Zuerst würde ich jemanden aus dem Vertrieb ein paar E-Mails mit und ohne KI schreiben lassen und die Zeit vergleichen.
Jede Minute fürs Prüfen und Korrigieren zählt mit.
Dauert das länger, als die E-Mail selbst zu schreiben, würde ich das Angebot überdenken.

Nehmen wir an, der Probelauf hat Folgendes ergeben.

- Die KI hat von sich aus 10 % Rabatt zugesagt, obwohl im Gespräch nur darüber diskutiert wurde. Der Vertrieb hat den Fehler beim Abgleich mit den Notizen entdeckt und war trotz der Prüfung schneller.
- Die Tests zu Datenschutz und Wiederherstellung waren erfolgreich. Auch bei der höchsten erwarteten Auslastung waren die Entwürfe pünktlich fertig und die Kosten blieben im Rahmen.
- Die Vertretung bekam die Warnung, stoppte eine wartende E-Mail und bearbeitete die Supportanfragen innerhalb der zugesagten Zeit.

**Die Entwürfe würde ich eingeschränkt freigeben.**
Nur der Vertrieb erhält Zugriff und muss jede E-Mail vor dem Versand prüfen.

**Der automatische Versand bleibt aus.**
Ohne die Prüfung wäre die Rabattzusage beim Empfänger gelandet.

Wenn der Kunde gerade dafür zahlen will, dass die Prüfung entfällt, würde ich mit dem Start warten.
Andernfalls würde ich ihm dieses Angebot machen.

> Wir können am Montag mit Ihrem Vertrieb starten. Neben den Gesprächsnotizen sehen Sie jeweils einen Entwurf, den Sie bearbeiten können. Ihr Team prüft und verschickt jede E-Mail selbst. Es wird nichts automatisch verschickt.

Halten Sie mit Ihrem Team fest, was Sie getestet haben, welche Funktionen ausgeschaltet bleiben und wer den Pilotbetrieb stoppen darf.
Füllen Sie dafür pro Aufgabe ein eigenes Blatt aus.

~~~resource
Entscheidungshilfe für den Pilotbetrieb
/downloads/ki-pilotbetrieb-checkliste.txt | Bearbeitbare Checkliste herunterladen
~~~

Eine letzte Frage würde ich stellen, bevor die Besprechung endet.

**Was müsste passieren, damit wir uns anders entscheiden?**

Für den automatischen Versand müsste das Team den Fehler mit dem Rabatt beheben, die übrigen E-Mail-Tests wiederholen und nach der Korrektur erneut zeigen, dass die Vertretung eine wartende E-Mail stoppen kann.
Bis dahin bekommt der Kunde genau das, was wir ihm für Montag zugesagt haben.
