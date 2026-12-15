import glob, re

targets = [
    'index.html',
    'pages/services.html',
    'pages/boutique.html',
    'pages/a-propos.html',
    'pages/contact.html',
    'pages/fondateur.html',
    'pages/formations.html',
    'pages/guides.html',
    'pages/publications.html',
    'pages/reparation.html',
    'pages/assistance.html',
    'pages/entreprises.html',
    'pages/mon-espace.html',
    'pages/admin.html',
    'pages/connexion.html',
    'pages/inscription.html',
]

for f in targets:
    txt = open(f, encoding='utf-8').read()
    lines = txt.splitlines()
    print(f'================ {f} ================')
    for i, line in enumerate(lines, 1):
        if 'grid-template-columns' in line or 'min-width:' in line or 'overflow-x' in line or '@media' in line:
            print(f'  L{i}: {line.strip()[:160]}')
