# L'article du jour du Guide de la mutuelle

Demande de Fabrice (12/11/2026, ses mots) : « Tu dois écrire chaque jour un article », sur « les actualités et informations
les recherches médicales et autres sujets intéressant pour la mutuelle sante / La dépendance les dispositifs mon psy ».
À la question « Êtes-vous d'accord pour que je mette chaque article en ligne moi-même, après vérification, et que je vous
envoie le lien chaque jour ? », il a répondu : « Oui fais automatiquemt un article ».

Ce fichier est la procédure. Il ne dépend d'aucune conversation : une conversation qui reprend le travail le lit d'abord.

## Stratégie de conquête (Fabrice, 31/12/2026, ses mots)
« tu devrais suivre ces indice pour mieux choisir tes articles et aussi vérifier les mots clefs les plus rechercher et tenter de faire
le plus d'article possible pour avoir une stratégie de on,quete ».
- **Le sujet se choisit d'abord d'après les recherches Google** qui affichent déjà le site (Search Console, onglet « Requêtes ») :
  une recherche qui touche la santé ou la mutuelle, vue souvent, sans article qui lui soit consacré, passe avant la liste ci-dessous.
  Ensuite seulement : actualité officielle, puis la liste.
- **Les chiffres de la Search Console restent privés** (dépôt public) : la liste des recherches et leurs chiffres se tiennent dans le
  bureau commun (`carnets/recherches-google-santeo-net.md`), jamais ici ni dans le carnet du dépôt. Ici, on écrit seulement
  « sujet choisi d'après les recherches Google ».
- Une page vue souvent mais peu cliquée : revoir son titre et sa description (lot à part, avec l'accord de Fabrice).

## Chaque jour
1. **Choisir le sujet** dans la liste « Sujets » ci-dessous (le premier non fait), ou une actualité officielle du
   moment (Service-Public, rubrique actualités) qui touche les remboursements ou la complémentaire santé. Vérifier
   qu'aucun article de `maquette/guide/` ne traite déjà le sujet.
2. **Rédiger** (un agent peut le faire) selon les règles ci-dessous, dans un dossier de travail hors du dépôt.
3. **Relire et vérifier chaque chiffre** sur la page officielle téléchargée (date « Vérifié le »). Corriger ou retirer
   ce qui n'est pas confirmé.
4. **Intégrer** : `python3 -I maquette/outils/integrer-article.py <dossier> maquette <slug> <chapitre> <ordre> <date>`
   (`ordre` : le plus grand des articles existants + 1 ; chapitre : un `id` de `maquette/chapitres.json`).
5. **Vérifier** : les deux suites de tests (`maquette/README.md`) affichent `ERREURS: aucune` ; captures sur PC et
   téléphone (l'article dans le sommaire, aucune page qui déborde).
6. **Carnet** (`docs/carnet/ECHANGES.md`) : une ligne par article (sujet, chiffres vérifiés, corrections).
7. **Branche, demande de fusion, fusion**. Depuis le 21/11/2026, Claude fusionne lui-même après les vérifications
   (Fabrice : « validé »), attend la publication, vérifie l'article en ligne sur PC et téléphone, puis envoie à Fabrice le lien
   de l'article en ligne. Si la sécurité de la session refuse la fusion (comme le 12/11/2026), envoyer le lien de la demande
   à Fabrice, qui fusionne.
8. **Bureau commun** : mettre à jour la ligne de l'article du jour dans le fichier de tâches de la conversation.

## Règles de rédaction
- **Exactitude d'abord** (site d'un courtier, profession réglementée). Un chiffre n'entre dans le texte que s'il est
  confirmé par une source officielle à jour : Service-Public d'abord (lecture directe possible), securite-sociale.fr,
  complementaire-sante-solidaire.gouv.fr, impots.gouv.fr. Les sites qui refusent les lectures automatiques (ameli.fr,
  legifrance.gouv.fr, economie.gouv.fr, sante.gouv.fr) ne se consultent que par la recherche, sans jamais contourner ce
  refus, et sont cités comme tels. Ce qui n'est pas confirmé ne s'écrit pas.
- **Santé** : aucun conseil médical, renvoi vers le médecin. Une recherche médicale ne se cite que depuis une source
  institutionnelle (Inserm, Haute Autorité de santé, Santé publique France, Assurance maladie, ministère).
- **Le rôle de la mutuelle** : dire ce que l'Assurance maladie rembourse, ce qui reste à payer et ce qu'une
  complémentaire peut prendre en charge, en général.
- **Ton** : vouvoiement, neutre, phrases courtes, jargon expliqué. Aucun nom d'assureur ni de mutuelle, aucun prix
  d'offre, aucune promesse (« le moins cher », « garanti », « meilleur »). Les textes sont « Mon idée » de Claude. Cette étiquette ne s'écrit jamais dans l'article publié : un exemple inventé se présente par « Cet exemple est fictif : … » (la construction du site s'arrête si « Mon idée » ou « Vos mots » apparaît dans un article ; pilote, 22/12/2026).
- **Longueur** : 900 à 1 400 mots hors tableaux et sources ; 4 à 7 sections ; 4 à 6 questions fréquentes. Une section
  « Ce qui a changé » seulement si une règle a vraiment changé.
- **Liens** : 2 à 4 liens vers des articles du guide (`../<slug>/`), jamais dans un titre, la FAQ ou les sources.
- **Vers le comparateur et Antony** (Fabrice, 13/11/2026, idée d'Antony) : dans le texte, au moins une phrase avec un lien vers
  le comparateur (`<a href="../../">…</a>`, par exemple « pour connaître le prix de votre mutuelle, comparez les offres »),
  et de temps en temps une invitation à poser sa question à Antony. La construction ajoute d'elle-même, sur chaque article,
  un encart « Combien coûterait votre mutuelle ? » (comparateur et WhatsApp), le bouton WhatsApp en bas de page et le tchat.
- **Dépôt public** : aucun chiffre de visites ni de recherches, aucun nom, numéro ou adresse de client.

## Format
- `<slug>.html` : un fragment (h1, `p.chapo` de 2 phrases, sections h2, `section.faq` avec des `details/summary`,
  `section.sources` avec les liens officiels). Balises permises : h1, h2, h3, p, ul, ol, li, strong, em, a, table,
  thead, tbody, tr, th, td.
- `<slug>.json` de travail : `slug`, `titre_page` (60 caractères au plus), `description` (150 au plus), `h1`, `lien`
  (40 au plus), `faq` (`[{"q","r"}]`, identique au HTML), `mots_cles`, `points_incertains`. Seuls les champs publics
  sont copiés dans le dépôt par le script d'intégration.

## Sujets (Mon idée, dans l'ordre ; cocher quand l'article est en ligne)
### Semaine du 17 au 23/11/2026 : la mutuelle et ce qu'elle apporte
Demande de Fabrice (16/11/2026, ses mots) : « axe un peux plus les articles sur le la mutuelle et les intérets pendant 1 semaine ».
Les sept sujets sont Mon idée ; chacun dit ce que l'Assurance maladie rembourse, ce qui reste à payer et ce qu'une
complémentaire peut apporter, sans promesse. Après le 23/11, reprendre la liste générale ci-dessous.
- [x] Pourquoi prendre une mutuelle santé : ce qui reste à payer sans complémentaire (17/11/2026)
- [x] Hospitalisation : chambre particulière, dépassements d'honoraires, ce que rembourse la mutuelle (18/11/2026)
- [x] Lunettes et lentilles : remboursement de la Sécurité sociale et de la mutuelle (19/11/2026)
- [x] Le délai de carence (délai d'attente) d'une mutuelle : ce qu'il faut savoir (20/11/2026)
- [x] Le tiers payant et la carte de mutuelle : ne pas avancer les frais (21/11/2026)
- [x] Lire son tableau de garanties : pourcentages, forfaits en euros, plafonds (22/11/2026)
- [x] Au-delà des remboursements : téléconsultation, assistance, réseaux de soins (23/11/2026)

### Liste générale
- [x] Mon soutien psy : séances chez le psychologue (12/11/2026)
- [x] La dépendance : perte d'autonomie, APA, ce que couvrent la Sécurité sociale et les contrats (13/11/2026)
- [x] Les franchises médicales et la participation forfaitaire (14/11/2026)
- [x] Les médecines douces (ostéopathe, etc.) : ce que rembourse une complémentaire (15/11/2026)
- [x] Les transports sanitaires : quand ils sont remboursés (16/11/2026)
- [x] La prévention et le dépistage remboursés (vaccins, examens) (27/11/2026)
- [x] L'affection de longue durée (ALD) : ce qui reste à payer (28/11/2026)
- [x] La maternité : remboursements de la grossesse et de l'accouchement (29/11/2026)
- [x] Les soins à l'étranger : carte européenne et complémentaire (30/11/2026)
- [x] Le dentaire des enfants et des jeunes : examens de prévention (01/12/2026)
- [x] Actualité : l'appli carte Vitale et les feuilles de soins envoyées depuis l'appli Compte Ameli (02/12/2026)
- [x] Actualité : le remboursement des protections périodiques réutilisables (03/12/2026)
- [x] Actualité : le nouveau relevé annuel de l'Assurance maladie (04/12/2026)
- [x] Actualité : la bronchiolite du nourrisson, traitements préventifs mieux remboursés (05/12/2026)
- [x] Actualité : fertilité et PMA, ce que rembourse l'Assurance maladie (courriel aux 29 ans, 06/12/2026)
- [x] Cure thermale : remboursement et rôle de la mutuelle (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 07/12/2026)
- [x] Fauteuil roulant : prise en charge intégrale par l'Assurance maladie (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 08/12/2026)
- [x] Aides auditives : remboursement et 100 % santé (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 09/12/2026)
- [x] APA à domicile : la participation change au 1er janvier 2027 (actualité officielle Service-Public du 09/12/2026, 10/12/2026)
- [x] Arrêt maladie : indemnités journalières du salarié (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 11/12/2026)
- [x] Consultation chez le médecin pour un enfant de moins de 16 ans : le remboursement (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 12/12/2026)
- [x] Ordonnance : durée de validité et renouvellement (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 13/12/2026)
- [x] Contraception : ce que rembourse l'Assurance maladie (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 14/12/2026)
- [x] Accord préalable de l'Assurance maladie (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 15/12/2026)
- [x] Carte Vitale : l'obtenir, la mettre à jour, la remplacer (sujet choisi par Claude, aucune actualité officielle du jour sur les remboursements, 16/12/2026)
- [x] Actualité : dossier médical partagé, ce qui change depuis le 11 décembre 2026 (actualité officielle Service-Public du 16/12/2026, 17/12/2026)
- [x] Actualité : accident du travail et maladie professionnelle, indemnités journalières limitées à 4 ans pour les accidents à partir du 1er janvier 2027 (Service-Public, « Ce qui change en janvier 2027 » du 16/12/2026, 18/12/2026)
- [x] Actualité : invalidité, pension, soins pris en charge et fin de la carte d'invalidité au 31/12/2026, remplacée par la CMI (Service-Public, « Ce qui change en janvier 2027 » du 16/12/2026 et actualité A19074, 19/12/2026)
- [x] Kinésithérapie : remboursement, accord préalable, accès sans ordonnance (expérimentation) et bilan prévention par le kiné (sujet santé non encore traité, 20/12/2026)
- [x] Soins infirmiers à domicile : remboursement, infirmier référent, service autonomie à domicile, hospitalisation à domicile (sujet santé non encore traité, 21/12/2026)
- [x] Actualité : plafond de la Sécurité sociale 2027, ce qu'il change pour les indemnités et la mutuelle (Service-Public A15386, mise à jour du 02/12/2026, 22/12/2026)
- [x] Orthodontie : remboursement avant et après 16 ans, devis, accord préalable, rôle de la mutuelle (sujet santé non encore traité, aucune actualité officielle du jour sur les remboursements, 23/12/2026)
- [x] Angine, cystite : test rapide en pharmacie et antibiotique sans ordonnance, remboursements (sujet santé non encore traité, aucune actualité officielle du jour sur les remboursements, 24/12/2026)
- [x] Urgences : le forfait patient urgences de 23 €, exonérations, rôle de la mutuelle, hospitalisation ensuite (sujet santé non encore traité seul, aucune actualité officielle du jour sur les remboursements, 25/12/2026)
- [x] Mutuelle d'entreprise à la retraite (maintien « loi Évin ») : délais de 2 et 6 mois, garanties identiques, tarif encadré 3 ans (sujet non encore traité seul, aucune actualité officielle du jour sur les remboursements, 26/12/2026)
- [x] Puma (protection universelle maladie) : qui y a droit, 3 mois de résidence, jeunes à 18 ans, demande, participation financière en attente de décret, rôle de la complémentaire (sujet non encore traité, aucune actualité officielle du jour sur les remboursements, 27/12/2026)
- [x] Mutuelle des fonctionnaires (État, territoriale, hospitalière) : participation de l'employeur, contrat collectif de l'État, 15 € par mois dans la territoriale, au moins 50 % à l'hôpital à partir du 1er janvier 2027 (sujet non encore traité seul, aucune actualité officielle du jour sur les remboursements, 28/12/2026)
- [x] Congé de naissance, de paternité et congé supplémentaire de naissance : durées, indemnités, rattachement du bébé à la Sécurité sociale (sujet non encore traité, aucune actualité officielle du jour sur les remboursements, 29/12/2026)
- [x] Télésurveillance médicale, téléexpertise, télésoin : 8 indications, prise en charge à 100 % (Assurance maladie et mutuelle responsable), arrêt de travail limité à 3 jours (sujet non encore traité seul, aucune actualité officielle du jour sur les remboursements, 30/12/2026)
- [x] Soins dentaires courants (consultation, détartrage, carie, dévitalisation, extraction) : 60 % du tarif, tarifs et remboursements, reste à payer, contrat responsable à 100 % de la base (sujet non encore traité seul, aucune actualité officielle du jour sur les remboursements, 31/12/2026)
- [x] Taxe de solidarité additionnelle (TSA) : 13,27 % / 20,27 %, qui la paie, à quoi elle sert, contribution exceptionnelle de 2,05 % des organismes en 2026 (sujet choisi d'après les recherches Google, 31/12/2026, 2e article)
- [x] Actualité : santé et mutuelle, ce qui change au 1er janvier 2027 (synthèse + LFSS 2027 promulguée le 31/12/2026, communiqué de la DSS, 01/01/2027)
- [x] Implant dentaire : non pris en charge dans le cas général (tableau C2S), devis, forfaits de la mutuelle, changement des taux dentaires au 1er janvier 2027 signalé sans taux (recherche fréquente, 01/01/2027, 2e article)
- [x] Pédicure-podologue et semelles orthopédiques : séances prises en charge pour les diabétiques seulement (tableau C2S), semelles = orthèses de la LPP, taux non écrit (ticket modérateur des dispositifs médicaux prévu à 50 % au PLFSS 2027) (02/01/2027)
