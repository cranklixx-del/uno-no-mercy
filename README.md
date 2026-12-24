# UNO NO MERCY

Eigenständige native Spielzettel-App für iOS, iPadOS und Android. Entwickelt mit Expo und React Native. Das Kartenspiel wird weiterhin mit echten Karten gespielt; die App verwaltet Spieler, Punkte und Verlauf.

## Funktionen
- 2 bis 6 Spieler
- Spielernamen bearbeiten
- Kartenpunkte pro Hand eintragen
- Automatische Wertung nach dem Punkte-Modus (bis 1.000 Punkte)
- 250 Bonuspunkte pro während der Hand eliminiertem Spieler
- Gnadenregel-Status (25+ Karten) erfassen
- Rangliste und Handverlauf
- Letzte Hand rückgängig machen
- Spielstände lokal automatisch speichern
- Regeln direkt in der App

## Start
```powershell
npm install
npx expo start
```

## Prüfung
```powershell
npm run typecheck
npx expo-doctor
npm run export
```

## App-IDs
- iOS: `de.cranklixx.unonomercy`
- Android: `de.cranklixx.unonomercy`

Das EAS-Projekt muss separat initialisiert werden; UNO ZERO und UNO NO MERCY bleiben getrennte Apps.
