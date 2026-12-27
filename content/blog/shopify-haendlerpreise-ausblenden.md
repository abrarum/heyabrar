---
title: "Händlerpreise in Shopify erst nach Freigabe anzeigen"
slug: shopify-haendlerpreise-ausblenden
language: de
translationOf: shopify-hide-wholesale-prices
description: "Die Zwischensumme im Warenkorb kann den Händlerpreis verraten. Wann reicht ein B2B-Katalog und wann brauchen Sie eine Vorschau oder einen geschlossenen Shop?"
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "B2B-Verkauf in Shopify besprechen"
author: abrar
status: published
publishedAt: 2026-12-27
coverImage: /blog/shopify-haendlerpreise-ausblenden/shopify-haendlerpreise-ausblenden.svg
coverAlt: "Im fiktiven Beispiel sieht ein Gast eine Lampe ohne Preis. Im Warenkorb liegt nur diese Lampe. Die Zwischensumme beträgt 48 €."
tags: [Shopify, Händlerpreise ausblenden, Shopify B2B, Händlerfreigabe]
---
Ein [Großhändler berichtete 2023 im Shopify-Forum](https://community.shopify.com/t/how-can-i-hide-the-shopping-cart-total-for-unapproved-accounts/207096), dass er anstelle der Preise einen Hinweis zur Anmeldung eingeblendet hatte.
Im Warenkorb konnten Besucher den Gesamtbetrag weiterhin sehen.

Legen Sie einen einzigen Artikel in einen leeren Warenkorb, verrät die Zwischensumme den Preis.
Selbst wenn der Checkout die Bestellung stoppt, kennt der Kunde den Preis schon.

**Nehmen Sie ein Produkt und schreiben Sie auf, was Gäste, angemeldete Interessenten mit offenem Antrag und freigeschaltete Händler jeweils sehen und kaufen dürfen.**
Darf jeder zum regulären Preis kaufen, würde ich mit einem B2B-Katalog in Ihrem bestehenden Shopify-Shop anfangen.
Soll kein Preis zu sehen sein, können Sie eine öffentliche Vorschau einrichten und die eigentliche Produktseite für freigeschaltete Händler reservieren.

## Was darf ein Händler, der noch auf die Freigabe wartet?

Angenommen, Sie verkaufen eine Messinglampe für 48 € an Händler.
Interessenten sollen sich schon vor der Freigabe Fotos und Maße ansehen können.
Wenn Sie ausschließlich an Händler verkaufen, würde ich für diese fiktive Lampe folgende Regeln festlegen.

| Status | Ansicht | Preis | Kauf? |
| --- | --- | --- | --- |
| Gast | Vorschau | Kein Preis | Nein |
| Angemeldet, Antrag offen | Vorschau | Kein Preis | Nein |
| Freigeschaltet | Produktseite | 48 € | Ja |

Die mittlere Zeile würde ich mir in einer Demo zeigen lassen.
Wer direkt vom Gast zum freigeschalteten Händler wechselt, überspringt die ersten fünf Minuten nach dem Antrag.

Für Shopify B2B aktivieren Sie unter **Einstellungen** die [Kundenkonten](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts).
Nutzen Sie noch die alte Version der Kundenkonten, betrifft die Umstellung auch Ihre Privatkunden.
Die Anmeldung bestätigt lediglich, dass der Antragsteller Zugriff auf sein E-Mail-Postfach hat.
Sie entscheiden, für welchen Standort seines Unternehmens er bestellen darf, etwa für die Hamburger Filiale.

In einem öffentlichen Shop können Sie [Anträge auf ein Unternehmenskonto über Shopify Forms](https://help.shopify.com/en/manual/b2b/companies-and-customers/company-account-requests) entgegennehmen.
Shopify legt ein Unternehmen, einen Standort und einen Kundeneintrag an.
Standardmäßig kann der Antragsteller erst nach Ihrer Freigabe Händlerpreise sehen und zu diesen Preisen bestellen.
Prüfen Sie, ob eine Automatisierung in Shopify Flow alle Anträge genehmigt.

Gehen Sie zu **Kund:innen > Unternehmen > Bestellung nicht genehmigt**.
Öffnen Sie den Antrag, prüfen Sie das Unternehmen und erteilen Sie unter **Berechtigungen verwalten** die Bestellberechtigung für die richtige Filiale.

## Wenn alle zum regulären Preis kaufen dürfen

Angenommen, Gäste und Händler mit offenem Antrag dürfen die Lampe für 80 € kaufen.
Lassen Sie die 80 € als öffentlichen Produktpreis stehen.
Die 48 € tragen Sie in eine eigene Preisliste für Händler ein.
Shopify nennt sie B2B-Katalog.

Unter **Markets > Kataloge** [erstellen Sie den Katalog](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs), nehmen die Lampe auf und legen den Festpreis fest.
Fassen Sie die Unternehmensstandorte, für die dieser Preis gelten soll, in einem B2B-Markt zusammen und weisen Sie ihm den Katalog zu.
Prüfen Sie, ob Markt und Katalog aktiv sind.
Sieht ein Gast 48 €, würde ich zuerst nachsehen, ob Sie die Händlerpreisliste versehentlich einer ganzen Region zugewiesen haben.

Stand Dezember 2026 [bietet Shopify B2B](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) in den Tarifen Basic, Grow, Advanced und Plus an.
Bei Starter oder Retail müssen Sie einen Tarifwechsel einkalkulieren.
Von Basic bis Advanced sind über alle aktiven B2B-Märkte hinweg insgesamt drei aktive Katalogzuweisungen möglich.
Dieselbe Preisliste in zwei Märkten zählt doppelt.
Bei Plus entfällt diese Grenze und Sie können eine Preisliste direkt einem Unternehmen oder einer Filiale zuweisen.

Wenn nur freigeschaltete Händler den Preis von 48 € sehen und alle anderen die Lampe für 80 € kaufen können, würde ich mir die zusätzliche App sparen.

## Wenn alle stöbern dürfen, aber kein Preis sichtbar sein soll

Bei einem kleinen Sortiment würde ich Fotos, Maße und einen Link zum Antrag auf einer eigenen öffentlichen Seite zeigen.
Auf die Produktseite, auf der man die Lampe kaufen kann, dürfen nur freigeschaltete Händler.

Wenn Sie die Lampe in den B2B-Katalog aufnehmen, bleibt sie zunächst auch für Privatkunden im Angebot.
[Shopify empfiehlt für reine B2B-Produkte](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs), die Lampe im Vertriebskanal Onlineshop veröffentlicht zu lassen.
Nehmen Sie sie in den B2B-Katalog auf und schließen Sie sie aus allen regionalen Katalogen aus.
Damit das funktioniert, braucht jeder Markt für Privatkunden einen aktiven regionalen Katalog.

So verschwindet die Produktseite aus dem öffentlich zugänglichen Sortiment.
Den Link zur Vorschau können Sie Interessenten weiterhin schicken.
Soll schon die Lampe selbst vertraulich bleiben, lassen Sie auch die Vorschau weg.

Ändert sich ein Sortiment mit Hunderten von Produkten häufig, kann die Pflege der Vorschauseiten teurer werden als eine App.
Lassen Sie sich vom Anbieter die normale Produktseite mit ausgeblendetem Preis zeigen.
Bitten Sie ihn dann, als angemeldeter Interessent mit offenem Antrag einen Direktlink zum Warenkorb aufzurufen.

Wenn Sie zum Beispiel mit Sami die Preise ausblenden, bleiben sie [laut Anbieter](https://docs.samita.io/sami-b2b-onboarding/store-access/hide-prices-and-add-to-cart) im Warenkorb und im Checkout sichtbar.
Für die Checkout-Sperre gibt es eine eigene Einstellung.
Sehen Sie erst 48 € und beim Bezahlen eine Fehlermeldung, **ist die Bestellung gesperrt, aber der Preis längst bekannt**.

Achten Sie auch darauf, dass die öffentlichen Produktdaten keine vertraulichen Preise enthalten.
Shopify weist darauf hin, dass [KI-Einkaufsdienste](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products) Produkte weiterhin anzeigen können, die Sie nur im Theme ausgeblendet haben.

## Wenn der ganze Shop geschlossen bleiben soll

Dürfen nur freigeschaltete Händler die Startseite sehen, würde ich einen eigenen B2B-Shop einrichten.
Geben Sie neuen Händlern zuerst eine andere Möglichkeit, den Zugang zu beantragen, etwa über eine E-Mail-Adresse auf Ihrer Firmenwebsite.
Aktivieren Sie dann unter **Onlineshop > Einstellungen** die Option [Zugriff nur auf B2B-Kund:innen beschränken](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts).
Das Antragsformular im Shop ist für neue Interessenten dann nicht mehr erreichbar.
Verkaufen Sie über die Shop-App, lassen Sie sich vom Shopify-Support bestätigen, dass der Checkout eine Anmeldung voraussetzt.

Wenn Sie bereits an Privatkunden verkaufen, rechnen Sie vorab durch, was der Betrieb [eines zweiten Shops](https://help.shopify.com/en/manual/b2b/getting-started/store-type) kosten würde.
Sie müssen Ihre Schnittstellen erneut einrichten und die getrennten Lagerbestände laufend abgleichen.
Wer nimmt die letzte Lampe im B2B-Shop aus dem Verkauf, wenn ein Privatkunde sie gerade im anderen Shop gekauft hat?

## Lassen Sie eine Lampe im Warenkorb liegen

Diesen Test würde ich mir in einem Testshop mit Testkonten, erfundenen Preisen und Testzahlungen vorführen lassen.
Verwenden Sie für die drei Besucher aus der Tabelle getrennte Browserprofile und wählen Sie jeweils dasselbe Land, dieselbe Variante und dieselbe Stückzahl.

1. **Suchen Sie die Lampe.**
   Prüfen Sie die Kollektion, die Suchvorschläge, die Produktvorschau und einen direkten Link zur Produktseite.
   Versuchen Sie, die Lampe überall dort direkt in den Warenkorb zu legen, wo der Shop diese Möglichkeit anbietet.
   Prüfen Sie für den Gast und den angemeldeten Interessenten mit offenem Antrag jeweils, ob das Ergebnis Ihren Vorgaben entspricht.
2. **Prüfen Sie Preis und Bestellmöglichkeit.**
   Öffnen Sie den seitlich eingeblendeten Warenkorb und die vollständige Warenkorbseite.
   Achten Sie auf die Zwischensumme.
   Wenn Sie zum Checkout gelangen, [vergleichen Sie Preise und Konditionen](https://help.shopify.com/en/manual/b2b/getting-started/testing) nach Eingabe der Lieferadresse erneut.
   Prüfen Sie mit Testzahlungen, ob erlaubte Bestellungen durchgehen und gesperrte tatsächlich scheitern.
   Wiederholen Sie den Test für jeden Markt, in dem Sie an Privatkunden verkaufen.
3. **Entziehen Sie die Freigabe.**
   Legen Sie als freigeschalteter Händler eine Lampe in einen leeren Warenkorb und lassen Sie sie dort liegen.
   Bitten Sie Ihr Team, diesem Händler [die Berechtigungen an allen betroffenen Standorten zu entziehen](https://help.shopify.com/en/manual/b2b/companies-and-customers/adding-customers).
   Laden Sie den gespeicherten Warenkorb neu und versuchen Sie noch einmal, die Bestellung abzuschließen.
   Melden Sie sich anschließend erneut an und beginnen Sie mit einem leeren Warenkorb.

Verkaufen Sie im selben Shop auch an Privatkunden, darf die Lampe für 80 € im Warenkorb bleiben und weiterhin bestellbar sein.
Im Beispiel mit der öffentlichen Vorschau darf der Händler nach dem Entzug der Freigabe nur noch diese Vorschau sehen.
Schon eine Zwischensumme von 80 € wäre ein Fehler.
Im geschlossenen B2B-Shop muss er den Zugang zum gesamten Shop verlieren.

Verrät der Warenkorb den Händlerpreis, verlangen Sie eine Lösung, bei der dieser Preis gar nicht erst im Warenkorb des Besuchers landet.
Geht eine unzulässige Bestellung durch, fragen Sie, [welche Regel Shopify vor Annahme der Bestellung prüft](https://shopify.dev/docs/apps/build/checkout/cart-checkout-validation).
Soll die Regel laut Angebot mit Shopify Functions durchgesetzt werden, [prüfen Sie die Art der App](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-apps).
Eine öffentliche App kann diese Funktionen schon ab Basic unterstützen.
Eine individuell entwickelte App, die diese Funktionen nutzt, setzt Plus voraus.

Wenn Sie die Kosten für die Änderung mit mir abschätzen möchten, nennen Sie mir Ihren Shopify-Tarif, ein anonymisiertes Produktbeispiel und den ersten Schritt, der im Test schiefging.
Ich würde mit der kleinsten Änderung anfangen, die diesen Fehler behebt.
Ihr freigeschalteter Kunde muss die Lampe danach weiterhin kaufen können.
