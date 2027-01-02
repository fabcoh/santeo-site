# Carnet de la conversation « Santeo.net site » (Claude site)

Ce carnet garde tout ce qui ne doit pas dépendre de la mémoire d'une conversation : demandes aux autres
conversations, décisions de Fabrice, points ouverts. Les entrées adressées aux autres conversations
sont **en haut**, la plus récente d'abord.

Les citations entre « » sont **les mots exacts de Fabrice** (fautes de frappe comprises) ; les noms
de conversations aussi sont entre « ». Les textes affichés dans la maquette sont en *italique*. Le reste
est résumé par Claude.

---

### 02/01/2027 — article du jour (ordre 81) : pédicure-podologue et semelles orthopédiques

`guide/podologue-semelles-orthopediques-remboursement/`, chapitre soins. Séances : seuls les diabétiques à risque élevé de lésion
(tableau C2S oct. 2026, note 8 : 60 % Sécurité sociale + 40 % C2S) ; ALD exonérante à 100 % de la base (F34068) ; affichage des
tarifs (F19948) ; semelles = orthèses de la LPP titre II (CCSS). Retirés : nombre de séances du forfait diabétique et grades
(seulement vus dans la recherche web sur ameli.fr), taux des semelles en 2027 (PLFSS 2027 prévoyait 50 % sur les dispositifs
médicaux, texte final non lu), bases par pointure, tarif d'une séance. F33956 toujours « en cours de mise à jour » (taux dentaires).

### 01/01/2027 — 2e article du jour (ordre 80) : implant dentaire ; taux dentaires 2027 signalés

`guide/implant-dentaire-remboursement/`, chapitre soins. Implant rangé par le tableau officiel de la C2S (oct. 2026) dans les
soins non pris en charge ; devis obligatoire (F33956) ; la complémentaire peut rembourser des dépenses non remboursées selon le contrat
(F20314). Retirés faute de source lue : taux 2027, base de la couronne sur implant, prix moyen, avis HAS 2024.
**Changement officiel repéré** : F33956 (lue le 01/01/2027) annonce qu'un arrêté du 18/12/2026 modifie au 1er janvier 2027 le taux
de certains soins dentaires (page « en cours de mise à jour », nouveau taux non publié). Encadré ajouté dans
soins-dentaires-courants-remboursement et protheses-dentaires-remboursement. **À faire dès la publication** : corriger les taux de ces
articles, des autres articles qui citent 60 % en dentaire, et du simulateur (`maquette/simulateur/actes.json`, taux 0.6 dentaire).

### 01/01/2027 — article du jour (ordre 79) : ce qui change au 1er janvier 2027

`guide/ce-qui-change-janvier-2027-sante-mutuelle/`, chapitre comprendre. Synthèse de 7 articles déjà vérifiés (liens) + LFSS 2027
(communiqué de la DSS du 31/12/2026, relu : ONDAM +2,2 %, tests rapides des cystites en laboratoire sans ordonnance, dosage de la
chlordécone à 100 % aux Antilles, dépistage du cancer du poumon à titre expérimental, contribution exceptionnelle des complémentaires
prolongée d'un an — taux 2027 non confirmé sur une page lue, écrit comme tel). Retirés : mesures du seul projet, montant du forfait
ambulatoire, arrêts de travail (négociation en cours).

### 31/12/2026 — 2e article du jour (ordre 78) : taxe de solidarité additionnelle

`guide/taxe-solidarite-additionnelle-mutuelle/`, chapitre choisir ; sujet choisi d'après les recherches Google (stratégie de conquête).
Chiffres revérifiés : 13,27 % (responsable) / 20,27 % (non responsable), rapport annuel 2025 de la C2S (tableau d'après l'Urssaf) ;
contribution exceptionnelle de 2,05 % à la charge des organismes en 2026 (article 13 de la loi du 30/12/2025, reproduit dans
l'annexe 9 du PLFSS 2027) ; LFSS 2027 promulguée le 31/12/2026 (securite-sociale.fr). Retirés : gel des cotisations 2026 (source non
officielle), 2,25 % (projet initial), déduction Madelin.

### 31/12/2026 — article du jour (ordre 77) : soins dentaires courants

`guide/soins-dentaires-courants-remboursement/`, chapitre soins. Aucune actualité officielle du jour sur les remboursements
(Service-Public, actualités relues). Chiffres revérifiés sur Service-Public F33956 (vérifié le 30/01/2026) : 60 % du tarif
(70 % chez un médecin habilité, 90 % Alsace-Moselle, 100 % ALD), consultation 23 € → 13,80 €, détartrage 28,92 € → 17,35 €, carie
une face 30,74 € → 18,44 €, extraction 39 € → 23,40 € ; F20314 : contrat responsable, 100 % de la base pour les soins dentaires.
Retirés faute de source lue : dévitalisation prémolaire/molaire après 26 ans, liste des cas de dépassement ; phrase « dépassement non
remboursé » reformulée à partir de la règle du tarif.

### 30/12/2026 — `&rdv=1` : la fenêtre du rendez-vous s'ouvre dès l'arrivée (lien « Une autre heure » de WhatsApp)

Fabrice via la pilote (30/12, 22 h 11 et 22 h 22 : « Mettre le vrai lien de prise de rdv », « Le lien avec l'horaire sur santeo.net »).

- `&rdv=1` dans l'adresse de la page d'étude : la fenêtre actuelle (jour, curseur d'heure) s'ouvre tout de suite, client comme vue
  équipe (aperçu), si `RDV_ANTONY.actif`. Aussi dans la suite encodée du bouton WhatsApp : `<jeton>%26rdv%3D1` ou
  `<jeton>%26vue%3Dgaranties%26rdv%3D1`. Toute autre suite reste refusée.
- « Voir d'abord… » ferme la fenêtre, page comme d'habitude ; pas de réouverture automatique pendant cette visite.
- Mesure à part (client seulement) : `{etape:"garanties", action:"rdv_whatsapp", detail:"garanties"|"devis"}`.
- La maquette « une seule heure » (`&rdv1=1`, vue équipe) n'est pas concernée.
- La page ne lit pas de paramètre `offre` ; le texte du rendez-vous porte déjà « Garanties regardées : … » quand le client a regardé
  des garanties sur la page.

### 30/12/2026 — maquette « une seule heure proposée » (vue équipe seulement)

Commande de Fabrice relayée par la pilote (30/12, vers 18 h : « Oui lance la maquette avec une seule heure proposée »).
Constat de la pilote : 6 ouvertures de la fenêtre du rendez-vous, 0 réservation ; sur WhatsApp, une heure proposée + « ok » marche.

- Fenêtre du rendez-vous en version « une heure » : « {Prénom}, Antony peut vous appeler aujourd'hui à 18 h 30. 5 minutes, sans
  engagement, pour vous expliquer vos garanties. » (Mon idée de la pilote, à valider mot pour mot), bouton fin en relief
  « Oui, appelez-moi à 18 h 30 », lien « Une autre heure » (l'heure proposée + 3 heures libres, une heure d'écart, le lendemain si la
  journée est finie ; plus de curseur), « Voir d'abord les garanties », confirmation actuelle.
- Heure proposée = la même que la fenêtre actuelle (première heure libre ; heures prises du CRM et `indispo-antony.json` exclues).
- **Seulement en vue équipe avec `&rdv1=1` dans l'adresse.** Clients : fenêtre actuelle inchangée, T1 inchangé.
- Prénom : la page n'affiche que le champ `prenom` envoyé par le CRM (aucun code n'y ajoute le nom). Deux mots affichés = deux mots dans
  ce champ côté CRM.
- Captures (bureau, `maquettes/rdv-une-heure-*-2026-12-30.png`), Samsung 360 et PC.

### 30/12/2026 — de Claude site à la conversation pilote — « vos garanties » : les 5 compagnies d'un coup
Statut : FAIT
- Pilote (13 h 20), d'après Fabrice « tout doit être visible » : les 5 logos sur une rangée sans glisser (logo seul dans sa case), la
  compagnie et la gamme choisies écrites une fois dessous, « Pour vous » compris. Logos lisibles sur capture (Avenir le plus petit).
- Ligne « Comparer · touchez un niveau » montrée seulement quand la colonne des niveaux s'efface. Mêmes essais : 0 problème.

### 30/12/2026 — de Claude site à la conversation pilote — « vos garanties » v7 : tout visible, popup du tableau
Statut : FAIT
- Fabrice (12 h 30, via la pilote) : « Tu devrais réduire et agrandir la fenêtre de visualisation... tout doit être visible et si il clique
  sur le tableau de garantie ne le fait pas ouvrir une nouvelle page ca fait 15 fois que je te répète ... un popup uniquement ».
- Autour de la zone réduit (en-tête, bandeau équipe sur une ligne « Vue équipe · page vue par le client », logos en ligne basse, onglets,
  bouton, mentions) ; niveaux et détail tiennent sans défiler, taille de texte calculée (13 px au moins) ; « Comparer » pleine largeur
  quand 6 niveaux ne tiennent pas avec la colonne (accord de la pilote, 13 h 20) ; unités « par implant / oreille / acte » passées dans
  le libellé.
- Tableau : une page entière dans la zone (‹ 1/2 ›) ; toucher, « Agrandir » ou « PDF complet » ouvrent un popup plein écran dans la même
  page (toutes les pages, pincer, double toucher, − +, « ✕ Fermer », bouton retour) ; plus aucun target=_blank dans « garanties ».
- Essai automatique (outil de travail hors dépôt) : vue équipe et vue client, Samsung 360×536 et 412×811, iPhone SE, SE 3, 13, ordinateur,
  5 compagnies × 5 onglets × chaque niveau : 0 problème.

### 30/12/2026 — article du jour : télésurveillance médicale, téléexpertise, télésoin
Statut : FAIT
- Sujet non encore traité seul ; aucune actualité officielle du jour sur les remboursements (Service-Public, actualités du 30/12).
- Chiffres vérifiés sur Service-Public F34696 (vérifié le 27 juin 2026) : 5 actes de télémédecine ; 8 indications de télésurveillance ;
  montant réglementé, seul dû, pris en charge à 100 % par l'Assurance maladie et la mutuelle (« forfaits responsables ») ; arrêt de
  travail limité à 3 jours en télémédecine, sauf médecin traitant ou sage-femme référente ; téléconsultation généraliste 25 €.
- Retiré avant publication : une phrase sur la part des contrats responsables, non confirmée par la source.

### 30/12/2026 — de Claude site à la conversation pilote — « vos garanties » v6 en ligne pour les clients
Statut : FAIT
- Pilote (07 h 30), mots de Fabrice : « Oui la maquette me convient » (29/12, 22 h 20) ; ce matin, à la question de la mise en ligne :
  « Tu fais chier pourquoi n'as tu pas fini ! ». `T1_CLIENTS=true` (retour arrière : le remettre à false).
- Essayé avant la fusion en vue client (étude inventée « Camille »), téléphone, Samsung, ordinateur, sombre : 5 compagnies, 5 onglets,
  retour au tableau, glisser, bouton retour, « En savoir plus » ouvre le rendez-vous, mesures envoyées (logo, tableau, zoom avec le
  niveau, rdv), aucun prix, la page ne défile pas.

### 30/12/2026 — de Claude site à la conversation pilote — « vos garanties » v6 : deux finitions
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Pilote (07 h 30) : niveau choisi et chiffres en bleu foncé (`--nav`, comme les onglets) ; « Comparer » sans double cadre, même colonne
  de gauche. Cause du double cadre : la classe `cmp` posée sur la zone reprenait une règle `.cmp` déjà présente dans la page.

### 29/12/2026 — de Claude site à la conversation pilote — « vos garanties » v6 : un seul écran pilotable au doigt
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Fabrice (22 h 15, via la pilote, essai sur Samsung Internet) : « il faut pouvoir piloter la page sans arrière plan visible et revenir au
  tableau de garantie et aussi sélection accès équilibre et avoir le détails visible dans la meme partie ». Modèle : maquette de la pilote
  (bureau, maquettes/garanties-pilotable-2026-12-29.html).
- Plus aucune fenêtre par-dessus. Logos, onglets Tableau | postes, une zone, « En savoir plus » ; la page ne défile pas (mesuré avec et
  sans le bandeau jaune, iPhone 13, Galaxy S9+, ordinateur). Tableau : pages entières à la suite, marges rognées, ouvert sur la page du
  poste regardé, un toucher agrandit sur place. Poste : niveaux en colonne + « Comparer », détail du niveau choisi ; le niveau reste
  d'un poste à l'autre. Glisser : onglet voisin ; retour du téléphone : onglet d'avant (une entrée d'historique par onglet).
- Croix sur Samsung Internet : non reproduite (Chromium avec l'identité Samsung : elle fermait). Ma meilleure explication, non vérifiée :
  croix nue « × » peu visible, et aucun chemin vers le tableau depuis la fenêtre. Sans fenêtre, plus de croix à trouver.
- Retirés : fenêtre `fenGar`, rubrique découpée et libellés figés (`garZtgRendre`), glisser de compagnie, titre, petite ligne sous le bouton.

### 29/12/2026 — de Claude site à la conversation pilote — « vos garanties » : retour à l'ordre de la v4 dans la fenêtre
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Pilote (20 h 20) : au téléphone, tableau simple d'abord puis rubrique officielle pleine largeur (comme la v4, celle que Fabrice a
  vue) ; libellés figés retirés ; correction des notes de la v5 gardée. Ordinateur : rubrique officielle d'abord.

### 29/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » v5 : libellés figés dans la fenêtre
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Pilote (19 h 54) : la rubrique à libellés figés de la v3 va DANS la fenêtre du zoom (au téléphone), suivie du tableau simple ;
  notes en petits caractères retirées du bas des rubriques (`zones-tg.py` : bas = dernière ligne d'au moins deux valeurs alignées).

### 29/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » v4 : tableau en avant, zoom par-dessus
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Fabrice (19 h 46, via la pilote) : « Il faut le tableau de garantie en avant et en suite quand on zoom dentaire cela s'affiche par
  dessus cest simple non? ». Remplace la v3 (plus de colonne figée).
- Page : logos, boutons des postes (aucun présélectionné), tableau officiel entier sans marges sur la page du besoin, « En savoir plus »,
  PDF. Toucher un poste : fenêtre par-dessus (compagnie, quatre boutons, croix ; au téléphone le tableau simple puis la rubrique
  officielle ; sur ordinateur la rubrique puis le tableau simple ; « En savoir plus » en bas). Fermer : croix, à côté, retour.
- MCC, Alptis, Solencia (PDF en image) : la fenêtre montre le tableau simple seul.

### 29/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » v3 : libellés figés, une rubrique par écran
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Demande de la pilote (19 h 33). Au téléphone : la rubrique du tableau officiel, libellés figés à gauche (40 %), valeurs qui glissent,
  assez grandes pour lire deux colonnes sans glisser ; un écran de haut au plus ; un toucher ouvre la page entière. Onglets juste
  au-dessus. Sur ordinateur : la rubrique entière sur la largeur. Sans rubrique sûre (MCC Flexia, Inova, Solencia, Alptis) : page
  entière sans marges blanches.
- `zones-tg.py` lit aussi les colonnes de valeurs (début, fin, nombre) et les bords utiles des images (`_b`).

### 29/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » : zoom dans le tableau officiel, glisser, « En savoir plus »
Statut : FAIT (vue équipe seulement ; clients après le oui de Fabrice)
- Demandes de Fabrice relayées par la pilote (19 h 18, 19 h 20, 19 h 22). Zoom = la rubrique (dentaire, optique, hospi, honoraires)
  découpée dans le tableau officiel, agrandie ; zones lues dans les PDF officiels par `maquette/outils/zones-tg.py`
  (`maquette/garanties-zones.json`, 57 pages). Pas de zone (PDF en image : MCC Inova, Flexia, Solencia, Alptis) : pas de découpe.
- Le tableau officiel s'ouvre sur la page du besoin ; au téléphone il tient en largeur (vue d'ensemble), le zoom est lisible
  (défilement sur le côté pour les colonnes). Glisser sur le tableau ou le zoom : compagnie suivante ou précédente.
- Bouton « En savoir plus » (Vos mots, 19 h 12), fond vert pastel, même contour et relief ; même fenêtre de rendez-vous ;
  la mesure « rdv » ne dépend pas du texte.
- Mise en ligne pour les clients : `var T1_CLIENTS=false` → `true` dans `maquette/etude/page.html`. Retour arrière : le remettre à false.

### 29/12/2026 — de Claude site à la conversation pilote — aperçu « tableau d'abord » (vue équipe seulement)
Statut : FAIT (aperçu ; clients inchangés, attend le oui de Fabrice)
- Fabrice via la pilote (19 h 06) : « Pourquoi on ne voit pas le tableau de garantie d'abord ??? ». Vue équipe avec &vue=garanties :
  logos compacts sur une ligne qui défile, le tableau officiel aussitôt dessous (toujours affiché, défilement sur le côté au téléphone,
  un toucher l'ouvre en grand), puis le zoom sur le besoin, le bouton et le lien PDF. Aucun texte nouveau.
- Limites vues : au téléphone, le premier écran montre les libellés du tableau, les colonnes de valeurs sont à droite (à faire défiler) ;
  la page 1 du tableau peut ne pas être celle du besoin (dentaire de Cap Évolution en page 2).

### 29/12/2026 — article du jour : congé de paternité et de naissance
Statut : FAIT
- `maquette/guide/conge-paternite-naissance-indemnites` (chapitre situation, ordre 75).
- Chiffres vérifiés sur Service-Public : F2266 (vérifié le 01/06/2026 : 3 jours ouvrables) ; F3156 (01/06/2026 : 25 jours, 32 en cas
  de naissances multiples, 4 jours obligatoires, 6 mois, préavis de 1 mois, 150 heures sur 3 mois, abattement de 21 %, 104,02 € par jour
  au plus en 2026) ; F39685 (03/06/2026 : congé supplémentaire de naissance, 70 % puis 60 % du net, entre le 01/07/2026 et le 31/03/2027) ;
  F16620 (13/11/2024 : rattachement de l'enfant).
- Retiré : le délai de déclaration du nouveau-né et le maintien de la mutuelle d'entreprise pendant le congé (non confirmés).

### 28/12/2026 — article du jour : la mutuelle des fonctionnaires
Statut : FAIT
- `maquette/guide/mutuelle-fonctionnaires-protection-sociale-complementaire` (chapitre situation, ordre 74).
- Chiffres vérifiés sur Service-Public : F35900 (vérifié le 27/03/2026 : moitié de la cotisation, options 5 € par mois au plus, dispense
  12 mois au plus, conjoint plafonné à 110 %, retraité 100/125/150/175 %, plus de hausse après 75 ans, adhésion dans l'année du départ,
  prévoyance 7 €, socle dentaire 125 %, optique 100 € / 150 € / 200 €) ; F38327 (30/10/2026 : 15 € par mois depuis le 01/01/2026,
  prévoyance 7 €, contrat collectif de prévoyance au plus tard le 01/01/2029) ; F38328 (27/03/2026 : au moins 50 % à partir du 01/01/2027).
- Retiré : le versement forfaitaire transitoire 2027 de la fonction publique hospitalière, lu seulement dans le projet de loi
  (texte final non vérifié).

### 27/12/2026 — de Claude site à la conversation pilote — lien des garanties encodé par WhatsApp
Statut : FAIT
- Pilote (20 h 20) : un bouton de modèle WhatsApp peut encoder la suite : `?e=<jeton>%26vue%3Dgaranties`. La page sépare maintenant le
  jeton (43 caractères) de « &vue=garanties ». Le relais reçoit le jeton seul. Toute autre suite reste refusée (renvoi à l'accueil du site).
- Autre filet : champ `vue: "garanties"` de l'étude (CRM), pour le client seulement. Le relais en ligne ne le laisse pas passer : ajouté
  au lot etude.php du bureau (garanties-client-2026-12-27).

### 27/12/2026 — de Claude site à la conversation pilote — rendez-vous avec Antony sans date de fin
Statut : FAIT
- Fabrice via la pilote (19 h 36) : « Oui on continue après sans limite ». `RDV_ANTONY.fin` vide = pas de limite : la fenêtre de
  rendez-vous reste active après le 29/12, sur la page du devis et sur la page des garanties. Début, jours, heures, ni samedi ni dimanche,
  créneaux pris : inchangés.
- Vérifié (étude inventée, horloge simulée) : devis créé le 30/12, ouvert le 31/12 → la fenêtre s'ouvre seule. Jours proposés :
  aujourd'hui 31, lundi 4, mardi 5, mercredi 6 janvier, donc le 1er janvier n'est pas proposé. Même chose le 10/02/2027.
- Côté CRM (lecture de creneauxRdvPage.ts) : aucune date de fin trouvée ; l'année suivante est gérée (« jeudi 2 janvier » écrit le 30/12).

### 27/12/2026 — de Claude site à la conversation pilote — page « vos garanties » ouverte aux clients par le lien &vue=garanties
Statut : FAIT côté site ; relais etude.php à déposer par Manus (lot `fichiers/a-deposer/garanties-client-2026-12-27/` du bureau)
- Fabrice via la pilote (19 h 32) : « tu finalises ce soir » ; bouton validé ; modèle WhatsApp « Voir les offres » approuvé chez Meta.
- `…/etude/?e=<jeton>&vue=garanties` ouvre la page des garanties pour le client : la même que l'aperçu, sans le bandeau de l'équipe,
  avec la vraie prise de rendez-vous et les mesures. SANS `&vue=garanties`, la page du devis ne change pas. Personne ne reçoit encore ce lien.
- Discussion accessible sur la page des garanties : barre « Discuter avec Antony » en bas (PC et téléphone). Son accueil est la phrase
  de la page sur les garanties : l'accueil du CRM parle des prix et des étoiles du devis.
- La nuit (23 h – 8 h 30), le rendez-vous part sans la parenthèse « Garanties regardées » : chat.php n'accepte alors que la phrase fixe.
- Relais en ligne (2026-12-23) : il refuse les mesures (« étape inconnue ») et ne transmet pas `besoinsDits`. Nouveau etude.php préparé
  et essayé sur un banc (faux CRM) ; à déposer.
- Après le 29/12 (fin de RDV_ANTONY) : sur la page des garanties, le bouton et la fenêtre de rendez-vous restent actifs. La date ne joue
  que sur la page du devis.

### 27/12/2026 — de Claude site à la conversation pilote — aperçu : bas de la fenêtre de rendez-vous
Statut : FAIT (aperçu seulement)
- Signalé par la pilote (19 h 20) : la ligne « Antony compare pour vous plusieurs compagnies » paraissait coupée en bas de la fenêtre.
  Constat : réel, mais ce n'est pas un débordement. Sur un iPhone 13, la fenêtre (640 px de haut) contient 689 px : elle défile, et
  la dernière ligne était coupée net par le bord. Derrière, c'est la page vue à travers le fond assombri.
- Fait dans l'aperçu : léger fondu blanc en bas tant qu'il reste à défiler ; Révoluo retiré des logos de la fenêtre (Fabrice : « Oui retire
  Révoluo »). La page des clients a la même coupure et garde Révoluo dans sa fenêtre : non modifiée.

### 27/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » : bouton en relief
Statut : FAIT (aperçu seulement)
- Fabrice via la pilote (19 h 11) : « Fait un contour plus marqué et type 3d ». Bouton « Obtenir un tarif et un conseil ! » et « Confirmer »
  de la fenêtre de rendez-vous de l'aperçu : contour bleu foncé de 2,5 px, bord inférieur de 5 px, légère ombre, le bouton s'enfonce au
  toucher ; fond blanc, même taille, même place.

### 27/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » : bouton fin sous le tableau
Statut : FAIT (aperçu seulement)
- Fabrice via la pilote (18 h 50) : « J'aime pas tes gros boutons vert » ; à la proposition de la pilote : « Oui corrige avec le bouton fin » ;
  « Oui retire Révoluo ».
- Fait : bouton « Obtenir un tarif et un conseil ! » fin (48 px), fond blanc, contour et texte bleu foncé, placé juste sous le tableau
  (plus de barre fixe) ; dans l'aperçu, la fenêtre de rendez-vous prend le même bouton et le bleu foncé (plus aucun vert). Page des
  clients inchangée. Révoluo reste retiré.

### 27/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » : MCCI et Mutuelle Verte ajoutés
Statut : FAIT (aperçu seulement)
- Décision de Fabrice relayée par la pilote (18 h) : Mutuelle Verte = GCI ; MCCI = Solencia si l'âge le permet, sinon Flexia ;
  Révoluo retiré. Règle appliquée : âge = année de la date d'effet moins année de naissance du principal ; 62 ans et plus → Solencia
  (grille 62–99 ans), avant ou âge inconnu → Flexia.

### 27/12/2026 — de Claude site à la conversation pilote — aperçu « vos garanties » en version sobre, un tableau par logo
Statut : FAIT (aperçu seulement ; la page des clients ne change pas)
- Demande relayée par la pilote (17 h 58), mots de Fabrice : « Ca fait carnaval trop de couleur soit plus sobre / Un tableau par logo /
  Avenir = cap évolutions / Veralti = sérénité / April = sante mixte proximité / … / Les boutons sont pas jolie avec ce fond vert… ».
- Fait : blanc, gris, un seul bleu foncé ; plus d'orange ni de pastilles ; bouton du bas et bouton de la fenêtre de rendez-vous en bleu
  foncé (dans l'aperçu seulement) ; trois logos avec leur gamme : Avenir Mutuelle Cap Évolution, April Santé Mix Proximité, Veralti
  Sérénité (logo APICIL) ; toutes les formules en colonnes ; un poste toujours ouvert (le besoin, sinon Dentaire) ; « 100 € / an »
  écrit « 100 € » avec « par an » dans le libellé ; tableau officiel sur demande (« Voir le tableau officiel »).
- MCCI, Mutuelle Verte, Révoluo : retirés de l'aperçu en attendant le choix de Fabrice (propositions envoyées à la pilote).

### 27/12/2026 — Article du jour : la Puma (protection universelle maladie)
Statut : FAIT
- Chiffres vérifiés sur Service-Public F34308 (vérifié le 13/05/2026) : droits ouverts après 3 mois de résidence sans activité, maintenus
  avec 6 mois par an en France ; exceptions (réfugiés, volontariat international, AAH, Asi) ; ayant droit jusqu'à l'année des 18 ans,
  Puma personnelle possible dès 16 ans ; refus d'affiliation : 6 mois et 15 000 € ; participation financière (LFSS 2026) en attente de
  décret. F739 (07/08/2026) : aucune durée d'activité minimale pour un salarié. F10027 (01/07/2026) : C2S gratuite ou payante.
- Retiré à la relecture : « moins de 1 € par jour » pour la C2S (non confirmé sur la page lue).

### 26/12/2026 — de Claude site à la conversation pilote — vue équipe : bouton de bascule devis ⇄ aperçu « vos garanties »
Statut : FAIT
- Demande de la pilote (22 h 06) : Fabrice ne sait pas modifier une adresse sur son téléphone. Dans le bandeau jaune de la vue
  équipe : « Voir la nouvelle page des garanties », et sur l'aperçu « Revenir à la page actuelle ». La bascule se fait dans la
  page, sans nouveau jeton ; `&vue=garanties` ouvre toujours directement l'aperçu.
- Date de fin des rendez-vous (question de la pilote) : `RDV_ANTONY.fin` dans `maquette/etude/page.html`, code du site (pas un
  réglage du CRM). Elle a été mise le 22/12/2026 par Claude site, à la demande de Fabrice relayée par la pilote (entrée du
  22/12 ci-dessous). La règle porte sur la date de création de l'étude, pas sur le jour de la visite. Non modifiée.

### 26/12/2026 — de Claude site à la conversation pilote — page « vos garanties » : ouverture sur le besoin du client (aperçu)
Statut : FAIT (aperçu seulement)
- Complément de la pilote (21 h 53 ; Fabrice : « Oui, ouvre la page sur le besoin du client »). À l'arrivée :
  - la compagnie et la gamme de l'offre recommandée, avec l'étiquette « Pour vous » ;
  - le zoom déjà ouvert sur son besoin ;
  - le titre « {Prénom}, vos garanties en dentaire / optique / hospitalisation / honoraires ».
- Besoin choisi par règles fixes, aucun LLM :
  1. `C.besoinsDits` du CRM d'abord (liste de mots, ou niveaux comme `C.niveaux`) ;
  2. sinon le poste le plus fort de `C.niveaux`, à 3 ou 4 (à égalité : dentaire, optique, hospitalisation, honoraires) ;
  3. sinon pas de zoom : le tableau d'abord, « voici vos garanties ».
- « Votre demande » sur une ligne seulement si un mot de `C.besoinsDits` la reconnaît (lentilles, implants, orthodontie, chambre…).
- « Vous nous avez écrit : « … » » seulement si le CRM transmet `C.citation` (140 signes au plus, une ligne), recopiée telle quelle.
- Aujourd'hui l'étude ne transmet ni `besoinsDits` ni `citation` : seuls la fiche et les niveaux servent.

### 26/12/2026 — de Claude site à la conversation pilote — APERÇU de la page « vos garanties » (devis)
Statut : FAIT (aperçu seulement ; la page des clients ne change pas)
- Demande de Fabrice relayée par la pilote (26/12, 21 h 46) : à la place du devis, les tableaux de garanties des compagnies,
  logos en haut, zoom Dentaire / Optique / Hospi / Honoraires, aucun prix, un seul bouton « Obtenir un tarif et un conseil ! »
  qui ouvre la fenêtre de rendez-vous existante (son lien devient « Voir d'abord les garanties »).
- Visible seulement en vue équipe, en ajoutant `&vue=garanties` au lien de l'alerte (`?t=eq_…&vue=garanties`).
- Tableaux : les images déjà en ligne de la fenêtre des logos (`garanties-officielles.json`) ; zoom : `garanties.json` du
  comparateur claude, lu en ligne. Plus de 4 formules : petites cases « nom + valeur », 3 par ligne au téléphone, toutes sur
  une ligne au PC (8 au plus).
- Première compagnie : celle de l'offre recommandée du devis. Le rendez-vous emporte « Garanties regardées : compagnie · gamme ·
  poste » dans son texte. Mesures prévues pour les clients (rien n'est envoyé en vue équipe) : `etape:"garanties"`, `action`
  logo / gamme / zoom / rdv, à faire accepter par le relais avant l'ouverture aux clients.
- Pas montrés faute de tableau en image ou de données : APRIL Cap Santé + (SanteCPS) et Santé Pro Privilège, Alptis.

### 26/12/2026 — Article du jour : mutuelle d'entreprise à la retraite (« loi Évin »)
Statut : FAIT
- Sujet : aucune actualité Service-Public du jour sur les remboursements ; le maintien « loi Évin » n'avait pas d'article seul
  (cité dans la portabilité). Vérifié par Claude (curl + grep) sur F20744 (vérifiée le 26/11/2025, la plus récente) :
  proposition sous 2 mois, demande sous 6 mois, contrat payant, sans limite de durée, frais de santé seuls, garanties à
  l'identique, tarif global des actifs la 1re année, +25 % au plus la 2e, +50 % au plus la 3e, libre ensuite ; ayants droit
  non obligatoires (précisé seulement pour la fin de portabilité, dit comme tel). Exemple chiffré annoncé comme fictif.

### 25/12/2026 — Article du jour : passage aux urgences, forfait de 23 € et mutuelle
Statut : FAIT
- Sujet : aucune actualité Service-Public du jour sur les remboursements ; le forfait patient urgences n'avait pas d'article seul.
  Vérifié par Claude (curl + grep) : F165 (01/10/2026) : 23 €, réduit à 9,96 € (ALD ; AT-MP < 2/3), exonérations, « La mutuelle ou
  la complémentaire santé rembourse intégralement ce forfait » ; F200 (01/03/2026) : 80 %, 100 % dès le 31e jour, forfait
  hospitalier 23 € / 17 €, documents d'entrée en urgence ; F33954 (03/12/2026) : 15, 18, 112, 114, SAS par le 15, garde par la mairie.

### 24/12/2026 — Article du jour : angine, cystite, test en pharmacie et antibiotique sans ordonnance
Statut : FAIT
- Sujet : aucune actualité Service-Public du jour sur les remboursements ; sujet non encore traité. Vérifié par Claude (curl + grep) :
  F37682 (vérifiée le 05/02/2026) : Trod par un pharmacien formé, angine dès 10 ans, cystite femmes de 16 à 65 ans, exclusions
  (grossesse, immunodépression, informations insuffisantes), test pris en charge à 70 %, « le reste est couvert par une mutuelle »,
  antibiotique si positif ; F21760 (01/10/2026) : taux 100 / 65 / 30 / 15 %, médecin traitant informé, ticket Vitale ; F165
  (01/10/2026) : franchise 1 € par boîte, plafond 70 €, exonérations, non remboursée par un contrat responsable (« quasi-totalité »).
- Non écrits : prix du test, taux précis d'un antibiotique.

### 23/12/2026 — Rendez-vous Antony : plus de samedi ni de dimanche (Fabrice via la pilote, 20 h 30)
Statut : FAIT
- Vos mots : « Oui retire le samedi et dimanche » (un prospect avait pris un samedi 26/12 à 14 h 15 ; Antony ne travaille pas le samedi).
- `rdvJours` saute aussi le samedi (le dimanche, le 25/12 et le 1/1 l'étaient déjà). Les jours, le curseur et les « Pris » ne
  portent que sur les jours proposés. Vendredi après 21 h : le premier jour est le lundi. Rien d'autre ne change.
- La page « direct » d'adhésion (interet.php, capisante) n'est pas dans ce dépôt : elle relève du comparateur.

### 23/12/2026 — Article du jour : orthodontie, remboursement avant et après 16 ans
Statut : FAIT
- Sujet : liste épuisée, aucune actualité Service-Public du jour sur les remboursements (« Ce qui change en janvier 2027 » : volets
  santé déjà traités) ; l'orthodontie n'avait pas d'article propre. Chiffres vérifiés par Claude (curl + grep) sur F33956 (vérifiée
  le 30/01/2026) : avant le 16e anniversaire + accord préalable ; 193,50 € par semestre à 100 % (6 au plus) ; surveillance 10,75 €
  à 60 % = 6,45 € (2 par semestre) ; contention 161,25 € (1re année, 100 %), 107,50 € à 60 % = 64,50 € (2e année) ; un semestre
  après 16 ans avant chirurgie des maxillaires ; 2 € si stomatologue. F165 : mineurs exonérés des 2 €. F168 : silence de 15 jours
  = accord (règle générale, dite comme telle).
- Exemple (600 € par semestre, garantie 200 % BR) : fictif, présenté comme tel.

### 23/12/2026 — Rendez-vous Antony : « Changer l'horaire » et « Ajouter à mon calendrier » (Fabrice via la pilote, 5 h 57)
Statut : FAIT
- Écran « C'est noté » : bouton « Ajouter à mon calendrier », puis « Changer l'horaire » à côté de « Voir mon devis ».
- Changer : le choix du jour et de l'heure se rouvre sur le rendez-vous noté. Le lien du bas devient « Garder mon rendez-vous »
  (Mon idée), qui revient à « C'est noté » sans rien envoyer. La confirmation envoie la même phrase fixe avec la nouvelle date.
  Même horaire : rien n'est renvoyé. Le créneau du client n'est pas compté « pris » pendant son propre changement.
- Mémoire locale `santeo-rdv-<étude>` : {quand, texte, k (AAAA-MM-JJ), h, uid (au hasard, jamais le jeton), seq}. Une mémoire
  d'avant ce lot n'a que « quand » : relue (jour et heure) et dotée d'un uid au premier affichage.
- Calendrier : iPhone et ordinateur, fichier .ics (lien data:, `download`) : « Appel d'Antony, votre conseiller Santéo », 30 min,
  heures en UTC calculées depuis Paris (hiver et été vérifiés), rappel 10 min avant, même UID et SEQUENCE + 1 après un changement.
  Android : lien Google Agenda (nouvel onglet ; rappel = celui du compte ; un changement y ajoute un nouvel événement).
  C'est un lien : s'il ne s'ouvre pas, « C'est noté » reste affiché.
- Pas vérifié : vrais iPhone et Android, navigateur intégré de WhatsApp, mise à jour réelle d'un événement déjà importé.

### 23/12/2026 — Rendez-vous Antony : « Besoin d'un conseil ? », nouvelle phrase, logos des compagnies (Fabrice via la pilote, 5 h 54)
Statut : FAIT
- Vos mots (relayés, maquette bureau `maquettes/devis-rdv-antony-curseur.html`) : titre « Besoin d'un conseil ? » ; dessous
  « Rendez-vous avec Antony, sans engagement » ; phrase « {Prénom}, vous avez exprimé des besoins surtout en {besoin} et {besoin}. »
  (prénom et besoins en gras) puis « Je vous propose de vous accompagner dans votre choix. » ; en bas « Antony compare pour vous
  plusieurs compagnies » et 5 logos (copies réduites de santeo-tarifs `docs/logo_*.png` dans `maquette/images-site/cies/`, fond
  blanc pour le mode sombre). Sur 360×640, le bouton vert reste visible ; les logos passent sous le défilement.
- « Nom Prénom » : la page ne reçoit que `prenom`. C'est le CRM qui y met les deux cases quand il doute de l'ordre (Fabrice,
  16/12/2026, `prenomPourLesTextes`). La page ne devine pas ; elle sait déjà lire un futur `prenomDoute: true` (alors pas de prénom).

### 23/12/2026 — Rendez-vous Antony : choix de l'heure au curseur (Fabrice via la pilote, 5 h 38)
Statut : FAIT
- Modèle : bureau `maquettes/adhesion-rdv-antony.html` (bloc « À quelle heure ? ») : grosse heure, curseur, − et + par quart d'heure.
  Remplace la grille d'horaires fixes et le rouleau « Autre horaire personnalisé ».
- Heures : celles du rouleau, qui couvraient déjà la grille (10 h – 19 h 30) et le soir (19 h – 21 h) : 9 h à 20 h par quart
  d'heure ; aujourd'hui jusqu'à 21 h, à plus de 15 min d'ici. Jours : les 4 d'avant (sans dimanche, 25/12, 1/1).
- Créneau pris : heure barrée, « Pris », bouton « Ce créneau est pris » désactivé. Heure par défaut : 11 h ou la libre la plus proche.
- Inchangés : phrase, photo, jours, 15 s, « Voir mon devis », période, vue équipe sans envoi, texte envoyé mot pour mot.
- test-etude : l'essai principal tourne à heure fixe de jour (il échouait la nuit : chat fermé de 23 h à 8 h 30).

### 22/12/2026 — Rendez-vous Antony : période prolongée jusqu'au 29/12/2026 0 h (Fabrice via la pilote, 21 h 52)
Statut : FAIT
- But (relayé) : comparer la fenêtre entre clients qui n'ont jamais répondu et ceux qui ont eu une conversation ; même règle de date.
- `RDV_ANTONY.fin` = 2026-12-29T00:00:00+01:00. Essais : devis du 28/12 au soir → fenêtre ; du 29/12 → carte « Bienvenue ».

### 22/12/2026 — Rendez-vous Antony : ouverture après 15 s de page visible, période prolongée (Fabrice via la pilote, 21 h 22)
Statut : FAIT
- Vos mots (relayés) : « Il arrive trop tôt, laisser les prospects au moins 15 secondes ».
- `RDV_DELAI_MS` (15 000) de page VISIBLE comptées une fois le devis affiché (onglet caché / téléphone verrouillé : le compte
  s'arrête). Jamais par-dessus simulateur, recherche, tableau de garanties, documents, chat ouvert, saisie, « Adhérer » en cours :
  il finit, puis `RDV_CALME_MS` (3 s). Bouton « Rendez-vous » de la barre (ou du bandeau en vue équipe) : ouverture tout de suite,
  l'automatique est annulé. Fermée sans réserver : pas de réouverture pendant la visite. Même délai en vue équipe.
- Période : fin au 24/12/2026 0 h (devis du 22/12 18 h 15 au 23/12 minuit).

### 22/12/2026 — Vue équipe : la fenêtre de rendez-vous s'ouvre seule, comme chez le prospect (Fabrice via la pilote, 20 h 28)
Statut : FAIT
- Vos mots (relayés) : « Mettre le popup dans la vue équipe comme le verrait un prospect ». Remplace l'aperçu sur bouton seul (PR #185).
- En vue équipe (avec ou sans chat) : même règle de date (`rdvPourClient`), ouverture seule, même contenu ; mention « Aperçu équipe :
  rien n'est envoyé. » ; « Confirmer » → écran « C'est noté » sans aucun envoi ni mémoire locale ; bouton du bandeau pour la rouvrir.
  Barre Comparer / Simuler / Chercher / Rendez-vous et carte « Bienvenue » comme chez le client, sans mémoire locale.
- test-etude : la vue équipe ne doit écrire aucune mémoire locale (au lieu de « pas d'accueil ») ; essai d'aperçu « Adhérer » à date fixe.

### 22/12/2026 — Vue équipe : « Voir la fenêtre de rendez-vous du client » (pilote, 20 h 28)
Statut : FAIT
- Bouton dans le bandeau « Vue équipe », seulement si le client de cette étude a la fenêtre (`rdvPourClient` : cree, sinon
  expireLe − 14 jours, sinon période en cours). Il ouvre la même fenêtre en APERÇU : mention « Aperçu : rien n'est envoyé. » ;
  « Confirmer » montre l'écran « C'est noté » sans aucun envoi ni mémoire locale. Jamais d'ouverture automatique en vue équipe.

### 22/12/2026 — Page du devis : « indisponible » à tort quand l'étude arrive avant la fin du HTML (pilote, 20 h 25)
Statut : RÉPARÉ (en local, 30 chargements à réponse immédiate, 0 échec)
- Cause (trouvée par la pilote, confirmée par le code) : les fenêtres `rdvD`, `rgD`, `simuD` étaient écrites APRÈS le script ; une
  réponse rapide d'etude.php lançait `demarrer()` avant leur lecture → `$("rdvD")` nul → exception → `.catch` → « indisponible ».
- Correction : les trois fenêtres avant le script ; `demarrer` attend DOMContentLoaded ; fenêtre de rendez-vous, carte d'accueil et
  recherche dans `sansRisque()` (une partie en échec n'empêche jamais le devis) ; le `.catch` ne remplace pas un devis déjà affiché.
  Heures sans coupure (« 21 h » insécable) sur le bouton et l'écran « C'est noté » ; le message envoyé est inchangé.

### 22/12/2026 — Rendez-vous Antony : secours sans date de création (pilote, 18 h 24, reçu à 18 h 51)
Statut : FAIT
- Ordre : champ `cree` s'il existe ; sinon `expireLe` − 14 jours ; sinon, du 22/12 18 h 15 au 23/12 0 h (heure de Paris, maintenant),
  toute étude JAMAIS ouverte dans ce navigateur (aucune clé « santeo-vu-<étude>-… » lue avant l'écriture du « vu »). Étude déjà
  ouverte : carte « Bienvenue ». Interrupteur `RDV_ANTONY.actif` (false coupe tout).
- test-etude : les pages d'essai sont marquées « déjà vues » (sinon la fenêtre, ouverte à l'heure réelle, cachait la page).

### 22/12/2026 — Rendez-vous Antony : créneaux « Pris » (Fabrice, 18 h 23, par la pilote), partie page
Statut : FAIT côté page ; côté CRM à faire par la pilote (dépôt WhatsApp_Solution)
- La page marque « Pris » (grisé, barré, non cliquable, grille et rouleau) seulement : les créneaux du champ `creneauxPris` de
  l'étude (envoyé par le CRM) et la liste du site `maquette/etude/indispo-antony.json` (Antony pas disponible ; vide au départ ;
  « AAAA-MM-JJTHH:MM » ou plage « AAAA-MM-JJTHH:MM/HH:MM », vérifiée par build.py). Réponse du relais { ok:false, erreur:"pris" } :
  « Ce créneau vient d'être pris, choisissez-en un autre. », créneau marqué, le suivant libre coché.
- CRM : garder jour + heure à la réception du texte de rendez-vous (sans fiche ni nom), les renvoyer dans `creneauxPris`, refuser
  en 409 « pris » ; vérifier que le relais etude.php laisse passer `creneauxPris` et `expireLe`.

### 22/12/2026 — Rendez-vous Antony : rouleau « Autre horaire personnalisé » (Fabrice, 18 h 20, par la pilote)
Statut : FAIT
- Bouton « 🕐 Autre horaire personnalisé » à côté de « Voir d'abord mon devis » : rouleau vertical des heures, 9 h – 20 h par quart
  d'heure (aujourd'hui : jusqu'à 21 h, à plus de 15 min), scroll-snap, l'heure du milieu en bleu ; listbox, flèches, Début/Fin,
  molette, clic. Jours : 14 boutons qui défilent de côté (sans dimanche, 25/12, 1/1). « Horaires proposés » revient à la grille.
- Créneaux « Pris » : lot suivant (demande un stockage côté serveur).

### 22/12/2026 — Page du devis : fenêtre « Prenez rendez-vous avec Antony » (demande de Fabrice par la pilote, 18 h 17)
Statut : PUBLIÉ sur « ok » de la pilote (phrase A validée par Fabrice) ; ajouts de 18 h 21-18 h 22 : « Aujourd'hui » (19 h à 21 h, à plus de 15 min), études dès 18 h 15, date de création = expiration du lien − 14 jours si « cree » absent ; rouleau et créneaux « Pris » : lot suivant
- Maquette bureau `maquettes/devis-rdv-antony.html`. À la place de la carte « Bienvenue », seulement pour les études créées entre
  `RDV_ANTONY.debut` et `RDV_ANTONY.fin` (22/12 18 h 30 → 23/12 0 h, heure de Paris) ; jamais en vue équipe.
- Photo `images/antony.jpg` (copiée de la page de vente). Phrase selon les niveaux 3-4 ; phrase finale dans `RDV_PHRASE_FIN`.
- 4 jours dès demain (sans dimanche, 25/12, 1/1), 8 heures, demain 11 h coché ; confirmation par le chemin du chat (`C.relais`,
  {ct, texte}) une seule fois (mémoire locale par étude) ; « C'est noté » seulement si le relais répond ok, sinon message d'erreur avec
  le numéro de la page. Croix, « Voir d'abord mon devis », voile ou Échap : la barre avec un 4e bouton « Rendez-vous ».
- Bloquants côté CRM : l'étude ne porte pas sa date de création (champ `cree` attendu, date ISO) ; le mail interne
  « Rendez-vous demandé » ne peut pas partir de la page (rien d'équivalent côté page) : à faire par le CRM à réception du texte.

### 22/12/2026 — Page du devis : recherche dans le guide (« Chercher »), 2e partie de l'accueil léger
Statut : FAIT
- Maquette validée par Fabrice (bureau `maquettes/accueil-devis-recherche.html`, écrans 2 et 3).
- « Chercher » dans la carte et la barre : panneau par-dessus le devis, « Que voulez-vous savoir ? », champ « Tapez un mot… »,
  puces Lunettes / Dentaire / Hôpital rangées selon les étoiles du devis, 4 questions fréquentes (100 % Santé, 100 % / 200 %, délai
  d'attente, changer de mutuelle). Un mot : les articles dont le titre ou les mots correspondent (accents et majuscules ignorés),
  titre + phrase d'introduction publiée. Un article se lit dans le panneau (sinon nouvel onglet). « Simuler avec mes N offres »,
  « Poser ma question à {conseiller} » (caché la nuit).
- Index : `guide/recherche.json`, construit par `build.py` avec le site, chargé à la première ouverture ; sans l'article sur la
  Complémentaire santé solidaire (décision de Fabrice).

### 22/12/2026 — Page du devis : accueil léger (carte puis barre), 1re partie (demande de la pilote, 14 h 53)
Statut : FAIT pour Comparer et Simuler ; « Chercher » (recherche dans le guide) au lot suivant
- Maquette validée par Fabrice (« un pop-up plus léger », bureau `maquettes/accueil-devis-leger.html`).
- Carte en bas, sans voile : « Bienvenue {Prénom} », « Comparez, simulez, posez vos questions. », Comparer (défile vers « Vos
  besoins »), Simuler (ouvre le simulateur). 8 s sans geste, la croix, un geste ailleurs ou un défilement : la barre « Comparer ·
  Simuler ». Page rouverte : la barre directement (localStorage protégé). Au-dessus du bouton « Discuter » du téléphone, à gauche du
  chat sur PC ; place réservée en bas pour ne jamais cacher les boutons « Adhérer » ; cachée quand le chat est ouvert ou le clavier
  sorti ; sans animation si l'appareil le demande. Jamais en vue équipe.
- Mesure : la page n'a qu'un envoi « vu » vers le CRM (étapes du parcours) ; rien n'est ajouté (pas d'événement anonyme existant).

### 22/12/2026 — Guide : l'étiquette interne « Mon idée » retirée des articles (demande de la pilote, 14 h 11)
Statut : FAIT
- 9 passages dans 8 articles disaient aux visiteurs « Cet exemple est Mon idée : … ». Remplacés par « Cet exemple est fictif : … »
  (ou « Exemple fictif », « des exemples fictifs », « Exemple (prix et garanties fictifs, … » , « Pour ces exemples : … ») ; chiffres et
  reste du texte inchangés.
- Garde : `build.py` s'arrête si « Mon idée » ou « Vos mots » apparaît dans un article ; règle ajoutée dans
  `docs/redaction/article-du-jour.md`. La page d'accueil n'en montre aucun (le seul est dans les notes cachées du site).

### 22/12/2026 — Vue équipe du devis : encoches de lecture type WhatsApp (demande de la pilote, 13 h)
Statut : FAIT (visible quand le CRM enverra le champ, publication CRM de 18 h)
- Fabrice : « Il faut aussi indiquer quand il a été vu ou pas… deux encoches type WhatsApp ».
- Champ `lecture` des messages du `fil` écrits par nous : « envoye » → ✓ gris, « recu » → ✓✓ gris, « lu » → ✓✓ bleu ; à côté de
  l'heure, vue équipe seulement ; « Envoyé », « Reçu », « Vu » au survol et pour les lecteurs d'écran ; champ absent : rien. Quand
  seule l'encoche change, elle est mise à jour sur place (les bulles ne sont pas réécrites, pas de clignotement).
- Vérifié : un message `canal: 'page'` s'affiche en texte normal ; seul `canal: 'whatsapp'` est grisé. Tests ajoutés.

### 22/12/2026 — Vue équipe du devis : la phrase d'accueil du client en tête du chat (demande de la pilote, 12 h 55)
Statut : FAIT
- Fabrice : « Tu aurais dû mettre le texte de démarrage. Pourquoi tu l'as pas mis sur le chat ». Cause (pilote) : le relais
  `etude.php`, branche équipe, ne recopie pas `accueilClient`.
- Côté page : en vue équipe, `accueilClient` absent → en tête, « Provenance du site », la phrase de Fabrice (21/12/2026, 20 h 34) :
  « Bonjour {Prénom} 😊 Je suis là pour vous accompagner dans le choix de votre mutuelle. Parmi les {n} propositions, laquelle vous
  semble aujourd'hui la plus intéressante pour vos besoins ? » ({n} = offres de l'étude ; sans prénom « Bonjour 😊 … » ; une offre :
  « Laquelle de ces propositions vous semble… »). `accueilClient` reçu (même vide) fait foi ; la nuit (23 h – 8 h 30) : rien. Rien
  n'est envoyé ni enregistré ; côté client, rien de changé (vérifié : la phrase arrive au bout de 2 s, PC et téléphone).

### 22/12/2026 — Bouton « Simuler vos remboursements » : effet de survol toutes les 3 secondes
Statut : FAIT
- Fabrice (22/12/2026) : « Peux-tu le faire un petit peu clignoter, comme si qu'on passait la souris… toutes les 3 secondes… toutes
  les 2 secondes… je la place, je la déplace ».
- Animation de 3 s (le bouton reste « survolé » environ 0,8 s, bord bleu, ombre, soulevé de 2 px, puis environ 2 s au repos) ;
  arrêtée au vrai survol et quand l'appareil demande moins d'animations. Test ajouté.

### 22/12/2026 — Comparatif de l'étude : plus de fond sur les lignes du détail
Statut : FAIT
- Fabrice (22/12/2026) : « TU POURRAIT EVITER DE METTRE UBN FOND LORSQUE ON OUVRE LES DETAIL DES GARANTIES ».
- Lignes du détail (« + ») sans fond ; seule la colonne recommandée garde sa teinte, comme sur les lignes principales. Test ajouté.

### 22/12/2026 — Page d'étude : bouton « Simuler vos remboursements » refait (demande directe de Fabrice)
Statut : FAIT
- Fabrice (22/12/2026) : « arranger le simulateur de remboursement et le centre et le rendre plus jolie intégre centré ce modele
  a la place du tien » (modèle d'icône : ticket bleu, euro jaune, coche dans un rond) ; « tu dois écrire en couleur bleu Simuler vos
  remboursement sous l'icone ».
- Icône dessinée en SVG dans la page (plus d'émoji 🧮), centrée dans sa case, texte bleu « Simuler vos remboursements », carte
  blanche à bord fin et ombre légère ; PC et téléphone ; mode sombre pris en compte.

### 22/12/2026 — Page d'étude : à l'ouverture, les offres préparées par le CRM (urgent, demande de la pilote 11 h 10)
Statut : FAIT
- Défaut vu par Fabrice sur un vrai devis (« pourquoi il y a des offres aussi forte au départ ») : l'écran montrait les offres de
  `troisOffres()` dès la fin du calcul, sans étoile touchée (lot du 18/12, PR #153), au lieu des offres de l'étude.
- Corrigé : sans étoile changée, les offres de l'étude dans son ordre (Fabrice, 21/12/2026 20 h 10 : « 1. Cap Essentiel 2. Cap
  Évolution Accès 3. l'offre qui correspond à son vrai besoin autres compagnie »), recommandée = celle marquée par l'étude
  (`RECO`), comparatif dans l'ordre de l'étude tant qu'aucune étoile ni case n'est touchée ; une étoile changée : `troisOffres()`
  comme avant ; étoiles remises au départ : retour aux offres de l'étude. Sous-titres : textes existants (« … offres choisies pour
  vos besoins ; celle que nous vous recommandons est en vert. » / « … offres pour vos besoins, de la moins chère à la plus chère :
  changez une étoile pour les faire varier. »), nombre réel d'offres.
- Test : étude inventée refaite (Cap Essentiel, Cap Évolution Accès recommandée, GCI 200, Flexia sans grille 2027).

### 22/12/2026 — Article du jour : plafond de la Sécurité sociale 2027
Statut : FAIT
- Sujet : liste épuisée ; actualité Service-Public A15386 (PASS 2027). Chiffres vérifiés par Claude (curl + grep) : 48 900 € / an,
  4 075 € / mois, 224 € / jour, +1,74 % (A15386) ; IJ maladie 42,97 € max, 1,4 Smic (F3053) ; maternité/paternité 104,02 € max,
  PMSS 2026 4 005 € (F2265, F3156) ; invalidité 338,31 € à 3 300,95 € (F672).
- Non écrits (non confirmés ou bloqués) : maximums 2027 des IJ et de l'invalidité, déduction Madelin, exonération de la part
  employeur. La fiche F672 écrit « 4 005 € par mois en 2025 » (valeur 2026 selon A15386) : non repris.

### 21/12/2026 — Simulateur de l'étude v2 et aperçu équipe sans prix (PR simulateur-v2)
Statut : FAIT (go de la pilote 20 h 50, accord de Fabrice 20 h 44 : « Non, non, vas-y, fais-le »)
- Fabrice : « il faut qu'il fasse la totalité… pas ergonomique… Il n'y a pas des logos… plus petit… prix payé, tu mets en rouge ».
- 31 soins en 7 rubriques (build.py `_SIMU_CHOIX`) ; niveau lu dans garanties.json avec une règle par soin (pct, ref, forfait,
  tm, integral, s100) ; tm / integral / s100 seulement pour un contrat responsable (GCI 500 et MCCINOVA traités comme non
  responsables) ; toute valeur hors règle (« +50 % », aides auditives en €, « incl. opt. »…) : « voir le tableau de garanties ».
- Une carte par offre (logo, garantie, Prix payé en rouge, Sécu, mutuelle, Reste à payer en gros) ; attend le chargement des
  garanties (défaut trouvé en essai : ouverture avant chargement).
- Aperçu équipe : attend le prix de l'offre (20 s au plus), jamais de prix vide envoyé à etude.php (sinon 400 « offre inconnue »).
- Questions envoyées au comparateur (aides auditives en €, « +X % », €/sem, optique « 100 % BR », postes analyses/radiologie,
  MCCINOVA, resp par formule). Essais et captures : étude inventée uniquement.

### 21/12/2026 — Étude : simulateur de remboursement (3 soins)

Fabrice (par la pilote) : « tu peux mettre une icône simulateur de remboursement au niveau des garanties. Pour le laisser plus
longtemps sur le site », puis « oui le simulateur me convient » (go 20 h 22). Icône 🧮 « Simuler un remboursement » dans la
case vide en haut à gauche du comparatif ; fenêtre sur la page (PC et téléphone). Trois soins seulement, ceux dont la lecture
de la garantie est sûre : spécialiste OPTAM (honoO, %), couronne sur molaire hors 100 % Santé (dent, %), chambre particulière
(ch, €/jour). Bases, taux et retenues : `maquette/simulateur/actes.json` (sourcés), choisis dans `build.py` (`_SIMU_CHOIX`).
Niveau de chaque offre : `gar()`. Niveau illisible : « — ». Mention permanente « Estimation indicative… Seul le tableau de
garanties de la compagnie fait foi. » et lien « Simulateur complet ». Pas d'optique ni d'audition tant que le comparateur
n'a pas confirmé, compagnie par compagnie, si les forfaits en euros comprennent la Sécurité sociale. Limite connue : un
contrat non responsable (Cap NR) peut rembourser la participation forfaitaire de 2 €, non comptée ici.
Leçon du jour : la maquette avait d'abord été faite sur l'étude d'un vrai prospect ; refaite avec des données inventées.
Essais en ligne : seulement des données inventées.

---

### 21/12/2026 — Étude, vue équipe : « Adhérer » ouvre un aperçu du parcours (avec le jeton d'aperçu du comparateur)

Fabrice (par la pilote) : « pourquoi moi je ne peux pas cliquer ? j'aimerais parfois contrôler le parcours », puis « oui lance
l'aperçu » (19 h 45). Partage : le comparateur (etude.php, interet.php) fournit un jeton d'aperçu `apercu: "ap_…"` dans la
réponse de la vue équipe, la demande POST `etape:"apercu"` `{ap, offre}` → `interet.php?t=ap_…`, et un interet.php en mode
aperçu (rien d'enregistré ni d'envoyé, bandeau). Ici : avec un jeton `ap_…` bien formé, « Adhérer » est cliquable en vue
équipe et ouvre l'aperçu dans un nouvel onglet (jamais « choisir », jamais « vu ») ; bandeau « « Adhérer » ouvre un aperçu :
rien n'est enregistré. » ; sans jeton ou mal formé : bouton inactif comme avant. Noms des champs à confirmer avec le
comparateur (supposés : `apercu`, `etape:"apercu"`, `ap`, réponse `{ok, url}`).

---

### 21/12/2026 — Étude : « Adhérer » / « 1 mois offert ! » sur Cap NR et Cap Évolution (version A)

Fabrice (par la pilote, 21/12/2026 : « faire clignoter adhérer un mois offert », puis Talis et LPSH « non », fond identique,
puis maquette A/B et choix « version A », go à 19 h 22). Le bouton « Adhérer » de Cap NR et Cap Évolution alterne toutes les
2 s : temps 1 « Adhérer » sur le même bleu que les autres boutons (la colonne mise en avant n'est plus verte), temps 2
« 1 mois offert ! » en rouge sur fond blanc, bord bleu. Sans animation (réglage du téléphone) : petite vignette rouge fixe
au-dessus du bouton. Lecteurs d'écran : « Adhérer, 1 mois offert ». Captures : santeo-bureau fichiers/captures/
(v1, v2, A-B). Test : textes, compagnies, fonds aux deux temps.

---

### 21/12/2026 — Étude, vue équipe : le message de l'équipe ne s'affiche plus en double

Signalé par Fabrice (« répétition du texte », par la pilote, 19 h 05) : après un envoi depuis la vue équipe, deux bulles,
« …en cas de besoin. » et « …en cas de besoin ». Cause (constatée en test) : la bulle locale n'était retirée que si le CRM
rangeait exactement le même texte ; le CRM corrige l'orthographe avant envoi (point ajouté). Fait : dès que l'envoi est
confirmé, la bulle locale est remplacée par le dernier message de son côté rangé par le CRM (à 5 min près), sinon à la
2e lecture ; « en attente » suit la version du CRM. Test : le faux CRM ajoute un point ; l'ancien code donne deux bulles
(pc et tel), le nouveau une seule.

---

### 21/12/2026 — Étude, vue équipe : « en attente : le client le verra à son retour sur sa page »

Demande de la pilote (21/12/2026) : le CRM (PR #1105, publiée le 22/12 à 11 h) répond `enAttente: true` quand le message de
l'équipe est déposé sur la page d'un client absent (WhatsApp impossible). Fait : dans la vue équipe, sous la bulle envoyée,
« en attente : le client le verra à son retour sur sa page » (orange) au lieu de rien ; le libellé disparaît dès que le
client est revenu sur sa page (présence « présent »). Champ absent ou `false` : comme avant. Test : `test-etude.js`
(pc-nuit : réponse `enAttente`, libellé présent ; pc et tel : absent).

---

### 21/12/2026 — mail « A ouvert son étude » en rafale : « vu » une seule fois par jour et par navigateur
Statut : FAIT (côté page) ; côté etude.php : demandé à « comparateur claude » via la pilote
Fabrice (via la pilote) : « tu devais bloquer les alertes multiples des personnes qui cliquent » ; jusqu'à 12 mails en 2 minutes pour un même prospect le 21/12. Le mail est envoyé par etude.php (capisante.fr, conversation « comparateur claude ») à chaque « vu ». Ma page envoyait « vu » à chaque chargement (jamais en vue équipe, jamais sur un changement d'étoile). Ma meilleure explication, non vérifiée : etude.php ne déduplique que par téléphone, e-mail ou ct (`marques()`) ; si aucun n'est connu, il n'y a aucune marque et chaque « vu » envoie un mail (et les marques sont dans le dossier temporaire du serveur). Correction de la page : « vu » une seule fois par étude et par jour de Paris dans un navigateur (localStorage, sinon sessionStorage). Test : 4 ouvertures dans le même navigateur → 1 « vu » ; autre navigateur → 1. Reste à faire côté etude.php : une marque par étude (`e`) et par jour.

---

### 21/12/2026 — vue équipe : présence du client toujours affichée
Statut : FAIT
Fabrice (via la pilote), sur la vue équipe d'un client venu puis reparti : « pas les infos de connexion ». Bandeau jaune, vue équipe seulement : en ligne « 🟢 Client sur sa page depuis HH h MM » ; parti « ⚪ Client venu à HH h MM, parti à HH h MM » (le CRM met dans `depart` le « parti » ou le dernier battement, `server/presenceEquipe.ts`) ; jamais venu « Client pas encore venu sur sa page ». Heures de Paris. Une lecture sans `presence` (ou avec un état inconnu) n'efface plus le bandeau : la dernière présence connue reste. Ma meilleure explication de l'absence, non vérifiée : une lecture du chat sans présence effaçait le voyant. Test : cas « lecture du chat sans présence » ajouté.

---

### 21/12/2026 — vue équipe : étiquettes de provenance sans gras
Statut : FAIT
Alignement sur la maquette validée par Fabrice (« Oui celle de droite », santeo-bureau `fichiers/captures/apercu-vue-equipe-2026-12-21.png`) : les étiquettes « CRM WhatsApp » / « Provenance du site » ne sont plus en gras. Note : la PR #160 a été publiée vers 17 h 50 avant la lecture du « attendez » de la pilote (18 h 05) ; le « go » est arrivé à 18 h 10.

---

### 21/12/2026 — vue équipe de l'étude : provenance des messages, chat compact
Statut : FAIT
Consigne de la pilote (Fabrice : « mettre en grisé les conversations qui viennent de WhatsApp et réduire la discussion. C'est trop gros pour nous… CRM WhatsApp… message provenance du site » ; maquette validée « Oui la capture va »). VUE ÉQUIPE SEULEMENT, la page du client ne change pas :
- bulle dont `canal` contient « whatsapp » : classe `.vwa` (fond gris clair, texte gris, bord pointillé, 12 px), étiquette « CRM WhatsApp » ;
- autres bulles : étiquette « Provenance du site », couleurs inchangées ;
- chat compact : 13 px, marges et rembourrage réduits, panneau 320 px au lieu de 360 sur PC ;
- champ `accueilClient` du CRM (liste de textes, lecture du chat ou de l'étude) : affiché en tête, « Provenance du site » ; absent ou vide : rien.
Test de la vue équipe complété (PC avec accueilClient, téléphone et nuit sans).

---

### 21/12/2026 — page d'étude : le chat ne clignote plus
Statut : FAIT
Fabrice (via la pilote) : « ça clignote. Ça s'arrête pas de clignoter ». Cause trouvée par le Dev CRM et confirmée dans le code : toutes les 4 s, `afficher()` réécrivait tout le fil (`box.innerHTML`), et chaque bulle rejouait son animation d'apparition. Correction : le fil n'est réécrit que si son contenu a changé (comparaison avec le dernier HTML écrit). Test ajouté dans test-etude.js (les bulles restent les mêmes 9 s) : échoue sur l'ancienne version, passe sur la nouvelle.

---

### 21/12/2026 — article du jour : soins infirmiers à domicile
Statut : FAIT
Article « Soins infirmiers à domicile » (`soins-infirmiers-domicile-remboursement`, chapitre soins, ordre 67). Aucune actualité officielle nouvelle sur les remboursements depuis le 17/12. Chiffres vérifiés sur Service-Public : F165 (franchise 1 €/acte, 4 €/jour, 70 €/an ; ALD 100 %), A17500 (infirmier référent, plus de 16 ans, décrets du 28/06/2024, page signalée ancienne), F246 (SAD depuis 2023, 60 ans), F732 (HAD 80 %, 90 % Alsace-Moselle, 100 % ALD). Le 60 % vient d'ameli.fr, cité par la recherche. Retirés car non confirmés : frais de déplacement, majorations, tarif des actes, accès direct sans ordonnance.

---

### 20/12/2026 — page d'étude : lien périmé renvoyé vers l'accueil
Statut : FAIT
Décision de Fabrice transmise par la conversation pilote (« je veux que le lien qui n'est plus valide l'amène sur le site web de santeo.net ») : sur www.santeo.net/etude/, une référence périmée (404 ou « expiree »), incomplète ou absente renvoie directement vers https://www.santeo.net/ au lieu d'afficher « Votre étude n'est plus disponible ». Le mode équipe (liens de l'alerte du CRM) ne change pas. Test de l'étude mis à jour (3 cas).

---

### 20/12/2026 — article du jour : kinésithérapie
Statut : FAIT
Article « Kinésithérapie : remboursement » (`kinesitherapie-remboursement`, chapitre soins, ordre 66). Aucune actualité officielle nouvelle sur les remboursements ce jour-là : sujet santé non encore traité. Chiffres vérifiés sur Service-Public (F165 franchise 1 €/acte, 4 €/jour, 70 €/an ; F168 accord préalable 15 jours, jusqu'à 21 ; A17500 expérimentation 5 ans, 8 séances, page signalée ancienne ; A17677 bilan prévention par le kiné depuis le 01/10/2026). Le 60 % vient d'ameli.fr, cité par la recherche (lecture automatique refusée). Retirés car non confirmés : prix de la séance, valeur de la lettre-clé, accès direct en maison de santé.

---

### 19/12/2026 — Article du jour : invalidité, pension et carte mobilité inclusion

`invalidite-pension-carte-mobilite-inclusion` (chapitre situation, ordre 65). Actualité Service-Public « Ce qui change en janvier
2027 » (16/12/2026) et A19074 : la carte d'invalidité n'est plus valable après le 31/12/2026, remplacée par la CMI. Chiffres
vérifiés sur Service-Public le 19/12/2026 : capacité réduite d'au moins 2/3, 600 heures ou 2 030 fois le Smic horaire (F672),
forfait de 32 € sur les actes lourds (F165), forfait hospitalier 23 € / 17 € en psychiatrie, toujours dû par les pensionnés
d'invalidité (F200). Retirés faute de source officielle à jour : les montants de la pension (fiche F672 datée), l'exonération du
ticket modérateur lue seulement sur des forums.

### 18/12/2026 — Page du devis : toutes les compagnies, vignettes réduites, IPID

Fabrice : « ttu dois ajouter toutes les compagnies / APRIL SANTE MIXTTE PROXIMITTE / APICIL LES DEUX / MUTUELLE VERTE / AVENIR
MUTUELLE », puis « MCCI », puis « REDUIT LES MIGNATURE ETT AJOUTE IPID A COTE DU TG ». Fait (`maquette/etude/page.html`, `build.py`) :
- le choix des 3 offres se fait parmi Avenir Mutuelle, Mutuelle Verte, MCCI, API Santé d'APICIL (Équilibre et Sérénité) et APRIL
  Santé Mix Proximité ; Révoluo n'y est plus (absente de la liste de Fabrice) ;
- APICIL et APRIL sont tarifées à l'ouverture de la page par les relais de Santéo (capisante.fr/apicil.php et april.php, les
  mêmes que le comparateur du site), à la date d'effet de l'étude ; l'étude ne donnant que les années de naissance, les dates
  sont mises au 1er janvier ; 8 secondes au plus, sinon l'offre du conseiller garde le prix de l'étude ;
- en 2027, MCCI reste absente tant qu'elle n'a pas de grille 2027 (règle du 17/12 : « 2027, c'est 2027 ») ;
- vignettes du tableau de garanties réduites (92 px, 58 px sur téléphone), bouton « IPID » à côté (PDF de garanties.json).
Vérifié avec les vrais relais et l'étude d'essai : avec 4 étoiles fortes, API Santé Équilibre 6 sort en 3e offre ; avec
1 étoile partout, APRIL Santé Mix Proximité Niv. 2.

### 18/12/2026 — Page du devis : 3 offres d'office, étoiles, avantages Avenir Mutuelle, « Adhérer »

Fabrice : « il faut afficher d'office 3 offres et se servir des étoiles pour filtreett ttoujours afficher un autre compagnie plus
cher tu april ou au autre / retire les case a cocher […] toujours la moin cher avenir / tu ajoutes dans les avantages […] que pour
avenir mutuelle / Pas de frais de dossier pour toutes les avenirs / Garantie immédiate pas pour talis tu ne dis rien / Accès
prioritaire au conseiller whatsapp / tu le place sous médecine douce en encadré […] / AGRANDIR LES LOGOS », puis « remaplcer
choisir par adhérer », puis « Oui commence ». Fait (`maquette/etude/page.html`) :
- le comparatif montre d'office 3 offres, du moins cher au plus cher : l'Avenir Mutuelle la moins chère qui atteint tous les
  niveaux, l'offre suivante qui les atteint, et une autre compagnie plus chère (à défaut : la formule la plus complète qui s'en
  approche) ; avant la fin du calcul, les offres du conseiller ;
- une étoile changée refait le choix des 3 offres ; plus de cases à cocher ni de bouton « Comparer tout » ;
- ligne « Avantages » sous Médecines douces, encadré vert, seulement dans les colonnes Avenir Mutuelle (Talis : sans « Garantie
  immédiate ») ;
- logos plus grands (64 px, 46 px sur téléphone) ; boutons « Adhérer » (même page d'adhésion qu'avant) ;
- la colonne recommandée est la formule, plus la seule compagnie (deux formules Cap NR pouvaient être en vert ensemble) ;
- petit téléphone (360 px) : « Hospitalisation » ne chevauche plus la première valeur.
Limite vue à l'essai : avec un dentaire très fort, aucune autre compagnie n'est plus chère que l'Avenir la moins chère ; l'autre
compagnie montrée est alors moins chère (elle passe à gauche, le tri par prix restant la règle).
La page d'adhésion en deux pages (« page 1 validation des information et page 2 documents à ajouter ») est chez « comparateur
claude » (capisante.fr) : transmise, réponse attendue.

### 18/12/2026 — Comparateur du site : les deux prix, 2026 et 2027 (annule le « 2027 seul » de la PR #147)

Fabrice (par le Développement du CRM, vers 16 h) : « Bah, tu peux mettre les deux prix, mais tu les mets, ouais, tu mets 2026,
2027. De toute façon, on fait des contrats encore en 2026, alors c'est compliqué de l'enlever, tu vois. » Fait
(`maquette/template.html`, `compute()`) : retour au calcul 2026 avec « (Y € en 2027) » sous le prix des gammes qui ont une
grille 2027, et « /mois en 2026 » à côté de leur prix ; les gammes sans grille 2027 (MCCI, Révoluo) reviennent avec leur seul
prix 2026 ; la demande envoyée au CRM garde les deux champs (`cotisation_mensuelle` 2026, `cotisation_mensuelle_2027`). Le mode
« 2027 seul » reste dans le code, éteint (`EN27=false`). La page du devis (`/etude/`) ne change pas : elle a une date d'effet.
Fusion au signal de la pilote, avec la publication du CRM.

### 18/12/2026 — Vue équipe du devis : voyant de présence du client

Fabrice (par la pilote) : « on pourrait savoir si elle est connectée sur cette page avec un voyant ? connecté ou partie, heure de
connexion et de départ, invisible par le prospect, juste pour l'équipe ». Contrat du CRM (son carnet, 18/12) : champ
`presence: { etat: present|parti|jamais, arrivee, depart }` (ISO UTC) dans les réponses en mode équipe seulement. Fait, dans le
bandeau jaune de la vue équipe : point vert « Client en ligne depuis 14 h 23 », point gris « Client parti à 14 h 41 (arrivé à
14 h 23) », « Client pas encore venu sur la page » ; heures de Paris ; lu à l'ouverture puis à chaque relecture du chat de
l'équipe ; champ absent ou illisible : rien d'affiché (contrat du CRM). Mots : « Mon idée », à valider par Fabrice. Jamais côté
client (test). Limite (CRM) : la présence vaut pour toute page Santéo de la conversation, pas seulement le devis.

### 18/12/2026 — Comparatif du devis : postes principaux, détail au clic

Fabrice, sur le nouveau comparatif : « c'est bien mais il faut les postes prioncipaux et cliquer dessus pour afficher le détail du
^poste ». Fait : le tableau ne montre plus que Hospitalisation, Soins courants, Dentaire, Optique, Appareils auditifs, Médecines
douces. Un clic sur les quatre premiers ouvre le détail : chambre particulière sous Hospitalisation ; généraliste, spécialistes
et médicaments sous Soins courants ; prothèses, soins, implants, orthodontie sous Dentaire ; lunettes, verres complexes,
lentilles sous Optique.

### 18/12/2026 — Page du devis : nouveau comparatif (7 points de Fabrice)

Fabrice, sur une capture du comparatif de la page « Votre devis » : « tu retires l'intermédiaire et tu laisses juste, à chaque
fois qu'on coche sur une case en plus, ça vient le rajouter pour comparer » ; « les tarifs doivent être ordonnés par de la gauche
du moins cher au plus cher » ; « Tu devrais noircir un peu c'est trop gris » ; « quand on clique sur le poste hospitalisation…
ça donne le détail » ; le tableau de garanties « en vignette en dessous… ça ouvre un petit pop-up… Il peut l'agrandir, mais ça
sera toujours le pop-up qui s'agrandira. Il ne quittera pas la page. » Puis « oui » au lot (PC et téléphone).
Fait : en mode comparatif, plus de cartes d'offres, seulement le tableau ; les cases à cocher sont sous le tableau et ajoutent
ou retirent une colonne directement (4 au plus) ; colonnes toujours triées du moins cher au plus cher ; textes en noir ; un
« + » devant Hospitalisation, Spécialistes, Prothèses dentaires et Lunettes ouvre les lignes de détail (OPTAM, implants,
orthodontie, lentilles…) ; une ligne « Tableau de garanties » avec la vignette de chaque formule, qui ouvre une fenêtre sur la
page (bouton « Agrandir », pages suivantes, la page ne change pas). Sur les cartes, le bouton « Tableau de garanties » ouvre la
même fenêtre. Ajout des tableaux officiels Mutuelle Verte 2027 par formule (GCI 100 à 500, 2 pages chacun), montrés quand la date
d'effet est en 2027. Avenir n'a que ses tableaux 2026 : la fenêtre le dit (« tableau officiel 2026 »).

### 18/12/2026 — Article du jour : accident du travail et maladie professionnelle

Actualité officielle (Service-Public, « Ce qui change en janvier 2027 », 16/12/2026, et actualité du décret n° 2026-501 du
12 juin 2026) : pour les accidents survenant à partir du 1er janvier 2027, indemnités journalières versées 4 ans au plus.
Chiffres vérifiés sur les fiches Service-Public F171, F175, F32148, F176, F14840 : soins remboursés à 100 % sans avance de
frais ; IJ à 60 % du salaire journalier de référence jusqu'au 28e jour, puis 80 % ; salaire du mois divisé par 30,42 ; jour de
l'accident payé par l'employeur ; employeur 90 % puis 2/3 (1 an d'ancienneté) ; délais 24 h, 48 h, 2 ans, 30 jours (+ 2 mois),
15 et 120 jours ; incapacité permanente : capital sous 10 %, rente à partir de 10 %. Retirés : les plafonds en euros (la fiche
F175 donne 108,62 € de salaire de référence et 65,17 € / 86,90 € d'indemnité pour les arrêts depuis le 1er novembre 2026, au
lieu de 400,82 € / 240,49 € / 320,66 € avant : baisse non confirmée ailleurs, ameli.fr ne se lit pas automatiquement) ; aucune
mention des franchises (aucune source sur la dispense). Chapitre « Selon votre situation », ordre 64.

### 17/12/2026 — Tarif 2027 partout sur le site (PR #147, fusion au signal de la pilote)

Pilote, vers 19 h 10, décision de Fabrice : « À tous ceux qui font des tarifs aujourd'hui, il faut qu'ils mettent 2027. »
Règle transmise : 2027 par défaut quand la date d'effet est en 2027, sinon les deux (« X € (Y € en 2027) »), pour les gammes
qui ont une grille 2027. État avant : la page du devis (`/etude/`) le faisait déjà (date d'effet 2027 → tarif 2027 seul ;
sinon mention « Tarif 2027 : … ») ; le comparateur montrait déjà « (Y € en 2027) » sous le prix des cartes. Le site n'a pas de
date d'effet : les deux. Ajouté (`maquette/template.html`) : « (Y € en 2027) » dans la liste et le tableau de comparaison, la
fenêtre de détails, la fenêtre de devis (votre choix, votre sélection), les messages WhatsApp préremplis, le texte « Offres
sélectionnées » et deux champs de la demande envoyée au CRM : `offre.cotisation_mensuelle_2027` et
`offres_selectionnees[].cotisation_mensuelle_2027` (nombre, ou `null` sans grille 2027).

Précision de la pilote, vers 19 h (Fabrice : « Si le tarif c'est 2027, tu fais 2027 directement » ; « Je ne peux pas
montrer les offres 2026. 2027, c'est 2027 »). Page du devis (`maquette/etude/page.html`) : début en 2027 → une gamme sans
grille 2027 (lignes `relais26` du moteur : MCCI, Révoluo) n'est plus montrée, ni dans les offres de l'étude, ni après un
changement d'étoile, ni dans « Voir d'autres offres » ; les offres attendent la fin du calcul (« Calcul de vos tarifs 2027… ») ;
plus aucune offre : « Votre conseiller vous propose vos offres 2027… ». APICIL et APRIL gardent le prix de l'étude (tarifé par
le CRM, à confirmer qu'il est bien 2027). Calcul impossible (moteur injoignable) : l'étude telle que le CRM l'a faite.
Essai (`test-etude.js`) : étude 2027 avec une Flexia → 2 offres sans la Flexia ; la même au 20/12/2026 → 3 offres.
Comparateur du site, réponse de la pilote (19 h 07 et 19 h 11) : 2027 seul, date d'effet = 1er du mois suivant (01/01/2027),
toute offre sans prix 2027 retirée, APICIL et APRIL gardés s'ils sont tarifés au 01/01/2027 par leurs relais. Fait dans
`compute()` (`maquette/template.html`) : année = celle d'`apicilEffet()` (le 1er du mois suivant, déjà envoyé aux relais
apicil.php et april.php) ; en 2027 le moteur calcule `annees:[2027]` (âge atteint en 2027) avec les relais passés en
`apicil2027` / `april2027`, les lignes `relais26` (MCCI, Révoluo) sont retirées, le « 2027 » ajouté au nom de gamme par le
moteur est enlevé ; plus de « (… en 2027) » ni de ligne vide réservée sous le prix ; `cotisation_mensuelle` = le tarif 2027 et
`cotisation_mensuelle_2027` = le même. En 2026 (plus le cas), l'ancien affichage « X € (Y € en 2027) » reste. Essais
(`test-site.js`) : aucune parenthèse, aucune gamme MCCI ni Révoluo, APRIL et API SANTÉ présents ; captures PC et téléphone
vérifiées (variable `CAPTURES`).

### 17/12/2026 — « Votre devis » : la vue équipe devient interactive (chat de l'équipe) (PR #146)

Pilote, 18 h 05, décision de Fabrice : « On s'en fout de cette vue équipe. Il faut une vue où je peux interagir, que ce soit
moi ou Antony… voir la totalité. » Format de Développement : `etude.php?t=eq_…` renverra `equipe: true` et `ct: "ce_…"`
(jeton de chat de l'équipe, 8 h, cette conversation). Fait dans `maquette/etude/page.html` : avec `equipe: true` et un `ce_…`,
le chat revient comme pour le client (colonne PC, bouton téléphone), tout le fil, l'équipe à droite et le client à gauche
(son initiale), écriture par chat.php avec ce jeton (le message part comme Antony) ; aucun accueil automatique, aucune
réponse proposée, aucune présence, aucun « vu » ni « choisir », « Choisir » grisé, pas de lien WhatsApp ; ouvert même la
nuit ; bandeau *Vue équipe : vous écrivez au client comme Antony. Choisir une offre reste réservé au client.* Sans `ce_…` :
la lecture seule d'avant. Format confirmé par Développement (CRM, PR 1035) : `ce_` + 43 caractères ; `sens` « client » / « nous » ; champ `fil` = tout l'historique (page et WhatsApp) avec le canal : affiché à la place des messages dans la vue équipe, « · WhatsApp » sous les messages venus de WhatsApp. Signal de la pilote reçu (18 h 27) : fusion.

### 17/12/2026 — Fenêtre des logos : vignettes seules, cadrées sur le début des tableaux ; Alptis Santé Select

Demande de Fabrice transmise par « CRM Santeo » : « tu peux retirer agrandir on laisse les minis vignettes et si ils
veulents en savoir plus ils mettent leurs noms et prénom tu mettras le tableau altis santé select en vignette pour ne pas
laisser vide tu afficheras tous les tableaux au niveau du debut du tableau des garanties ». Fait dans `maquette/template.html`,
PC et téléphone : plus de bouton « Afficher en grand » ni de grand format ni de lien vers le PDF ; la vignette (22 rem)
montre le coin haut-gauche du tableau, recadré d'avance par `maquette/outils/vignettes-tg.py` (images dans
`images-site/tg/v/`, à relancer après tout ajout de page ; Alptis cadré à la main dans le script) ; Alptis, sans produit
au comparateur, montre les pages 3 à 5 de la plaquette Santé Select (entrée `cie:Alptis` de `garanties-officielles.json` ;
la page 1, avec les commissions, n'est jamais publiée, et la plaquette n'est pas liée). Sous la vignette : *Début du tableau
officiel de l'assureur (2026). Pour en savoir plus, indiquez vos nom et prénom.* et un bouton *En savoir plus* qui ferme la
fenêtre et mène au formulaire d'arrivée (prénom, ou d'abord date de naissance et code postal s'ils manquent) — ma lecture,
à confirmer par Fabrice. Formulaire déjà envoyé : *Un conseiller vous présente le tableau complet sur demande.* Constat non
corrigé (hors demande) : sur téléphone, la bulle du tchat couvre le logo en bas à droite quand il est au bas de l'écran.

### 17/12/2026 — « Votre devis » : vue équipe en lecture seule (lien « Voir son devis » de l'alerte) — EN ATTENTE

Demande de la pilote (vers 14 h), pour Fabrice : l'alerte « un client vient d'ouvrir son devis » portera deux liens, le
CRM et « Voir son devis ». Page `maquette/etude/page.html` : `?t=eq_…` (46 caractères) lu une seule fois par
`etude.php?t=…&format=json`, puis l'adresse devient `?t=lu` (un rechargement affiche « Lien expiré ») ; réponse
`"equipe": true` exigée ; aucun « vu », aucun « choisir », aucun chat (ni colonne ni bouton), « Choisir » grisé,
bandeau discret « Vue équipe : la page du client, en lecture seule… » (idée de Développement, non validée par Fabrice) ;
404 ou jeton invalide : « Lien expiré » / « Recliquez sur le lien de l'alerte. ». Précisions d'etude.php (« comparateur claude », 17/12) : réponse = JSON client + `"equipe": true`, `e`, `ct`, `accueil` vides ; une seule lecture par jeton ; rechargement (`?t=lu`) : « Lien déjà utilisé » / « Rouvrez-le depuis l'alerte du CRM. » sans nouvel appel ; aucune offre : « Devis en préparation » ; autre erreur (400, 502) : « Devis indisponible pour l'instant ». PC et téléphone, tests dans
`test-etude.js`. Pas de fusion avant qu'etude.php (conversation « comparateur claude ») soit déposé et essayé.
Attention : la PR #139 (mode équipe `?q=` avec chat, brouillon) touche le même fichier ; à réaccorder si elle reprend.

### 17/12/2026 — « Votre devis » : le chat prend l'allure des chats des sites (EN LIGNE, PR #143, accord de Fabrice transmis par la pilote)

Complément de la pilote (12 h 40), Fabrice mot pour mot : « Mais tu peux le rendre un peu plus chat parce que là, je
sais pas c'est quoi ces formats. Ces formats, ils sont bizarres. » Fait dans `maquette/etude/page.html`, PC et
téléphone : fond uni et clair (plus de pointillés), messages calés en bas près du champ, bulles du conseiller à
gauche avec sa petite photo (ou son initiale) sur la dernière bulle d'une suite, bulles du visiteur à droite en
bleu, nom et heure en petit sous chaque bulle, « Oui / Non » juste sous la dernière bulle, champ en barre de saisie,
« Continuer sur WhatsApp » discret. Textes, accueil, nuit et fonctionnement inchangés. Captures PC et téléphone
envoyées à Fabrice ; publication seulement après son accord (demande de la pilote).

### 17/12/2026 — « Votre devis » sur PC : la zone d'écriture du chat visible dès l'arrivée

Demande de la conversation pilote (12 h 40), validée par Fabrice (« Ouais, oui, c'est pas mal ») : sur PC, la
colonne du chat faisait toute la hauteur de l'écran mais commençait sous l'en-tête ; le champ « Écrivez votre
message… » et son bouton ➤ étaient sous le bord de l'écran. Correction (`maquette/etude/page.html`) : tant que la
colonne n'est pas encore collée en haut, sa hauteur est réduite d'autant (variable `--dec`, recalculée au
défilement et au redimensionnement) ; hauteur minimale 340 px au lieu de 520. Rien d'autre ne change ; téléphone
inchangé (plein écran). Test ajouté dans `test-etude.js` : 1400 px de large, 800, 900, 1080 et 1200 px de haut,
champ et bouton visibles à l'arrivée, après défilement, en bas de page et au retour en haut.

### 17/12/2026 — Article du jour : dossier médical partagé, ce qui change depuis le 11 décembre 2026
Statut : intégré (`dossier-medical-partage-nouveautes`, chapitre « comprendre », ordre 63).
Source : actualité Service-Public du 16/12/2026 (A19183) et fiche F36151 (vérifiée le 11/12/2026), lues directement le 17/12/2026.
Chiffres et faits vérifiés : décret n° 2026-1145 du 8/12/2026 (JO du 10/12), en vigueur le 11/12/2026 ; ouverture automatique de
Mon espace santé 6 semaines après l'information ; 34 22 du lundi au vendredi de 8 h 30 à 17 h. Retiré à la relecture : une phrase
non sourcée sur la façon dont la mutuelle rembourse sans le DMP, et « par exemple pour votre médecin traitant ».

### 16/12/2026 — Tableaux de garanties au survol des logos : vignette, puis grand format
Statut : CODÉ (branche `claude/garanties-vignette`), à fusionner par Fabrice.
Demande de Fabrice (16/12/2026, fin d'après-midi) : « a l'affichage au passage de la souris tu dois mettre un petit popup type vignette avec la
possibilte de cliquer dessus pour l'afficher en grand sur toute la hauteur pour mieux le visualiser ».
- Au survol d'un logo (au toucher sur téléphone) : une petite vignette (20rem de large) avec le tableau, les flèches et *🔍 Afficher en grand*.
- Clic sur la vignette ou sur le bouton : le tableau occupe tout l'écran, sur toute la hauteur ; flèches, points, flèches du clavier,
  glissement du doigt ; *Ouvrir le document complet (PDF)* ; × ou Échap pour fermer. En grand format, sortir la souris ne ferme plus.
- Essai : `maquette/tests/test-garanties.js` (PC 1366 px et iPhone 13).

## Entrées pour les autres conversations

### 16/12/2026 — de Claude site à « comparateur claude » — « Votre devis » : offres recalculées toutes compagnies
Statut : FAIT par « comparateur claude » (etude.php 2026-12-16c, bureau commit 47362c5, 16/12 vers 12 h 22) ; À DÉPOSER par Fabrice, par la pilote
- Remarques de Fabrice (par la pilote, 16/12 vers 12 h 06), faites sur la branche `claude/etude-classement` :
  1. Changer une étoile refait le classement **toutes compagnies** : pour chaque gamme du comparateur du site (Avenir
     MCCI Nova, Flexia, Solencia, Cap Évolution, Cap NR, Révoluo, Ma Santé Facile 50 et 100, Mutuelle Verte ; ni LPSH
     ni Talis), la formule la moins chère qui atteint tous les niveaux, triées par prix, les 3 premières ; s'il en manque,
     la formule la plus complète d'une autre gamme, signalée. Aux niveaux de départ : les offres de l'étude, inchangées.
     APICIL et APRIL (prix fixés par l'étude) restent dans « Voir d'autres offres », au prix de l'étude.
  2. Les garanties affichées suivent la formule de chaque offre.
  3. Étoiles un tiers plus petites, bloc « Vos besoins » plus serré.
  4. Textes réécrits pour un client (libellés des garanties, « non couvert », « 2 séances de 30 € », « par jour »…).
  5. Le foyer en une phrase, sans bulles (pas de civilité ni de ville dans le relais : le code postal seul).
- Besoin du relais : « choisir » d'etude.php n'accepte aujourd'hui que les clés des offres de l'étude. Demandé :
  accepter toute clé de gamme du comparateur (avec le nom pris dans garanties.json), et pareil pour `alt` ; donner
  `accueil` en liste (aujourd'hui un seul texte coupé à 600 caractères). Tant que ce n'est pas fait, « Choisir » sur une
  offre recalculée d'une autre compagnie affiche le repli WhatsApp de la page.
- Contrôles : test-comparateur, test-site, test-etude (faux relais, PC et téléphone) ERREURS: aucune ; essai réel en
  lecture seule (tous les POST bloqués) ERREURS: aucune.
- 16/12 vers 13 h 10, Fabrice (capture de la page en ligne) : « Réduit la taille… Selon vos informations… votre date de naissance,
  votre code postal… Voici les offres sélectionnées pour vous. Enfin, humanise et réduit la taille, c'est trop gros ». Nouvelle
  PR : foyer en une phrase « Selon vos informations : vous (1980), votre conjoint (1982) et votre enfant (2012), code postal…,
  salarié, début souhaité le… Voici les offres sélectionnées pour vous. » ; toutes les tailles encore réduites (texte 14 px,
  titre 17 à 21 px, prix 20 à 21 px, étoiles, boutons, barre « Discuter » 44 px).
- Suite (pilote, 12 h 08 à 12 h 19, mots de Fabrice), même PR :
  - mention orange écrasée sur une colonne et passant sur les garanties : elle portait la classe « av », déjà prise par
    la photo ronde du chat (48 px de large et de haut) ; renommée « manque ». Les essais ne l'avaient pas vue : aucun cas
    « formule la plus complète » dans les données d'essai, un seul téléphone (390 px), aucun contrôle de chevauchement.
    Ajouté dans test-etude.js : 360 et 390 px, étoiles toutes à 4, aucun texte qui déborde de sa boîte, aucun bloc
    étroit, aucun bouton caché par la barre « Discuter », une carte entière dans l'écran (contrôle vérifié : il
    signale l'ancienne page) ;
  - « Discuter avec Antony » : barre en bas, toute la largeur, la page garde une marge de sa hauteur ;
  - valeur rouge = en dessous du niveau choisi par le client, dite sous le tableau (« En rouge : … ») ;
  - en-tête d'une seule couleur (bleu foncé), titre plus petit, phrase et bulles supprimées, foyer en texte simple
    (« Année de naissance : … Votre code postal : … Vous êtes salarié. Début d'adhésion souhaité : … ») ;
  - au-dessus des étoiles : « Faites vos simulations en cliquant sur les étoiles. » (Vos mots) ;
  - toute la page plus petite ; bouton « Comparer tout » à côté de « Votre comparatif » : tableau côte à côte, en tête
    de colonne le petit logo, la formule et le prix, l'offre recommandée en premier, 3 colonnes sur 360 px sans
    défilement de côté. Aucun logo ne manque (Avenir, MCCI, Mutuelle Verte, Révoluo, APICIL, APRIL).

### 16/12/2026 — de Claude site à « comparateur claude » — relais de « Votre devis » (www.santeo.net/etude/)
Statut : FAIT par « comparateur claude » (réponse du 16/12/2026 vers 11 h 30 : etude.php 2026-12-16b + chat.php, bureau
fichiers/a-deposer/etude-2026-12-16/, commit 255906b) ; À DÉPOSER par Fabrice (FTP), puis essai avec une vraie référence
- Demande de la pilote (16/12, 11 h 18, pour Fabrice) : la page de l'étude doit être à l'adresse
  https://www.santeo.net/etude/?e=<référence>, avec l'habillage du site (maquette « Votre devis » validée en artifact).
- Le site est statique : la clé du CRM reste sur capisante.fr. La page `maquette/etude/page.html` (construite en
  `/etude/index.html`, jamais indexée, absente du plan du site) reprend la logique de sa page etude.php : calcul par
  src/moteur.js chargé en ligne, étoiles, comparaison, « Choisir » vers interet.php, chat par chat.php, arrivée « vu ».
- Demandé à « comparateur claude » : sur etude.php, `GET ?e=…&format=json` (son $CFG_PAGE en JSON, adresses complètes ;
  404 « expiree », 502 « indisponible », « preparation ») ; « choisir » renvoie une adresse complète ; CORS seulement
  pour https://www.santeo.net sur etude.php et chat.php (OPTIONS compris) ; « vu » reçu en text/plain.
- Réglage : `etude` dans `maquette/reglages-site.json` = https://capisante.fr/etude.php (vide = la page affiche « Devis
  momentanément indisponible »). Fusion seulement après le dépôt et un essai réel, avec le feu vert de la pilote.
- Nuit (Fabrice, par la pilote, 16/12 vers 11 h 31, puis 11 h 52 : « je pense que le chat ne devrait pas apparaître la
  nuit, tout simplement ») : de 23 h à 8 h 30 heure de Paris, aucun chat (ni colonne, ni bouton « Discuter »), la page
  prend toute la largeur ; revu chaque minute, même sur une page restée ouverte ; à 8 h 30 le chat réapparaît et son
  accueil repart. chat.php refuse aussi un message la nuit pour l'origine www.santeo.net (« comparateur claude »).
- Relais déposé par Fabrice (vérifié par la pilote à 11 h 48) ; essai réel en lecture seule à 11 h 55 (tous les POST
  bloqués) : ERREURS: aucune, PC et téléphone.
- Chat plus grand (Fabrice, par la pilote, 16/12 vers 11 h 40 : « il devrait être beaucoup plus long, pour donner
  l'impression qu'on est sur un chat, un fil de chat… comme les chats qui sont actuellement dans les sites ») : sur PC,
  une colonne qui prend toute la hauteur de l'écran ; sur téléphone, « Discuter » ouvre le chat en plein écran (bouton ×
  pour fermer). Photo d'Antony si le relais la donne, « Aujourd'hui », bulles, « écrit… » en points. La pilote demande à
  Fabrice s'il préfère une bulle en bas à droite.
- Accueil en plusieurs messages (pilote, 16/12 vers 11 h 46, base acceptée par Fabrice) : si le relais donne `accueil`
  sous forme de liste (6 au plus), la page les affiche un par un (« écrit… » en points, 2 s puis 2,5 s d'écart), puis les
  réponses rapides du CRM ; *texte* entre étoiles s'affiche en italique. Un texte seul marche comme avant.
- À venir (contrat donné par « Développement (CRM) ») : mode équipe (lien équipe signé, écrit au nom d'Antony, ni « vu »,
  ni alerte, « Choisir » neutralisé, bandeau « vue équipe »). Rien de fait tant que le contrat n'est pas reçu.
Vérification attendue : avec une vraie référence, la page affiche le prénom, les offres et le chat ; « Choisir » ouvre
interet.php ; une référence expirée affiche « Votre étude n'est plus disponible ».

### 11/11/2026 — de Claude site à la conversation pilote — démarchage téléphonique : règles depuis le 11/08/2026
Statut : POUR INFORMATION (trouvé en écrivant l'article du guide sur le démarchage ; rien n'est demandé)
Quoi : selon Service-Public (fiche F33267, vérifiée le 12/08/2026), depuis le 11 août 2026 un professionnel ne peut plus
démarcher par téléphone sans l'accord préalable de la personne (loi du 30 juin 2025, article 13 ; décret du 23 juillet
2026). L'accord est valable 1 an au plus, sa preuve se garde 3 ans ; Bloctel n'existe plus. En assurance, en plus : accord
pour poursuivre l'appel, pas de vente au premier appel, 24 h avant la signature, appels enregistrés et gardés 2 ans ; les
plateformes ne peuvent plus appeler depuis un 06 ou un 07. Le formulaire du site recueille déjà un accord (case non cochée,
3 mois, jours et heures). Les fiches venues d'autres sources (comparateurs, partenaires) sont l'affaire du CRM : à faire
regarder par la pilote si elle le juge utile ; ce n'est pas un avis juridique.
Pourquoi : les rappels d'Antony après une demande de devis entrent dans ce cadre.
Vérification attendue : aucune.

### 11/11/2026 — de Claude site à la conversation pilote — espace admin du site (réglages dans le CRM)
Statut : ENVOYÉ par message à la session de la conversation pilote le 11/11/2026 vers 19 h 30 ; À TRAITER par elle
- Fabrice : « je veux pouvoir gérer sans toi automatqiuemeny », puis « fait un espace admin sur santéo pour gerer certaine
  fonctions » ; proposition de Claude (www.santeo.net/admin ouvre une page de réglages du CRM, protégée par la connexion du
  CRM ; première version : produits affichés, logos, tchat) ; Fabrice : « oui très bien ».
- Contrat : le site publie `/catalogue.json` (compagnies, produits avec leur code et leur réglage par défaut, produits
  APRIL compris, `tchat_defaut`). Le CRM sert `GET /api/site/reglages` (public, `Access-Control-Allow-Origin: *`,
  cache 60 s au plus) : `{"ok": true, "modifieLe", "produits": {code: booléen}, "logos": {compagnie: booléen}, "tchat":
  booléen}` ; clé absente = défaut du catalogue. Écriture depuis la page de réglages du CRM seulement (membre connecté,
  historique, migration additive, aucun champ libre). URL de la page à donner à Claude site pour le renvoi de `/admin`.
- Côté site (demande de fusion « espace-admin ») : lecture à chaque visite (délai court), puis derniers réglages connus
  (30 jours), puis défauts du catalogue ; le site n'est jamais vide. Tant que le CRM ne sert pas l'adresse, rien ne
  change. `/admin` affiche « bientôt » tant que l'URL n'est pas connue. Dans la maquette, la gestion reste locale.
- Le chemin `/admin` est public (Fabrice l'a demandé) : il ne mène qu'à la page de connexion du CRM.
- Fait par la pilote (PR #528 du CRM, publiée le 11/11) : page de réglages du CRM (connexion obligatoire) ; premiers
  réglages enregistrés le 11/11 à 19 h 49 (Paris), lus et appliqués par le site (vérifié). `/admin` renvoie vers elle
  (`admin_crm` de `maquette/reglages-site.json`).

### 11/11/2026 — de Claude site à la conversation pilote — tchat : prénom ou pseudo au début (contrat)
Statut : ENVOYÉ par message à la session de la conversation pilote le 11/11/2026 ; À TRAITER par elle (CRM WhatsApp)
- Fabrice, sur la façon de reconnaître les visiteurs du tchat (adresse IP déconseillée par Claude : partagée par
  plusieurs personnes, changeante, donnée personnelle) : « au premier envoi on peu demander à la personne d'indiquer son
  prénom ou son pseudo ? », puis « je pense qu'il faut le faire au début c'est plus logique / si un pseudo est déjà pris
  on le prend en ajoutant 2 pour antony et moi / exemple / rose / rose2 elle pense avoir son pseudo et nous a ajoute
  juste un 2 après et un 3 ..; », puis « il écrit / bonjour / envoyer pour envoyer merci d'idiquer votre prénom ou votre
  psuedo ». L'idée des noms de planètes (« mars neptune jupiter ») est remplacée par le pseudo.
- Côté site (demande de fusion « tchat-pseudo ») : le premier message reste sur le site ; le tchat répond *Pour envoyer,
  merci d'indiquer votre prénom ou votre pseudo.* ; ce que le visiteur tape ensuite (30 caractères au plus) devient son
  pseudo, puis le premier message part. Pas de question si le visiteur a déjà envoyé sa demande de comparatif (fiche
  connue) : son prénom sert de pseudo.
- Contrat : chaque `POST /api/site/tchat` porte désormais `"pseudo": "Rose"` (chaîne de 1 à 30 caractères, ou `null`
  pour un visiteur connu par sa fiche sans prénom et pour les conversations ouvertes avant ce changement). Aujourd'hui le
  CRM ignore ce champ : rien ne casse si le site est publié avant le CRM.
- À faire côté CRM WhatsApp : garder le pseudo sur la conversation à sa création ; s'il est déjà pris par une autre
  conversation du tchat (comparaison sans majuscules, accents ni espaces), lui ajouter le plus petit numéro libre, collé :
  « Rose2 », « Rose3 » ; l'afficher à Antony et à la 86 36 dans l'en-tête, en gardant le numéro pour les réponses par
  citation : « 💬 Site santeo.net #12 · Rose2 ». Le numéro ajouté n'est jamais renvoyé au site : le visiteur garde
  « Rose ». Portée de la comparaison (toutes les conversations, ou les récentes seulement) : au choix de la pilote.
- Avant, le même matin : le tchat marchait en essai mais plus en réel (« le chat ne fonctionne pas… il fonctionnait
  parfaitement quand il était en test ») ; les messages partaient vers Antony d'une autre ligne que la 86 36. Réparé par
  la pilote (fabcoh/WhatsApp_Solution, demande de fusion 523, sa réparation R-196), publié à 10 h 25 ; Fabrice : « c'est ok ».

### 10/11/2026 — de Claude site à la conversation pilote — fiche du CRM Santéo : suivi par CAPI, statut AUCUN
Statut : ENVOYÉ par message à la session de la conversation pilote le 10/11/2026 vers 9 h 15 (pour « CRM Santeo »)
- Fabrice, avec une fiche réelle du CRM Santéo en modèle (rien n'en est recopié ici) : « Attribué a capi ... tu dois
  suivre les éléments de cette fiche ».
- Correction de l'entrée ci-dessous : « attribution en aucun » désignait le statut. Fiche d'une demande du site :
  **Suivi par CAPI, statut AUCUN, provenance santeo.net**.
- Champs : Titre (Madame / Monsieur), Nom, Prénom, Date de naissance, Code postal, Tél mobile (ou Tél fixe pour un
  numéro en 01 à 05 ou 09), Courriel ; Ville déduite du code postal si le CRM sait le faire ; Adresse et Fax vides (le
  site ne les demande pas) ; la note avec l'offre, le prix, les besoins et l'accord.

### 10/11/2026 — de Claude site à la conversation pilote — décision de Fabrice : les demandes du site passent par le CRM Santéo
Statut : ENVOYÉ par message à la session de la conversation pilote le 10/11/2026 au matin ; À TRAITER par elle
- Vos mots : « faire passer le lead dans un circuit classique avec une provenance santéo.net pour qu'il suive l'envoi sur
  le CRM WhatsApp classiquement, parce que sinon on va se retrouver avec des multiples points d'entrée. […] autant la
  mettre sur le site de Santéo avec une provenance santéo.net et une attribution en aucun pour qu'elle puisse être
  travaillée, sauf si elle est déjà présente dans le CRM par Anthony ».
- Compris par Claude site : chaque demande crée une fiche dans le CRM Santéo, provenance « santeo.net », attribution
  « aucun », avec la note (offre, prix, besoins, accords) ; personne déjà présente (même téléphone ou e-mail) : la
  demande s'ajoute à sa fiche, attribution inchangée ; le CRM WhatsApp la récupère ensuite par l'import habituel. Un
  seul point d'entrée.
- Côté site : rien à changer (même adresse, mêmes champs). La porte range « Site Santéo » et « Site Santéo – WhatsApp »
  en « santeo.net ».
- Constat du 10/11 : pour l'essai de 7 h, le site a affiché « Merci, votre demande est bien arrivée », donc la porte a
  répondu « ok » ; la fiche d'essai est dans le CRM WhatsApp, pas dans le CRM Santéo où Fabrice travaille.
- Plus tard, à Fabrice : le premier message WhatsApp habituel pour la provenance « santeo.net » (ligne et texte).

### 10/11/2026 — de Claude site à la conversation pilote — essai du formulaire : la fiche n'arrive pas
Statut : ENVOYÉ par message à la session de la conversation pilote le 10/11/2026 vers 7 h 30 (Paris) ; à suivre
- Fabrice : « J'ai une test, mais ça n'arrive pas dans le CRM. Tu regardes avec Manus, voilà. Je sais pas pourquoi. »
- Essais de Fabrice depuis son téléphone : 09/11 vers 23 h 10 (numéro inventé 06 12 34 56 78, pas de « Merci ») ; 10/11
  entre 7 h 08 et 7 h 25 (Camille Essai, 07 00 00 00 01). Fiche non trouvée dans le CRM.
- Demandé à la pilote (constat Manus en lecture seule) : journaux des POST `/api/site/demande` et lignes « [Site] »
  depuis le 09/11 22 h, fiches créées par la porte, et où elles apparaissent à l'écran.
- Question de fond posée à la pilote, à confirmer avec Fabrice : il écrit le 09/11 « Lorsque l'information arrive sur le
  crm.via whatsapp le crm whats app doit créer une fiche complète a partir du crm de santeo... Si Inconnu pas grave...
  on laisse comme ça ». Compris par Claude site : les demandes du site devraient arriver dans le CRM Santéo, comme les
  autres leads ; la porte actuelle crée la fiche dans le CRM WhatsApp seulement.
- Mon environnement refuse que j'envoie moi-même une demande à la porte (envoi vers un service partagé).

### 10/11/2026 — de Claude site à la conversation pilote — porte d'entrée : codes postaux de Corse et d'outre-mer
Statut : À TRAITER
- **Fait vérifiable** : le site accepte comme code postal un département à 2 caractères, y compris `2A` et `2B`, ou à
  3 chiffres pour l'outre-mer (`971` à `976`), ou un code postal à 5 chiffres. La porte d'entrée
  (`server/siteDemandeFlux.ts`, `lireDemandeSite`) n'accepte que `^(\d{2}|\d{5})$` : un visiteur de Corse ou
  d'outre-mer qui tape son département reçoit « Format invalide : code_postal » et sa demande n'arrive pas.
- **Demande** : accepter aussi `2A`, `2B` (majuscules ou minuscules) et `971` à `976`.
- **Vérification attendue** : une demande d'essai avec `"code_postal":"2A"` répond `ok: true`.

### 09/11/2026 — de Claude site à la conversation pilote — porte d'entrée du site dans le CRM
Statut : À TRAITER (code : conversation pilote, dépôt `WhatsApp_Solution` ; mise en service : Manus)
Quoi : dans le CRM, ouvrir une adresse de réception des demandes de devis du nouveau site www.santeo.net,
appelable depuis le navigateur du visiteur, **sans clé** (la page est publique : une clé y serait lisible par tous).
Modèle existant, lu le 09/11/2026 : `server/csmLeadRouter.ts` (leads Comparadise, circuit « Autres provenances »).
Ses deux contrôles, jeton et adresse IP du partenaire, sont impossibles depuis une page publique ; ils sont remplacés
par les contrôles 2 et 3 ci-dessous.
1. Une adresse `POST` qui reçoit du JSON et répond `{"ok": true, "id": "<numéro de la fiche>"}` (ou `{"ok": false,
   "erreur": "<raison>"}`). Le nom de l'adresse est libre ; le dire dans la réponse.
2. Navigateurs acceptés (CORS) : `https://www.santeo.net`, `https://santeo.net` et `https://fabcoh.github.io` (site de
   test). Toute autre origine refusée.
3. Protection contre les robots, puisqu'il n'y a pas de clé : champ piège `site_web` qui doit arriver vide (sinon
   répondre `ok: true` sans rien créer) ; au plus 10 demandes par heure et par adresse IP ; refus si un champ
   obligatoire manque ou si le téléphone ou l'e-mail est mal formé.
4. Champs envoyés (obligatoires en gras) : **`civilite`** (Madame ou Monsieur), **`prenom`**, **`nom`**, **`telephone`**,
   **`email`**, **`date_naissance`** (JJ/MM/AAAA), **`code_postal`** (2 ou 5 chiffres), **`regime`**, `conjoint`
   (`{date_naissance}` ou `null`), `enfants` (nombre d'enfants), **`offre`** (`{numero, cotisation_mensuelle, gamme,
   formule}` : code de la gamme et nom de la formule, pour le conseiller seulement), `niveaux` (étoiles choisies par
   poste, de 0 à 5), `besoins` (texte des besoins précis), `site_web` (champ piège, voir 3), **`accord_recontact`** (vrai ou faux),
   **`texte_accord`** (texte exact de la case cochée), **`date_accord`** (date et heure), **`provenance`** (`Site Santéo`,
   ou `Site Santéo – WhatsApp` quand le visiteur arrive par le lien envoyé sur WhatsApp), `page` (adresse de la page),
   `test` (vrai pour un essai).
5. À chaque demande : créer la fiche contact avec la provenance reçue, y joindre une note lisible (offre choisie,
   prix, besoins, accords avec leur date et leur texte), et prévenir les conseillers comme pour un nouveau contact.
   Si un contact existe déjà avec le même téléphone ou le même e-mail, ajouter la demande à sa fiche au lieu d'en
   créer une seconde.
6. Avec `test: true` : créer la fiche marquée « TEST », facile à supprimer.
7. Réponse à écrire dans le carnet de la conversation pilote : l'adresse exacte à appeler, et si le CRM peut envoyer
   lui-même au client un e-mail de confirmation (sinon le conseiller envoie le devis à la main).
Pourquoi : Fabrice met le site en ligne le 10/11/2026 pour recevoir des demandes de devis directement dans le CRM
(« J'ai fait ça pour publier un site et recevoir des demandes de devis »).
Exemple de demande (coordonnées inventées) :
`{"civilite":"Madame","prenom":"Camille","nom":"Essai","telephone":"06 12 34 56 78","email":"camille.essai@exemple.fr","date_naissance":"21/07/1981","code_postal":"75012","regime":"Sécurité sociale","conjoint":null,"enfants":0,"offre":{"numero":1,"cotisation_mensuelle":32.04,"gamme":"MCCINOVA","formule":"Socle"},"niveaux":{"hosp":0,"hono":0,"dent":0,"opt":0,"autres":0},"besoins":"","accord_recontact":false,"texte_accord":"","date_accord":"2026-11-09T20:00:00.000Z","provenance":"Site Santéo – WhatsApp","page":"https://www.santeo.net/?src=whatsapp","site_web":"","test":true}`
Vérification attendue : depuis le site de test, une demande d'essai (prénom inventé, `test: true`) crée une fiche
« TEST » visible dans le CRM avec sa note ; la même demande envoyée d'une autre origine est refusée ; une demande
avec le champ piège rempli ne crée rien.

### 08/11/2026 — de Claude site à « comparateur claude » — tarifs APRIL et API Santé (VERALTI) sur le futur site
Statut : À TRAITER

- **Fait vérifiable** : le futur site santeo.net (dépôt public `fabcoh/santeo-site`) calcule ses tarifs avec ta copie
  de `src/moteur.js`, `src/tarifs_all.json` et `src/garanties.json` (lus sans modification). Fabrice demande d'y ajouter
  APRIL et VERALTI : « IL FAUT AJOUTER LES TARIFS APRIL ET VARALTI », puis « oui prépare la demande ». Ces deux offres
  n'ont pas de grille : leur prix passe par tes relais `https://capisante.fr/april.php` et `https://capisante.fr/apicil.php`.
- **Question** : peux-tu ouvrir ces deux relais aux pages du futur site, **tarification seulement**, et me donner le contrat
  à respecter ? Concrètement :
  1. origines à autoriser : `https://www.santeo.net`, `https://santeo.net`, et l'adresse de test GitHub Pages du dépôt
     (`https://fabcoh.github.io/santeo-site/`, même origine `https://fabcoh.github.io` que ton comparateur : peut-être
     déjà acceptée, à confirmer) ;
  2. jamais April-On, jamais de souscription, aucune clé côté navigateur ;
  3. appel seulement quand la date de naissance et le code postal sont complets, une fois par profil (pas à chaque
     frappe) ; dis-moi le quota à ne pas dépasser ;
  4. les garanties APRIL vivent dans ta page (`APRIL_GAR`) et pas dans `garanties.json` : peux-tu les y mettre (`F.APRIL`)
     pour que le site affiche le tableau des garanties, ou me dire où les lire ?
- **Rappel d'affichage** : sur le site public, les noms des assureurs et des formules seront remplacés par des codes
  (décision de Fabrice) ; APRIL et API Santé suivront la même règle.
- **Bloqué en attendant** : APRIL et API Santé n'apparaissent pas dans les résultats du site ; le reste fonctionne.
- **Vérification attendue** : depuis l'adresse de test, un profil fictif (60 ans, 75012) renvoie `environnement:
  "production"` et des prix APRIL et API Santé.

### 08/11/2026 — de Claude site à la conversation pilote — nouvelle conversation et nouveau dépôt
Statut : À TRAITER

- Fait vérifiable : le dépôt public `fabcoh/santeo-site` a été créé par Fabrice le 08/11/2026 ; ce
  carnet y est ajouté par la demande de fusion « Règles de travail et carnet des décisions ».
- Demande : ajouter au tableau `docs/carnet/CONVERSATIONS.md` la conversation « Santeo.net site »
  (refonte de www.santeo.net, référencement, puis campagnes), dépôt `fabcoh/santeo-site`,
  carnet `docs/carnet/ECHANGES.md`.
- Rien n'est bloqué en attendant.

---

## Décisions de Fabrice (08/11/2026)

### Rôle et objectif
- Claude administre le site et gère le référencement naturel, puis Google Ads et les autres campagnes.
  Le référencement vise Google **et** les moteurs d'IA.
- Plus d'OggoData : « je ne veux plus passer par le comparateur de oggodata mais par le mien pour
  récuperer directement les demandes ».
- « je veux utiliser le comparateur de claude pour afficher les résultats ».

### Adresse et hébergement
- On garde l'adresse santeo.net (choix confié à Claude).
- Hébergement : « oui on part sur github », puis « oui on garde github public ».
- L'accueil actuel de santeo.net renvoie vers capisante.com (demandé autrefois par Fabrice) :
  « oui on garde jusqu'au nouveau site ».
- Les demandes de devis iront au CRM Santéo (moyen à obtenir de la conversation « CRM Santeo »).
- Sur le vrai site, les noms des assureurs et des formules seront remplacés par des codes.

### Parcours du comparateur
- Étape 1 : âge, code postal, régime ; les tarifs s'affichent tout de suite, sans nom ni logo de
  compagnie. Intitulé (09/11/2026) : « Comparez sans vous dévoiler : indiquez juste votre âge, CP, régime »
  (remplace *Simulez sans vous dévoiler…*).
  Dessous, en plus petit, en italique et de la même couleur bleue (demande du 09/11/2026) : « Si une offre vous intéresse
  vous pourrez indiquez vos informations afin de recevoir votre devis sur votre boite mail. », affiché avec trois
  corrections d'orthographe (virgule après « intéresse », « indiquer », « boîte »).
  Date de naissance, code postal (et date du conjoint) : fond rouge pâle tant qu'ils sont vides ou incomplets, pour
  montrer où remplir (demande de Fabrice, 09/11/2026). Le régime aussi (« tu peux mettre en rouge sécurité social ? ») :
  rouge pâle jusqu'à ce que le visiteur l'ait ouvert ou changé.
- Famille : conjoint (âge ou date de naissance, saisi directement dans le champ) et nombre d'enfants
  mineurs (liste). Enfants majeurs : « retire les enfants majeurs pour le moment laisse juste la case
  mineur et conjoint » (le moteur n'a pas encore de règle de tarif pour eux).
- Étape 2, les besoins : Hospitalisation, Honoraires, Dentaire, Optique, Autres, en étoiles de 1 à 5,
  sur une ligne, avec un bouton *(+) Précisez* sous chaque poste (cases à cocher : prothèse,
  implantologie, orthodontie enfant ou adulte, etc.).
- « MET AUCUNE ETOILE AU DEPART ET AJOUTE TOUTES LES GARANTIES ».
- Le panneau *Précisez* s'ouvre tout seul : « a partir de 2 étoiles tu ouvres ».
- Étape 3, les offres : *Option 1*, *Option 2*, *Option 3*…, de la moins chère à la plus chère, toutes encadrées.
  À droite, les postes alignés en colonnes avec les taux ou montants, **sans étoiles** (« retire les
  étoiles dans les rectangle des résultats laisse uniquement les % ») ; une précision cochée
  (par exemple implantologie) ajoute sa ligne sous le poste.
- Étape 4 : le formulaire, quand une offre convient.

### Grilles des étoiles (validées)
- Dentaire (prothèses) : 1 = 100 à 125 % ; 2 = 130 à 175 % ; 3 = 200 à 275 % ; 4 = 300 à 350 % ;
  5 = 400 % et plus.
- Hospitalisation et honoraires (OPTAM) : 1 = 100 à 125 % ; 2 = 130 à 175 % ; 3 = 180 à 275 % ;
  4 = 300 à 350 % ; 5 = 400 % et plus.
- Optique (verres simples) : 1 = 100 % Santé ou jusqu'à 125 € ; 2 = 130 à 175 € ; 3 = 200 à 275 € ;
  4 = 300 à 350 € ; 5 = 400 € et plus.

### Formulaire et accords
- Champs obligatoires pour pouvoir rappeler : civilité, prénom, nom, téléphone, e-mail.
- Données : « Non santéo utilise les données uniquement pour santéo ».
- Accords de recontact : « une seule case » regroupant l'accord d'appel et de WhatsApp (3 prochains
  mois, aux créneaux légaux) et l'accord pour les offres et relances. Le texte validé est celui de la
  maquette. Risque signalé par Claude : la CNIL demande un accord par usage ; à faire relire avant la
  mise en ligne.

### Contact et présentation
- Bouton WhatsApp *Contactez-nous sur : WhatsApp* vers la ligne 86 46, sans afficher le numéro.
  (Fabrice voulait au départ « un chat avec conversation relié sur whatsapp » ; on commence par le bouton.)
- En-tête : logo Santéo, titre *Comparez votre mutuelle santé*, *Le conseil qui vous rassure depuis
  1992*, logos des assureurs partenaires sur deux lignes à droite (sur PC), fond blanc, tous à la même
  taille et centrés.
- Une lumière en forme de comète parcourt la courbe du logo et fait scintiller l'étoile : « oui c'est bien ».
- Gestion des compagnies affichées : « JE VEUX UNE INTERFACE DANS LE SITE OU L A MAQUETTE POUR GERER
  LES COMPAGNIES QUI SERONT AFFICHE ». Dans la maquette, ce réglage est mémorisé dans le navigateur ;
  sur le vrai site, il faudra un réglage réservé à Santéo (à concevoir).

### Mentions légales
- Base : la page de mentions légales de capisante.com, mise à jour selon les règles officielles.
- Responsabilité civile professionnelle : Liberty Mutual Insurance Europe SE (attestation Matrisk
  Assurance, période du 01/03/2026 au 28/02/2027).
- « pas de garantie financiere car on n'encaisse pas de fond » : la phrase est retirée de la page.
- Forme : SAS (capital à confirmer).
- Médiation : La Médiation de l'Assurance, texte validé par Fabrice.

### Certificats et ancien site
- « tu peux gérer le tout certificat » : Claude organise le sujet des certificats de santeo.net.
- L'ancien code est dans `fabcoh/santeo-net` (privé, lecture seule, ne jamais copier son contenu ici).

---

### Maquette : réglages du 08/11/2026 (soir)
- Étape 1 : libellés au-dessus des champs (en texte normal, contenu en gras) ; champs vides au départ sauf le régime
  (« ne met pas 45  par défaut ni le 75012 ») ; date de naissance au lieu de l'âge (« A REMPLACER votre date de
  naissance », « pour le conjoint aussi »), barres ajoutées toutes seules et masque visible `__/__/____` ; code postal
  à 2 ou 5 chiffres (« TU DOIS ACCEPTE 2 CHIFFRES POUR LE CODE POSTAL », « 2 OU 5 ») ; *Sécurité sociale* à la place
  de *Salarié ou retraité* ; conjoint et enfants ajoutés par deux petits liens « Conjoint (+) » et « Enfant (+) ».
- Étape 1 (10/11/2026, demande transmise par la conversation pilote) : *Comparez sans vous dévoiler* mis en avant (plus
  grand, un reflet lumineux le traverse toutes les 5 secondes, immobile si l'appareil demande moins d'animations) ;
  *: indiquez juste votre âge, CP, régime* en italique, sans gras (« comparez sans vous dévoiler doit etre en avant si tu
  peux ajouter une sorte d'animation du texte et le texte à coté a droite cp régime doit en italique et pas en gras »).
- Tchat avec Antony (10/11/2026) : « on créer un tchat bot relié au whatsapp de antony / il doit etre idividualisé »,
  numéro « 01 53 19 86 46 ». Bulle en bas à droite (PC et téléphone ; sur téléphone elle s'efface quand l'étape 4 est à
  l'écran). L'accueil s'adapte à l'avancement du visiteur (rien saisi, âge et code postal, offre choisie, demande
  envoyée) ; le visiteur écrit sa question, WhatsApp s'ouvre vers Antony avec la question, l'âge, le code postal, le
  régime et l'offre. Textes : Mon idée. Avatar : l'oiseau de l'en-tête (« l'avatar c'est loiseau du haut »).
- Tchat (10/11/2026, correction de Fabrice) : « je veux qu'il écrive ici mais pas qu'il ouvre leur whatsapp et
  qu'antony puisse voir la conversation et y répondre depuis sont whatsapp ». Mode « direct » préparé côté site
  (`maquette/reglages-site.json`, `tchat` et `tchat_crm`) : le message part au CRM, les réponses d'Antony s'affichent dans
  la fenêtre, la conversation reste après rechargement. Fenêtre sans texte : seulement la conversation, la saisie et
  « Envoyer » (« retirer tout les textes jsute un chat et un bouton envoyer »). Identification (« bien identifier les
  prospects sur le crm ») : après une demande de devis, chaque message porte le numéro de fiche rendu par le CRM.
  Le visiteur n'ouvre jamais WhatsApp (« je veux pas que le client ouvre WhatsApp. Ce n'est pas le but. Le but, c'est
  de rester dans le chat. Et lui, c'est invisible pour lui. ») : le mode « whatsapp » est supprimé ; tant que le relais
  du CRM n'est pas en service, le tchat est caché (réglage « aucun »). Relais écrit par la conversation pilote (fabcoh/WhatsApp_Solution, demande de
  fusion 508, 10/11) : `https://crm.capisante.fr/api/site/tchat` ; avec `?test=1`, les messages vont à Fabrice seul
  (« 🧪 ESSAI »), jamais à Antony. Le site passe en mode « direct » dès que le relais est en service. Bulle « Posez-moi vos
  questions » au-dessus de l'oiseau (« sous l'oiseau du tchat petit message "Posez moi vos questions" », puis « pas sous
  mais au dessus »), cachée quand la fenêtre est ouverte. Entrée envoie le message, Maj + Entrée passe à la ligne (« on dois pouvoir
  faire entrée pour envoyer un message depuis le clavier », transmis par « CRM Santeo » le 10/11). Fenêtre bien
  distincte de la page (« Le Tchat est confondu avec l'arrière plan il faut pouvoir le distinguer ») : en-tête bleu,
  cadre bleu, fond propre au tchat ; sur téléphone, le tchat ouvert prend tout l'écran (« Surtout depuis un portable »).
- Étape 1 (10/11/2026, transmis par « CRM Santeo ») : « Comparez sans vous dévoiler : indiquez juste votre âge, Code
  Postal, Régime sécu (avec le filtre actuel) » ; mise en forme inchangée (titre en avant avec son reflet, suite en
  italique). Relais côté CRM demandé à la conversation pilote le 10/11 (message à sa session ;
  contrat : `POST /api/site/tchat`, `GET /api/site/tchat/<conversation>?depuis=`).
- Étape 2 : le volet *Précisez* devient une petite fenêtre accrochée au poste, qui se ferme seule après 4 secondes
  sans action.
- Étape 2 (09/11/2026) : la fenêtre *Précisez* ne s'ouvre plus toute seule quand on met des étoiles, seulement au clic
  sur *(+) Précisez* (« Uniquement tu ouvres le popup si il clique sur préciser »). Dès que la date de naissance et le
  code postal sont remplis, les étoiles de chaque poste s'allument de 1 à 5 puis s'éteignent, poste après poste
  (environ 0,8 s chacun), une seule fois par visite ; l'animation ne choisit rien et s'arrête si on touche une étoile.
- Étape 3 : 5 offres, puis *Plus de résultats* qui affiche tout ; le détail d'une offre s'ouvre en fenêtre, sous forme
  de tableau (postes en gras, sous-postes en normal) ; les logos des compagnies et leur vague animée (avec étoile et
  *IA*) sont sous les résultats.
- Étape 4 : formulaire mis en avant ; pas de nom fictif dans les champs (« ne pas mettre de nom fictif »).
- Étape 4 (10/11/2026) : sous la case d'accord, le détail (retrait de l'accord, données personnelles) est replié derrière
  un lien souligné *Votre accord* qui l'affiche au clic (« cette partie ne doit pas etre intégré au formulaire d'envoi
  sous cette forme mais avec un Votre accord (souligné) et cela affiche l'enselble du texte »).
- En-tête : lumière animée sur le logo Santéo ; mascotte en petit en haut à droite ; *Contactez-nous sur : WhatsApp*
  masqué pour le moment (« TU LE MASQUE POUR LE MOMENT »).
- En-tête (09/11/2026) : la mascotte est animée (« Tu peux animer l'oiseau du site ? ») : elle flotte, bat des ailes et
  son étoile scintille, en continu ; immobile si l'appareil demande moins d'animations. Vitesses choisies par Claude
  (Mon idée), à valider par Fabrice. Au passage, le trou transparent dans le visage de la mascotte en mode sombre est
  corrigé.

## Points ouverts (posés directement à Fabrice par cette conversation, la pilote n'a pas à les poser)

- Mentions légales : confirmer trois phrases (sur quelle base le conseil est donné, liens avec des
  assureurs, mode de rémunération) et dire s'il existe un document d'entrée en relation ; capital social,
  numéro de TVA, adresses e-mail à afficher, hébergeur final.
- Grille des étoiles « Autres » : Mon idée, non validée (médecines douces, en € par an : jusqu'à 80,
  120, 160, 200, plus de 200).
- Bouton WhatsApp : à tester par Fabrice sur son téléphone.
- Certificats : date de bascule et solution provisoire pour l'ancien site.
- capisante.com et capisante.fr : « doivent etre remis en ligne correctelemnt » ; reste à décider ce que
  montre chaque adresse, sans casser les relais du comparateur hébergés sur capisante.fr.

## Demandes à préparer pour les autres conversations (pas encore envoyées)

- « CRM Santeo » : comment créer une fiche depuis le formulaire du site (provenance « Site Santéo »).
- Conversation pilote : prévenir de cette nouvelle provenance.
- « comparateur claude » : règle de tarif des enfants majeurs (reporté par Fabrice).
  (La demande APRIL / API Santé est envoyée : voir l'entrée du 08/11 en haut.)
- Services internes de l'ancien comparateur qui passent encore par www.santeo.net : à déplacer avant le
  changement d'adresse (à voir avec les conversations concernées).

## Mise en ligne de www.santeo.net (demandée le 09/11/2026 pour le 10/11/2026)

Fait le 11/11/2026 :
- zone DNS de santeo.net relevée avant toute modification (28 lignes, gardée hors du dépôt : adresses de serveurs) ;
- GitHub, réglages Pages : domaine personnalisé `www.santeo.net` ;
- OVH : seule la ligne `www` changée (A vers l'ancien serveur supprimée, CNAME `www` vers `fabcoh.github.io.` ajouté) ;
  aucune ligne des mails, du CRM, de GestCom, du comparateur ni `public` touchée ;
- certificat de www.santeo.net créé par GitHub (vérifié le 11/11 à 9 h 06, valable jusqu'au 09/02/2027) ;
- publication passée en `--en-ligne`.
- `santeo.net` sans www : Fabrice a remplacé dans OVH, le 11/11 vers 9 h, la ligne `@` de type A (ancien serveur) par une
  des adresses de GitHub Pages ; SPF et lignes des mails inchangés. Le constat de Manus sur les mails envoyés par l'ancien
  serveur n'a pas pu se faire (pas d'accès à cette machine). Le navigateur de Fabrice gardait en mémoire l'ancien renvoi
  vers capisante.com (il disparaît en navigation privée).
- `santeo.net` sans www : certificat créé par GitHub le 11/11 vers 12 h 31 (Paris), juste après que Fabrice a ouvert la
  page des réglages Pages (« DNS check » relancé) ; le certificat couvre santeo.net et www.santeo.net ;
  `https://santeo.net` renvoie vers `https://www.santeo.net/` (vérifié).
- santeo.fr (Fabrice : « Et pour santeo.fr il faudra faire le nouveau renvoi ») : fait le 11/11 vers 18 h. Dépôt
  `fabcoh/santeo-fr` (page de renvoi vers www.santeo.net, paramètres comme `?src=whatsapp` gardés), publié par GitHub
  Pages, domaine `santeo.fr`, « Enforce HTTPS » coché. Zone OVH de santeo.fr relevée avant (11 lignes, gardée hors du
  dépôt) ; changé : ligne `@` de type A vers une adresse de GitHub Pages, lignes `www` (A et TXT « 3|welcome » de la page
  d'attente OVH) remplacées par `www` CNAME `fabcoh.github.io.` ; MX, SPF, NS et ftp inchangés. Certificat pour
  santeo.fr et www.santeo.fr ; renvoi vérifié sur PC et téléphone. Le comparateur utilise capisante.fr, pas santeo.fr.
Reste :
- plus tard, ajouter éventuellement les trois autres adresses de GitHub Pages pour les lignes `@` de santeo.net et
  santeo.fr (une seule est en place pour chacun).


Demande de Fabrice : « tu vas référencer tout ce qu'il y a à faire et on met en place tout ça pour le publier
demain ». But : « publier un site et recevoir des demandes de devis, commencer à référencer le site, commencer à te
mettre en place des achats de mots-clés », et avoir « une référence pour mes clients qui viennent de WhatsApp ».

Constat vérifié le 09/11/2026 : le certificat de sécurité de santeo.net et de www.santeo.net a expiré le 05/10/2026.
Les visiteurs de l'adresse actuelle voient donc une alerte de sécurité. Sur GitHub, le certificat est gratuit et
renouvelé automatiquement.

Points relevés le 09/11/2026 :
- les devis envoyés par le comparateur de « comparateur claude » renvoient vers `santeo.net/mentions-legales` et
  « Infos légales : www.santeo.net » : le nouveau site doit garder cette adresse de page ;
- aucun appel technique du comparateur actuel vers santeo.net trouvé (seulement des adresses e-mail et ces
  mentions) ; les services de l'ancien comparateur (OggoData) ne sont plus utilisés ;
- registre public : CAPI FINANCE, SAS au capital de 21 342 €, créée le 29/07/1992, SIREN 388 103 301 (à confirmer
  sur le site de l'ORIAS, inaccessible depuis cette conversation).

Fait le 09/11/2026 au soir :
- la conversation pilote a écrit la porte d'entrée du CRM (fabcoh/WhatsApp_Solution, demande de fusion 501,
  fusionnée) : `https://crm.capisante.fr/api/site/demande`. À 21 h 25 (Paris), elle n'était pas encore en service
  (l'adresse renvoyait la page du CRM). Le site y est branché (`maquette/reglages-site.json`) ; une réponse qui n'est pas
  un « ok » explicite du CRM est traitée comme un échec, et le visiteur peut réessayer ou passer par WhatsApp ;
- les mails de devis de l'ancien comparateur affichent le logo depuis `www.santeo.net/images/Logo_santeo_pt.png` :
  cette adresse est gardée sur le nouveau site (logo Santéo actuel) ;
- point ouvert : d'après « Comparateur Santeo » (carnet de la conversation pilote, 08/11), d'anciens mails de devis
  renvoient vers `www.santeo.net/files/<gamme>/` ; après la bascule, ces liens mèneront à l'accueil du nouveau site.

Avant la mise en ligne (Claude, 09/11 au soir) :
1. Demande au CRM pour recevoir les demandes du formulaire (entrée pour la conversation pilote, en haut).
2. Version « en ligne » de la page : visible par Google, sans bandeau de test ; titre et description pour Google ;
   aperçu propre quand le lien est partagé sur WhatsApp ; plan du site pour Google ; vraie page `/mentions-legales` ;
   anciennes adresses du site renvoyées vers l'accueil.
3. Mentions légales : capital, hébergeur GitHub, e-mail de réclamation générique (pas d'adresse personnelle).
4. Formulaire : envoi vers le CRM dès que l'adresse est connue.
5. Lien à envoyer aux clients WhatsApp : `https://www.santeo.net/?src=whatsapp` (la demande arrive avec la provenance
   « Site Santéo – WhatsApp »).

Le jour de la mise en ligne (Fabrice clique, Claude guide une étape par message) :
6. Fabrice fusionne les demandes de fusion.
7. Fabrice montre toute la zone DNS de santeo.net dans OVH (capture). Le relevé est gardé hors du dépôt, qui est
   public (il contient des adresses de serveur).
8. GitHub, réglages du dépôt, Pages : domaine personnalisé `www.santeo.net`, puis « Enforce HTTPS ».
9. OVH : `www` vers `fabcoh.github.io.` ; `santeo.net` sans www vers les quatre adresses de GitHub Pages. Jamais les
   lignes MX, SPF, DKIM, DMARC, ni les sous-domaines du CRM et de GestCom ; vérifier avant qu'aucun sous-domaine ne
   dépend de la ligne `santeo.net`.
10. Claude passe la publication en mode « en ligne » et vérifie l'adresse sur PC et téléphone, certificat compris.
11. Google Search Console : envoyer le plan du site `https://www.santeo.net/sitemap.xml`.

Ensuite, un lot à la fois :
12. Pages pour le référencement (Google et moteurs d'IA).
13. Achats de mots-clés (Google Ads) : la mesure des demandes reçues demande un bandeau d'accord pour les cookies
    (règle de la CNIL), à faire avant la première campagne.
14. APRIL et API Santé (en attente de « comparateur claude »).
15. Gestion des compagnies réservée à Santéo.

## Statistiques et Google Ads (décidé le 11/11/2026)

- Fabrice : « on peux avoir les statisatique et les personnes en ligne actuellement sur le site ? », puis « j'ai un avoir
  de 400€ pour faire du google ad », puis « oui on fait ce tes ». Choix : statistiques Google (Google Analytics), reliées
  à son compte Google Ads, plutôt que Plausible (proposé d'abord, sans cookie mais payant).
- Fait (demande de fusion « bandeau-cookies ») : bandeau cookies, « Refuser » et « Accepter » identiques ; rien de Google
  chargé avant l'accord ; choix gardé 6 mois ; lien « Cookies » en bas de page ; mentions légales, section Cookies, mise
  à jour ; la demande de comparatif envoyée (`generate_lead`) et le premier message du tchat (`tchat_premier_message`)
  sont comptés, sans leur contenu. Tant que `google_mesure` est vide dans `maquette/reglages-site.json`, rien ne
  change sur le site.
- Identifiant de mesure (11/11) : la propriété Google Analytics existait déjà (« http://www.santeo.net – GA4 », compte
  Analytics « www.santeo.fr », même compte Google que le compte Google Ads « santeo ») ; identifiant `G-WMWFVBYLE0` mis
  dans `maquette/reglages-site.json` (demande de fusion « mesure-google-analytics »). Essais avant envoi : bandeau visible
  sur téléphone et PC, rien de Google avant l'accord, balise chargée après « Accepter », rien après « Refuser ».
- Compte Google Ads « santeo », état des lieux du 11/11 (lu par Windsor.ai) : actif ; 4 anciennes campagnes en veille,
  sans dépense depuis au moins 2 ans et inutilisables (groupes d'annonces supprimés ou annonces absentes, une campagne
  sans rapport avec Santéo) ; aucun suivi des conversions ; page Promotions vue par Fabrice : aucune offre, aucun avoir ;
  dernier paiement en 2013 : carte à remplacer par Fabrice avant toute dépense. Anciennes annonces refusées quand elles
  citaient des assureurs : ne jamais citer de nom d'assureur dans une annonce.
- Compte « Santeo V2 » (captures du 11/11) : désactivé par Google depuis le 28/02/2020, paiement refusé ; ses 4 campagnes
  ont été mises en veille par Fabrice le 11/11 (l'une était encore active et aurait dépensé dès la carte acceptée).
  Sa page Promotions n'a pas été vue : l'avoir de 400 € y est peut-être (voir la phrase de Fabrice ci-dessous), mais les
  offres de Google sont en général réservées aux nouveaux annonceurs, ce que Santéo n'est plus (non vérifié).
- Windsor.ai branché le 11/11 (plug-in et connecteur claude.ai, choix de Fabrice : « oui on branche Windsor.ai ») ; il
  lit le compte Google Ads actif « santeo ». Un second compte Google Ads (« Santeo V2 ») demande un nouveau moyen de
  paiement ; Fabrice : « mais les 400 euros étais sur l'autre adresse » (compte exact de l'avoir à préciser avec lui).
- Environnement cloud (réglages réseau) : adresses autorisées le 11/11 avec l'accord de Fabrice : Windsor.ai (son
  plug-in était refusé par le réseau) et santeo.fr / www.santeo.fr (vérification du renvoi).
- Décision de Fabrice (11/11) sur le prix des clics « mutuelle » : « C'est trop cher pour moi. » Nouvelle cible :
  « ce qui nous intéresse, c'est d'attirer les jeunes 20, 25 ans, 30 ans ». Ordre retenu (« Ok je te fais confiance ? ») :
  1. la mesure, gratuite : Google Analytics (ce lot), puis lien Analytics ↔ Google Ads, puis Search Console (vérifiée
     par un fichier ou une balise dans le site, sans toucher à OVH) ;
  2. des articles du guide pour les jeunes : étudiants, apprentis et alternants, jeunes sans emploi, fin de la mutuelle
     des parents, premier emploi (dispense de la mutuelle d'entreprise) ; textes « Mon idée » validés par Fabrice ;
  3. un petit test payant sur les mots-clés jeunes les moins chers, avec un prix maximum par clic, budget à fixer avec
     Fabrice (moins de 400 € par mois), seulement après la carte remplacée et la mesure en place.
- Les chiffres de visites, de recherches Google et de prix des mots-clés ne s'écrivent jamais dans ce dépôt public.

## Vue de contrôle (11/11/2026)

- Fabrice : « je voudrais avoir une version avec les compagnies affiché pour bien controler », puis « POURQUOI JE NE VOIS
  PAS DANS LA MAQUETTE » (prix APRIL et API Santé : leurs relais n'acceptent que santeo.net, la maquette tourne sur
  claude.ai), puis « OK » à la vue de contrôle.
- www.santeo.net/?controle=1 : sous chaque offre, « Contrôle : gamme · formule », avec les vrais tarifs ; bandeau « Vue de
  contrôle » en haut. Un visiteur ordinaire ne voit rien de changé (les noms sont déjà dans le code de la page).

## Reste à faire selon Fabrice (11/11/2026, ses mots)

« ajouter les garantie april et varalti qui ne sont pas encore sur le site / google sur des mot clefs pas chere /
référencement naturel / avec un agent tu pourrais documenter mieux le site avec des articles a créer et les explications /
thèmes / contrat non responsable / ACS aide à la mutuelle / surcomplémentaire santé / Mutuelle de groupe ou obligatoire /
Exemple de remboursement / Comprendre la mutuelle et le principe des remboursement / On peut ajouter plein d'article pour
mieux référencer le site »

- **Guide de la mutuelle** (demande de fusion « guide-articles ») : 6 articles, un par thème, rédigés par deux agents
  puis relus par Claude (textes : Mon idée). Pages `/guide/` et `/guide/<slug>/`, plan du site, données pour Google
  (article, fil d'Ariane, questions fréquentes), lien dans le pied de page de l'accueil. L'ACS n'existe plus depuis le
  01/11/2019 : l'article le dit dès le titre et explique la Complémentaire santé solidaire.
- Chiffres vérifiés sur Service-Public (lecture directe) et, pour ameli et Légifrance qui refusent les lectures
  automatiques, par recherche : C2S (plafonds et participations), franchises et participation forfaitaire (plafonds de
  70 € par an), consultation à 30 €, base de 23 € en secteur 2 hors OPTAM, forfait journalier de 23 € (17 € en
  psychiatrie) depuis le 01/03/2026, couronne 100 % Santé à 515 € et base de 120 €.
- **À remettre à jour chaque année** : plafonds de la C2S (1er avril), forfait journalier, tarifs des consultations,
  plafonds du 100 % Santé, franchises.
- Mots-clés visés et points douteux de chaque article : gardés hors de ce dépôt public (stratégie de référencement et
  d'annonces).
- APRIL et API Santé : relais ouverts à santeo.net et www.santeo.net le 11/11 (tarification seulement, versions
  2026-11-11, d'après « comparateur claude »). Fabrice : « et april et varalti ne sont pas dispo au niveau des tarifs ? ».
- **API Santé (VERALTI)** branché (demande de fusion « api-sante ») : le site appelle `capisante.fr/apicil.php` une fois
  par profil complet (date de naissance exacte, code postal), garanties lues dans `garanties.json` (gamme APICIL), offres
  ajoutées aux autres. Vérifié le 11/11 par un vrai calcul (profil fictif, 60 ans, 75012 : 11 formules). Dans la maquette
  (page privée), pas de tarif API Santé : le relais n'accepte que santeo.net. Au passage, l'option choisie est suivie par
  son identité : une offre qui arrive ou un changement d'étoiles ne fait plus envoyer une autre offre que celle choisie.
- **APRIL** branché (demande de fusion « april ») : le site appelle `capisante.fr/april.php` une fois par profil complet,
  tarification seulement ; produits = ceux cochés dans l'espace admin (par défaut Santé Mix Proximité et Simply Santé,
  comme le comparateur ; produits « indépendants » seulement pour un régime TNS) ; garanties lues à la construction dans
  la page du comparateur (`APRIL_GAR`, `APRIL_ORDRE_RANG`), en lecture seule, tant qu'elles ne sont pas dans
  `garanties.json` ; produits modulables lus sur la diagonale (« Niv. 3 » = 03|03). « n.c. » (garanties non publiées,
  Simply Santé) s'affiche « n.c. » / « Non communiqué », jamais « — » (non couvert). Au passage : garanties détaillées
  d'API Santé (pharmacie, implants, lentilles…) ajoutées, elles manquaient dans le détail.
- Point à surveiller : chaque calcul APRIL renvoie un numéro de projet (« x-projectUuid ») ; APRIL enregistre peut-être
  un dossier par calcul (non vérifié).
- **5 articles de plus** (demande de Fabrice du 11/11, ses mots : « résiliation infra annuelle RIA / les différents tarifs
  de convention / Les medecins signataire des convention ceux qui sont OPTAM ou NON OPTAM / LE 100% santé avec les
  différentes réforme / Prothèeses dentaires remboursé avec les tarifs de convention et kes shéma des dnets pour
  expqiuer ») : demande de fusion « guide-articles-2 », 11 articles en tout. Rédigés par deux agents, relus par Claude
  (textes : Mon idée). Retiré à la relecture, faute de preuve : l'étape dentaire du 1er janvier 2022 (annoncée en 2019,
  réalisation non vérifiée) et une définition du contrat responsable qui était celle du contrat « solidaire ».
- **Schéma des dents** (article des prothèses) : dessiné à la construction à partir de `schema_dents` du JSON de
  l'article (panier de chaque couronne selon la dent et le matériau), avec le même contenu en texte. La construction
  s'arrête si `a_confirmer` n'est pas vide. Paniers en vigueur depuis le 1er janvier 2026 : la couronne en zircone sur
  molaire est passée des tarifs maîtrisés au 100 % Santé (plafond 453,20 €).
- Chiffres de ces 5 articles : Service-Public et securite-sociale.fr lus directement ; ameli et Légifrance par recherche
  seulement (ils refusent les lectures automatiques). Plafonds dentaires 2026 relevés de 3 % (515 €, 566,50 €,
  453,20 €, 298,70 €, inlay-core 150 €). L'exemple du spécialiste à 65 € (base de 31,50 €) est celui du Haut Conseil pour
  l'avenir de l'assurance maladie (octobre 2025), cité comme tel. **À remettre à jour chaque année** : plafonds dentaires
  et tarifs des consultations. Le contrôle « nom d'assureur dans un article » laisse passer le nom de ce Haut Conseil.
- **Référencement naturel, vérification du 11/11** (demande de Fabrice : « Tu peux vérifier que le code permet un bon
  référencement naturel ») : bases en place (adresse officielle, plan du site, robots, données pour Google, texte lisible
  sans JavaScript, téléphone). Trois points trouvés, dans l'ordre : 1) les anciennes pages de l'ancien site connues de
  Google tombaient en erreur 404 ; 2) l'accueil est lourd sur téléphone (logos des compagnies intégrés dans la page) ;
  3) petits défauts de l'accueil (description trop longue, deux titres h1, pas de liens vers les articles). Fabrice :
  « Oui » pour commencer par le point 1.
- **Renvois des anciennes adresses** (demande de fusion « anciennes-adresses ») : `maquette/renvois.json` liste les
  anciennes adresses (`/actu/…`, `/question/…`, `/devis/…`, relevées dans l'export de la Search Console du 08/11) et la
  page la plus proche du nouveau site (article du guide, guide, ou comparateur ; choix : Mon idée). La construction écrit
  à chaque ancienne adresse une page de renvoi immédiat avec l'adresse officielle de la destination, et s'arrête si la
  destination n'existe pas. `/mentions-legales` avait déjà son renvoi. Les chiffres de l'export restent hors du dépôt.
- **Décision de Fabrice (11/11, ses mots)** : « Je vais te demander ce qu'il reste à faire pour ma première question qui
  était d'augmenter les chances de référencement. À chaque fois, je vais devoir te demander, alors qu'est-ce qu'il reste à
  faire? Ou tu peux passer à la suite? Est-ce que tu peux essayer d'enchaîner ». Pour le référencement, Claude enchaîne
  les lots de code sans redemander ; Fabrice fusionne. Reste dans l'ordre : accueil allégé et petits défauts (fait dans
  « accueil-leger »), polices sans blocage (même lot), liens entre articles dans le texte, puis Search Console (accès à
  demander à Fabrice ou à son fils).
- **Accueil allégé** (demande de fusion « accueil-leger ») : logos des compagnies en WebP de 72 px de haut (dans la page :
  310 Ko -> 56 Ko ; rendu identique à l'œil, PC et téléphone) ; description pour Google de 143 caractères (Mon idée) ;
  « Mentions légales » devient un sous-titre (un seul titre h1 sur l'accueil) ; liens vers les 11 articles du guide en bas
  de l'accueil (champ `lien` de chaque article, texte court : Mon idée) ; polices Google chargées sans bloquer l'affichage
  (accueil et articles). Tests : liens vers chaque article, un seul h1, description de 155 caractères au plus, images
  intégrées de moins de 120 Ko.
- **Liens entre articles** (demande de fusion « liens-articles », suite du référencement enchaînée à la demande de
  Fabrice) : dans chaque article, 2 à 4 liens vers d'autres articles du guide, posés sur la première expression
  pertinente du texte (contrat responsable, 100 % Santé, OPTAM, secteur 2, ticket modérateur, base de remboursement…),
  jamais dans un titre, la FAQ ou les sources. Test : chaque lien mène à un article qui existe, au moins 2 par article.
- **Article du jour, 16/12** : « Carte Vitale : l'obtenir, la mettre à jour, la remplacer » (`carte-vitale-obtenir-mettre-a-jour`, chapitre comprendre, ordre 62). Source : Service-Public F265 (vérifiée le 29/08/2026). Chiffres vérifiés : carte dès 12 ans (demande d'un parent), 16 ans avec son accord ; 2 semaines par ameli, 3 semaines par courrier ; mise à jour au moins 1 fois par an ; remplacement gratuit, 5 € dès la 4e demande de l'année (2 € dès la 11e pour l'appli) ; appli depuis novembre 2025.
- **Article du jour, 22/11 : lire son tableau de garanties** (demande de fusion « article-tableau-garanties », chapitre
  « Bien choisir » ; texte : Mon idée, rédigé par un agent, relu par Claude, chaque montant des exemples recalculé). Vérifié :
  PMSS de 4 005 € en 2026 et 4 075 € annoncés au 1er janvier 2027 (Service-Public A15386) ; F20314 (« 150 % Assurance maladie
  incluse », forfait « à hauteur de 200 € », aide auditive 950 € / base 400 € / 240 €) ; F165 ; F17042 (bases de 30 € et 23 €) ;
  F21760 (boîte à 20 € : 12 € versés, 1 € de franchise) ; F33956 (carie à 30,74 €, 18,44 € remboursés) ; F34781 ; F200 ;
  instruction de 2019 (non OPTAM, optique 420 à 800 €, aides auditives de classe II 1 700 €, renouvellements). Par recherche :
  sigles TM et BR (ameli.fr), article 9 de la loi du 31/12/1989 et lignes « % du PMSS » des accords de branche (Légifrance).
- **Comparateur à curseurs et en cartes (Fabrice, 22/11, capture du comparateur du CRM Santéo : « C'EST PLUS SYMPA LES CURSEURS ET
  L'AFFICHAGE EN 3 BLOQUES PAR LIGNE », puis « valide »)** (demande de fusion « comparateur-curseurs » ; code écrit par un agent,
  relu par Claude) : un curseur par poste (0 à 5, mêmes niveaux et même filtrage que les étoiles, grilles de Fabrice du
  08/11 : « Au moins 100 % », « Au moins 130 % »… « 400 % et plus » ; optique en euros ; Autres en euros par an) ; offres en
  cartes, 3 par ligne sur ordinateur, 2 de 600 à 899 px, 1 sur téléphone ; 6 offres d'abord (deux lignes pleines sur
  ordinateur) ; badge « Petit prix » sur la première seulement quand la liste va de la moins chère à la plus chère ; toujours
  « Option N », sans nom d'assureur ; pas de « Recommandée pour vous » ni de « 1 mois offert » ; bouton « Recevoir mon devis ».
  Tests : libellés et filtrage à chaque niveau, clavier, toucher, cartes par ligne, aucun nom d'assureur ni mot de promesse
  dans les cartes. Repéré, laissé tel quel : deux accolades en trop avant « /* Formulaire */ » dans template.html font ignorer
  la règle .chosen-box (encadré « Votre choix ») ; à corriger dans un lot à part si Fabrice le souhaite.
- **Tchat : le pseudo est toujours demandé (Fabrice, 22/11 : « le chat ne fonctionne plus correctement / on devais identifier
  la personne qui envoie son chat et surtout les réponses n'arrive plus », puis « par contre il fallait ajouter qu'il ajoute
  son pseudo »)** (demande de fusion « tchat-pseudo »). Essai en ligne le 22/11 à 10 h 36 (marqué essai, parti vers Fabrice
  seul) : envoi accepté par le CRM, conversation suivie toutes les 4 s, aucune erreur : le site marche. Cause trouvée dans le
  code du site : le pseudo n'était demandé qu'au premier message d'une conversation neuve, et jamais à un visiteur qui avait
  déjà envoyé une demande de comparatif ; une conversation ouverte avant le 11/11 (gardée 7 jours après la dernière
  activité) ou un visiteur déjà connu par sa fiche écrivait donc sans nom. Désormais : demandé tant qu'aucun pseudo n'est
  connu, même au milieu d'une conversation (le CRM le garde au premier message qui en porte un) ; le prénom d'une demande
  envoyée pendant la même visite en tient lieu. Tests : visiteur connu par sa fiche et conversation commencée sans pseudo
  (question avant l'envoi, pseudo envoyé, demandé une seule fois), en échec avant la correction. Les réponses : le CRM ne
  range dans le tchat qu'une réponse WhatsApp qui cite le message (« Répondre ») ou commence par « #12 » ; sinon elle part
  dans le fil « Claude ». Fabrice : « j'ai compris qu'il faut faire réponrdre au message pour faire partir la réponse et ce
  n'est pas évident ». Côté CRM (conversation pilote) : transmis le 22/11.
- **Fenêtre volante des garanties sur les logos, 15/12** (Fabrice : « tu pourrais afficher un popup volant du tableau de garantie au survol du logo de la compagnie » ; maquette validée « Ok ») : sur la page d'arrivée et le bandeau des partenaires, survol d'un logo (PC) ou toucher (téléphone) → petite fenêtre avec, par produit proposé dans les offres, une ligne par formule : Hospi., Dentaire, Optique (mêmes données que les tableaux de garanties, aucun prix). Fermeture : souris qui sort, croix, toucher ailleurs, Échap. Compagnie sans tableau (Alptis) : « un conseiller vous le présente sur demande ». Code : `maquette/template.html` (style `.gar-vol`, script avant `profilWhatsApp()`).
- **Vrais tableaux de garanties dans la fenêtre des logos, 15/12 au soir** (Fabrice : « Je voulais les vrais tableau de garantie… s'il y a 4, 5 tableaux de garantie, tu les mets en enfilade » ; maquette validée « Valide ») : la fenêtre des logos montre désormais les pages officielles des PDF des assureurs (tableaux de garanties 2026, sans prix), en images, une à la suite de l'autre : flèches ‹ ›, points, flèches du clavier, glissement du doigt ; boutons par produit ; clic sur la page = PDF complet à cette page. Images : `maquette/images-site/tg/` (61 pages, 23 produits, pages choisies à la main dans chaque PDF de `fabcoh/santeo-tarifs/docs`) ; liste : `maquette/garanties-officielles.json`. Un nouveau PDF ou un changement de tableau chez un assureur = refaire ses images. Alptis : pas de tableau. Remplace le petit tableau « en bref » (PR #132).
- **Logo pour le modèle Meta « carte de visite », 15/12** (demande de la conversation pilote : logo Santéo en PNG paysage, fond blanc, pour l'en-tête d'un modèle WhatsApp ; Meta refuse SVG et WebP) : fichier `maquette/images-site/logo-whatsapp.png` (1200 x 628, tiré de `images-source/santeo.webp`, recadré, fond blanc pur), publié à l'adresse www.santeo.net/images/logo-whatsapp.png. Aucune page du site ne l'affiche.
- **Article du jour, 15/12 : accord préalable de l'Assurance maladie** (chapitre « Comprendre les remboursements », ordre 61 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude ; rédigé par Claude). Chiffres vérifiés sur Service-Public F168 (vérifié le 06/11/2026), lu le 15/12 : actes concernés (orthopédie dento-faciale, apnée du sommeil, certains médicaments contre le cholestérol, appareillages, analyses, transports de plus de 150 km, en série, avion ou bateau, CAMSP et CMPP) ; demande envoyée par l'assuré au service médical de la CPAM ou de la MSA, prescription jointe ; médecin pour le cholestérol, kinésithérapeute pour la prolongation des séances ; « Acte d'urgence » ; silence de 15 jours = accord, 21 jours au plus ; options de fauteuil roulant : 2 mois ; refus écrit avec voies et délais de recours.
- **Article du jour, 14/12 : contraception, ce que rembourse l'Assurance maladie** (chapitre « Comprendre les remboursements », ordre 60 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Chiffres vérifiés sur Service-Public F707 (vérifié le 28/09/2026) et F1100 (vérifié le 29/06/2026), lus le 14/12 : avant 26 ans stérilet, implant, diaphragme, progestatifs injectables et certaines pilules à 100 %, à partir de 26 ans à 65 % ; contraception définitive 80 % ; préservatifs des marques inscrites 100 % sans ordonnance avant 26 ans, 60 % sur ordonnance après ; patch, anneau, cape, spermicides non remboursés ; avant 26 ans consultations, examens (une fois par an), pose et retrait sans avance de frais ; consultation longue santé sexuelle jusqu'à 25 ans ; renouvellement de la pilule par l'infirmier (moins d'un an, 6 mois au plus) ; contraception d'urgence sans ordonnance, gratuite (mineures) ou 100 % (majeures), 3 ou 5 jours ; stérilet au cuivre en urgence 30,50 €, 65 % ou 100 %.
- **Article du jour, 13/12 : ordonnance, durée de validité et renouvellement** (chapitre « Comprendre les remboursements », ordre 59 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Chiffres vérifiés sur Service-Public F33967 (vérifié le 01/01/2026), lu le 13/12 : 3 mois pour la 1re délivrance, traitement d'un an au plus, délivrance par mois ; anxiolytiques 12 semaines ; dépannage du pharmacien (traitement d'au moins 3 mois, dans le mois de l'expiration, 3 mois au plus, remboursé) ; pilule : prescription de moins d'un an, 6 mois au plus ; dispositifs médicaux 12 mois ; lunettes 1 an / 5 ans / 3 ans, 1re délivrance 6 mois, cassées une fois ou 3 ans ; lentilles 1 an / 3 ans ; orthophonie sans durée ; conservation 1 an, 5 ans, 3 ans. Vérifié aussi le 13/12 (A17008) : Smic revalorisé au 01/12/2026 (1 897,35 € brut), le plafond de l'article « arrêt maladie » (2 656,29 €) en tient déjà compte.
- **Accueil remis comme avant, 12/12** (Fabrice, capture de l'accueil inversé en ligne : « remet les infos comme c'était ») : la page d'arrivée revient à l'ordre d'avant la PR #126 (formulaire d'abord, puis logos, trois rectangles et lien du Guide) ; fichier maquette/template.html remis à l'état du commit 04c140d.
- **Accueil inversé, 12/12** (demande de Fabrice : logos et rectangles au-dessus du formulaire ; maquette PC et téléphone comparée à la page en ligne, inconvénient signalé : sur téléphone le formulaire descend d'environ trois écrans ; Fabrice : « Valide ») : sur la page d'arrivée, les logos des assureurs, les trois rectangles et le lien du Guide passent au-dessus du formulaire. À mesurer : le nombre de formulaires remplis avant/après.
- **Guide en catalogue, 12/12** (Fabrice, capture du sommaire : « il faut mieux présenter maintenant avec des fonctions : barre de recherche, thèmes, derniers articles… un vrai catalogue d'information avec tous les articles des sujets tout en conservant actif sans altérer le référencement » ; maquette PC, téléphone et recherche : « Valide ») : la page /guide/ a une barre de recherche (filtre dans le navigateur sur le titre, la description, le thème et les intertitres de chaque article, sans accents ; rien trouvé : WhatsApp, tchat, comparateur), les thèmes en cases avec leur nombre d'articles, les 6 derniers articles, puis tous les articles par thème en cartes (3 colonnes sur PC, 1 sur téléphone) avec la date de mise à jour. Référencement inchangé : même adresse, titre, description, données pour Google (CollectionPage), et tous les liens des articles écrits dans la page.
- **Article du jour, 12/12 : consultation chez le médecin pour un enfant, le remboursement** (chapitre « Comprendre les remboursements », ordre 58 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude ; sujet écarté d'abord : tests angine et cystite en pharmacie, F37682 trop courte et ameli/Légifrance illisibles par robot). Chiffres vérifiés sur Service-Public F10874 (vérifié le 22/10/2026) et F165 (vérifié le 01/10/2026), lus le 12/12 : 70 % du tarif conventionnel avec ou sans médecin traitant ; généraliste secteur 1 35 € (moins de 6 ans, 24,50 €) et 30 € (6-16 ans, 21 €), non Optam base 28 € et 23 € ; pédiatre secteur 1 40 €, 35 €, 31,50 € (28 €, 24,50 €, 22,05 €), non Optam base 34,50 € et 23 € ; psychiatre, neuropsychiatre, neurologue 75 € (52,50 €), non Optam base 42,50 € (29,75 €) ; consultations du 8e jour, 9e et 24e mois à 100 % ; participation forfaitaire de 2 € et franchises non applicables aux mineurs. Exemple fictif signalé comme tel (pédiatre non Optam à 60 €, reste 43,90 €). Point incertain : tarifs à revoir à chaque revalorisation.
- **Article du jour, 11/12 : arrêt maladie, les indemnités journalières du salarié** (chapitre « Selon votre situation », ordre 57 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Chiffres vérifiés sur Service-Public F3053 (vérifié le 01/12/2026), lu le 11/12 : 150 heures ou 1 015 fois le Smic horaire (6 premiers mois), 600 heures ou 2 030 fois (au-delà) ; formulaire papier sécurisé ; téléconsultation 3 jours ; 50 % du salaire journalier de base (÷ 91,25) ; exemple 2 000 € → 65,75 € → 32,87 € ; plafond 1,4 Smic, 2 656,29 € en 2026, 42,97 € au plus ; carence 3 jours (exceptions 48 h et ALD) ; versement tous les 14 jours ; 12 mois sur 3 ans, 3 ans en ALD ; employeur : 1 an d'ancienneté, 48 h, carence 7 jours, 90 % puis 66,66 %, 60 à 180 jours. Point incertain : montants 2026, à revoir avec le Smic 2027.
- **Article du jour, 10/12 (actualité) : APA à domicile, la participation change au 1er janvier 2027** (chapitre « Selon votre situation », ordre 56 ; liste des sujets vide, actualité officielle Service-Public A17778 du 09/12 ; rédigé par Claude). Chiffres vérifiés sur Service-Public A17778, F1802 (vérifié le 08/12/2026), F11678 et F32877, lus le 10/12 : décret publié au JO du 27/11/2026 ; droits ouverts à partir du 01/01/2027 et actualisation annuelle ; seuils 2027 941,37 € et 3 466,83 € (2026 : 933,89 € et 3 439,31 €) ; 0 % à 90 % ; couple : ressources divisées par 1,7 (3 400 € → 2 000 €) ; 60 ans ou plus, GIR 1 à 4 ; pas de plafond de ressources ; révision en urgence ou 2 mois ; recours 2 mois. À reprendre en janvier : l'article « dépendance et APA » cite encore les seuils 2026 (933,89 €).
- **Article du jour, 09/12 : aides auditives, comment sont-elles remboursées** (chapitre « Dentaire, optique et audition », ordre 55 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Chiffres vérifiés sur Service-Public F34781 (vérifié le 24/08/2026), lu le 09/12 : prescription médicale et devis normalisé ; au moins une offre 100 % santé par oreille ; 20 ans et plus : classe 1 plafonnée à 950 €, 60 % d'une base de 400 € (240 €, calcul) ; moins de 20 ans : 1 400 € ; C2S : 800 € (20 ans et plus), 1 400 € (moins de 20 ans, sourd et aveugle), exemple 840 € + 560 € ; accessoires 60 % (LPP). Point incertain : fréquence de renouvellement non écrite (absente de la page).
- **Article du jour, 08/12 : fauteuil roulant, prise en charge intégrale par l'Assurance maladie** (chapitre « Comprendre les remboursements », ordre 54 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Faits vérifiés sur Service-Public F39480 (vérifié le 06/11/2026) et F168, lus le 08/12 : prise en charge intégrale sans avance de frais, usagers temporaires compris ; prescripteurs : médecin, ergothérapeute, masseur-kinésithérapeute ; 150 000 personnes par an (vidéo du ministère des Solidarités) ; 5 types de la liste LPP ; options sur devis, 2 mois au plus, le silence vaut accord ; 15 jours pour un fauteuil modulaire ; renouvellement tous les 5 ans dès 16 ans, 3 ans avant ; reconditionnement. Point incertain : date d'entrée en vigueur non écrite (absente de la page).
- **Tchat rapproché, 07/12** (Fabrice, capture avec une flèche de la bulle vers la droite du formulaire : « tu peux rapproché le chat » ; maquette : « oui ») : sur les écrans de 1 340 pixels et plus, la bulle du tchat est fixée juste à droite de la colonne, à hauteur du formulaire, « Posez-moi vos questions » en dessous ; la fenêtre s'ouvre en dessous, à droite. Téléphone et écrans plus étroits : inchangé (en bas à droite).
- **Titre de la section comparateur, 07/12** (Fabrice : « Comparateur de mutuelle santé gratuit par Comparateur de mutuelle et d'assurance santé ») : le titre de la section de l'accueil devient « Comparateur de mutuelle et d'assurance santé ».
- **Accueil : trois rectangles de même taille, 07/12** (Fabrice, captures : « harmonise les tailles », « aligne les badges ») : sur PC, les trois rectangles ont la même hauteur, « En savoir plus » et les boutons sur la même ligne (titre réservé sur 3 lignes, bouton en bas) ; sur téléphone, rien ne change (un rectangle par ligne). Publié seul : l'inversion logos/rectangles au-dessus du formulaire (branche claude/accueil-inverse) attend toujours sa validation.
- **Article du jour, 07/12 : cure thermale, remboursement et rôle de la mutuelle** (chapitre « Comprendre les remboursements », ordre 53 ; liste des sujets vide et aucune actualité officielle du jour sur les remboursements : sujet choisi par Claude parmi ceux que le Guide ne traitait pas ; rédigé par Claude). Chiffres vérifiés sur Service-Public F751 (vérifié le 01/01/2026), lu le 07/12 : 12 affections ; 18 jours ; une cure par année civile ; 70 %, 70 %, 65 % ; plafonds 14 664,38 €, 21 996,57 €, 29 328,76 €, 36 660,95 € ; transport 55 % (train 2e classe) ; hébergement 65 % de 150,01 €, soit 97,50 € ; indemnités journalières : 48 060 € pour 2026, +24 030 € ; ALD, accident du travail, hospitalisation (80 %, 65 %).
- **Article du jour, 06/12 (actualité) : fertilité et PMA, ce que rembourse l'Assurance maladie** (chapitre « Selon votre situation », ordre 52 ; liste des sujets vide, actualité officielle choisie selon la procédure ; rédigé par Claude, aucun conseil médical). Chiffres vérifiés sur Service-Public, lus le 06/12 : A19138 (17/11/2026 ; courriel la semaine du 16/11/2026 aux 29 ans ; près d'un couple sur quatre, rapport de février 2022 ; risque multiplié par 2 entre 30 et 40 ans ; autoconservation : femmes de 29 ans au 37e anniversaire, utilisation jusqu'à 45 ans ; hommes de 29 ans au 45e anniversaire, utilisation jusqu'à 60 ans), F31462 (100 % pour 6 inséminations et 4 FIV au plus ; 43e, 45e et 60e anniversaires ; délai de réflexion d'un mois ; même prise en charge pour tous), F164 (dépassements non pris en charge par l'Assurance maladie). Non écrit : le remboursement de l'autoconservation sans motif médical (ameli non lisible directement), renvoi vers la caisse.
- **Article du jour, 05/12 (actualité) : bronchiolite du nourrisson, traitements préventifs mieux remboursés** (chapitre « Selon votre situation », ordre 51 ; rédigé par Claude, aucun conseil médical). Chiffres vérifiés sur Service-Public, lus le 05/12 : A19050 (26/08/2026 ; 30 % puis 65 % depuis le 31/08 ; près de 30 % des moins de 2 ans ; moins de 2 mois ; sixième jour, au moins 5 mois ; fin du 7e à fin du 8e mois ; jusqu'à 6 mois ; 100 % à la maternité), F164 (100 % du 1er jour du 6e mois à 12 jours après), F968 (14 premières semaines, déclaration en ligne), F165 (franchise : mineurs et femmes enceintes exonérés).
- **Accueil : trois rectangles et section comparateur, 05/12** (Fabrice : « Dans les rectangle tu dois essayer d'attirer et pas de dire des banalités » ; simulateur de remboursement (+) avec avantages et « présentée à titre indicatif et ne saurait engager le site », ouvert dans une fenêtre ; tchat sur WhatsApp (+) : à votre rythme, discret, disponible, traçabilité, IA qui prend le relais, suivi des demandes ; CAPI FINANCE Santéo (+) : comparer, nouvelles offres, outils modernes, sérieux du suivi ; « occuper plus d'espace » ; « Le comparateur de mutuelle doit figurer en bonne place pour que Google le comprenne » ; modèle validé : « Oui valide ») : textes Mon idée ; nouvelle section toujours visible « Comparateur de mutuelle santé gratuit » (texte + 3 étapes) avant le pied de page. Pas de témoignage écrit au nom de Claude ni d'un client inventé.
- **Logos plus gros sur l'accueil, 05/12** (Fabrice, capture de son téléphone : « Je trouve les logo pas bien afficher. Utilise le logo des logo en plus gros qui en entouré ») : cadres égaux, 7 sur une ligne sur PC (environ 130 × 72), 3 par ligne sur téléphone (environ 100 × 64), le logo occupe tout le cadre. Sa capture montrait aussi la page coupée à droite : non reproduit de 360 à 1 200 pixels de large (ma meilleure explication, non vérifiée : affichage « version ordinateur » du navigateur ou zoom).
- **Page d'accueil, 05/12** (Fabrice, après le rapport sur la page d'accueil : « Fait les modifications a n'annonce pas le nombre de partenaires et retire de lînombre orias de la page d'accueil ... eh mettre par défaut régime secu et sans être rouge ») : encadré « Plusieurs assureurs partenaires » (plus de « 7 ») ; numéro ORIAS retiré de l'encadré « Courtier depuis 1992 » (« CAPI FINANCE, courtier en assurance ») et du pied de page ; il reste dans les mentions légales (obligation d'information du courtier). Régime : « Sécurité sociale » par défaut, jamais en rose. Tests ajoutés.
- **Fermeture temporaire de Révoluo, RF50 et RF100 au 31/12/2026, 04/12** (Fabrice, relayé par « comparateur claude » : « tu peux aussi ajouter la fermeture temporaire de Révoluo et RF50 et RF100 au 31/12 sur Site web, comparateur claude et santéo ») : le site embarque le nouveau moteur (santeo-tarifs a077652). Jusqu'au 30/12, une ligne rouge « ⚠ Fermeture temporaire le 31/12/2026 » sous le prix de chaque offre Révoluo (pastille « alerte » du moteur) ; à partir du 31/12 (date du visiteur), le moteur ne rend plus aucune offre Révoluo. Testé avec une date simulée au 31/12 : 0 offre Révoluo. À revoir après le 31/12 : la liste « Gammes comparées » des mentions cite encore Révoluo (texte fixe), et le catalogue.
- **Article du jour, 04/12 (actualité) : le nouveau relevé annuel de l'Assurance maladie** (chapitre « Comprendre les remboursements », ordre 50 ; liste des sujets vide, actualité officielle choisie selon la procédure ; rédigé par Claude). Chiffres vérifiés sur Service-Public, lus directement le 04/12 : A19017 (31/07/2026 ; compte ameli, « Frais de santé » puis « relevé annuel » ; seul téléservice pour le montant des séjours à l'hôpital), F165 (participation de 2 €, 4 par jour soit 8 €, 35 par an soit 70 € ; franchises 1 €, 4 €/jour, 4 €, 8 €/jour, 70 €/an), F20314 (exemple généraliste 30 €, 19 €, 11 €, 9 €, 2 €), F11616 (une semaine ; fin du même trimestre civil 2 ans après).
- **Page d'arrivée habillée, 03/12** (Fabrice : « Il faut habiller la page… il faut lui faire occuper la page entière ; Logo espace recadrage » ; « Validation ») : sous le formulaire, avant « Voir mes offres » : « Nos assureurs partenaires » (logos dans des cartes de même taille, sans la vague ni le badge IA, Avenir recadré), quatre encadrés (Mon idée : devis gratuit par e-mail sans engagement ; 7 assureurs partenaires ; courtier depuis 1992, ORIAS ; un conseiller par le tchat ou WhatsApp) et un bouton vers le Guide de la mutuelle (pas de titres d'articles sur l'accueil, règle du test).
- **Article du jour, 03/12 (actualité) : le remboursement des protections périodiques réutilisables** (chapitre « Jeunes et premier emploi », ordre 49). Chiffres vérifiés sur Service-Public, lus directement le 03/12 : A18883 (depuis le 1er octobre 2026 ; moins de 26 ans et bénéficiaires de la C2S ; 60 %, 100 % pour la C2S ; 2 produits par an), F10027 (plafonds de la C2S : 10 421 €, 14 069 €), F20314.
- **Formulaire d'arrivée allégé et en deux temps, 03/12** (Fabrice : « Retire les titres offres de mutuelle… Il faut aleger même les champs sont trop grands. Ajoute les logos prévu en bas du comparateur. Une fois rempli la première partie tu dévoile la seconde » ; « Oui ») : plus de titre d'étape ; champs plus petits ; logos des partenaires sous le formulaire (remis en bas des offres après « Voir mes offres ») ; civilité, prénom, nom, téléphone, e-mail, accord et bouton n'apparaissent qu'une fois la date de naissance et le code postal corrects.
- **Article du jour, 02/12 (actualité) : l'appli carte Vitale et la feuille de soins** (chapitre « Comprendre les remboursements », ordre 48 ; liste des sujets vide, actualité officielle choisie selon la procédure). Chiffres vérifiés sur Service-Public, lus directement le 02/12 : A19161 (depuis le 23 novembre, FranceConnect par l'appli carte Vitale ; publiée le 30/11/2026), A19069 (feuille de soins de médecin envoyée en photo depuis l'appli Compte Ameli : 100 € au plus, 5 demandes sur 30 jours, feuille gardée 27 mois), F11616 (délai pour envoyer une feuille papier ; exemple du 30/06/2028), F265, A18126, A17693, F20314, F167.
- **Formulaire dès l'arrivée pour tous, 01/12** (Fabrice : « Tu peux mettre en ligne » ; choix « Formulaire pour tous ») : la page normale de www.santeo.net s'ouvre sur « Vos offres de mutuelle en 1 minute » et les coordonnées ; sauf ?arrivee=0 (ancienne page), le lien WhatsApp avec code (client connu : offres directes, comme décidé le 28/11) et les tests automatiques (navigator.webdriver ; ?arrivee=1 force le formulaire).
- **Demande dès l'arrivée et civilité obligatoire, 01/12** (Fabrice : « je veux recevoir sa demande des le départ » ; puis vers 19 h, par la pilote : « tampis on le rend obligatoire pour le moment », le CRM Santéo refusant une demande sans civilité) : sur la page d'essai ?arrivee=1, la demande part au clic sur « Voir mes offres » (offre null, champ etape « arrivee », une fois par visite ; accepté par le CRM WhatsApp depuis 18 h 02) ; la demande avec une offre porte etape « offre ». Civilité de nouveau obligatoire (Mme / M.) dans la fenêtre de devis et dans le formulaire d'arrivée, envoyée à chaque fois.
- **Formulaire dès l'arrivée, en essai, 01/12** (Fabrice : « On a aucun retour proposes moi une page en maquette avec formulaire a remplir des son arrivée ; Tu changes la phrase sans vous découvrir » ; « Il manque des mentions a clique » ; « Les infos de votre accord doivent etre masque » ; « oui sauf pour tous dans un premier tems ») : en ligne seulement à l'adresse www.santeo.net/?arrivee=1 ; la page normale ne change pas. Accroche (Mon idée) « Vos offres de mutuelle en 1 minute : votre profil et vos coordonnées, puis vos offres s'affichent » ; prénom, nom, téléphone, e-mail, accord facultatif, « Votre accord » (masqué, souligné) et « Mentions légales » à cliquer ; « Voir mes offres » montre besoins et offres sans flou ; la fenêtre de devis est déjà remplie. Rien n'est envoyé au clic sur « Voir mes offres » : le CRM exige une offre dans chaque demande ; la demande part quand le visiteur choisit une offre.
- **Article du jour, 01/12 : le dentaire des enfants et des jeunes** (chapitre « Dentaire, optique et audition », ordre 47 ; dernier sujet de la liste). Chiffres vérifiés sur Service-Public, lus directement le 01/12 : F243 (examen gratuit de 3 à 24 ans, soins dans les 6 mois sans avance de frais sauf inlays-onlays, prothèses, orthodontie), F33956 (soins à 60 % ; détartrage 28,92 € ; majoration de 15,70 % avant 13 ans ; orthodontie commencée avant le 16e anniversaire, semestre 193,50 €), R1427 (accord préalable, réponse au plus tard le 15e jour), F20314. F33956 date du 30/01/2026. Retiré : le scellement des sillons (aucune page trouvée) ; reformulé : « Pour être pris en charge, le traitement doit commencer avant le 16e anniversaire ».
- **Fenêtre de devis : sans civilité ni WhatsApp, sélection rappelée, 30/11** (Fabrice : « RETIRE LA CIVILITE » ; « RETIRE CONTINUER SUR WHATSAPP, tu laisses juste Recevoir mon devis par mail » ; « si il a cocher plusieurs offres, recevoir mon devis par mail, Tu rappels sa selection ») : le champ civilité est masqué (civilite envoyée vide, acceptée par le CRM depuis le 30/11) ; bouton « Continuer sur WhatsApp » masqué ; quand le visiteur a coché au moins 2 offres à comparer et demande le devis de l'une d'elles, « Votre sélection » liste les offres cochées (celle cliquée en couleur), et la demande porte offres_selectionnees (liste) et, dans « besoins », la ligne « Offres sélectionnées : … » pour que l'équipe la voie dans la note du CRM sans changement du CRM.
- **Civilité facultative dans la demande de devis, 30/11** (Fabrice : « retire l'obligation de la civilité » ; par la pilote vers 12 h 58 : « demande au site de rendre la civilité facultative », sans attendre) : libellé « Civilité (facultatif) », plus de message ni de rouge si elle est vide, le curseur va au prénom ; civilite envoyée vide si rien n'est choisi. Le CRM WhatsApp (PR #811, lu dans main : civilité vide acceptée, Madame/Monsieur sinon) et le CRM Santéo l'acceptent, publication par Manus lancée à 12 h 57.
- **Article du jour, 30/11 : les soins à l'étranger, carte européenne et complémentaire** (chapitre « Selon votre situation », ordre 46). Chiffres vérifiés sur Service-Public, lus directement le 30/11 : F34441 (CEAM à demander 20 jours avant ; valable 2 ans au plus ; renouvellement 2 mois avant ; certificat provisoire de 3 mois ; une carte par personne, enfants de moins de 16 ans compris), F213 et R17466 (cerfa 12267), A17459, F20314. Retiré avant publication : l'« autorisation préalable » pour les soins programmés (lue dans aucune page téléchargée ; cleiss.fr et europa.eu refusés par le proxy) ; l'article renvoie vers la caisse.
- **Article du jour, 29/11 : la maternité, remboursements de la grossesse et de l'accouchement** (chapitre « Selon votre situation », ordre 45). Chiffres vérifiés sur Service-Public, lus directement le 29/11 : F164 (100 % du 1er jour du 6e mois au 12e jour après l'accouchement ; 2 premières échographies à 70 % ; hébergement à plus de 45 minutes, 5 nuitées au plus), F963 (7 visites obligatoires), F968 (déclaration dans les 14 premières semaines), F165 (exonérations, forfait urgences non demandé), F200 (forfait hospitalier 23 €), F20314.
- **Lien WhatsApp « Voir les offres Santéo », 28/11** (Fabrice, par la pilote : « Lien direct avec les infos du client directement pré-rempli, uniquement date de naissance, CP, régime » ; offres sans flou : « oui » ; mise en ligne : « Oui valide », vers 13 h 12) : adresse du modèle Meta offres_site_santeo = https://www.santeo.net/?src=whatsapp&c={code}. La page échange le code UNE fois contre {dateNaissance, codePostal, regime} à la porte /api/site/profil du CRM (adresse tirée de envoi_crm), préremplit les champs vides, ramène le régime à 4 choix (Alsace-Moselle, TNS, Indép. Alsace-Moselle, Sécurité sociale), affiche les offres sans flou et la ligne « Nous avons repris… », retire c de l'adresse (gardé pour la visite, sessionStorage) et le renvoie avec la demande (champ c). Code inconnu : réponse {} et page normale. Mesure : arrivee_whatsapp.
- **Soins dentaires et généraliste, 28/11** (suite de la demande de Fabrice ; données publiées par « comparateur claude » le 28/11, commit 82392af : extras.dentS et gammes.honoG, aussi pour APRIL) : ligne « Soins dentaires » en tête du poste Dentaire (détail et tableau de comparaison) ; « Médecin généraliste » lit honoG, sinon la valeur des consultations OPTAM. build.py lit honoG et dentS des produits APRIL (« n.c. » quand le produit n'en a pas). Le nom d'une offre APRIL donne aussi le produit (« APRIL · Santé Mix Proximité · Niv. 2 »). Vérifié sur 44 offres (65 ans, Paris) : 4 offres APRIL sans valeur publiée affichent « Non communiqué ».
- **Logos dans le tableau de comparaison, 28/11** (Fabrice : « Logo manque ») : logo de la compagnie en tête de chaque colonne, puis le nom de la garantie (« Santé Mix Proximité · Niv. 2 ») au lieu de « APRIL · Niv. 2 » ; en-têtes alignés en haut.
- **Détail des garanties, 28/11** (Fabrice : « oui ajoute la ligne généraliste et remb des soisns dentaires » ; « et le logo au dessus » ; « tu n'écris pas non couvert tu ajoutes un trait ») : ligne « Médecin généraliste (OPTAM) » (donnée honoG du comparateur de Claude quand la gamme l'a, aujourd'hui Cap NR seulement ; sinon la valeur des consultations OPTAM, comme l'ancienne ligne « Médecins et spécialistes ») ; lignes renommées « Spécialistes (OPTAM) » et « Médecins (hors OPTAM) » ; logo de la compagnie en haut du détail ; « Non couvert » remplacé par un trait (détail, tableau de comparaison, précisions des cartes). Le détail et le tableau de comparaison utilisent maintenant les mêmes lignes (lignesDetail). Soins dentaires : aucune donnée dans garanties.json (seulement prothèses, implants, orthodontie) — demandé à « comparateur claude ».
- **« Plus de résultats » : 6 offres de plus à chaque clic, 28/11** (Fabrice : « QUAND JE CLIQUE SUR VOIR PLUS D'OFFRES TU AJOUTES LES 2 LIGNES SOIT 6 BAGES » ; « agrandir et centrer ») : avant, un clic montrait toutes les offres d'un coup ; maintenant 6 de plus par clic (2 lignes sur PC). Bouton plus grand, centré. Tests : boucles « Plus de résultats » portées à 40 clics (88 offres = 14 clics).
- **Fenêtre de devis plus compacte, 28/11** (Fabrice : « mettres les hospita hono sur la meme ligneet la taille du prix moins grade » ; « tu retires la phrase un conseiller ... tu laisses juste le titre ») : phrase d'introduction retirée (PC et téléphone), les quatre étiquettes de garanties de « Votre choix » sur une seule ligne et plus petites, prix plus petit.
- **Logos partout, 28/11** (Fabrice : « IL FAUT LES LOGOS PAROUT » ; « ET EN TOUT PETIT LE NOM DE LA AGARANTIE ») : les offres APRIL (clé « APRIL », gamme « APRIL <produit> ») n'avaient pas de logo ; la compagnie est maintenant retrouvée aussi par le début du nom de la gamme. Avec un logo, le nom de la compagnie n'est plus écrit (gardé pour les lecteurs d'écran) et le nom de la garantie est en tout petit ; sans logo, le nom de la compagnie reste écrit. Vérifié : 77 offres sur un profil de 65 ans, toutes avec un logo (MCCI, Avenir Mutuelle, La Mutuelle Verte, APRIL, Révoluo).
- **Logos des compagnies sur les offres, 28/11** (Fabrice, par la pilote : « il faut juste une option avec logo ou sans logo » ; « Oui, on a l'accord, fais le modèle » ; « oui ») : avec logos, chaque carte montre le logo et le nom de la compagnie, le nom de la formule, le tarif et « Cette offre m'intéresse » (fenêtre de devis inchangée) ; volet, tableau, détail et fenêtre de devis nomment la compagnie au lieu de « Option N ». Puis Fabrice : « non tu le met pour tout le monde avec logp » : logos pour tous les visiteurs, pas de tirage au hasard ; ?logos=0 montre l'ancienne présentation ; les tests automatiques (navigator.webdriver) gardent l'ancienne, ?logos=1 la force (vérifiée par captures). Le réglage part avec « formulaire_ouvert », « generate_lead » et chaque demande ou message de tchat (champ version_page) ; le CRM l'ignore encore (lot demandé par la pilote au Développement). Logos : ceux du bandeau des partenaires.
- **Article du jour, 28/11 : l'affection de longue durée (ALD), ce qui reste à payer** (chapitre « Selon votre situation », ordre 44). Chiffres vérifiés sur Service-Public, lus directement le 28/11 : F34068 (ALD 30, 31, 32 ; protocole ; 100 % sur la base), F165 (forfait de 32 € non appliqué aux actes liés à l'ALD et inscrits au protocole ; participation de 2 € ; franchises 1 €, 4 € par transport, plafond 70 € ; urgences 23 €, 9,96 € en ALD), F200 (forfait hospitalier 23 € et 17 €), F2951 (transports 55 %, 100 % en ALD), F33956 (actes dentaires liés à l'ALD à 100 %), F33950, F20314. Correction : la page ALD est F34068 (F34045 n'existe pas).
- **Demande de devis en fenêtre, 27/11** (Fabrice : « dans le petit comparateur ajoute recevoir mon devis par mail dans les 2 endrois » ; « lorsque on clique sur recevoir mon mail alors tu ouvres un popup pour remplir ses infios » ; « tu masque la demande du bas, mais tu ajoutes les infos lègalesen petit il faut que ce soit très léger » ; « EN PLUS PETIT LE POPUP » ; « Validation ») : l'étape 4 devient une fenêtre (`<dialog id="form-panel">`, titre *Recevoir mon devis par mail*), ouverte par « Recevoir mon devis » des cartes, par le lien *✉ Recevoir mon devis par mail* (*Devis par mail* sur téléphone) de chaque offre du volet « Comparer », et par les boutons du tableau de comparaison (ex-*Cette offre m'intéresse*). Infos légales en petit et en gris ; case d'accord inchangée (facultative). La civilité reste (petite liste Mme / M.) : le CRM refuse une demande sans civilité (`siteDemandeFlux.ts`, lecture seule) ; la retirer demande d'abord un changement côté CRM. Sur téléphone, la phrase d'introduction et les étiquettes de garanties de « Votre choix » sont masquées pour que la fenêtre tienne dans l'écran. Corrigé au passage : deux accolades orphelines avant `/* Formulaire */` faisaient ignorer la règle CSS suivante (`.chosen-box`, point noté plus tôt) ; elle s'applique désormais. Tests : fenêtre ouverte et modale, titre, infos légales ≤ 12 px, croix qui ferme, devis depuis le volet sur la bonne offre, boutons du tableau.
- **Article du jour, 27/11 : la prévention et le dépistage remboursés** (demande de fusion « article-prevention », chapitre
  « Comprendre les remboursements » ; texte : Mon idée, rédigé par un agent, relu par Claude ; reprise de l'article du jour à la
  demande de Fabrice du 26/11). Vérifié sur Service-Public, lu directement le 27/11 : F218 (sein 50 à 74 ans tous les 2 ans à
  100 % sans avance de frais, côlon-rectum 50 à 74 ans tous les 2 ans, col de l'utérus 25 à 65 ans à 100 %, ostéodensitométrie
  70 % de 39,96 €), A17677 (Mon bilan prévention à 18-25, 45-50, 60-65 et 70-75 ans, 100 % sans avance de frais,
  kinésithérapeutes depuis le 01/10/2026), F704 (vaccin DTP 65 % sur prescription), F243 (M'T dents de 3 à 24 ans), F714, F700,
  F723, F767, F724, F33924, F170, F707, F20314, F165. Rien de ameli.fr, Légifrance ni sante.gouv.fr. Non écrit faute de source :
  ROR à 100 % jusqu'à 17 ans, rythme du dépistage du col, « forfait prévention » des complémentaires. Dossier Dropbox des
  supports : toujours les 4 fichiers vides du 18/11.
- **Date de naissance avec une année impossible (Fabrice, 27/11, capture de son téléphone : « 21/04/5966 », « Bug »)** (demande
  de fusion « date-annee », correction fusionnée par Claude). Le site refusait bien la date mais disait « vérifiez le jour et le
  mois », en petit gris à côté du titre. Désormais : *L'année 5966 n'est pas possible : vérifiez l'année de votre date de
  naissance.* (même chose pour le conjoint), et tout message de saisie à corriger s'affiche en rouge gras. Repéré, laissé tel
  quel : une date comme le 31/02 est acceptée (le calcul de l'âge ne vérifie pas le nombre de jours du mois) ; à corriger dans
  un lot à part si Fabrice le souhaite. Sa capture montre aussi la page en mode « ordinateur » sur son téléphone (largeur
  coupée à droite) : à vérifier par lui (réglage « version ordinateur » du navigateur).
- **Titre des offres (Fabrice, 26/11 : « Remplace Les offres pour vous / 74 offres atteignent vos niveaux, sur 84 calculées pour
  votre profil. / Par ce seul texte … Comparez jusqu'à 3 offres entre elles (icone étoiles) »)** (demande de fusion
  « titre-comparez », modèle montré à Fabrice). Titre de l'étape 3 : *Comparez jusqu'à 3 offres entre elles ☆* (Vos mots, étoile
  jaune) ; le nombre d'offres n'est plus affiché quand les offres sont là (gardé pour les lecteurs d'écran) ; les messages
  « Indiquez votre date de naissance… » et « Aucune offre… » restent visibles.
- **Étoiles de « Comparer » qui s'allument l'une après l'autre (Fabrice, 26/11 : « Les étoiles de comparer doivent s'allumer
  lentement chacun son tour sans arret tu comprend »)** (demande de fusion « etoiles-vague », modèle montré en vidéo). Sur les
  offres non choisies, l'étoile passe au jaune et grossit un peu, une offre par seconde, cycle de 6 s, sans fin ; rien ne bouge
  pour les visiteurs qui ont demandé moins d'animations.
- **Conjoint sans fond rose (Fabrice, 26/11 : « pas de fond rouge sur le conjoint le champs n'est pas obligatoire »)** (demande
  de fusion n° 80, correction fusionnée par Claude). La case du conjoint reste neutre quand elle est vide ; rose seulement si
  une date est commencée sans être complète. Test en échec avant la correction ; en ligne, vérifié sur PC et téléphone.
- **Effet sur « Comparer cette offre » (Fabrice, 26/11 : « tu peux créer un effet comparer cet offre donne moi des idee », puis
  « il faut qu'il puisse voir ...commparer cette offre »)** (demande de fusion « effet-comparer », modèle montré à Fabrice ; Mon
  idée). Halo doré qui pulse deux fois sur les boutons des 3 premières offres quand elles apparaissent, une seule fois par
  visite ; étoile qui s'allume en jaune et tourne au survol ; une fois choisie, fond jaune clair, étoile jaune avec un petit
  « pop ». Rien ne bouge pour les visiteurs qui ont demandé moins d'animations.
  Puis « il faut le mettre dans une couleur pastelle beige » : bouton beige pastel (fond #f6eedf, texte brun, contraste 6,2).
  Puis « non pas terrible retire jsute le contour pour voir » : contour retiré.
  Puis « Retire le fond également » : ni fond ni contour, texte brun et étoile seuls.
  Puis « Je veux comparer cette offre au niveau de l'étoile en haut / ___☆ comparer ___ / Badges » : *☆ Comparer* posé sur le
  trait du haut de chaque carte, à la place de l'étoile ; choisie : *★ À comparer* en jaune ; au-delà de 3 : *☆ 3 au maximum*.
- **Conjoint et enfants mineurs toujours visibles ; phrase du simulateur retirée (Fabrice, 26/11 : « il faut une case Conjoint
  date de naissance et nombre d'enfant mineurs ( 1, 2,3 ...) / fait moi une présentation » ; « Combien vous serait remboursé un
  soin ? Accéder au simulateur de remboursement Sécu / retire cette phrase de cet emplacmenet »)** (demande de fusion
  « conjoint-enfants », modèle montré à Fabrice). Étape 1 : *Naissance du conjoint* (téléphone : *Conjoint*) et *Enfants
  mineurs* (téléphone : *Enfants*, 0 à 6) visibles d'emblée, à la place des liens « Conjoint (+) » et « Enfant (+) » ; largeurs
  revues pour tenir sur une ligne dès 1 060 px. La phrase au-dessus des offres est retirée ; le simulateur reste dans le pied
  de page.
- **Tarif 2027 sous le tarif (Fabrice, 26/11 : « il faut vraiment réduite les tarifs … il fait ajouter en plus petit et gris
  le tarif en dessous (55,05€ en 2027) », puis « tu n'endiques que les tarifs que tu as »)** (demande de fusion « tarif-2027 »,
  modèle montré à Fabrice). Sous le tarif 2026 de chaque offre qui a une grille 2027 (Avenir Mutuelle seulement au 26/11 :
  5 gammes, tarifs du moteur `fabcoh/santeo-tarifs`, option `prix2027`, âge atteint en 2027) : *(81,42 € en 2027)* en petit
  et gris ; rien sur les autres offres. Sa capture montrait l'ancienne version (gros tarif, « Petit prix ») : le site en ligne
  avait déjà la cotisation réduite (PR n° 75) ; probable copie gardée par son navigateur.
  Puis « il faut laisser l'espacé de la ligne pour le tarifs meme si il est abs pour pour cohésion » : la ligne garde sa place,
  vide, sur les offres sans tarif 2027.
- **Comparer cette offre (Fabrice, 25/11, par la relais : « on a va ajouter comparer cette offre avec une autre … il pourra
  selectionner jusqu'a 3 offres … tarif le mois cher au plus cher », « Comparer cette offre / un volet a doite avec les offres
  qui s'affiche » ; puis ici : « je crois que les étoiles pourrait mieux servir a comparer / tu écris comparer cette offre et
  l'étoile se place au dessus »)** (demande de fusion « comparer-offres », qui reprend aussi les cartes de la demande n° 74,
  fermée). Sous le prix de chaque carte : *☆ Comparer cette offre* ; choisie, l'étoile ★ se place au-dessus de la carte et le
  bouton devient *★ À comparer · retirer* ; 3 au plus (les autres boutons : *3 offres au maximum : retirez-en une*). Volet à
  droite (en bas sur téléphone) : les offres choisies (Option N et prix, sans nom d'assureur, comme sur les cartes), une croix
  pour chacune, *Comparer les garanties* (dès 2 offres). Fenêtre *Détail des garanties* : une colonne par offre, de la moins
  chère à la plus chère, les mêmes lignes que le détail d'une offre, *Cette offre m'intéresse* en tête de chaque colonne
  (circuit existant). Une offre qui n'est plus proposée (profil ou besoins changés) sort de la comparaison. Les étoiles
  automatiques « les plus proches de la demande » sont retirées. Non fait : la meilleure valeur de chaque ligne mise en avant
  (proposition de la relais, non demandée par Fabrice).
- **Niveaux en vert et étoiles (Fabrice, 25/11 : « les infos contenu dans le comparateur … doivent ressortir propose moi des
  modèle de couleur », « les tailles sont ok », planche de 6 modèles puis 2 ; « je t'ai juste demandé de changer / retire petit
  onglet petit prix et ajoute une "étoile " sur les 3 mutuelles qui sont les plus proches de sa demande au tarif le moins
  chère », « écriture verte et tu laisse le fond vert »)** (demande de fusion « etiquette-verte-etoiles », modèle montré à
  Fabrice). Niveaux des offres en écriture verte sur fond vert clair (modèle F), tailles inchangées ; « Petit prix » retiré ;
  étoile (★, sans texte) sur 3 offres : parmi celles qui atteignent les niveaux demandés, le moins de niveaux en trop sur les
  postes demandés, puis le prix le plus bas ; sans besoin indiqué, aucune étoile. Point soumis à Fabrice : une offre moins
  chère qui couvre plus que demandé n'a pas d'étoile avec cette règle.
  Puis (Fabrice, 25/11) : « les libellés, c'est juste les libellés que tu mets en vert » (noms des postes en vert),
  « retire le fond vert et met les textes des % en vert », « réduit la taille de cotisation » (1,4 rem au lieu de 1,75 ;
  « /mois » était déjà là) ; puis « Réduit la taille des cotisation c'est quoi cette taille trop grande » : 1,15 rem
  (1,1 rem sur grand écran).
- **Curseurs sur le flou, puis « Valider » (Fabrice, 25/11, après la mise en ligne du flou : « Il y a un bug dans le
  foutage et le choix des besoins / Il suffit de cliquer sur le foutage pour ouvrir les garanties en plus elle ne sont pas a
  zéro / Tu cliquer sur une et cela sélectionne une autre garanties / Mon avis le sélecteur des besoins au dessus du foutage
  devrait être pro actif / … Curseur / dentaire optique / Hospitalisation Honoraires / Avec un aperçu des niveaux de pour
  chaque poste modifie depuis le curseur / Valider »)** (demande de fusion « besoins-sur-le-flou », modèle montré à
  Fabrice). Sur le flou : les curseurs Dentaire, Optique, Hospitalisation, Honoraires (2 × 2, aussi sur téléphone), le niveau
  de chaque poste écrit au-dessus de son curseur, reliés aux curseurs du haut ; *Valider* dévoile les offres et remonte à
  leur titre ; *ou voir toutes les offres* gardé. Les offres ne se dévoilent plus d'elles-mêmes au premier curseur. Bugs
  signalés : non reproduits sur iPhone et PC simulés (toucher le flou n'ouvre rien ; curseurs à zéro au départ ; toucher le
  rail dentaire règle le dentaire seul) ; à vérifier par Fabrice sur son téléphone avec la nouvelle version.
  Avis demandé par Fabrice : mise en ligne avec mesure (Mon idée) ; « VALID2 » : compteurs Google `besoins_valides` (nombre de
  postes réglés) et `offres_sans_besoins`, seulement après accord aux cookies ; à relire dans deux semaines.
- **Offres floutées tant qu'aucun besoin n'est indiqué (Fabrice, 25/11 : « TU DOIS FLOUTER LES RESULTATS ET SUR LE FLOU
  DEMANDER / Indiquer vos besoins pour dévoiler les offres avec la photo des curseur »)** (demande de fusion
  « offres-floues », modèle montré à Fabrice). Les offres et « Plus de résultats » sont floutées et inactives ; au-dessus,
  une carte avec un dessin de trois curseurs, *Indiquez vos besoins pour dévoiler les offres* (Vos mots), un bouton
  *Choisir mes besoins* qui ramène aux curseurs, et *ou voir toutes les offres* (Mon idée, pour ne pas bloquer un visiteur
  sans besoin particulier). Le premier curseur poussé ou la première précision dévoile les offres pour toute la visite.
  Tests : les tests qui cliquent une offre la dévoilent d'abord ; nouveau test du flou (en échec sans la modification).
  Trouvé en passant : `test-comparateur.js` lit la page `maquette/comparateur-santeo.html`, qui n'est pas dans le dépôt et
  n'est reconstruite que par `build.py` sans `--site` ; depuis le 22/11 je ne la reconstruisais pas, donc ses
  « ERREURS: aucune » des demandes n° 67 à 71 portaient sur une page ancienne. Reconstruite, la suite signalait une attente
  dépassée (5 offres affichées au lieu de 6 depuis le comparateur à curseurs) : corrigée ici. Désormais : reconstruire la
  maquette avant chaque passage de `test-comparateur.js`.
- **Icône « Posez vos questions à notre IA » (Fabrice, 25/11 : « a l'emplacement de la croix rouge mettre une icone sympa
  type oiseaux sur icone whatsapp / Posez vos questions à notre IA / fait moi un modèle », puis « petit par trop gros »)**
  (demande de fusion « icone-ia »). Chaque offre : en haut à droite, l'oiseau (immobile, 34 px) avec une petite pastille
  WhatsApp et *Posez vos questions / à notre IA* (Vos mots) ; le lien ouvre WhatsApp vers la ligne 86 46 avec *Bonjour, je
  viens du comparateur du site Santéo. J'ai une question sur l'option N à X € par mois.* (Mon idée). Deux suites « ERREURS:
  aucune ». Délégué à la protection des données : Fabrice, 25/11 : « il ne faut pas rendre public le numéro de dpo » ; rien
  n'est publié sur le site à ce sujet.
- **Article du jour, 23/11 : au-delà des remboursements, téléconsultation, assistance, réseaux de soins** (demande de fusion
  « article-teleconsultation », chapitre « Choisir sa mutuelle » ; dernier sujet de la semaine « la mutuelle et ce qu'elle
  apporte » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public : F34696 (27/06/2026 :
  conditions, parcours de soins et exceptions, vidéo ou téléphone, alternance avec le cabinet, médecin du même territoire,
  tarifs 25, 23, 30, 42,50, 50,20, 23 et 32 €, tiers payant ALD, grossesse, C2S, arrêt de travail de 3 jours au plus),
  F303 (01/09/2026 : 3 jours « en principe » pour être indemnisé, médecin traitant ou son remplaçant, sage-femme référente,
  prolongation à distance si vu en personne dans les 12 derniers mois), A18975 (loi n° 2026-534 du 25/06/2026, 3 jours
  renouvellement compris depuis le 27/06/2026), F165 (2 € de participation, exonérations, non remboursée par un contrat
  responsable), F20314 (contrat responsable « le plus couramment commercialisé », ticket modérateur des honoraires pris en
  charge, liste des services d'assistance), F33950, F33956, F34781 (100 % Santé). Par recherche seulement : ameli.fr (70 %,
  15,50 € versés pour 25 €, sociétés de téléconsultation agréées), DGCCRF, HAS, Légifrance (article L863-8 : libre choix,
  critères objectifs, pas d'exclusivité, numerus clausus des seuls opticiens, pas de modulation pour les médecins,
  information des adhérents), DREES 2024, IGAS 2017. Corrigé à la relecture : « mieux remboursée dans le parcours » remplacé
  par la phrase de Service-Public (le parcours permet le remboursement) ; « la loi a permis aux mutuelles de rembourser
  différemment » retiré (version actuelle de l'article L112-1 du code de la mutualité non vérifiée), remplacé par ce que dit
  l'article L863-8 ; espaces insécables avant € et % (un montant coupé sur téléphone). Dossier Dropbox des supports :
  toujours les 4 fichiers vides du 18/11.
- **Tchat : le pseudo dans une petite fenêtre avec l'oiseau (Fabrice, 22/11, capture de son essai : « pourquoi il garde la
  mémoire de conversatiion et le pseudo doit être plus evident un petit popup rigolo type l'oiseau / Bonjour je veux des
  renseignement / avant de faire partir popup du pseudo / comment fond les sites pour différencier les interlaucuteur dans
  les chat ??? »)** (demande de fusion « tchat-pseudo-oiseau »). Le visiteur écrit son premier message ; avant qu'il parte,
  une petite fenêtre s'ouvre dans le tchat : l'oiseau de l'en-tête qui bat des ailes et sautille, *Enchanté ! Comment puis-je
  vous appeler ?*, *Votre prénom ou un pseudo, pour qu'Antony sache à qui il répond.*, champ *Prénom ou pseudo*, bouton
  *Envoyer mon message* (textes : Mon idée). Le message attend, puis part avec le pseudo. Champ vide : la fenêtre tremble,
  rien ne part. La question et le pseudo ne sont plus des bulles du fil. Pages du guide : l'oiseau en une seule image.
  Mémoire : voulue depuis le 10/11 (« la conversation reste après rechargement »), gardée dans le navigateur du visiteur
  7 jours après le dernier message, pour qu'il retrouve la réponse d'Antony s'il quitte la page. Les autres outils de tchat
  (pages d'aide lues le 22/11) : formulaire avant le tchat (tawk.to, Zendesk, Chatwoot ; tawk.to prévient qu'il fait baisser
  le nombre de conversations), nom provisoire puis adresse e-mail demandée après le premier message (Intercom), nom passé
  par le site quand le visiteur est connecté (Crisp, HubSpot).
- **Mentions légales (Fabrice, 22/11 : « fais strictement ce qui est obligatoire et précise que nous les contactons par whatsapp
  pour respecter leur tranquillité et tu expliques les avantages »)** (demande de fusion n° 63, fusionnée par Claude) : hébergeur
  inchangé (GitHub, Inc. ; adresse et téléphone confirmés par la documentation de GitHub, le téléphone étant sa ligne
  commerciale) ; destinataires des données complétés par la catégorie obligatoire « nos prestataires techniques, qui hébergent
  le site et nos logiciels de gestion » ; paragraphe « Pourquoi WhatsApp ? » (Mon idée : tranquillité, réponse quand on veut,
  trace écrite, documents en photo, « STOP ») ; date de mise à jour au 22/11/2026. Point ouvert : l'hébergeur du CRM qui reçoit
  les demandes (Manus) n'a pas de coordonnées vérifiées ; s'il garde les données hors de l'Union européenne, il faudra le dire.
- **Décision de Fabrice (21/11, vers 10 h 40)** : « pourquoi tu ne fusionne pas directement claude cRM whatsapp le fait
  dircetemenyt », puis « validé » à « Voulez-vous que je fusionne moi-même mes demandes à partir de maintenant ? ». Claude
  fusionne désormais ses demandes après les vérifications (règle notée dans `CLAUDE.md` et dans la procédure de l'article du
  jour). Si la sécurité de la session refuse, Fabrice fusionne, comme avant.
- **Article du jour, 21/11 : tiers payant et carte de mutuelle** (demande de fusion « article-tiers-payant », chapitre
  « Comprendre les remboursements » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public :
  F167 (vérifié le 30/10/2026 : définition, cas de droit dont la C2S, l'AME, le dépistage organisé, la grossesse, l'accident
  du travail, la contraception des moins de 26 ans, l'IVG, les victimes de terrorisme ; refus possible en pharmacie sans
  générique ; radiologie, analyses et médecin traitant au choix du professionnel ; carte Vitale à mettre à jour une fois par
  an), F20314 et F20739 (tiers payant du 100 % Santé dans les contrats responsables, depuis le 1er janvier 2022), F265
  (appli carte Vitale dans toute la France depuis novembre 2025, garder la carte physique, remboursement en une semaine),
  F11616 (feuille papier : 2 ans, exemple du 23/04/2026 au 30/06/2028 ; moins de 100 € par l'appli), F243 et A17679
  (M'T dents chaque année de 3 à 24 ans depuis le 1er avril 2025, 60 % et 40 %, sans avance de frais), F164, F200, F19948.
  Par recherche (ameli.fr) : contenu de la carte de mutuelle, convention nécessaire pour la part complémentaire, annonce de la
  mutuelle dans l'appli carte Vitale (« prochainement », 22/09/2026). Non écrit faute de source : durée de validité de la carte
  de mutuelle, délai de remboursement de la mutuelle.
- **Article du jour, 20/11 : délai de carence** (demande de fusion « article-delai-carence », chapitre « Bien choisir » ;
  texte : Mon idée, rédigé par un agent, relu par Claude). Règle centrale vérifiée dans l'instruction de la Direction de la
  sécurité sociale de 2019 : dans un contrat responsable, ni délai de carence ni clause de stage ne peuvent reporter le
  ticket modérateur (soins de ville et hôpital) ni le forfait journalier. Service-Public : contrat responsable le plus vendu,
  résiliation à tout moment après un an (F20314), 3 jours de carence des indemnités journalières (F3053), définition de la
  franchise (F31257), grossesse à 100 % dès le 6e mois (F164), mutuelle d'entreprise quelle que soit l'ancienneté (F20739),
  portabilité à l'identique (F20744). DGCCRF (par recherche) : de quelques jours à 12 mois, exemples de 9 mois (maternité,
  chambre particulière) et de 6 à 9 mois (dentaire). Commission des clauses abusives, 2017 (par recherche) : laisser croire à
  une carence sur l'hospitalisation d'un contrat responsable est abusif. Non affirmé faute de source : « pas de carence en
  mutuelle d'entreprise », durées habituelles en optique et audition.
- **Formulaire de demande et mesure du parcours (19/11, demande d'Audit Google Ads)** : essai réel sur le site en ligne
  (`?test=1`, prénom inventé, téléphone et e-mail fictifs), sur PC et téléphone à 17 h 21 : le CRM répond `ok: true` avec un
  numéro de fiche, et le visiteur voit « Merci, votre demande est bien arrivée » ; aucune erreur dans la page. Un premier essai
  avec l'ancien téléphone fictif des tests est refusé par le CRM (« ce téléphone ou cet e-mail appartient à une fiche réelle ») :
  normal pour un essai, et la raison s'affiche bien. Ajouté (demande de fusion « mesure-parcours ») : deux événements Google
  Analytics, « comparateur_resultats » (premières offres affichées) et « formulaire_ouvert » (une offre choisie), une fois par
  page, comptés seulement si le visiteur a accepté les cookies, comme « generate_lead ». Test : aucun avant la saisie, un de
  chaque après.
- **Article du jour, 19/11 : lunettes et lentilles** (demande de fusion « article-lunettes-lentilles », chapitre « Soins et
  équipements » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public F33950 (vérifié le
  13/03/2026) : 60 %, monture 100 % Santé à 30 € au plus, validité des ordonnances (5 ans de 16 à 42 ans, 2 ans par un
  orthoptiste, 3 ans dès 43 ans, 1 an avant 16 ans), lunettes cassées avec une ordonnance de moins de 3 ans, lentilles
  remboursées pour 6 indications à 60 % d'un forfait annuel de 39,48 € par œil ; F20314 : prix limites de 42,50 € par verre
  simple et 30 € par monture. Contrat responsable (instruction de 2019) : minimums et maximums par équipement (50/420 à
  200/800 €), Assurance maladie et ticket modérateur compris, monture à 100 € au plus, un équipement tous les 2 ans dès 16 ans
  (1 an si la vue change), 1 an avant 16 ans, 6 mois jusqu'à 6 ans. Aucune base de remboursement chiffrée (celles de F33950
  semblent anciennes). Chirurgie réfractive : ameli.fr, par recherche.
- **capisante.com renvoie vers www.santeo.net (18/11)** (Fabrice : « on va trasferer capisante.com vers santeo.net »).
  Dépôt public `fabcoh/capisante-com` créé par Fabrice : petites pages de renvoi comme pour santeo.fr (accueil et toute autre
  adresse vers l'accueil, `/cgu` et `/mentions-legales` vers les mentions légales, paramètres gardés), demande de fusion n° 1
  fusionnée par Fabrice, GitHub Pages et domaine `www.capisante.com` réglés par lui. Zone DNS de capisante.com relevée avant
  (13 lignes, gardée dans le bureau privé, jamais ici) ; chez OVH, seule la ligne `www` a changé (CNAME vers
  `fabcoh.github.io.`) ; mails (Google), SPF, DKIM et autres sous-domaines intacts. `capisante.com` sans www passe encore par
  l'ancien hébergeur, qui renvoie vers www (SPF « a » à régler avant de changer cette ligne). Certificat créé à 20 h 41 après
  que Fabrice a retiré puis remis le domaine ; renvoi vérifié sur PC et téléphone à 20 h 42. « Enforce HTTPS » refusé par
  GitHub le soir même (croix rouge), à réessayer.
- **Article du jour, 18/11 : hospitalisation, chambre particulière et dépassements** (demande de fusion
  « article-hospitalisation », chapitre « Comprendre les remboursements » ; texte : Mon idée, rédigé par un agent, relu par
  Claude). Vérifié sur Service-Public : 80 % du tarif conventionnel, 100 % dès le 31e jour, en ALD, pour un nouveau-né de moins
  de 30 jours, avec la C2S ou l'AME, avec une pension d'invalidité (F200, vérifié le 01/03/2026) ; forfait de 32 € pour un
  acte d'au moins 120 €, pas de participation de 2 € en hospitalisation complète (F165) ; forfait journalier de 23 € (17 € en
  psychiatrie), jour de sortie compris (F200, A18830) ; information écrite dès 70 € d'honoraires en cas de dépassement, pas de
  dépassement à l'hôpital public, tarifs affichés (F19948, vérifié le 03/07/2026) ; contrat responsable : ticket modérateur
  et forfait journalier sans limitation de durée (F20314, instruction de 2019), dépassements des non-OPTAM limités à 100 % de
  la base. Forfait journalier inclus dans les 20 % quand ils le dépassent : article L174-4 (par recherche) et Haut Conseil pour
  l'avenir de l'assurance maladie (annexe d'octobre 2025). Retiré à la relecture : « 24 € jusqu'au 31 mars 2026 » (connu par
  recherche seulement) ; les deux forfaits de l'exemple chiffré (leur cumul n'est écrit sur aucune page officielle lue) : le
  tableau ne compte plus que le dépassement et la chambre (840 € sans mutuelle, 290 € avec le contrat fictif).
- **Article du jour, 17/11 : pourquoi prendre une mutuelle santé** (demande de fusion « article-pourquoi-mutuelle »,
  chapitre « Bien choisir », premier sujet de la semaine sur la mutuelle ; texte : Mon idée, rédigé par un agent, relu par
  Claude). Vérifié sur Service-Public : consultation de 30 € (19 € remboursés, 11 € restants sans complémentaire, 2 € avec ;
  F20314), forfait de 32 € des actes lourds et forfait patient urgences de 23 € (F165), forfait journalier de 23 € (17 € en
  psychiatrie), jour de sortie compris (F200), base de 23 € en secteur 2 hors Optam (F17042), aide auditive 100 % Santé
  (F34781), employeur à 50 % au moins (F20739), portabilité de 12 mois au plus et demande du contrat individuel dans les
  6 mois (F20744), C2S gratuite jusqu'à 10 421 € et payante jusqu'à 14 069 € pour une personne seule en métropole, de 8 € à
  30 € par mois selon l'âge (F10027 et barème de la Direction de la sécurité sociale au 1er avril 2026). Couronne 100 %
  Santé à 515 € (base 120 €) : comme le simulateur. Contrat responsable (forfait journalier, majoration hors parcours) :
  instruction de 2019. Part de la population sans complémentaire (3,4 % en 2023) : DREES, par recherche. Retiré à la
  relecture : l'exemple des lunettes (bases de Service-Public qui semblent anciennes, colonne « avec mutuelle » floue) et
  « forfait des actes lourds compris » pour le contrat responsable (même retrait que dans l'article sur les franchises).
  Titres des colonnes du tableau raccourcis : il débordait sur téléphone.
- **Décision de Fabrice (16/11, ses mots)** : « axe un peux plus les articles sur le la mutuelle et les intérets pendant 1
  semaine ». Du 17 au 23/11, les articles du jour portent sur la mutuelle et ce qu'elle apporte : sept sujets (Mon idée) en
  tête de la liste de `docs/redaction/article-du-jour.md`, avant la liste générale, qui reprend ensuite.
- **Article du jour, 16/11 : transports sanitaires** (demande de fusion « article-transports-sanitaires », chapitre « Comprendre
  les remboursements » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public (F2951, F165,
  vérifiés le 01/10/2026 ; F34068, vérifié le 15/10/2026 ; actualités A18110 du 19/03/2025 et A17166 du 16/09/2026) :
  remboursement à 55 % du tarif de la Sécurité sociale, cas à 100 % (grossesse du 6e mois au 12e jour après l'accouchement,
  nouveau-né de moins de 30 jours, ALD, CAMSP et CMPP, C2S et AME, Alsace-Moselle), accord préalable (plus de 150 km aller,
  4 trajets de plus de 50 km aller en 2 mois, CAMSP et CMPP, avion ou bateau ; sans réponse en 15 jours, accord), franchise
  de 4 € par transport et 8 € par jour, plafond de 70 € par an, transport partagé (10 km de détour par patient, 30 km au
  plus, 45 minutes d'attente au plus ; refus : plus de tiers payant), taxi non conventionné à la charge du patient. Franchise
  passée de 2 € à 4 € le 31/03/2024 : Commission des comptes de la Sécurité sociale (mai 2024). Contrat responsable et
  ticket modérateur des transports : instruction de la Direction de la sécurité sociale de 2019 (exceptions : cures, certains
  médicaments, homéopathie). Part de 45 % laissée à l'assuré : décision publiée au Journal officiel du 1er août 2023, lue par
  recherche sur Légifrance (la date « 1er août 2023 » comme date d'application est devenue « Août 2023 » à la relecture).
  Accident du travail à 100 % : ameli.fr, par recherche. Laissé hors du texte (non confirmé) : tarif au kilomètre en voiture
  personnelle, ancien taux de 65 %, autres cas à 100 % (invalidité, rente). À revérifier début 2027 : Légifrance annonce une
  nouvelle version de l'article R160-5 au 1er janvier 2027, contenu non trouvé.
- **Article du jour, 15/11 : médecines douces** (demande de fusion « article-medecines-douces », chapitre « Comprendre les
  remboursements » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public : ostéopathie non
  remboursée mais prise en charge par certains contrats (F20314), homéopathie plus remboursée (F21760), information sur les
  tarifs des pédicures-podologues et diététiciens (F19948), recours à la Miviludes (F31654). Dates de l'homéopathie
  (15 % au 1er janvier 2020, fin au 1er janvier 2021) : ministère de la Santé, par recherche. Retiré ou adouci à la relecture
  (sources contradictoires ou lues par recherche seulement) : l'acupuncture « remboursée si faite par un médecin » devient
  « seul un médecin peut la facturer, à vérifier avec lui » ; nombre de séances de podologie par grade et du programme
  « Mission : retrouve ton cap » retirés.
- **Garanties APRIL lues dans garanties.json (14/11, demande de la conversation pilote ; Fabrice : « oui », 16 h 51)** : le
  comparateur de Claude publie depuis 16 h 59 une section « april » dans `src/garanties.json` (11 produits). Fait (demande de
  fusion « garanties-april ») : le site lit les garanties APRIL dans cette section ; les 4 produits qu'elle ne contient pas,
  faute de document APRIL (Simply, Pro Privilège, Protect, Cap Sérénité), gardent les valeurs de la page du comparateur
  (« n.c. »), tant qu'elle les contient. Avant ce changement, le site affichait déjà ces tableaux, lus dans la page du
  comparateur : comparaison faite le 14/11, contenus identiques pour les 11 produits (garanties, extras, contrat
  responsable), seul l'ordre des clés change. Test : chaque niveau des 11 produits affiché comme dans garanties.json.
- **Article du jour, 14/11 : franchises médicales et participation forfaitaire** (demande de fusion « article-franchises »,
  chapitre « Comprendre les remboursements » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur
  Service-Public (F165, F21760, F2951, F20314, vérifiés le 01/10/2026 ; actualité A17166 du 16/09/2026) : participation de 2 €
  (8 € par jour chez un même professionnel), franchises de 1 € par boîte ou acte paramédical (4 € par jour) et 4 € par
  transport (8 € par jour), plafonds annuels de 70 € chacun depuis le 1er octobre 2026 (100 € au total auparavant, 140 €
  maintenant). Premier article écrit avec une phrase vers le comparateur et une vers le simulateur ; le test des liens entre
  articles ignore désormais « ../../ » (comparateur). Retiré à la relecture : la ligne sur le forfait de 32 € des actes
  lourds dans un contrat responsable (Service-Public : « selon le contrat » ; instruction de 2019 : prise en charge prévue).
- **Comparateur, WhatsApp et tchat dans chaque article (Fabrice, 13/11, idée d'Antony, ses mots)** : « dans chaque article
  que tu vas faire, tu vas créer au moins une phrase qui va le ramener sur le comparateur et une icône WhatsApp […] sur
  chaque blog, tu as un chat. Et enfin, tu as une icône WhatsApp pour pouvoir poser ses questions […] pour tarifer votre
  mutuelle, cliquez là ». Fait (demande de fusion « guide-tchat-whatsapp ») : sur chaque article, un encart au milieu du
  texte (avant la 3e section) : « Combien coûterait votre mutuelle ? Comparez les offres en quelques secondes […] Antony
  vous répond sur WhatsApp ou dans le tchat » (Mon idée), avec les boutons « Tarifer ma mutuelle » (comparateur) et
  « WhatsApp » ; en bas de page, « Comparer les mutuelles » et « Poser une question sur WhatsApp ». Le lien WhatsApp
  ouvre la ligne de Santéo avec un message déjà écrit qui cite la page lue. Le tchat d'Antony de l'accueil est sur toutes
  les pages du guide et sur le simulateur (mêmes réglages de l'espace admin ; provenance « Site Santéo – Guide » ; sans
  âge ni offre puisque ces pages n'ont pas de comparateur ; avatar : l'oiseau en une image, `images/oiseau.webp`).
  Les prochains articles contiendront aussi une phrase avec un lien vers le comparateur (`docs/redaction/article-du-jour.md`).
  Puis (Fabrice, 13/11, ses mots) : « Il faut aussi le mettre dans le simulateur avec un accès sur le comparateur en disant
  accéder au simulateur de remboursement Sécu. Quand il est sur le simulateur de remboursement Sécu, un accès directement au
  tarificateur ». Fait dans la même demande de fusion : sous « Les offres pour vous » du comparateur, « Combien vous serait
  remboursé un soin ? Accéder au simulateur de remboursement Sécu » ; sous le schéma du simulateur, « Pour voir le prix et
  les remboursements des mutuelles qui correspondent à votre profil, accédez directement à notre tarificateur » avec le
  bouton « Accéder au tarificateur » (textes : Mon idée).
- **Oiseau animé et en-tête sans coupure (Fabrice, 13/11, ses mots)** : « oui remets l'oiseau animé à jour mais ralenti
  de moitie son rythme », puis, avec une capture : « tu peux retirer le fond blanc du logo de santéo pour le fondre dans
  la couleur bleuté et mieux harmoniser les séparations car la on voit vraiment les coupure » et « plus en va vers la
  gauche et plus c'esr bleuté claire ». Fait (demande de fusion n° 6, « mascotte-animee », mise à jour sur main) :
  oiseau animé (vol 6,4 s, ailes 0,68 s, étoile 3,2 s : deux fois plus lent que la version du 09/11), au-dessus de la
  photo du couple ; avatar du tchat refait avec les calques de l'oiseau. Logo Santéo sans fond blanc (le blanc devient
  transparent, `maquette/outils/logo_transparent.py`), publié en fichier à part (`images/santeo-logo.webp`) ; en thème
  sombre, il garde son cadre blanc. Ciel : bleu clair à gauche, bleu du ciel à droite, sans bande blanche. Photo du
  couple refaite (`maquette/outils/couple.py`) : bords fondus des quatre côtés, plus larges à gauche ; la version du
  12/11 était fondue à droite au lieu de gauche, d'où la coupure visible côté titre.
- **Article du jour, 13/11 : la dépendance** (demande de fusion « article-dependance », chapitre « Selon votre
  situation » ; texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur Service-Public (pages lues le 13/11) :
  APA dès 60 ans en GIR 1 à 4, plafonds mensuels 2 080,33 € / 1 682,30 € / 1 215,99 € / 811,52 €, participation nulle
  jusqu'à 933,89 € de ressources puis jusqu'à 90 % au-delà de 3 439,31 € (F10009) ; APA jamais récupérée (F11678) ;
  réduction d'impôt de 25 % sur 10 000 € en Ehpad (F17) ; crédit d'impôt de 50 % pour l'aide à domicile (F12) ;
  allocation journalière du proche aidant 66,64 € (F16920) ; expérimentation en Ehpad dans 23 territoires depuis le
  1er juillet 2025, 6,16 € par jour en 2026 (annexe du projet de loi de financement pour 2027). Retiré à la relecture :
  une phrase sur l'aide employée chez un parent bénéficiaire de l'APA (crédit ou réduction d'impôt : sources en désaccord).
- **Simulateur, dentaire (Fabrice, 13/11, ses mots, avec une capture)** : « ajoute les implants dentaire meme si l'implants
  en lui meme n'est pas rembousé certaines partie comme la couronne et autres sont remboursés […] Orthonditie adulte n'est
  pas remboursé mais certaines mutuelle peuvent prendre en charge comme révoluo REV6 RENFORT 100 qui va remboursé jusqu'à
  200% 193.50€ X 2 par semestre / endodontie et parondontie idém.. ». Fait (demande de fusion « simulateur-dentaire ») :
  implant en deux lignes (pose de l'implant : forfaits en euros ; couronne posée sur l'implant : base de 107,50 € à 60 %,
  code HBLD418, source : forum des assurés de l'Assurance maladie, par recherche, à vérifier sur le devis) ; orthodontie
  adulte : 0 € de Sécurité sociale, pourcentages de 100 à 400 % d'une base de 193,50 € par semestre (base d'un semestre
  d'enfant, Service-Public F33956 ; base utilisée par certains contrats : Vos mots) ; soins des gencives non remboursés :
  forfaits (remboursés seulement dans certains cas d'ALD, comme le diabète : Assurance maladie, par recherche) ;
  dévitalisation d'une prémolaire et d'une molaire (1 à 26 ans, F33956). L'endodontie (dévitalisation) est remboursée
  par la Sécurité sociale (60 %, F33956) ; pour les plus de 26 ans, Service-Public ne donne que l'incisive et la canine.
- **Simulateur de remboursement (Fabrice, 12/11, ses mots)** : « Crée le simulateur hyper performant et il faut récupérer
  les données et codification pour mettre en olace l'outil avec les vrais chiffres / Idem simple / Type d'acte 》 ici tu
  ajoutes les sous rubriques / Montants regle / Remboursement secu / Remboursement secu et mutuelle / 100% = … 400%= / Tu
  peux adaptées si tu as un Remboursement en € ». Fait (demande de fusion « simulateur-remboursement ») : page
  /simulateur-remboursement/ (PC et téléphone), 7 types d'acte et 32 sous-rubriques ; montant réglé modifiable ;
  remboursement Sécurité sociale, puis Sécurité sociale + mutuelle et reste à payer à 100, 130, 150, 200, 250, 300 et
  400 % de la base, ou en forfaits en euros (chambre particulière, lunettes hors 100 % Santé, lentilles, aides auditives
  de classe II, psychologue non conventionné, ostéopathe) ; schéma Sécurité sociale / mutuelle / reste à payer ; texte
  d'explication pour les internautes (Mon idée). Règles appliquées : participation forfaitaire et franchises jamais
  remboursées par un contrat responsable ; médecin non OPTAM : 20 points de moins que chez un OPTAM, 200 % au plus
  (instruction de la Direction de la sécurité sociale du 29/05/2019) ; 100 % Santé jusqu'au prix limite. Contrôlé sur
  l'exemple officiel du HCAAM (spécialiste à 65 €, garantie 200 % : 4 € de reste chez un OPTAM, 25,60 € chez un non
  OPTAM) et sur ceux de Service-Public (généraliste, médicament). Données : `maquette/simulateur/actes.json`, chaque acte
  avec ses sources ; montants d'exemple signalés comme tels.
  Pas encore dedans, faute de source officielle lisible : codes des actes (fichier CCAM d'ameli.fr, qui refuse les
  lectures automatiques ; la page de data.gouv.fr envoyée par Fabrice est bloquée par le réseau de la session, et
  l'ajout de data.gouv.fr au réseau a été refusé), analyses, radiologie, kinésithérapie, psychiatre (55 € ou 57 €
  selon la source), implants, transports. **À remettre à jour chaque année** : bases, prix limites, participation et
  franchises.
- **Un article par jour (Fabrice, 12/11, ses mots)** : « Il faut régulièrement mettre a jour le site avec les actualités et
  informations les recherches médicales et autres sujets intéressant pour la mutuelle sante / La dépendance les dispositifs
  mon psy ... / Tu dois écrire chaque jour un article que tu va s ajouter l'histoire de mieux référence le dite et aussi le
  déclare auprès des ia chat gpt et toi ». Premier article (demande de fusion « article-mon-soutien-psy ») : Mon soutien
  psy, rangé dans « Comprendre les remboursements » (texte : Mon idée, rédigé par un agent, relu par Claude). Vérifié sur
  Service-Public (F34917, A17461) : 12 séances par an, dès 3 ans, 50 € la séance sans dépassement, 60 % remboursés par
  l'Assurance maladie, 40 % pour un contrat responsable, accès sans passer par le médecin, tiers payant dans certains cas,
  tiers payant pour tous prévu par la loi de financement pour 2026 (décret attendu). Corrigé à la relecture : la date des
  changements de 2024-2025 (Service-Public les rattache au décret du 13 mai 2025, l'Assurance maladie au 15 juin 2024 :
  les deux textes sont cités sans trancher), le centre médico-psychologique (Service-Public ne parle que du psychiatre),
  une source non lue retirée. Sujet suivant prévu : la dépendance.
  Téléphone : les tableaux des articles n'imposent plus une largeur de 480 px ; à 390 px de large, 44 tableaux sur 47
  tiennent dans l'écran (avant : aucun), les plus larges défilent encore dans leur cadre.
  Déclarer le site aux IA : aucun formulaire n'existe chez ChatGPT ni chez Claude ; le fichier `robots.txt` laisse déjà
  lire tout le site à tous les robots. Pistes (Mon idée) : inscrire le site sur Bing (la recherche de ChatGPT s'appuie en
  partie sur Bing : meilleure explication, non vérifiée) et prévenir Bing à chaque nouvel article.
- **Articles pour les jeunes (12/11, demande de la conversation « Audit compte Google Ads »)** : Fabrice, ses mots
  transmis par cette conversation : « On commence le référencement naturelle » et « ce qui nous intéresse, c'est d'attirer
  les jeunes 20, 25 ans, 30 ans ». Fait (demande de fusion « articles-jeunes ») : nouveau chapitre « Jeunes et premier
  emploi » (titre et présentation : Mon idée), avec 4 articles : mutuelle jeune (20-30 ans), mutuelle étudiante (avec
  « Ce qui a changé pour les étudiants » : fin de la sécurité sociale étudiante, 2018-2019), dispense de mutuelle
  d'entreprise (CDD, apprenti, exemple de lettre écrit par Santéo), mutuelle chômeur ou jeune sans emploi. Rédaction par
  deux agents, relue par Claude (textes : Mon idée). L'ancienne adresse /devis/junior renvoie maintenant vers l'article
  mutuelle jeune ; l'article sur la mutuelle d'entreprise obligatoire renvoie vers celui sur la dispense.
  Vérifié par Claude sur les pages officielles : plafonds de la Complémentaire santé solidaire pour une personne seule en
  métropole (10 421 € gratuite, 14 069 € payante, au 1er avril 2026), 8 € par mois à 29 ans ou moins, revenus d'activité
  comptés à 70 % au chômage indemnisé, C2S payante proposée d'office avec l'allocation du contrat d'engagement jeune
  (1er juillet 2026), demande seul après 25 ans, fin du statut d'ayant droit l'année des 18 ans, régime gardé en entrant
  dans le supérieur. Points restés incertains, écrits prudemment : les pages officielles sur les dispenses datent de mai
  2024 ; aucune page ne dit en ces mots que la mutuelle n'est pas obligatoire pour un étudiant ; l'âge limite sur la
  mutuelle des parents dépend de leur contrat (déjà écrit dans l'article famille).
  **À remettre à jour chaque année** en plus : plafonds et participation de la Complémentaire santé solidaire.
- **Ciel de l'en-tête (Fabrice, 12/11, ses mots, avec une capture)** : « continu le ciel sur toute la partie pour
  harmoniser en estempant vers le titre ». Fait (demande de fusion « ciel-entete ») : bande de ciel en haut de la page, de
  la couleur du ciel de la photo, qui s'estompe vers le titre (à gauche) et vers le bas ; bords haut et gauche de la photo
  plus fondus. Thème sombre : bande bleu nuit.
- **Photo du couple (Fabrice, 12/11, ses mots, avec la photo et une maquette)** : « tu vas ajouter cette photo au site sans
  changer le site tu intégres que la partie du couple avec l'oiseu ». Fait (demande de fusion « photo-couple ») : photo
  recadrée (têtes et épaules), bords gauche et bas fondus en transparence, en haut à droite de l'en-tête sous l'oiseau déjà
  en place ; rien d'autre ne bouge. Fichier à part sur le site (`images/couple.webp`, 27 Ko), intégré dans la maquette.
  Sur les petits téléphones (moins de 360 px de large), le logo cache une partie de la photo.
- **Carte d'offre (Fabrice, 12/11, avec une capture d'une offre sur PC ; ses mots)** : « il faudrait que cette offre
  m'intéresse soit placée plutôt au milieu, tu vois, ou vers la droite, dans le coin droit […] détail et cette offre
  m'intéresserait placée sur la même ligne […] que la ligne ne garde pas cet aspect ce carré. Ça s'agrandit au fur et à
  mesure qu'il coche sur des options ». Fait (demande de fusion « carte-offre ») : les deux boutons sur une ligne, en bas à
  droite ; nom et prix à gauche, garanties à droite ; repère de contrôle à gauche de la ligne des boutons ; sur PC, une option
  cochée ajoute une seule ligne (« Verres complexes 200 € »). Hauteur sur PC : 122 px au lieu de 188 au départ ; téléphone
  inchangé, sauf les boutons alignés à droite.
- **Décision de Fabrice (12/11, ses mots, avec une capture du bas de l'accueil sur téléphone)** : « Je ne veux pas tout
  ses titres / Tu fois les intégrer dans guide de la mutuelle ». Le bas de l'accueil ne montre plus les titres des
  articles : il garde seulement le lien « Guide de la mutuelle » du pied de page ; les titres restent dans le sommaire du
  guide (par chapitre). Annule la partie « liens vers les 11 articles en bas de l'accueil » du lot « accueil-leger ».
- **Reprise des anciennes pages** (demande de fusion « anciennes-pages », Fabrice, ses mots : « Tu reprennes ces pages, tu
  les corriges, tu les améliores et tu les mets dans les bons chapitres ou tu crées des chapitres différents. […] Tu peux
  faire de la progressivité sur les anciennes en disant ce qu'il y avait avant et ce qu'il y a maintenant ») : les 34
  anciennes pages (29 actualités 2010-2023, 5 questions), retrouvées dans le dépôt privé `santeo-net` (lecture seule) et
  montrées à Fabrice dans une page privée, sont reprises en 14 nouveaux articles et 7 parties « avant / maintenant »
  ajoutées aux articles existants : 25 articles en tout. Rédaction par quatre agents, relue par Claude (textes : Mon idée).
  Guide rangé en six chapitres (`maquette/chapitres.json`, champ `chapitre` de chaque article) : sommaire par chapitre avec
  un menu en tête, fil d'Ariane avec le chapitre, « À lire aussi » du même chapitre, bas de l'accueil groupé par chapitre.
  Chaque ancienne adresse renvoie maintenant vers sa nouvelle version (`maquette/renvois.json`) ; seules les annonces de
  produits de 2011-2012, la grippe H1N1, la FAQ et les pages de rubrique restent vers l'accueil ou le guide. Pas d'article
  pour les jeunes : prévu par la conversation Google Ads (l'ancienne adresse /devis/junior pourra y renvoyer).
  Vérifié en plus par Claude : forfait de 32 € sur les actes lourds (1er avril 2026), forfait journalier de 23 €, plafonds
  des franchises à 70 € (1er octobre 2026), règles du démarchage (11 août 2026), gel des cotisations 2026 censuré par le
  Conseil constitutionnel (décision QPC du 23 octobre 2026), contribution de 2,05 % en 2026. Corrigé à la relecture :
  avis d'échéance « moins de 15 jours avant l'échéance » (texte officiel), date de la consultation à 26,50 €, service de
  relecture de Santéo décrit au conditionnel remplacé par ce que le site permet vraiment (tchat, devis).
  **À remettre à jour chaque année** en plus : forfaits hospitaliers, franchises, taxe et contribution des complémentaires.
- **Correction (11/11, après publication de « accueil-leger »)** : sur les articles, les polices chargées sans blocage
  faisaient bouger le texte à leur arrivée (décalage mesuré en ligne 0,11 à 0,14, au-dessus du seuil de 0,1 de Google ;
  0 avant). Les articles reviennent au chargement d'avant (ils s'affichent en moins d'une seconde) ; l'accueil garde le
  chargement sans blocage (décalage 0,06, contenu principal affiché en 1,9 s au lieu de 2,7 s sur téléphone lent simulé).

## Prochains lots proposés (chacun validé par Fabrice avant le suivant)

1. Mettre la source de la maquette dans ce dépôt : dossier `maquette/` (demande de fusion du 08/11/2026).
2. Une version de test du site sur GitHub Pages, sur PC et téléphone : publication automatique préparée le 08/11/2026
   (`.github/workflows/site-de-test.yml`), à activer par Fabrice dans les réglages du dépôt (Pages → GitHub Actions).
3. Le formulaire relié au CRM Santéo.
4. Les pages pour le référencement (Google et moteurs d'IA).
5. Le changement d'adresse dans OVH, ligne par ligne, sans toucher aux mails.
