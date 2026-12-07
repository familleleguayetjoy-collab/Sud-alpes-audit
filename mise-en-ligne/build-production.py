#!/usr/bin/env python3
"""
Prépare le dossier « dist/ » à envoyer sur l'hébergement, à partir de ../variante.
RIEN n'est publié par ce script : il écrit seulement des fichiers en local.

Usage :
  python3 build-production.py                      # copie propre, reste en « noindex »
  python3 build-production.py --referencement      # retire noindex + robots.txt + sitemap.xml (à faire le jour J seulement)
  python3 build-production.py --sans-formulaire    # remplace le formulaire (non fonctionnel hors Netlify) par un bloc e-mail / téléphone
  python3 build-production.py --github-pages       # ajoute le fichier CNAME (www.sudalpesaudit.com)
  python3 build-production.py --email adresse@domaine.fr
        # adresse de contact VÉRIFIÉE (elle doit exister et avoir reçu un message d'essai).
        # Sans cette option, AUCUNE adresse e-mail n'est affichée : téléphone et adresse postale seulement.
"""
import re, shutil, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, DST = ROOT / 'variante', pathlib.Path(__file__).resolve().parent / 'dist'
DOMAIN = 'https://www.sudalpesaudit.com'
argv = sys.argv[1:]
EMAIL = argv[argv.index('--email') + 1] if '--email' in argv else None
args = {a for a in argv if a.startswith('--')}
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
        mail_btn = f'<p><a class="btn btn-primary" href="mailto:{EMAIL}">Envoyer un e-mail</a></p>' if EMAIL else ''
        block = ('<div class="contact-form-in"><h2>Écrivez-nous</h2>' + mail_btn +
                 '<p>Appelez-nous au <a href="tel:+33497031530">04 97 03 15 30</a>, ou écrivez-nous à l’adresse du cabinet :<br/>212 avenue de la Californie, 06200 Nice.</p></div>')
        s2 = re.sub(r'<form class="contact-form".*?</form>', block, s, flags=re.S)
        assert s2 != s, 'formulaire introuvable'; s = s2
    # adresse e-mail : jamais celle d'origine non vérifiée
    old = 'contact@sudalpesaudit.com'
    if EMAIL:
        s = s.replace(old, EMAIL)
    else:
        s = re.sub(r'<li><span>E-mail</span><a class="contact-mail"[^>]*>[^<]*</a></li>', '', s)
        s = s.replace('en écrivant à contact@sudalpesaudit.com ou par courrier au siège social du cabinet', 'par courrier au siège social du cabinet ou par téléphone')
        assert old not in s, f'adresse non vérifiée restante dans {name}'
    p.write_text(s, encoding='utf-8')
if '--referencement' in args:
    skip = {'404.html', 'merci.html'}
    urls = ''.join(f'  <url><loc>{DOMAIN}/{"" if n=="index.html" else n}</loc></url>\n' for n in pages if n not in skip)
    (DST / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
    (DST / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n')
if '--github-pages' in args:
    (DST / 'CNAME').write_text('www.sudalpesaudit.com\n')
print(f'dist/ prêt : {len(list(DST.rglob("*")))} éléments, {len(pages)} pages. Options : {sorted(args) or "aucune"}')
