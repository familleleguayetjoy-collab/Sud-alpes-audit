#!/usr/bin/env python3
"""
Prépare le dossier « dist/ » à envoyer sur l'hébergement, à partir de ../variante.
RIEN n'est publié par ce script : il écrit seulement des fichiers en local.

Usage :
  python3 build-production.py                      # copie propre, reste en « noindex »
  python3 build-production.py --referencement      # retire noindex + robots.txt + sitemap.xml (à faire le jour J seulement)
  python3 build-production.py --sans-formulaire    # remplace le formulaire (non fonctionnel hors Netlify) par un bloc e-mail / téléphone
  python3 build-production.py --github-pages       # ajoute le fichier CNAME (www.sudalpesaudit.com)
"""
import re, shutil, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, DST = ROOT / 'variante', pathlib.Path(__file__).resolve().parent / 'dist'
DOMAIN = 'https://www.sudalpesaudit.com'
args = set(sys.argv[1:])
EXCLUDE_EXT = {'.md', '.pdf'}          # documents internes (A-VALIDER, brief photographe, dossier à fournir…)
EXCLUDE_DIR = {'brand'}                # logos sources : à ne pas exposer
if DST.exists(): shutil.rmtree(DST)
for f in SRC.rglob('*'):
    rel = f.relative_to(SRC)
    if f.is_dir() or rel.parts[0] in EXCLUDE_DIR or f.suffix.lower() in EXCLUDE_EXT: continue
    (DST / rel).parent.mkdir(parents=True, exist_ok=True); shutil.copy2(f, DST / rel)
pages = sorted(p.name for p in DST.glob('*.html'))
for name in pages:
    p = DST / name; s = p.read_text(encoding='utf-8')
    if '--referencement' in args:
        s = s.replace('<meta name="robots" content="noindex,nofollow"/>', '')
    if '--sans-formulaire' in args and name == 'contact.html':
        block = ('<div class="contact-form-in"><h2>Écrivez-nous</h2>'
                 '<p><a class="btn btn-primary" href="mailto:contact@sudalpesaudit.com">Envoyer un e-mail</a></p>'
                 '<p>Ou appelez-nous au <a href="tel:+33497031530">04 97 03 15 30</a>.</p></div>')
        s2 = re.sub(r'<form class="contact-form".*?</form>', block, s, flags=re.S)
        assert s2 != s, 'formulaire introuvable'; s = s2
    p.write_text(s, encoding='utf-8')
if '--referencement' in args:
    skip = {'404.html', 'merci.html'}
    urls = ''.join(f'  <url><loc>{DOMAIN}/{"" if n=="index.html" else n}</loc></url>\n' for n in pages if n not in skip)
    (DST / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
    (DST / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n')
if '--github-pages' in args:
    (DST / 'CNAME').write_text('www.sudalpesaudit.com\n')
print(f'dist/ prêt : {len(list(DST.rglob("*")))} éléments, {len(pages)} pages. Options : {sorted(args) or "aucune"}')
