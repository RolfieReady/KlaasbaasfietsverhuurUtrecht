Fietsverhuur Klaas Baas – Statistische website (simpel te hosten)
==================================================================

Wat is dit?
-----------
Een kant-en-klare, simpele website (HTML/CSS/JS) die je direct online kunt zetten.
- Geen installatie nodig.
- Werkt op Vercel, Netlify, GitHub Pages, Cloud86, TransIP, etc.
- Inclusief prijsberekening en reserveringsformulier (met pop-up bevestiging).

Bestanden
---------
- index.html   — de webpagina
- styles.css   — de opmaak
- script.js    — de logica (prijsberekening, formulier)

Zelf aanpassen
--------------
- Pas contactgegevens aan in index.html (telefoon, e-mail, adres).
- Pas prijzen aan in script.js (PRICES en DEPOSIT_EUR).
- Wil je e-mails ontvangen bij een reservering?
  - Maak gratis een formulier bij Formspree (of Netlify Forms).
  - Vervang in script.js de TODO met jouw endpoint-URL (en haal de alert weg als je wilt).

Online zetten (makkelijkste manier: Netlify Drop)
-------------------------------------------------
1. Ga naar https://app.netlify.com/drop
2. Sleep de map met deze 3 bestanden in het venster.
3. Klaar — je krijgt direct een link.

Eigen domein
------------
- Koop een domein (bijv. TransIP, Yourhosting).
- Koppel het domein aan Netlify/Vercel via hun "Domains" scherm (zet de DNS zoals aangegeven).

Veel succes! 🚲
