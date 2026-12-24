# UNO NO MERCY – App

Eigenständige React-Native-/Expo-App als digitaler Spielzettel für UNO Show 'em No Mercy. Das Kartenspiel wird weiterhin mit echten Karten gespielt.

## Funktionen
- 2 bis 6 Spieler, Namen und Spielerfarben
- Automatische Rangliste und Fortschrittsanzeige zum frei wählbaren Punkte-Ziel
- Wertungsassistent pro Hand mit Zahlenpunkten, farbigen Aktionskarten (20) und schwarzen Joker-Aktionskarten (50)
- Automatische Gnadenregel-Erkennung ab 25 Karten
- 250-Punkte-Eliminierungsbonus, individuell dem verursachenden Spieler zugeordnet
- Beide Spielausgänge: alle Karten abgelegt oder letzter Spieler übrig
- Punkte-Vorschau vor dem Speichern
- Detaillierter Spielverlauf, Hand erneut bearbeiten und Wertung rückgängig machen
- Mehrere Partien archivieren, wieder laden und neue Partien anlegen
- Statistik, Regeln und Spielstand teilen
- Automatisches lokales Speichern
- Schnelle Punkteeingabe über Plus/Minus-Stepper und Zahlenkarten-Tasten
- Responsive, zentrierte Darstellung für breite Tablet- und iPad-Bildschirme
- Kompakte, touchfreundliche Eingabe mit Zwei-Spalten-Layout auf schmalen Displays
- Separater Tischmodus mit großem Live-Scoreboard und farbigen Spielerfeldern
- Spielerfarben individuell auswählbar und Namen bleiben bei neuen Partien erhalten
- Schnellzugriff für +20-Aktionskarten und +50-Joker
- Erweiterte Spieler-Performance mit Siegen und Eliminierungsstatistik
- Backup exportieren, teilen und aus JSON wiederherstellen

## Start
```powershell
npm install
npx expo start
```

## Tests
```powershell
npm run typecheck
npm run export
```

## App-Kennung
- iOS: `de.cranklixx.unonomercy`
- Android: `de.cranklixx.unonomercy`
- Expo-Projekt: `@cranklix/uno-no-mercy`

## Hinweis
Spielstände werden lokal auf dem Gerät gespeichert. Für Gerätewechsel bitte den geteilten Spielstand sichern. UNO und UNO Show 'em No Mercy sind Marken von Mattel; diese App ist ein inoffizieller Begleiter.
