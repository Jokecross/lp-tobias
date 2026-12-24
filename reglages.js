/* ============================================================
   RÉGLAGES — page de vente Tobias (NoFace IA Academy). Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Enregistrement des leads : table `leads` de la base du CRM de Tobias
   (../CRM/supabase/INSTALLATION.sql, la même base que le CRM et
   l'espace membre). La clé anon est PUBLIQUE par conception
   (insertion seule, aucune lecture). Jamais la clé service_role ici.
   Vide = le formulaire n'envoie rien et le dit.
   [À FOURNIR : projet Supabase de Tobias] */
var SUPABASE_URL      = 'https://tbdqtqdbmxafurcsrjrl.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRiZHF0cWRibXhhZnVyY3NyanJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNzIxOTksImV4cCI6MjExMzY0ODE5OX0.sV5rf-jIL4GgHz-B7Sq5Rob_3FG7xyatchYE6hqyw_I';

/* Chaque lead part avec cette source. */
var SOURCE = 'tobias';

/* Le prénom affiché (formulaire, « Qui est … », FAQ, confirmation).
   `photo` : photo verticale 4:5 (1200 × 1500 max) en WebP ou JPEG.
   Provisoire : le portrait de son site actuel (300 × 400, trop petit).
   [À FOURNIR : photo de Tobias en grand format] */
var CREATEUR = { nom: 'Tobias', photo: 'img/tobias.jpg' };

/* La vidéo de vente, 16:9, chargée au clic seulement (vitesse de la page).
   Remplir UN des trois : identifiant YouTube, identifiant Vimeo (chiffres),
   ou chemin d'un MP4. `affiche` : image d'attente 1600 × 900.
   Nouvelle vidéo = nouveau nom de fichier (cache de 7 jours).
   VSL de Tobias (vsl-noface-v2.mp4, 1080p, 47 s, 15 Mo) posée le 22/12. */
var VIDEO = { youtube: '', vimeo: '', fichier: 'videos/vsl-tobias-01.mp4', affiche: 'videos/vsl-tobias-01.jpg' };

/* Pixel Meta : vide = rien n'est chargé.
   PageView à l'arrivée, Lead à l'envoi du formulaire.
   [À FOURNIR : ID du pixel Meta de Tobias] */
var PIXEL_META = '';

/* Pages légales. */
var LIENS = { mentions: 'legal.html#mentions', cgv: 'legal.html#cgv', confidentialite: 'legal.html#confidentialite' };

/* Le CRM, plus tard. Appelée après l'enregistrement du lead dans la table
   `leads`, avec le lead complet. Vide pour l'instant : le jour où on branche
   un CRM, tout se passe ici, sans toucher au reste de la page.
   Doit renvoyer une promesse ; une erreur ici ne bloque jamais l'élève. */
function sendLeadToCrm(lead){
  return Promise.resolve();
}

