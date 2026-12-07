#!/usr/bin/env bash
# LECTURE SEULE : interroge les DNS publics et enregistre ce qu'on voit dans un fichier daté.
# Usage : ./verifier-dns.sh [domaine]   (défaut : sudalpesaudit.com ; à relancer aussi avec sudalpesaudit.fr, en simple lecture)
# Ne modifie rien. Ne montre que des informations publiques. Ce n'est PAS la copie complète de la zone (voir PLAN-MISE-EN-LIGNE.md, étape 2).
D="${1:-sudalpesaudit.com}"; OUT="dns-snapshot-${D}-$(date +%Y%m%d-%H%M).txt"
q() { # $1 = nom, $2 = type
  if command -v dig >/dev/null; then dig +noall +answer +time=5 +tries=1 "$1" "$2" @8.8.8.8
  else curl -s -m 10 "https://dns.google/resolve?name=$1&type=$2" | python3 -c 'import sys,json;d=json.load(sys.stdin);[print(a["name"],a["TTL"],a["type"],a["data"]) for a in d.get("Answer",[])]'; fi; }
{
echo "# Instantané DNS public de $D — $(date -u +%FT%TZ) (via 8.8.8.8)"
for t in NS SOA A AAAA MX TXT CAA; do echo "## $D $t"; q "$D" "$t"; done
for h in www _dmarc mail webmail smtp imap pop autodiscover autoconfig ftp ns1 ns2 \
         default._domainkey google._domainkey selector1._domainkey selector2._domainkey mail._domainkey k1._domainkey s1._domainkey s2._domainkey; do
  for t in A CNAME TXT; do r="$(q "$h.$D" "$t")"; [ -n "$r" ] && { echo "## $h.$D $t"; echo "$r"; }; done
done
echo "## WHOIS/RDAP (registrar, statut, dates) : à lire sur https://lookup.icann.org (champs Registrar, Name Servers, Status, Expiration)"
} | tee "$OUT"
echo; echo "Enregistré dans : $OUT"
