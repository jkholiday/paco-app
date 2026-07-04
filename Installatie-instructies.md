# Waar is Paco? — installeren op Quirine's Samsung A52

De app staat in de map `PacoApp` (index.html, style.css, data.js, app.js, manifest.json, sw.js, icons/, img/). Het is een PWA, net als Claire's Nessie-app: één keer via WiFi openen, daarna volledig offline.

## Stap 1: zet de bestanden online

Zelfde aanpak als bij de Nessie-app. Als je daar al een GitHub-account en repository voor hebt gemaakt, kun je gewoon een tweede repository toevoegen:

1. Maak op github.com een nieuwe public repository, bijv. `paco-app`.
2. Upload alle bestanden uit de map `PacoApp` (inclusief de submappen `icons` en `img`).
3. Settings → Pages → branch `main`, map `/ (root)` → Save.
4. Na 1-2 minuten staat de app op `https://jouwgebruikersnaam.github.io/paco-app/`

Alternatief (lokaal, tablet en telefoon op zelfde WiFi als je laptop): open een terminal in de map `PacoApp` en start `python3 -m http.server 8001`, en open op de telefoon `http://<laptop-ip>:8001`.

## Stap 2: installeren

**Op de Samsung A52 (Android):**
1. Open **Chrome** en ga naar de URL.
2. Menu (drie puntjes) → **App installeren** / **Toevoegen aan startscherm**.
3. Open de app één keer helemaal (alle 5 tabbladen) zodat alles offline wordt opgeslagen.

**Op jouw iPad (optioneel, voortgang staat los van de telefoon):**
1. Open **Safari** en ga naar dezelfde URL.
2. Deelknop → **Zet op beginscherm**.

## Paco-foto's toevoegen (aanbevolen!)

De app zoekt naar drie foto's: `img/paco1.jpg`, `img/paco2.jpg` en `img/paco3.jpg`. Staan ze er, dan wisselt de app ze af op het startscherm. Staan ze er niet, dan gebruikt de app de ingebouwde Samojeed-illustratie.

Foto's vind je op Paco's eigen Instagram **@pacodehond** of via Google Afbeeldingen ("Paco de hond samojeed"). Opslaan als jpg, hernoemen, en in de map `img` zetten vóór je uploadt. Privégebruik binnen het gezin.

## Hoe de app werkt (kort)

- **Vandaag**: het vlogbericht van Thomas & Rutger (het dagelijkse leesmoment, op Quirine's niveau, oplopend), Paco's spoor van de dag, en de puzzelknop.
- **Puzzel**: zoekplaatjes, ruimtelijke puzzels, verbanden-puzzels, volgordepuzzels en schuifpuzzels. Oplossen = een stukje van de kaart verdienen. Hint-knop als het even niet lukt.
- **Kaart**: de legpuzzel van 20 stukjes (route Londen → Edinburgh). Verdiende stukjes sleept ze zelf naar de goede plek. Slepen of tikken werkt allebei.
- **Trein**: op de 5 lange reisdagen (dag 1, 9, 13, 15, 17): vlogbericht in delen, treinbingo, bonusraadsel van Paco. Op alle andere dagen: vrij puzzelen met de schuifpuzzels.
- **IJsjes**: ijsjes scoren met cijfer, foto en plek. Het beste ijsje draagt een kroontje en Paco reageert op hoge cijfers. Tab "Prijzen" toont de winnaars per categorie (ook gewoon eten).
- **Ik ben hier**: Quirine tikt zelf de dag aan waar jullie zijn. Geen automatische locatie.

Let op: de dag springt bij het openen automatisch naar de juiste reisdag (5-24 juli 2026), maar via "Ik ben hier" kan ze altijd zelf een dag kiezen of teruggaan.

## Voortgang resetten

Alles staat lokaal op de telefoon. Opnieuw beginnen: Chrome → Instellingen → Site-instellingen → (app-URL) → Opslag wissen, of de app verwijderen en opnieuw installeren.

## Wat is getest

Functioneel doorgetest met een DOM-simulatie: alle schermen, alle 5 puzzeltypes (inclusief winnen en het verdienen/plaatsen van kaartstukjes), treinbingo met bingo-detectie, bonusraadsels, leesdelen op treindagen, tapwoorden met uitleg, ijsjes-invoer met kroontje en prijzenoverzicht, en de dag-navigatie. Alle 15 controles slaagden. Screenshots in een echte browser waren in de sandbox niet mogelijk; een visuele check op de A52 zelf is de beste laatste stap.
