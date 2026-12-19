# Prix granulés et bois bûche

Holzpelletpreisindex (Propellet / ADEME) zur Verfolgung der Holzheizkosten

## Installation

Öffnen Sie in Gladys **Integrationen**, dann den Store für externe Integrationen, suchen Sie **Prix granulés et bois bûche** und klicken Sie auf **Installieren**.

## Konfiguration

Öffnen Sie den Tab **Konfiguration**. Die einzige Einstellung ist das Aktualisierungsintervall (standardmäßig 6 Stunden: der Index ändert sich einmal pro Quartal). Die Schaltfläche **Propellet-Quelle testen** prüft, ob der Index lesbar ist. Kein Konto und kein API-Schlüssel nötig. Der Dienst ist nur in der Cloud verfügbar und gilt für Frankreich.

## Geräte

Suchen Sie nach Geräten und fügen Sie **Propellet pellet price index** hinzu. Es hat einen Sensor pro Preis, in Euro inkl. MwSt., mit Verlauf: lose (€/t), 15-kg-Sack, Palette sowie Energiekosten pro kWh für Sack und lose Ware. Die Werte stammen aus dem vierteljährlichen Landesindex von Propellet mit dem CEEB; Scheitholz wird noch nicht abgedeckt.

## Szenen und Dashboards

- Auslöser **Neuer Pelletpreisindex**: wird ausgelöst, wenn der Index eines neuen Quartals erscheint. Variablen: Zeitraum, Preis lose, Preis Sack, vorheriger Preis lose.
- Aktion **Pelletpreise aktualisieren**: liest den Index sofort. Ausgaben: Zeitraum, Preis lose, Preis Sack.
- Widget **Pelletpreise**: aktuelle Preise und eine Aktualisieren-Schaltfläche.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder öffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-prix-granules-et-bois-buche/issues).
