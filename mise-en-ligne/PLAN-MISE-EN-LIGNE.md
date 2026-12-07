# Mise en ligne de sudalpesaudit.com — plan (7 décembre 2026)

Ce dossier ne publie rien. Rien n'a été transféré, modifié, acheté ni envoyé.

## 1. Ce que j'ai vérifié (dépôt, sans toucher à rien)
| Point | Constat |
|---|---|
| Où est le nouveau site ? | Dans le dossier `variante/` du dépôt GitHub `familleleguayetjoy-collab/Sud-alpes-audit`. À la racine du dépôt se trouve une **ancienne ébauche** (notre 1ʳᵉ version), pas le site actuel de Les Échos. |
| Comment est-il publié ? | GitHub Pages, par un robot (`deploy-pages.yml`) qui, à chaque envoi sur la branche `main`, publie **tout le dépôt** (`path: '.'`). Les adresses finissent donc par `/Sud-alpes-audit/variante/`. Aucun nom de domaine personnalisé n'est configuré dans le dépôt (pas de fichier `CNAME`). |
| Qui contrôle le dépôt ? | Un **compte personnel** (`familleleguayetjoy-collab`), pas le cabinet. Le dépôt est **public**. Je ne peux pas lire les réglages Pages ni la liste des accès (accès GitHub refusé depuis la session). |
| Version finale ? | **Non.** Le site est complet mais il reste des points ouverts (`variante/A-VALIDER.md`) : mentions légales avec champs « [À COMPLÉTER] » (capital, TVA, directeur de publication, hébergeur…), 11 portraits sur 16 personnes, photos de substitution, formulaire non branché. |
| Liens, images, ancres | Contrôlés sur les 13 pages : **aucun lien ni image cassé**, aucune ancre cassée, aucun contenu non sécurisé (http). Seuls domaines externes : liens Google Maps et l'adresse du cabinet (canonical). Le site fonctionne depuis la racine d'un domaine (testé en local). |
| Formulaire | **Ne fonctionnera pas** sur GitHub Pages : il est écrit pour Netlify et envoie une requête POST, que Pages refuse. À ne pas laisser tel quel. |
| Balise « noindex » | Présente sur les 13 pages : à retirer **le jour J seulement** (sinon Google ignore le site). |
| Documents internes exposés | Aujourd'hui, `A-VALIDER.md`, le PDF « dossier à fournir », les briefs photographe et le dossier `brand/` sont **accessibles publiquement** sur le site de test, car tout le dépôt est publié. À ne jamais mettre derrière le .com : le script `build-production.py` les exclut. |
| E-mail affiché | `contact@sudalpesaudit.com` (sur le .com). Vos adresses habituelles sont en `@sudalpesaudit.fr` : **à confirmer** que cette boîte existe vraiment. |
| DNS, registrar, hébergement actuel, messagerie | **Non vérifiables depuis ma session** (aucun accès réseau aux sites publics, aucun accès aux comptes). Voir §5. |

## 2. Deux opérations à bien séparer
**A. Récupérer la gestion de l'adresse** (le « registrar » : le compte qui détient `sudalpesaudit.com`) dans un compte au nom du cabinet. C'est le transfert.
**B. Faire afficher le nouveau site** : changer 2 enregistrements DNS (l'adresse sans `www` et le `www`). Ça ne touche ni à la messagerie, ni au .fr.

On peut faire **B sans attendre A**, mais seulement par quelqu'un qui a la main sur les DNS aujourd'hui (Les Échos Publishing / Domainoo). Je ne le recommande pas en premier : tant que le cabinet ne tient pas les DNS, la fin du contrat (fin janvier) peut tout couper. Je recommande **A avant B**.

## 3. Ordre recommandé (sans coupure)
0. **Lecture seule (cette semaine)** : registrar actuel, serveurs DNS, date d'expiration (`lookup.icann.org`) ; export complet de la zone DNS demandé à Les Échos ; instantané public (`verifier-dns.sh`).
1. **Compte registrar au nom du cabinet** (adresse e-mail partagée de récupération, double authentification, 2 personnes). Rien n'est acheté sans votre accord.
2. **Transfert du .com** avec le code : pendant le transfert, **on garde les serveurs DNS actuels**. Le site et la messagerie ne bougent pas. Durée : jusqu'à 5-7 jours.
3. **Recréer la zone DNS** chez le nouveau prestataire, ligne par ligne (messagerie incluse), la comparer à l'export, puis seulement changer les serveurs DNS.
4. **Publier le site sur son hébergement** (dossier `dist/`), le tester sur son adresse provisoire, retirer `noindex`, fixer le formulaire.
5. **Bascule du web uniquement** : modifier l'enregistrement de l'adresse sans `www` et du `www` ; **ne pas toucher** aux MX, SPF, DKIM, DMARC, ni au .fr. Température basse (TTL 5 min) la veille.
6. `tester-apres-bascule.sh` ; si un test échoue → **retour arrière** (§4). Ancien hébergement conservé jusqu'à la fin du contrat Les Échos, **non coupé avant** validation.

Attention particulière : si la messagerie du .com utilise la même adresse IP que le site (ex. `mail.sudalpesaudit.com` ou un MX qui pointe vers l'adresse sans `www`), changer cette adresse **couperait les e-mails**. L'export complet de la zone permet de le vérifier **avant**.

## 4. Filets de sécurité avant toute bascule
- **Copie complète de la zone** : export demandé à Les Échos (fichier de zone ou capture d'écran de **tous** les enregistrements, y compris ceux invisibles publiquement) + `verifier-dns.sh` (partie publique) pour comparaison. Conserver les deux hors du dépôt public.
- **Messagerie** : liste des boîtes du .com, du prestataire de messagerie, et vérification que les MX/SPF/DKIM/DMARC sont recopiés à l'identique.
- **Autres services** : lister avec Les Échos tout ce qui utilise le domaine (messagerie, sous-domaines, redirections, outils de prise de rendez-vous, annuaires).
- **Tests** : `tester-apres-bascule.sh` (.com et www, HTTPS, redirection http→https, certificat, pages, images, 404).
- **Retour arrière** : remettre les anciens enregistrements (la copie ci-dessus) ; avec un TTL de 5 min, l'ancien site revient en quelques minutes. L'ancien hébergement reste actif tout ce temps.

## 5. Ce que je ne peux pas vérifier, et à qui le demander
| Question | À qui |
|---|---|
| Qui est le titulaire du .com (cabinet ou Les Échos) ? Quel registrar ? Statut « verrouillé » ? | Vous-même, 2 minutes : `lookup.icann.org` (recherche gratuite). Puis Les Échos pour le titulaire. |
| Qui tient le compte Domainoo et la zone DNS ? Export complet de la zone | Les Échos Publishing (message prêt : `message-Les-Echos.txt`) |
| Quel est l'hébergement de l'ancien site ? Est-il compris dans le contrat ? Que reste-t-il actif après fin janvier (site, DNS, messagerie du .com) ? | Les Échos Publishing |
| Les adresses @sudalpesaudit.fr dépendent-elles du .com ? Qui gère la messagerie ? | Votre prestataire de messagerie actuel |
| Code de transfert expiré ? | Voir §6 |

## 6. Transfert : ce qui manque, et le code
- **Il manque** : un compte chez le registrar d'arrivée au nom du cabinet (créé par vous, avec paiement par vous ; le transfert prolonge d'un an, environ 13-16 € TTC, **à confirmer** chez le prestataire choisi), et la certitude que le **mail de confirmation du transfert** arrive à une adresse du cabinet (pas chez Les Échos).
- **Code** : reçu le 27 novembre, valable 15 jours → **autour du 12 décembre**. À saisir par vous seul, sur le site du prestataire, dans l'écran de demande de transfert. **Ne le collez jamais dans le chat ni dans un e-mail.**
- **Si le code expire** : redemander un code à Les Échos (ou au registrar actuel) **le jour même de l'expiration** ; ne pas lancer de transfert sans code valide.
- **Si le code est valable mais le compte d'arrivée n'est pas prêt le 12** : redemander plutôt que de se précipiter.

## 7. Prêt en local (non déployé)
- `build-production.py` : fabrique `dist/` (site propre, sans documents internes), options `--referencement`, `--sans-formulaire`, `--github-pages`.
- `verifier-dns.sh`, `tester-apres-bascule.sh` : lecture seule.
- `message-Les-Echos.txt` : brouillon, **non envoyé**.
