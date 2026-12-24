/* ============================================================
   Tobias (NoFace IA Academy) : comportement de la page de vente.
   Réglages (Supabase, pixel, vidéo, photo, CRM) : reglages.js.
   ============================================================ */
/* Indicatifs téléphoniques (repris des templates). Le numéro part au
   format E.164 (06 12 34 56 78 + France -> +33612345678). */
var PAYS = [
  ['FR','France','33'],        ['BE','Belgique','32'],      ['CH','Suisse','41'],
  ['LU','Luxembourg','352'],   ['MC','Monaco','377'],       ['CA','Canada','1'],
  ['US','États-Unis','1'],     ['MA','Maroc','212'],        ['DZ','Algérie','213'],
  ['TN','Tunisie','216'],      ['SN','Sénégal','221'],      ['CI','Côte d\'Ivoire','225'],
  ['CM','Cameroun','237'],     ['CD','RD Congo','243'],     ['CG','Congo','242'],
  ['GA','Gabon','241'],        ['ML','Mali','223'],         ['BF','Burkina Faso','226'],
  ['NE','Niger','227'],        ['TG','Togo','228'],         ['BJ','Bénin','229'],
  ['GN','Guinée','224'],       ['MG','Madagascar','261'],   ['MU','Maurice','230'],
  ['RE','La Réunion','262'],   ['GP','Guadeloupe','590'],   ['MQ','Martinique','596'],
  ['GF','Guyane','594'],       ['PF','Polynésie fr.','689'],['NC','Nouvelle-Calédonie','687'],
  ['HT','Haïti','509'],        ['ES','Espagne','34'],       ['PT','Portugal','351'],
  ['IT','Italie','39'],        ['DE','Allemagne','49'],     ['AT','Autriche','43'],
  ['NL','Pays-Bas','31'],      ['GB','Royaume-Uni','44'],   ['IE','Irlande','353'],
  ['DK','Danemark','45'],      ['SE','Suède','46'],         ['NO','Norvège','47'],
  ['FI','Finlande','358'],     ['PL','Pologne','48'],       ['RO','Roumanie','40'],
  ['GR','Grèce','30'],         ['TR','Turquie','90'],       ['IL','Israël','972'],
  ['AE','Émirats arabes unis','971'], ['SA','Arabie saoudite','966'], ['QA','Qatar','974'],
  ['EG','Égypte','20'],        ['ZA','Afrique du Sud','27'],['NG','Nigéria','234'],
  ['AO','Angola','244'],       ['BW','Botswana','267'],     ['BI','Burundi','257'],
  ['CV','Cap-Vert','238'],     ['KM','Comores','269'],      ['DJ','Djibouti','253'],
  ['ER','Érythrée','291'],     ['SZ','Eswatini','268'],     ['ET','Éthiopie','251'],
  ['GM','Gambie','220'],       ['GH','Ghana','233'],        ['GQ','Guinée équatoriale','240'],
  ['GW','Guinée-Bissau','245'],['KE','Kenya','254'],        ['LS','Lesotho','266'],
  ['LR','Liberia','231'],      ['LY','Libye','218'],        ['MW','Malawi','265'],
  ['MR','Mauritanie','222'],   ['MZ','Mozambique','258'],   ['NA','Namibie','264'],
  ['UG','Ouganda','256'],      ['CF','Centrafrique','236'], ['RW','Rwanda','250'],
  ['ST','Sao Tomé-et-Principe','239'], ['SC','Seychelles','248'], ['SL','Sierra Leone','232'],
  ['SO','Somalie','252'],      ['SD','Soudan','249'],       ['SS','Soudan du Sud','211'],
  ['TZ','Tanzanie','255'],     ['TD','Tchad','235'],        ['ZM','Zambie','260'],
  ['ZW','Zimbabwe','263'],
  ['BR','Brésil','55'],        ['MX','Mexique','52'],       ['AU','Australie','61'],
  ['TH','Thaïlande','66'],     ['SG','Singapour','65'],     ['ID','Indonésie','62'],
  ['CN','Chine','86'],         ['JP','Japon','81'],         ['KR','Corée du Sud','82'],
  ['IN','Inde','91'],          ['PK','Pakistan','92'],      ['BD','Bangladesh','880'],
  ['LK','Sri Lanka','94'],     ['NP','Népal','977'],        ['VN','Viêt Nam','84'],
  ['PH','Philippines','63'],   ['MY','Malaisie','60'],      ['KH','Cambodge','855'],
  ['LA','Laos','856'],         ['MM','Myanmar','95'],       ['HK','Hong Kong','852'],
  ['TW','Taïwan','886'],       ['MO','Macao','853'],        ['MN','Mongolie','976'],
  ['BN','Brunei','673'],       ['TL','Timor oriental','670'],['MV','Maldives','960'],
  ['BT','Bhoutan','975'],      ['AF','Afghanistan','93'],   ['IR','Iran','98'],
  ['IQ','Irak','964'],         ['JO','Jordanie','962'],     ['LB','Liban','961'],
  ['SY','Syrie','963'],        ['KW','Koweït','965'],       ['BH','Bahreïn','973'],
  ['OM','Oman','968'],         ['YE','Yémen','967'],        ['PS','Palestine','970'],
  ['KZ','Kazakhstan','7'],     ['UZ','Ouzbékistan','998'],  ['KG','Kirghizistan','996'],
  ['TJ','Tadjikistan','992'],  ['TM','Turkménistan','993'], ['AZ','Azerbaïdjan','994'],
  ['AM','Arménie','374'],      ['GE','Géorgie','995'],      ['CY','Chypre','357']
];
var ZERO_GARDE = ['225', '39'];
function versE164(indicatif, brut){
  var chiffres = String(brut).replace(/\D/g, '');
  if (ZERO_GARDE.indexOf(String(indicatif)) === -1) chiffres = chiffres.replace(/^0+/, '');
  return chiffres ? '+' + indicatif + chiffres : '';
}

function uuid(){
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){
    var r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 3 | 8)).toString(16);
  });
}

/* Enregistre le lead dans la table `leads` de la base du CRM de Tobias
   (../CRM/supabase/INSTALLATION.sql) : insertion seule pour la clé
   anon. Le lead tombe dans les Leads du jour (entrée gratuite). */
function enregistrerLead(lead){
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY){
    console.error('Supabase non configuré : renseigner SUPABASE_URL et SUPABASE_ANON_KEY dans reglages.js.');
    return Promise.reject(new Error('config'));
  }
  var corps = {
    id:            lead.id,
    source:        SOURCE,
    first_name:    lead.firstName,
    last_name:     lead.lastName,
    phone:         lead.phone,
    email:         lead.email,
    situation:     lead.niveau,      // « Où en es-tu ? » : le CRM l'affiche « Niveau »
    pays:          lead.pays,
    consent_appel: true,
    page_url:      lead.pageUrl
  };
  for (var k in lead.suivi) corps[k] = lead.suivi[k] || null;
  return fetch(SUPABASE_URL + '/rest/v1/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(corps)
  }).then(function(r){
    if (r.ok) return;
    return r.text().then(function(t){
      console.error('Supabase a refusé le lead :', r.status, t);
      throw new Error('supabase');
    });
  });
}

(function(){
  'use strict';
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- Pixel Meta (seulement s'il est renseigné) ---------------- */
  if (PIXEL_META){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_META); fbq('track', 'PageView');
  }

  /* ---------------- Nom, photo, liens légaux ---------------- */
  $$('[data-nom]').forEach(function(el){ el.textContent = CREATEUR.nom; });
  $$('[data-lien]').forEach(function(a){ var url = LIENS[a.getAttribute('data-lien')]; if (url) a.href = url; });
  if (CREATEUR.photo){
    var im = new Image(); im.src = CREATEUR.photo; im.alt = CREATEUR.nom; im.loading = 'lazy'; im.decoding = 'async';
    var ph = $('#photo'); ph.innerHTML = ''; ph.appendChild(im);
    /* Le rond du haut garde son propre cadrage serré (img/tobias-rond.jpg). */
  }

  /* ---------------- Apparitions au défilement ---------------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function(el, i){ el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else rv.forEach(function(el){ el.classList.add('vu'); });

  /* ---------------- Défilé : la piste est doublée pour boucler sans saut ---------------- */
  var def = $('#defile'); if (def) def.innerHTML += def.innerHTML;

  /* ---------------- Vidéo : rien n'est chargé avant le clic ---------------- */
  var vslIn = $('#vslIn'), lire = $('#vslLire');
  var aVideo = VIDEO.youtube || VIDEO.vimeo || VIDEO.fichier;
  if (aVideo){
    $('#vslAttente').remove();
    if (VIDEO.affiche){ vslIn.style.background = '#000 url("' + VIDEO.affiche + '") center/cover no-repeat'; }
  } else {
    vslIn.classList.add('vide');
    lire.disabled = true; lire.setAttribute('aria-label', 'Vidéo bientôt disponible');
  }
  lire.addEventListener('click', function(){
    if (!aVideo) return;
    var el;
    if (VIDEO.youtube){
      el = document.createElement('iframe');
      el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(VIDEO.youtube) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; el.title = 'Vidéo de présentation';
    } else if (VIDEO.vimeo){
      el = document.createElement('iframe');
      el.src = 'https://player.vimeo.com/video/' + encodeURIComponent(VIDEO.vimeo) + '?autoplay=1&dnt=1&title=0&byline=0&portrait=0';
      el.allow = 'autoplay; fullscreen; picture-in-picture'; el.title = 'Vidéo de présentation';
    } else {
      el = document.createElement('video');
      el.src = VIDEO.fichier; el.controls = true; el.autoplay = true; el.playsInline = true;
      if (VIDEO.affiche) el.poster = VIDEO.affiche;
    }
    vslIn.innerHTML = ''; vslIn.style.background = '#000'; vslIn.appendChild(el);
    if (el.focus) el.focus();
  });

  /* ---------------- Suivi des sources ----------------
     `?ref=nom` (ou `?src=nom`, ou le lien court `/nom` servi par
     vercel.json) et les UTM, retenus 30 jours dans le navigateur.
     `?test=1` marque le lead « test ». */
  var CLES = ['ref', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  function suiviDeLAdresse(){
    var q = new URLSearchParams(location.search), s = {}, trouve = false;
    CLES.forEach(function(k){ var v = q.get(k); if (v){ s[k] = v.slice(0, 120); trouve = true; } });
    if (!s.ref){
      var alt = q.get('src');
      var m = location.pathname.match(/^\/([A-Za-z0-9_-]{1,40})\/?$/);
      if (alt) s.ref = alt.slice(0, 120);
      else if (m && !/^(index|merci|legal)$/i.test(m[1])) s.ref = m[1].toLowerCase();
      if (s.ref) trouve = true;
    }
    return trouve ? s : null;
  }
  function suivi(){
    var s = suiviDeLAdresse();
    if (s){
      try { localStorage.setItem('origine', JSON.stringify({ suivi: s, jusqua: Date.now() + 30*24*3600*1000 })); } catch(e){}
      return s;
    }
    try {
      var g = JSON.parse(localStorage.getItem('origine') || 'null');
      if (g && g.jusqua > Date.now() && g.suivi) return g.suivi;
    } catch(e){}
    return {};
  }
  var SUIVI = suivi();
  CLES.forEach(function(k){ $('#h_' + k).value = SUIVI[k] || ''; });
  var TEST = new URLSearchParams(location.search).get('test') === '1';
  if (TEST){ SUIVI.ref = 'test'; $('#h_ref').value = 'test'; }

  /* ---------------- Compteur de visites (onglet Sources du CRM) ----------------
     Un identifiant au hasard gardé dans le navigateur, ni nom ni adresse IP.
     Les robots et les essais en local ne comptent pas. */
  (function(){
    if (!SUPABASE_URL || navigator.webdriver || /Headless/.test(navigator.userAgent)) return;
    if (/^(localhost|127\.)/.test(location.hostname)) return;
    var id;
    try { id = localStorage.getItem('visiteur'); if (!id){ id = uuid(); localStorage.setItem('visiteur', id); } } catch(e){ id = uuid(); }
    fetch(SUPABASE_URL + '/rest/v1/rpc/visite_compter', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY },
      body: JSON.stringify({ p_visiteur: id, p_origine: SUIVI.utm_source || SUIVI.ref || 'direct' })
    }).catch(function(){});
  })();

  /* ---------------- Barre fixe (téléphone) ----------------
     Visible une fois le bouton du haut dépassé, cachée quand le
     formulaire est à l'écran. */
  var barre = $('#barre'), repere = $('#actionHaut'), fenetre = $('#fenetre'), attente = false;
  function majBarre(){
    attente = false;
    var passe = repere.getBoundingClientRect().bottom < 0;
    barre.classList.toggle('visible', passe && !fenetre.classList.contains('ouverte'));
  }
  window.addEventListener('scroll', function(){ if (!attente){ attente = true; requestAnimationFrame(majBarre); } }, { passive: true });
  window.addEventListener('resize', majBarre);

  /* ---------------- Le formulaire en fenêtre ----------------
     Tous les liens #formulaire l'ouvrent par-dessus la page, sans la
     faire défiler. Fermeture : croix, clic à côté, touche Échap. */
  var avantFenetre = null;
  function ouvrirFenetre(){
    avantFenetre = document.activeElement;
    fenetre.classList.add('ouverte'); fenetre.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    majBarre();
    setTimeout(function(){ var c = $('#firstName'); if (c && window.innerWidth > 760) c.focus(); }, 60);
  }
  function fermerFenetre(){
    fenetre.classList.remove('ouverte'); fenetre.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    majBarre();
    if (avantFenetre && avantFenetre.focus) avantFenetre.focus();
  }
  document.addEventListener('click', function(e){
    var lien = e.target.closest ? e.target.closest('a[href="#formulaire"]') : null;
    if (lien){ e.preventDefault(); ouvrirFenetre(); return; }
    if (e.target === fenetre || (e.target.closest && e.target.closest('#fermer'))) fermerFenetre();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && fenetre.classList.contains('ouverte')) fermerFenetre(); });
  if (location.hash === '#formulaire'){ history.replaceState(null, '', location.pathname + location.search); ouvrirFenetre(); }
  majBarre();

  /* ---------------- Formulaire ---------------- */
  var form = $('#form'), sel = $('#country'), tel = $('#phone'), pays = $('#pays');
  var apercu = $('#telApercu'), erreur = $('#erreur'), bouton = $('#envoyer');
  var libelleBouton = bouton.innerHTML, envoiEnCours = false;

  // Indicatifs : France par défaut.
  PAYS.forEach(function(p){
    var o = document.createElement('option');
    o.value = p[2]; o.textContent = p[0] + ' +' + p[2]; o.setAttribute('data-pays', p[1]);
    sel.appendChild(o);
  });
  sel.value = '33';

  // Pays : France en tête, puis l'ordre alphabétique, puis « Autre pays ».
  var noms = PAYS.map(function(p){ return p[1]; })
    .filter(function(n, i, t){ return n !== 'France' && t.indexOf(n) === i; })
    .sort(function(a, b){ return a.localeCompare(b, 'fr'); });
  ['France'].concat(noms, ['Autre pays']).forEach(function(n){
    var o = document.createElement('option'); o.value = n; o.textContent = n; pays.appendChild(o);
  });
  var paysTouche = false;

  function e164(){ return versE164(sel.value, tel.value); }
  function majApercu(){
    var o = sel.options[sel.selectedIndex];
    apercu.textContent = (o ? o.getAttribute('data-pays') : '') + ' · ' + (e164() || 'ton numéro sans l’indicatif');
  }
  // Changer d'indicatif propose le pays correspondant, tant que le pays n'a pas été choisi à la main.
  sel.addEventListener('change', function(){
    majApercu();
    var o = sel.options[sel.selectedIndex];
    if (!paysTouche && o){ pays.value = o.getAttribute('data-pays'); }
  });
  tel.addEventListener('input', majApercu);
  majApercu();

  function champ(el){ return el.closest('.champ'); }
  function marquer(el, mauvais){ champ(el).classList.toggle('invalide', mauvais); }
  $$('input, select', form).forEach(function(el){
    el.addEventListener(el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function(){
      if (el === pays) paysTouche = true;
      marquer(el, false); erreur.hidden = true;
    });
  });
  function niveau(){ var c = $('input[name="niveau"]:checked', form); return c ? c.value : ''; }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (envoiEnCours) return;
    erreur.hidden = true;

    var premier = null;
    function verifier(el, bon){ marquer(el, !bon); if (!bon && !premier) premier = el; }
    var mail = $('#email').value.trim(), chiffres = e164().replace(/\D/g, '');
    verifier($('#firstName'), !!$('#firstName').value.trim());
    verifier($('#lastName'), !!$('#lastName').value.trim());
    verifier(tel, chiffres.length >= 8 && chiffres.length <= 15);
    verifier($('#email'), /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail));
    verifier($('input[name="niveau"]', form), !!niveau());
    verifier(pays, !!pays.value);
    verifier($('#consentAppel'), $('#consentAppel').checked);
    if (premier){ premier.focus(); return; }

    var s = {};
    CLES.forEach(function(k){ s[k] = $('#h_' + k).value || ''; });
    var q = new URLSearchParams();
    CLES.forEach(function(k){ if (s[k]) q.set(k, s[k]); });
    var lead = {
      id:        uuid(),
      firstName: $('#firstName').value.trim(),
      lastName:  $('#lastName').value.trim(),
      email:     mail,
      phone:     e164(),
      niveau:    niveau(),
      pays:      pays.value,
      // Le ref et les UTM retenus partent avec l'adresse, même si la visite actuelle n'en a plus.
      pageUrl:   (location.origin + location.pathname + (q.toString() ? '?' + q.toString() : '')).slice(0, 300),
      suivi:     s,
      date:      new Date().toISOString()
    };
    var leurre = $('#company').value.trim();

    // Bouton bloqué pendant l'envoi : pas de doublon.
    envoiEnCours = true;
    bouton.disabled = true; bouton.setAttribute('aria-busy', 'true'); bouton.textContent = 'Envoi en cours…';

    // Champ leurre rempli = robot : on simule un succès sans rien enregistrer.
    (leurre ? Promise.resolve() : enregistrerLead(lead))
      .then(function(){
        if (leurre) return;
        // Le CRM (plus tard) : jamais bloquant pour l'élève.
        return Promise.resolve().then(function(){ return sendLeadToCrm(lead); }).catch(function(err){ console.error('sendLeadToCrm :', err); });
      })
      .then(function(){
        if (!leurre && window.fbq) fbq('track', 'Lead', {}, { eventID: 'lead-' + lead.id });
        // Laisse partir l'événement du pixel avant de changer de page.
        setTimeout(function(){ location.href = 'merci.html'; }, PIXEL_META ? 400 : 0);
      })
      .catch(function(err){
        erreur.textContent = err && err.message === 'config'
          ? 'Le formulaire n’est pas encore relié à la base (configuration Supabase manquante).'
          : 'L’envoi a échoué. Réessaie dans un instant.';
        erreur.hidden = false;
        envoiEnCours = false;
        bouton.disabled = false; bouton.removeAttribute('aria-busy'); bouton.innerHTML = libelleBouton;
      });
  });
})();
