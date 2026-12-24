# Page de vente — Tobias (NoFace IA Academy)

Promesse : créer un site ou une app en moins de 30 minutes sans savoir coder, puis
démarcher les commerces pour leur vendre ce service 300 à 600 €. Un seul objectif :
le formulaire. Un sales rappelle dans les 10 minutes, puis ouvre l'espace membre.

```
index.html       la page (mise en page de nos dernières pages clients, haut façon Sirius, formulaire en ligne)
page.js          comportement : apparitions, vidéo au clic, suivi des sources, formulaire, envoi du lead
merci.html       confirmation « C'est bon, on t'appelle. »
legal.html       mentions, CGV, confidentialité (trame à faire relire)
reglages.js      tout ce qui reste à brancher (Supabase, pixel, vidéo, photo)
tobias.css       charte : noir #08060D + violet #7C4DEE (relevés dans sa VSL et son logo)
videos/          la VSL (vsl-tobias-01.mp4, 1080p, 47 s, 15 Mo) et son affiche
img/             logo, portrait provisoire, image de partage
fonts/           polices en local (OFL)
```

En local : `python3 -m http.server 8292 --bind 127.0.0.1`, puis http://127.0.0.1:8292.
Liens courts `/nom` seulement sur Vercel (en local : `?ref=nom`). `?test=1` marque le lead « test ».

Le lead part avec `source = 'tobias'`, la réponse à « Où en es-tu ? » (`situation`),
le pays et l'accord d'appel. Base : `../CRM/supabase/INSTALLATION.sql`.

Règles de la page : le logiciel partenaire n'est jamais nommé (« l'abonnement à l'IA ») ;
seuls montants cités : 300 à 600 € (prix de vente d'un site à un commerce) et moins de
50 € par mois (l'abonnement, chiffre de la VSL de Tobias) ; aucun revenu promis.
