SECRET SANTA - 3 LOCATION STATIC WEBSITE
========================================
Pure HTML/CSS/JavaScript. No PHP, database or office IP address.

FILES
- index.html: game page (home page displays the START QR directly)
- style.css: Christmas design and animations
- game.js: QR flow, quiz and unlock logic
- config.js: locations, idioms, answers and final wish
- print.html: creates the four printable QR codes
- README_SETUP.txt: these instructions

GAME ROUTE
1. Open the website. It displays the START QR only; no location is shown yet.
2. Scan START QR -> reveals Location 1: R08-00-19.
3. Place STOP 1 QR at R08-00-19. Scan it and solve "A piece of cake" -> reveals Location 2: R10-00-01.
4. Place STOP 2 QR at R10-00-01. Scan it and solve "Hit the road" -> reveals Location 3: Manager's Car.
5. Place STOP 3 QR at Manager's Car. Scan it -> final Christmas wish/gift message appears. Keep the gift at Manager's Car.

GITHUB PAGES
1. Upload index.html, print.html, style.css, game.js and config.js to the repository root.
2. Repository Settings -> Pages -> Deploy from a branch -> main -> /(root) -> Save.
3. After publishing, open https://YOUR-USERNAME.github.io/secret-santa-hunt/ . The START QR appears on this page.
4. Open https://YOUR-USERNAME.github.io/secret-santa-hunt/print.html and click Generate printable QR codes.
5. Print the four QR codes and place them as described above.

INFINITYFREE
1. Upload index.html, print.html, style.css, game.js and config.js into htdocs.
2. Open your hosted domain. The START QR appears on the home page.
3. Open yourdomain/print.html and click Generate printable QR codes.

QR PLACEMENT
- START HERE: the starting point; scan reveals R08-00-19.
- STOP 1: place at R08-00-19; scan opens the first idiom challenge.
- STOP 2: place at R10-00-01; scan opens the second idiom challenge.
- STOP 3: place at Manager's Car; scan reveals the final wish. Gift goes here.

NOTES
- Generate QR codes only after uploading to the final hosted URL.
- QR generation uses QRCode.js from a CDN; internet access is needed.
- This is a fun client-side game, not secure access control. The stage parameter can be changed manually.
