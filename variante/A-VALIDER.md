# À valider avec les associés — checklist par page

La variante est un **modèle** : la structure, le style et les parcours sont prêts ; les contenus
ci-dessous sont des **textes plausibles ou repris de l'ancien site** qu'il faut confirmer ou
remplacer par les données réelles. Cocher au fur et à mesure du rendez-vous.

Légende : 🔴 à remplacer/confirmer impérativement · 🟠 à relire · 🟢 probablement bon

## Tout le site
- [ ] 🔴 **Formulaire de contact** : il est écrit pour Netlify (`data-netlify`) ; il **ne fonctionne pas sur GitHub Pages**. Prévoir l'hébergement définitif (Netlify, ou un service de formulaires) avant la mise en ligne.
- [ ] 🔴 **Balise `noindex`** : à retirer à la mise en ligne (sinon le site n'apparaîtra pas sur Google).
- [ ] 🟠 Slogan « À vos côtés, aujourd'hui, demain, toujours. » et « Avancer. Décider. Réussir. »
- [ ] 🟠 Bandeau noir « À la une » (actualité facturation électronique) : texte et lien à confirmer, à renouveler régulièrement.
- [ ] 🟠 Logo : version vectorielle fournie dans `variante/brand/logo/` (le site utilise encore l'image d'origine).
- [ ] 🟠 Police des titres (Newsreader, serif) — retour possible à Poppins en changeant une variable (`--serif` dans `assets/css/premium.css`).
- [ ] 🔴 **Photos et portraits** : actuels = images de substitution. Voir `BRIEF-PHOTOGRAPHE.md`.

## Accueil
- [ ] 🔴 Chiffres clés : **1998** (création), **19** collaborateurs, **2** bureaux.
- [ ] 🟠 Les 6 descriptifs d'expertises (une ligne chacun).
- [ ] 🟠 Texte « Pourquoi S2A » (3 arguments).
- [ ] 🔴 « Situations accompagnées » : annoncées comme *anonymisées et représentatives* → à confirmer qu'elles reflètent de vrais accompagnements (sinon retirer le mot « situations » ou les remplacer).
- [ ] 🟠 Phrase « Une équipe pluridisciplinaire — Nice · Allos · PACA ».

## Le cabinet
- [ ] 🔴 « Fondé en 1998 par Thierry Bozzola, expert-comptable inscrit à l'Ordre depuis la même année » (histoire).
- [ ] 🔴 « Fondateur du cabinet… » sur la fiche de Thierry Bozzola (décision en attente).
- [ ] 🔴 Chiffres : 1998 · **27+ ans d'expérience** (incohérent avec 1998 → 28 ans en 2026) · 19 collaborateurs · 2 bureaux.
- [ ] 🔴 **Cadre professionnel** (nouvelle section) : inscription à l'Ordre, commissariat aux comptes, secret professionnel, **responsabilité civile professionnelle assurée** → vérifier chaque affirmation, ajouter agréments/compagnie régionale si pertinent.
- [ ] 🟠 Les 4 valeurs (Rigueur, Proximité, Indépendance, Transmission).
- [ ] 🟠 « Nous rejoindre » : profils recherchés (confirmé / stagiaire / alternant), offres en cours ?

## Équipe
- [ ] 🔴 Les 12 personnes affichées (noms, fonctions) et **7 postes manquants** pour atteindre 19.
- [ ] 🔴 **Années d'expérience** de chaque personne : valeurs provisoires.
- [ ] 🟠 Libellé « Cheffe de mission », « Collaboratrice comptable polyvalente & gestionnaire de paie » (féminin partout : vérifier s'il y a des collaborateurs).

## Expertises
- [ ] 🟠 Contenu des 6 onglets (listes de prestations) — vérifier qu'elles correspondent à l'offre réelle.
- [ ] 🔴 « Un délai de réponse tenu… sous **48 h ouvrées** » : engagement à confirmer.
- [ ] 🟠 « Nos 4 engagements » (réactivité, vision consolidée, interlocuteur unique, outils).
- [ ] 🔴 **Facturation électronique** : calendrier (1ᵉʳ sept. 2026 réception pour tous + émission GE/ETI ; 1ᵉʳ sept. 2027 PME/TPE/micro) → à faire valider, la réglementation évolue.

## Secteurs
- [ ] 🟠 Les 5 secteurs et leurs 4 points chacun ; manque-t-il un secteur important (agriculture, commerce, associations, professions juridiques…) ?
- [ ] 🟠 Photos de chaque secteur.

## Ressources
- [ ] 🔴 Les 4 articles sont **génériques** : faire relire juridiquement, dater, ajouter l'auteur et la date de mise à jour. Prévoir une alimentation régulière.

## Contact
- [ ] 🔴 Téléphone **04 97 03 15 30**, e-mail **contact@sudalpesaudit.com**, horaires **Lun–Ven 9h–12h30 / 14h–17h30**, adresses Nice et Allos.
- [ ] 🔴 « Réponse sous 48 h ouvrées ».
- [ ] 🟠 Liste des motifs de demande du formulaire. Le formulaire a été **simplifié** (nom et prénom, courriel, téléphone facultatif, demande, message) : confirmer que ces informations suffisent à traiter une demande.
- [ ] 🟠 Mentions rassurantes du panneau : « Réponse sous 48 h ouvrées », « Échange confidentiel », « Un interlocuteur dédié ».

## Nouvelles pages (modèles à valider)
- [ ] 🔴 **Changer de cabinet** : les 4 étapes (premier échange, proposition écrite, reprise du dossier avec prise de contact du confrère, mise en place) et la mention « honoraires présentés avant tout engagement ».
- [ ] 🔴 **Transmettre son entreprise** : les 4 étapes et la promesse de confidentialité ; la page dit que S2A accompagne cédants **et** repreneurs.
- [ ] 🔴 **Créer son entreprise** : les 4 étapes ; ajouter les formules/tarifs si le cabinet souhaite les afficher.
- [ ] 🟠 Souhaite-t-on d'autres pages « moments clés » (difficultés de gestion, développement) ?

## Mentions légales / RGPD
- [ ] 🔴 SIRET, capital, RCS, TVA intracommunautaire, directeur de la publication, hébergeur, numéro d'inscription à l'Ordre, assurance RC pro, médiateur.
- [ ] 🔴 Politique de confidentialité et gestion des cookies (le site n'utilise aucun traceur : à conserver ou à adapter si outil de mesure d'audience).

## Questions stratégiques à trancher
- Afficher des **tarifs ou formules** ? (les créateurs d'entreprise le demandent le plus)
- Afficher des **références clients** ou témoignages (avec accord) ?
- Une page **recrutement** avec offres en cours ?
- Un espace **client** (portail documentaire, lien vers l'outil utilisé) ?
- Prise de **rendez-vous en ligne** (agenda) à la place du formulaire seul ?

---

## Mises à jour du 2 novembre (à valider avec les associés)

### Slogan et accueil
- [ ] 🔴 Slogan **sans « audit »** : « Expertise comptable · Conseil stratégique » (accroche et en-tête). Vérifier que c'est bien le positionnement voulu (le commissariat aux comptes reste présenté dans les expertises et le cadre professionnel).
- [ ] 🟠 Hero : visuel plein bord + chiffres clés 1998 / 19 / 2.
- [ ] 🔴 **« Exemples d'accompagnements »** : les 4 cas (ouverture d'un restaurant, constitution d'une holding, reprise d'une pharmacie, société de charter à Nice) sont **imaginés** ; ils sont présentés comme des *exemples*, pas comme de vrais clients. À remplacer par des missions réelles ou à valider avec les associés (savoir-faire effectivement proposé : plan de financement, étude de financement, montage de holding, évaluation de fonds…).
- [ ] 🟠 « Pourquoi S2A » : trois arguments raccourcis.

### Secteurs (6 au lieu de 5)
- [ ] 🔴 Secteurs retenus : Santé · Hôtellerie-restauration · BTP & artisans · Immobilier · Services, conseil & start-up · **Nautisme, loisirs & montagne** (nouveau). À confirmer selon la clientèle réelle du cabinet (voir pistes dans le message de la session : commerce, tech/Sophia Antipolis, événementiel, professions libérales…).
- [ ] 🟠 Pour chaque secteur : les 4 points listés.

### Cabinet
- [ ] 🔴 **Histoire** : « Depuis 1998, le cabinet… » (la mention « fondé par Thierry Bozzola » a été retirée par prudence ; confirmer s'il faut la remettre). Chiffres affichés : 1998 · 19 collaborateurs · 2 bureaux (« 27+ ans d'expérience » retiré car redondant avec 1998).
- [ ] 🔴 **Manière de travailler** (nouvelle section) : « Pas de pôle, chaque collaborateur responsable de ses dossiers de A à Z », un seul interlocuteur, réactivité accrue, accompagnement sur tous les sujets, vision globale. À valider mot à mot.
- [ ] 🟠 **Nous rejoindre** : quatre avantages affichés (dossiers de A à Z, équipe à taille humaine, Nice ou Allos, progression continue) → à confirmer ou compléter (télétravail, formation, avantages réels).

### Contact
- [ ] 🟠 Page en deux écrans (coordonnées, puis formulaire). Champ « téléphone » du formulaire retiré pour simplifier.

### Images
- [ ] 🟠 Visuels actuels = **remplacements d'ambiance** (certains générés). Prompts prêts dans `PROMPTS-IMAGES.md`, brief photographe dans `BRIEF-PHOTOGRAPHE.md`.

### Mises à jour du 2 novembre (suite)
- [ ] 🔴 **Exemples d'accompagnements** (remplacent holding et charter, jugés trop éloignés de la majorité des clients) : *Ouvrir son restaurant* (création), *Reprendre une entreprise — exemple d'une pharmacie* (reprise), *Choisir le bon statut* (entreprise individuelle → société), *Y voir clair dans sa trésorerie* (pilotage). Tous **imaginés** : à valider ou remplacer. Souhaite-t-on garder un exemple « holding » ?
- [ ] 🔴 **Secteurs** : « Nautisme & montagne » retiré. 6 secteurs : Professions libérales & santé (photo des médecins) · Hôtellerie & restauration · **Commerce de proximité** (nouveau, photo de remplacement) · BTP & artisans · Immobilier · Services & start-up. Autres pistes : événementiel & congrès, associations.
- [ ] 🟠 Accueil : les chiffres 1998 / 19 / 2 ne figurent plus en page d'accueil (ils restent sur la page Cabinet).
- [ ] 🟠 **Photos des secteurs** (santé, restauration, BTP, immobilier) : visuels générés fournis par le cabinet, intégrés tels quels ; l'image du **port de plaisance** (`port-plaisance.webp`) est stockée mais non utilisée (secteur « nautisme » retiré). Photo « Commerce de proximité » toujours provisoire. Tuiles de la page d'accueil : seulement le nom du secteur.
- [ ] 🟠 Photos intégrées (fournies par le cabinet) : hero accueil, exemples restaurant / pharmacie / trésorerie, secteurs santé / restauration / commerce / BTP / immobilier / start-up, slide équipe de l'accueil. Les pages Créer son entreprise et Transmettre reprennent les visuels restaurant et pharmacie ; les autres pages gardent leurs anciennes images (à remplacer par les photos du photographe).

### Version téléphone (refonte du 4 novembre)
- [ ] 🟠 Mobile entièrement repensé (≤ 920 px), le bureau n'est pas modifié : accueil en 5 écrans (au lieu de 7), pages intérieures 3 à 4 écrans ; héros photo + coupe diagonale ; listes numérotées ; détails au toucher (cadre professionnel, étapes, secteurs, expertises, ressources).
- [ ] 🟠 Sur téléphone, certaines phrases d'introduction sont raccourcies (partie masquée, toujours présente sur ordinateur) et la bannière « À la une » est masquée.
- [ ] 🟠 Équipe sur téléphone : portraits des deux associés et des deux cheffes de mission seulement ; les collaboratrices sont listées sans photo.

### Personnalisation S2A (19 novembre)
- [ ] 🔴 **Effectif : 16 collaborateurs** (compris comme 16 personnes au total, associés compris). Affiché sur Cabinet, Équipe et dans les titres. Si c'est 16 hors associés, à corriger. **Seuls 11 portraits sont affichés** (2 associés, 1 cheffe, 8 collaboratrices) : il manque 5 personnes (noms, fonctions, photos).
- [ ] 🔴 **Une seule cheffe de mission** : la fiche conservée est **Nathalie Perrin** (nom et années d'expérience provisoires, comme les autres).
- [ ] 🔴 **« Audit de cybersécurité »** remplace l'audit légal et contractuel (accueil, expertises, pied de page). Cinq prestations affichées : diagnostic des accès, sauvegardes, repérage des risques de fraude et d'hameçonnage, sensibilisation, restitution avec plan d'actions. À valider : qui réalise la mission, quelles compétences/qualifications, quelle assurance, et ne pas promettre plus que ce qui sera tenu.
- [ ] 🔴 **Commissariat aux comptes** : retiré du pied de page, des descriptions du site et du bloc « Cadre professionnel » (puisqu'il n'y a plus d'audit légal). **Encore présent** dans les titres des deux associés (« Expert-comptable · Commissaire aux comptes ») : à confirmer ou retirer.
- [ ] 🟠 **Secteurs** : services simplifiés, 3 points par secteur, centrés sur la comptabilité, la paie, la trésorerie et les déclarations (plus de levée de fonds, de structuration patrimoniale ni d'optimisation fiscale). À relire secteur par secteur.

### Retours du 19 novembre (21 points) — à valider
- [ ] 🔴 **Expertise comptable** : promesses réduites (comptabilité à jour, échanges réguliers, information sur les échéances fiscales et leur montant, situations intermédiaires **sur option**, bilan et comptes annuels). Bouton « Changer de cabinet » retiré du panneau.
- [ ] 🔴 **Social & paie** : bullets dans l'ordre chronologique (embauche, bulletins, déclarations sociales, fin de contrat). Retiré : contrôles Urssaf, veille conventionnelle.
- [ ] 🔴 **Missions de conseil** (ex « Conseil & pilotage ») : présentées comme missions **indépendantes**, ponctuelles, sur devis. Intitulé changé aussi sur l'accueil et dans le pied de page.
- [ ] 🔴 **Audit de cybersécurité** : positionné comme un état des lieux **organisationnel**, explicitement « pas un test technique d'intrusion ». À valider : qui le réalise, compétences, assurance.
- [ ] 🔴 **Création & transmission** : liens « Créer son entreprise / Transmettre son entreprise » retirés du panneau ; texte recentré sur les points comptables, fiscaux et financiers. Les pages `creation.html` et `transmission.html` restent accessibles par le pied de page et l'appel à l'action.
- [ ] 🔴 **Organisation numérique** : réduite à la facturation électronique, l'échange de pièces et la prise en main des outils du cabinet.
- [ ] 🔴 **Secteurs** : deux blocs par secteur — « Au quotidien » (2 services courants) et « Sur option » (2 analyses approfondies). À relire secteur par secteur.
- [ ] 🔴 **Engagements** : formulations adoucies (« délai raisonnable, en général sous 48 h ouvrées », situations intermédiaires « sur option », « échanges simplifiés » au lieu de « portail documentaire »). Idem sur Merci, Contact, Changer de cabinet.
- [ ] 🟠 Zone géographique : « région Provence-Alpes-Côte d'Azur et reste du sud de la France » (accueil, cabinet, référencement).
- [ ] 🟠 Cabinet : « Cadre professionnel » **supprimé** (rien à promettre sur la responsabilité) ; phrase « Pas de service ni de pôle… » retirée ; « Rejoignez S2A » ; accompagnement « sur plusieurs sujets » (comptabilité, paie, fiscalité).
- [ ] 🟠 Accueil : ordre des expertises (Création & transmission en 3), titre « Un interlocuteur qui connaît votre dossier », exemple « reprise » sans mention de pharmacie (la photo reste celle d'une pharmacie : à changer si besoin), exemple trésorerie moins ambitieux.
- [ ] 🟠 Associés : « Expert-comptable » et « Commissaire aux comptes » sur deux lignes (titre à confirmer).
- [ ] 🟠 Contact : « E-mail » (et non Courriel) ; champs **Téléphone** et **Secteur d'activité** (texte libre, facultatifs) ajoutés.

### Retours du 21 novembre (17 points) — à valider
- [ ] 🔴 **Secteurs** : le second bloc s'appelle « Pour aller plus loin » (plus de « sur option »). Contenu par secteur recentré sur ce qui compte : santé (optimisation de la rémunération, structure d'exercice et fiscalité, anticipation de la trésorerie et des impôts), CHR, commerce, BTP, immobilier, services/start-up. **Volontairement absents** : « placements » et « montages fiscaux » (le conseil en placement est une activité réglementée, à ne pas promettre sans agrément ; les « montages fiscaux » sont à manier avec prudence). À valider avec les associés.
- [ ] 🔴 « Organisation numérique » devient **« Digitalisation des process »** (facturation électronique, collecte des pièces, circuits de validation et contrôle interne, prise en main des outils). Plus de délai chiffré (« 48 h ») dans les engagements ni sur la page Merci.
- [ ] 🟠 Expertises : ordre aligné sur l'accueil (comptable, conseil, création & transmission, social & paie, audit de cybersécurité, digitalisation), panneaux centrés, introduction « Pourquoi S2A » supprimée, textes de la facturation électronique réduits.
- [ ] 🟠 Textes retirés : « Depuis 1998 à Nice », « 16 personnes, un seul objectif », la phrase d'intro de l'équipe, « Six domaines, une seule équipe », « Vos enjeux, notre expérience », « double exigence de la rigueur… ».
- [ ] 🟠 « Digitalisation des process » reformulée en bénéfices (moins de saisie, moins d'erreurs, circuits de validation, autonomie) à la place d'une liste de tâches ; à confirmer.
- [ ] 🔴 « Digitalisation des process » **remplacée** par **« Conseil & contrôle de gestion »** (tableaux de bord, suivi de rentabilité et des marges, comparaison avec le prévisionnel, points de suivi réguliers). « Missions de conseil » est recentrée sur les prévisionnels, dossiers de financement et conseil ponctuel pour éviter le doublon. La facturation électronique n'apparaît plus que dans la section « calendrier » : à confirmer.

### Dossier à fournir (28 novembre)
- `variante/DOSSIER-A-FOURNIR-S2A.pdf` : PDF à champs modifiables (mentions légales, Ordre, assurance, contact, 16 personnes, logo/photos/documents types, choix techniques). À renvoyer lundi 30 novembre.
- Déclarant et correspondant TRACFIN : **non demandés** et à ne pas publier sur le site (à confirmer avec le référent LCB-FT).

### Retours du 1er décembre
- [ ] 🔴 **Digitalisation des process** : retirée partout (y compris l'engagement « Outils adaptés / Des échanges simplifiés »). Il reste **trois** engagements.
- [ ] 🔴 « Missions de conseil » reformulée sans promesse sur devis ni sur l'indépendance vis-à-vis de la comptabilité : « Au-delà de la comptabilité, nous vous conseillons… dans le cadre d'une mission distincte ». **À valider sur le plan déontologique.**
- [ ] 🔴 « Social & paie » : ajout du **conseil social** (une ligne et une mention). À valider (périmètre du conseil social que le cabinet assume).
- [ ] 🟠 Audit de cybersécurité : retrait de « Il ne s'agit pas d'un test technique d'intrusion » (le périmètre reste décrit comme un état des lieux des pratiques).
- [ ] 🟠 Engagement « Réactivité » : « Des collaborateurs réactifs » (plus de délai ni de formule « nous nous efforçons »).
- [ ] 🟠 Immobilier : « Suivi comptable de vos sociétés : SCI, SARL de famille, SAS, LMNP/LMP au réel ».
- [ ] 🟠 **BTP & artisans** (2 décembre) : retiré « facturation et situations de travaux » (le cabinet ne facture pas pour le client) et « chantier par chantier » en promesse de base. Désormais : au quotidien = comptabilité et TVA (autoliquidation en sous-traitance), paie du bâtiment et caisses de congés payés ; pour aller plus loin = analyse de la rentabilité des chantiers, anticipation des besoins de trésorerie. **À confirmer** : je n'ai pas la raison précise du rejet de la version précédente.
- [ ] 🟠 **« Contrôle de gestion »** (sans « conseil ») en 4ᵉ position, sur l'accueil et sur la page Expertises (ordre : comptable, missions de conseil, création & transmission, contrôle de gestion, social & paie, audit de cybersécurité).

### Retours du 3 décembre
- [ ] 🔴 **Plus aucune mention « audit »** (hors nom du cabinet « Sud Alpes Audit ») : « Cybersécurité » remplace « Audit de cybersécurité » (accueil, expertises, pied de page), « audit d'acquisition » retiré de la page Transmission, « Audit » retiré de « Comptabilité · Social · Juridique · Fiscal · Conseil ». L'adresse interne de l'onglet devient `expertises.html#cybersecurite`. **Attention : le nom du cabinet et le domaine (sudalpesaudit.com) contiennent « audit »** : à anticiper dans la présentation.
- [ ] 🔴 **Cybersécurité** : panneau ouvert par une question (« Êtes-vous sûr de la cybersécurité de votre entreprise ? »).
- [ ] 🔴 **Missions de conseil** : « Au-delà du traitement comptable quotidien, nous vous accompagnons sur vos différentes questions de gestion, fiscales ou sociales » ; puces : accompagnement sur vos décisions de gestion, conseils fiscaux, prévisionnels et plans de financement, dossiers de financement. Accueil : « Accompagnement, conseils fiscaux, prévisionnels ». Redite supprimée dans « Création & transmission » (« Prévisionnel financier »).
- [ ] 🟠 Accueil : « Création & transmission — Un appui pour créer, reprendre ou céder une entreprise » ; « Contrôle de gestion — Suivi de la rentabilité et de la trésorerie, anticipation des échéances » ; « Cybersécurité — Votre entreprise est-elle bien protégée ? ».
- [ ] 🟠 Cabinet : la méthode passe à 3 points (« Une vision globale » supprimé, doublon avec « plusieurs sujets ») ; bloc « Nous rejoindre » centré. Équipe : « L'équipe qui vous accompagne au quotidien ».
- [ ] 🟠 Retraits : petits titres des trois engagements (« Réactivité »…), mention « Source : réforme prévue par l'article 91… » (facturation électronique), « autoliquidation en sous-traitance » (BTP).

### Retours du 4 décembre
- [ ] 🟠 Expertise comptable : « Suivi comptable, déclarations fiscales » (accueil) ; panneau : suivi comptable, déclarations fiscales, échanges réguliers, information sur les échéances, situations intermédiaires sur option, bilan et comptes annuels.
- [ ] 🟠 Phrase d'histoire (Cabinet) : « Depuis 1998, nous vous aidons à comprendre ce que vos résultats révèlent de votre activité et à voir ce qu'ils vous permettent d'envisager. » Slogan « À vos côtés, aujourd'hui, demain, toujours. » retiré de l'accueil. Phrase « Des exemples de missions… » retirée.
- [ ] 🟠 Exemple restaurant : « accompagnement à la rédaction du dossier de financement » (plus de « dossier bancaire »). « de centre-ville » retiré (commerce).
- [ ] 🟠 Cartes : textes centrés en largeur et en hauteur (chiffres clés, adresses Nice/Allos, exemples, panneaux d'expertises, échéances, ressources). Un espace parasite sous le contenu des panneaux d'expertises est supprimé.

### Retours du 4 décembre (suite) — et incident de publication
- Le déploiement du 4 décembre (commit `bd5f7c9`) a **échoué** côté GitHub (cause non visible depuis la session) : le site en ligne affichait donc la version du 3 décembre. Toutes les consignes du 4 décembre étaient bien dans le dépôt mais pas en ligne. À vérifier à chaque publication : l'état du déploiement.
- [ ] 🟠 Accueil : 01 « Suivi comptable et déclarations fiscales » ; 02 « Un accompagnement régulier sur vos questions fiscales et sociales » ; 04 « Suivi de la rentabilité et de la trésorerie » (sans « anticipation des échéances »). Phrase « Chaque secteur a ses indicateurs… » retirée (accueil et page Secteurs).

### Retours du 5 décembre
- [ ] 🟠 Retraits : phrase de l'équipe (« Chaque collaborateur suit ses dossiers… »), « Ce qui change, et quand », « personnel saisonnier compris » (CHR). Immobilier : « Suivi comptable de votre activité » et « Déclarations fiscales » seules. Ressources : « Des conseils pratiques pour comprendre la facturation électronique, suivre vos finances, créer votre entreprise et gérer vos salariés ». Cabinet : titre « Un cabinet structuré. Une équipe accessible. » sur deux lignes ; plus de mot coupé dans la phrase d'histoire.
