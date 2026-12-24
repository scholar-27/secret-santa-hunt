SECRET SANTA - 3 LOCATION STATIC WEBSITE
========================================
Pure HTML/CSS/JavaScript. No PHP, database or office IP address.

FILES
- index.html: game page
- style.css: Christmas design and animations
- game.js: quiz and unlock logic
- config.js: locations, idioms, answers and final wish
- print.html: creates the four printable QR codes
- README_SETUP.txt: these instructions

GAME ROUTE
1. START QR reveals Location 1 (Pantry by default).
2. At Location 1, scan STOP 1 and solve "A piece of cake". Correct answer reveals Location 2.
3. At Location 2, scan STOP 2 and solve "Hit the road". Correct answer reveals Location 3 (Manager's Car by default).
4. At Location 3, scan STOP 3. It reveals the final Christmas wish. Keep the gift at this third location.

CUSTOMIZE
Open config.js and edit locations if needed. The default third location is "Manager's Car".
If the car is parked in a shared/visible area, use a discreet clue or label and place the QR safely nearby. Do not put paper/QR on the car if that could damage it or obstruct visibility.

GITHUB PAGES
1. Create a GitHub repository, e.g. secret-santa-hunt.
2. Upload index.html, print.html, style.css, game.js and config.js to the repository root.
3. Repository Settings -> Pages -> Deploy from a branch -> main -> /(root) -> Save.
4. After publishing, the URL is https://YOUR-USERNAME.github.io/secret-santa-hunt/
5. Open https://YOUR-USERNAME.github.io/secret-santa-hunt/print.html and generate/print the four QR codes.

INFINITYFREE
1. Create/open your InfinityFree website account and domain.
2. Open File Manager/FTP and enter the htdocs folder.
3. Upload index.html, print.html, style.css, game.js and config.js.
4. Open your domain/print.html and generate/print the four QR codes.

PRINT AND PLACE
- START HERE: chosen starting point.
- STOP 1: Location 1.
- STOP 2: Location 2.
- STOP 3: Location 3, Manager's Car (gift location). Scanning this shows the final wish.

NOTES
- Generate QR codes only after uploading to the final hosted URL.
- QR code generation and the backup QR shown after correct answers use QRCode.js from a CDN; internet access is needed.
- This is a fun client-side game, not secure access control. The stage parameter can be changed manually.
