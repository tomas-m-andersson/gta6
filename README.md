# Leonida-kartan

Zoombar karta över Leonida i GTA 6 med nålar för tips, koder och platser.

- `index.html` – själva sidan
- `pins.json` – nålarna som finns från början
- `tiles/` – kartan uppdelad i rutor för tre zoomnivåer
- `manifest.webmanifest`, `sw.js`, `icons/` – gör att sidan kan installeras som app och öppnas utan nät
- `lib/` – kartbiblioteket Leaflet 1.9.4
- `screens/` – skärmbilderna som visas i nålarna

Egna nålar, ändringar och Besökt-kryss sparas i webbläsaren, inte i repot.
Sidan måste öppnas via en webbserver, till exempel GitHub Pages. Den fungerar inte om man dubbelklickar på `index.html`.
