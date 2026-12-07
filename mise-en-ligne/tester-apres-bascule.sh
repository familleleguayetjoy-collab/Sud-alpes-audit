#!/usr/bin/env bash
# LECTURE SEULE : à lancer APRÈS la bascule (ou sur un site de test) pour vérifier le .com et le www en HTTPS.
# Usage : ./tester-apres-bascule.sh [domaine]   (défaut : sudalpesaudit.com)
D="${1:-sudalpesaudit.com}"; ok=0; ko=0
chk() { if [ "$2" = "$3" ]; then echo "  OK   $1"; ok=$((ok+1)); else echo "  ÉCHEC $1 (attendu $3, obtenu $2)"; ko=$((ko+1)); fi; }
for h in "$D" "www.$D"; do
  echo "== $h"
  chk "HTTPS répond (200 après redirections)" "$(curl -s -o /dev/null -L -m 15 -w '%{http_code}' "https://$h/")" 200
  chk "HTTP redirige vers HTTPS" "$(curl -s -o /dev/null -m 15 -w '%{redirect_url}' "http://$h/" | cut -c1-8)" "https://"
  end="$(echo | openssl s_client -servername "$h" -connect "$h:443" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null)"; echo "  certificat : ${end:-introuvable}"
  echo "  adresse finale : $(curl -s -o /dev/null -L -m 15 -w '%{url_effective}' "https://$h/")"
done
echo "== pages et ressources (www)"
for p in "" cabinet.html equipe.html expertises.html secteurs.html ressources.html contact.html mentions-legales.html creation.html transmission.html changer-de-cabinet.html assets/css/styles.css assets/js/main.js assets/img/logo-s2a.webp; do
  chk "/$p" "$(curl -s -o /dev/null -L -m 15 -w '%{http_code}' "https://www.$D/$p")" 200
done
echo "== page inexistante (doit renvoyer notre page 404)"
chk "/page-qui-n-existe-pas" "$(curl -s -o /dev/null -m 15 -w '%{http_code}' "https://www.$D/page-qui-n-existe-pas")" 404
echo "== messagerie (doit être IDENTIQUE à l'instantané d'avant) : comparer à la main"
echo "  MX actuel :"; (command -v dig >/dev/null && dig +short MX "$D" @8.8.8.8) || curl -s "https://dns.google/resolve?name=$D&type=MX"
echo; echo "Résultat : $ok OK, $ko échec(s)."; [ $ko -eq 0 ]
