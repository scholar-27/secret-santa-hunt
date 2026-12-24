SECRET SANTA – THREE INDEPENDENT QR TREASURE HUNTS
===================================================

Files:
- index.html   Participant game page
- config.js    All three clue routes and accepted answers
- game.js      Answer checking and next-step unlock
- style.css    Theme and mobile-friendly layout
- print.html   Printable QR sticker sheet generator

IMPORTANT FLOW
1. Upload these files to the root of a GitHub repository.
2. Enable GitHub Pages: Repository > Settings > Pages > Deploy from branch > main / root.
3. Open the published website URL followed by /print.html (example: https://YOURNAME.github.io/YOURREPO/print.html).
4. Print the sticker sheet from that LIVE URL. Do not generate QR stickers from a local file.
5. Paste each START QR where participants will begin.
6. Paste each participant's LOCATION QR at the matching physical location shown on its sticker.
7. Participants scan using their phone camera. They solve the clue and enter the destination answer, then scan the matching sticker at that destination to get the next clue.

There are 3 separate routes: Sehul, Nilesh, Ravi. Each person has their own QR codes at their own route locations. Do not mix stickers between participants.

QR sticker count: 15 total (3 START + 12 LOCATION QR).

NOTES
- This is a static website; no PHP, database, or login required.
- QR codes use the live site URL and are scannable by standard phone camera apps.
- The answer check is a casual game mechanism, not secure authentication. A technically savvy participant could inspect static files or edit URL parameters.
- QR code generation and Google Fonts are loaded from public CDNs, so the print page and QR display need an internet connection.
- The final location sticker completes the hunt and displays the gift message. For Sehul and Nilesh, the workbook did not specify a separate gift message, so the same generic completion message is used.
