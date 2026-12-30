# LÜDIGO Camping – Partneranbindung (Testzweig)
 
## Aktiver Bestand
Camping.info bleibt der einzige bereits angebundene Partner. Die Testversion liest den bisherigen zugelassenen Katalog-Snapshot ohne Produktionsschlüssel. Keine echte Buchung oder E-Mail wird in der Preview ausgelöst.
 
## Weitere Partner
Eurocamp, ACSI, Suncamp, Allcamps und PiNCAMP sind im internen Bereich als Kandidaten hinterlegt, nicht als gewonnene Partner. Erst mit einer bestätigten Kooperation und den erlaubten Produktdaten/Deep Links importieren. Die Liste `app/data/partner-inventory.json` ist absichtlich leer. Für weitere Netzwerke ist eine separate autorisierte Adapterfreigabe erforderlich. Keine Secrets oder Login-Daten in die Datei schreiben.
 
### Normalisierter Datensatz
`id`: positive stabile numerische ID im Bereich 1–999999999 pro Anbieter; `provider`: Registry-Key; `name`, `country`, `city`, `region`, `description`, `image_url`, `latitude`, `longitude`, `affiliate_url`: bestätigte Werte aus dem erlaubten Feed. Aktuell prüft der Adapter HTTPS-Awin-Links mit den erforderlichen Netzwerkparametern, Eurocamp zusätzlich auf Advertiser 14888. Nur tatsächlich freigeschaltete Trackinglinks eintragen. `checked_at`: Zeitpunkt der Feedprüfung (ISO-Datum mit Uhrzeit). `features`: bestätigte boolesche Merkmale, z. B. camping_mobile_home, camping_glamping, dogs_allowed. Unbekannte Merkmale weglassen; keine Ableitungen aus Marketingtext. `property_key`: nur wenn identische Campingplätze bei unterschiedlichen Anbietern verifiziert wurden. Angebote werden nicht anhand ähnlicher Namen zusammengeführt.
 
Optional `offer`: `price` (Gesamtpreis laut Anbieter), `currency`, `check_in`, `check_out`, `guests`, `unit`, `booking_until`, `checked_at`, `affiliate_url`. Es werden ausschließlich aktuelle Angebote mit vollständigen Daten und einer Prüfung innerhalb der letzten 48 Stunden angezeigt. Keine Live-Verfügbarkeits- oder Rabattzusagen. Katalogdaten älter als 30 Tage werden nicht neu importiert.
 
## Attribution und Controlling
 
Awin-ClickRefs werden nur auf Awin-Links ergänzt und enthalten einen fest definierten Platzierungsnamen, keine personenbezogenen Daten. Test- und Live-Präfix getrennt. Bestehende Trackingreferenzen bleiben erhalten. Den tatsächlichen Ablauf mit dem freigeschalteten Awin-Konto prüfen; keine Testbuchungen auslösen. Interner Preview-Bereich `/intern/partner`: lokale, optional eingeschaltete Testklickzähler und CSV-Auswertung eigener Affiliate-Reports ohne Upload. Für ein zentrales Produktiv-Dashboard später eine authentifizierte Umgebung und autorisierte Network-Reporting-API anbinden. Kein Schema/keine Produktionsdatenbank geändert.
 
## Karte, SEO und Veröffentlichung
Kartenkacheln werden erst nach Nutzeraktion von OpenStreetMap geladen; Browser-Cache und Attribution bleiben erhalten. Für größeren Produktivtraffic geeigneten Kartenanbieter oder eigene Infrastruktur prüfen. Keine Vorab-Ladung. Preview bleibt nicht indexierbar und internes Dashboard ist in Produktion deaktiviert. Datenschutz, Anbieterbedingungen, Awin-Reporting und Affiliate-Link-Compliance vor Veröffentlichung prüfen.
