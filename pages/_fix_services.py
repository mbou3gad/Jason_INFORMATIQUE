txt = open('pages/services.html', encoding='utf-8').read()
anchor = txt.index('<div class="service-card fade-in-up" id="pack-office"')
start = txt.rindex('<!--', 0, anchor)
end = txt.index('</section>', start)

new_block = '''<!-- ══ PACK MICROSOFT OFFICE ══ -->
        <div class="service-card fade-in-up" id="pack-office" style="grid-column: 1 / -1;">
          <div class="pack-office-grid">

            <!-- Visuel gauche -->
            <div class="pack-office-visual">
              <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
                <div style="background:white;border-radius:10px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:#0078D4;box-shadow:0 4px 12px rgba(0,0,0,.3);">W</div>
                <div style="background:#D83B01;border-radius:10px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:white;box-shadow:0 4px 12px rgba(0,0,0,.3);">X</div>
                <div style="background:#D24726;border-radius:10px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:white;box-shadow:0 4px 12px rgba(0,0,0,.3);">P</div>
                <div style="background:#0F7B6C;border-radius:10px;width:56px;height:56px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:white;box-shadow:0 4px 12px rgba(0,0,0,.3);">Ol</div>
              </div>
              <div style="color:white;font-size:1.1rem;font-weight:800;letter-spacing:.5px;">Microsoft Office</div>
              <div style="color:rgba(255,255,255,.7);font-size:.8rem;">365 · 2019 · 2021 · 2024</div>
            </div>

            <!-- Contenu droite -->
            <div class="pack-office-content">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
                <span class="service-card-category">Bureautique &amp; Productivité</span>
                <span style="background:#FFB900;color:#000;font-size:.7rem;font-weight:800;padding:3px 10px;border-radius:99px;">NOUVEAU</span>
              </div>
              <h3 class="service-card-title" style="font-size:1.2rem;">Pack Microsoft Office — Licence officielle</h3>
              <p class="service-card-desc" style="margin-bottom:12px;">
                Obtenez votre licence Microsoft Office originale. Choisissez entre une licence <strong>annuelle</strong> (Office 365) ou <strong>à vie</strong> (Office 2019–2024). Installation et activation sur votre poste incluses.
              </p>

              <!-- Features -->
              <div class="pack-office-features">
                <div class="service-feature-item"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Word · Excel · PowerPoint</span></div>
                <div class="service-feature-item"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Outlook · OneNote · Teams</span></div>
                <div class="service-feature-item"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Office 365, 2019, 2021, 2024</span></div>
                <div class="service-feature-item"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0078D4" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Activation &amp; config incluses</span></div>
              </div>

              <!-- Tarifs -->
              <div class="pack-office-tariffs">
                <div style="background:var(--blue-light);border:1.5px solid rgba(10,102,194,.2);border-radius:var(--radius-md);padding:14px 12px;text-align:center;">
                  <div style="font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--blue-primary);margin-bottom:4px;">&#128197; Annuelle</div>
                  <div style="font-size:1.4rem;font-weight:900;color:var(--blue-primary);line-height:1.1;">65 000</div>
                  <div style="font-size:.72rem;color:var(--text-muted);">FCFA / an</div>
                  <div style="font-size:.68rem;color:var(--text-muted);margin-top:4px;">(Office 365)</div>
                </div>
                <div style="background:linear-gradient(135deg,rgba(10,102,194,.1),rgba(0,51,102,.15));border:2px solid var(--blue-primary);border-radius:var(--radius-md);padding:14px 12px;text-align:center;position:relative;">
                  <div style="position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:var(--blue-primary);color:white;font-size:.6rem;font-weight:800;padding:2px 10px;border-radius:99px;white-space:nowrap;">MEILLEURE OFFRE</div>
                  <div style="font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--blue-primary);margin-bottom:4px;">&#9854; Indéterminée</div>
                  <div style="font-size:1.4rem;font-weight:900;color:var(--blue-primary);line-height:1.1;">85 000</div>
                  <div style="font-size:.72rem;color:var(--text-muted);">FCFA / à vie</div>
                  <div style="font-size:.68rem;color:var(--text-muted);margin-top:4px;">(2019 · 2021 · 2024)</div>
                </div>
              </div>

              <button type="button" class="service-order-btn" data-open-modal="devis-modal" data-preselect="Pack Microsoft Office (365 / 2019–2024)" style="margin-top:16px;width:100%;justify-content:center;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                <span>Commander ma licence Office</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </div>
          </div>
        </div>
'''
txt = txt[:start] + new_block + txt[end:]
open('pages/services.html', 'w', encoding='utf-8').write(txt)
print('OK services.html')
