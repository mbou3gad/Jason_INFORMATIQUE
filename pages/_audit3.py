import glob, re

files = ['index.html'] + sorted(glob.glob('pages/*.html'))
for f in files:
    txt = open(f, encoding='utf-8').read()
    has_nav_right = 'class="nav-right"' in txt
    has_nav_actions = 'class="nav-actions"' in txt
    has_mobile_menu = 'id="mobile-menu"' in txt or 'class="mobile-menu"' in txt
    has_mobile_actions = 'mobile-menu-actions' in txt
    has_hamburger = 'id="hamburger"' in txt
    print(f'{f}: nav_right={has_nav_right}, nav_actions={has_nav_actions}, mobile_menu={has_mobile_menu}, mobile_actions={has_mobile_actions}, hamburger={has_hamburger}')
