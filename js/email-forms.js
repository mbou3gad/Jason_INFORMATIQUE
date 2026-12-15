// ═══════════════════════════════════════════════════════════════
// js/email-forms.js  —  Jason_INFORMATIQUE
// Envoie automatiquement TOUTES les demandes, commandes, devis,
// inscriptions, tickets et rendez-vous vers :
//    jasoninformatique7@gmail.com  (via Web3Forms)
// ═══════════════════════════════════════════════════════════════

const ACCESS_KEY  = '4b5e8b88-fdad-4153-b550-6e69e70d95bd';
const TARGET_MAIL = 'jasoninformatique7@gmail.com';

// ─────────────────────────────────────────────────────────────
// Helpers UI (compatibles main.js JasonApp + scripts locaux)
// ─────────────────────────────────────────────────────────────
function toast(titre, msg, type = 'success') {
  const t = window.Toast || window.JasonApp?.Toast;
  if (t && typeof t.show === 'function') {
    t.show(titre, msg, type);
  } else {
    alert(`${titre}${msg ? '\n' + msg : ''}`);
  }
}

function closeModal(id) {
  const m = window.Modal || window.JasonApp?.Modal;
  if (m && typeof m.close === 'function') {
    m.close(id);
  } else {
    document.getElementById(id)?.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function genRef(prefix) {
  const d    = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `${prefix}-${date}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function validerFormulaire(form) {
  // Utilise FormValidator si présent et que des [data-error] existent
  const hasErrorNodes = form.querySelector('[data-error]');
  if (hasErrorNodes && window.JasonApp?.FormValidator) {
    const ok = window.JasonApp.FormValidator.validate(form);
    if (!ok) {
      toast('Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires (*).', 'error');
      return false;
    }
  }
  if (!form.checkValidity()) {
    form.reportValidity();
    return false;
  }
  return true;
}

// ─────────────────────────────────────────────────────────────
// Envoi direct vers jasoninformatique7@gmail.com via Web3Forms
// ─────────────────────────────────────────────────────────────
async function sendWeb3Forms(formData) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body:   formData
  });
  const data = await response.json();
  if (!response.ok || data.success === false) {
    throw new Error(data.message || 'Erreur Web3Forms');
  }
  return data;
}

async function envoyerFormulaire(form, sujet, champsSupp = {}) {
  const submitBtn     = form.querySelector('button[type="submit"]');
  const texteOriginal = submitBtn ? submitBtn.innerHTML : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px">
      <svg style="animation:spin .7s linear infinite" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
        <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
      </svg>Envoi en cours…</span>`;
  }

  const rawData  = new FormData(form);
  const formData = new FormData();

  // Copie propre sans fichiers binaires (Web3Forms free) et sans mots de passe
  let clientEmail = '';
  for (const [k, v] of rawData.entries()) {
    if (k === 'mot_de_passe' || k === 'confirmer_mot_de_passe') continue;
    if (v instanceof File) {
      if (v.name) formData.append(`${k}_fichier`, `${v.name} (${Math.round(v.size / 1024)} Ko)`);
      continue;
    }
    if (!clientEmail && k.toLowerCase().includes('email') && typeof v === 'string' && v.includes('@')) {
      clientEmail = v.trim();
    }
    formData.append(k, v);
  }

  formData.append('access_key', ACCESS_KEY);
  formData.append('subject',    `[Jason_INFORMATIQUE] ${sujet}`);
  formData.append('from_name',  'Jason_INFORMATIQUE — Site Web');
  formData.append('botcheck',   '');
  formData.append('destinataire', TARGET_MAIL);
  formData.append('date_envoi', new Date().toLocaleString('fr-FR'));
  if (clientEmail) formData.append('replyto', clientEmail);

  for (const [k, v] of Object.entries(champsSupp)) {
    formData.append(k, v);
  }

  try {
    const data = await sendWeb3Forms(formData);
    if (submitBtn) {
      submitBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Envoyé !`;
      submitBtn.disabled = false;
      setTimeout(() => { submitBtn.innerHTML = texteOriginal; }, 2500);
    }
    return { ok: true, data };
  } catch (err) {
    if (submitBtn) {
      submitBtn.innerHTML = texteOriginal;
      submitBtn.disabled  = false;
    }
    toast('Erreur d\'envoi', 'Vérifiez votre connexion ou contactez-nous sur WhatsApp au +242 067814704.', 'error');
    console.error('[Web3Forms]', err);
    return { ok: false, error: err };
  }
}

function montrerSucces(form, idSucces, ref) {
  ['ticket-number', 'ticket-ref', 'generated-ticket-number', 'order-ref',
   'commande-ref', 'inscription-ref', 'repair-ref', 'pro-quote-reference',
   'register-ref-display'].forEach(id => {
    const el = document.getElementById(id);
    if (el && ref) el.textContent = ref;
  });

  const successEl = idSucces ? document.getElementById(idSucces) : null;
  if (successEl) {
    successEl.style.display = 'block';
    successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.style.display = 'none';
  }
}

function afficherBanniereInline(form, titre, message) {
  let box = form.parentElement?.querySelector('.w3f-inline-success');
  if (!box) {
    box = document.createElement('div');
    box.className = 'alert alert-success w3f-inline-success';
    box.style.marginTop = '16px';
    form.insertAdjacentElement('afterend', box);
  }
  box.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0"><polyline points="20 6 9 17 4 12"/></svg>
    <div><strong>${titre}</strong><br><span>${message}</span></div>
  `;
  box.style.display = 'flex';
}

// ═══════════════════════════════════════════════════════════════
//  1. RÉPARATION — reparation.html (#repair-form)
// ═══════════════════════════════════════════════════════════════
(function setupReparation() {
  const form = document.getElementById('repair-form');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!validerFormulaire(form)) return;

    const ref      = genRef('REP');
    const appareil = form.querySelector('[name="appareil"]')?.value
                  || document.querySelector('.device-card.selected .device-card-name')?.textContent?.trim()
                  || 'Appareil';
    const client   = form.querySelector('[name="nom"]')?.value || '';

    const result = await envoyerFormulaire(
      form,
      `Réparation — ${appareil} — ${client} (${ref})`,
      { reference_ticket: ref, appareil_selectionne: appareil }
    );

    if (result.ok) {
      montrerSucces(form, 'repair-success', ref);
      toast('Demande envoyée !', `Réf. ${ref} transmise à notre atelier.`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  2. CONTACT — contact.html (#contact-form, #quote-form, #pro-form, RDV)
// ═══════════════════════════════════════════════════════════════
(function setupContact() {
  const form = document.getElementById('contact-form');
  if (form && !form.dataset.w3fHooked) {
    form.dataset.w3fHooked = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(form)) return;

      const ref   = genRef('MSG');
      const objet = form.querySelector('[name="objet"]')?.value || 'Message';
      const result = await envoyerFormulaire(form, `Message — ${objet} (${ref})`, { reference_message: ref });

      if (result.ok) {
        form.reset();
        afficherBanniereInline(form, `Message envoyé (${ref}) !`, 'Votre message a bien été transmis à Jason_INFORMATIQUE. Réponse rapide par email ou téléphone.');
        toast('Message envoyé !', `Réf. ${ref} — Nous vous répondrons dans les plus brefs délais.`, 'success');
      }
    }, true);
  }

  // Devis complet sur contact.html (section #devis)
  const devisPageForm = document.querySelector('#devis #quote-form');
  if (devisPageForm && !devisPageForm.dataset.w3fHooked) {
    devisPageForm.dataset.w3fHooked = '1';
    devisPageForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(devisPageForm)) return;

      const ref     = genRef('DEV');
      const service = devisPageForm.querySelector('[name="type_service"]')?.value || 'Service';
      const result  = await envoyerFormulaire(devisPageForm, `Devis — ${service} (${ref})`, { reference_devis: ref });

      if (result.ok) {
        devisPageForm.reset();
        afficherBanniereInline(devisPageForm, `Demande de devis envoyée (${ref}) !`, 'Votre demande détaillée a bien été transmise. Un devis chiffré vous sera envoyé sous 24h.');
        toast('Devis demandé !', `Réf. ${ref} — Nous vous répondrons sous 24h.`, 'success');
      }
    }, true);
  }

  // Formulaire rapide Jason PRO sur contact.html (#pro-form)
  const proContactForm = document.getElementById('pro-form');
  if (proContactForm && !proContactForm.dataset.w3fHooked) {
    proContactForm.dataset.w3fHooked = '1';
    proContactForm.removeAttribute('onsubmit');
    proContactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(proContactForm)) return;

      const ref = genRef('PRO');
      const ent = proContactForm.querySelector('[name="entreprise"]')?.value || 'Entreprise';
      const result = await envoyerFormulaire(proContactForm, `Demande Jason PRO — ${ent} (${ref})`, { reference_pro: ref });

      if (result.ok) {
        proContactForm.reset();
        afficherBanniereInline(proContactForm, `Demande PRO envoyée (${ref}) !`, 'Notre cellule entreprises vous contactera sous 12h.');
        toast('Demande PRO envoyée !', `Réf. ${ref} — Contact sous 12h.`, 'success');
      }
    }, true);
  }

  // Bouton RDV sur contact.html (#btn-rdv-confirm)
  const btnRdv = document.getElementById('btn-rdv-confirm');
  if (btnRdv && !btnRdv.dataset.w3fHooked) {
    btnRdv.dataset.w3fHooked = '1';
    btnRdv.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const contactVal = document.getElementById('rdv-contact')?.value?.trim() || '';
      const dateVal    = document.getElementById('rdv-date')?.value || '';
      const timeVal    = document.getElementById('rdv-creneau')?.value || '';

      if (!contactVal) {
        toast('Coordonnées requises', 'Indiquez votre nom ou numéro de téléphone.', 'error');
        document.getElementById('rdv-contact')?.focus();
        return;
      }
      if (!dateVal) {
        toast('Date requise', 'Veuillez choisir une date pour votre rendez-vous.', 'error');
        document.getElementById('rdv-date')?.focus();
        return;
      }

      const ref = genRef('RDV');
      const orig = btnRdv.textContent;
      btnRdv.disabled = true;
      btnRdv.textContent = 'Envoi en cours…';

      const fd = new FormData();
      fd.append('access_key', ACCESS_KEY);
      fd.append('subject', `[Jason_INFORMATIQUE] Rendez-vous Atelier — ${dateVal} (${ref})`);
      fd.append('from_name', 'Jason_INFORMATIQUE — Site Web');
      fd.append('reference_rdv', ref);
      fd.append('client_contact', contactVal);
      fd.append('date_souhaitee', dateVal);
      fd.append('creneau_horaire', timeVal);
      fd.append('destinataire', TARGET_MAIL);

      try {
        await sendWeb3Forms(fd);
        toast('Rendez-vous envoyé !', `Créneau demandé le ${dateVal} (${timeVal}). Réf : ${ref}.`, 'success');
        document.getElementById('rdv-contact').value = '';
      } catch (err) {
        toast('Erreur d\'envoi', 'Impossible d\'envoyer le RDV. Appelez ou écrivez sur WhatsApp au +242 067814704.', 'error');
      } finally {
        btnRdv.disabled = false;
        btnRdv.textContent = orig;
      }
    }, true);
  }
})();

// ═══════════════════════════════════════════════════════════════
//  3. MODALS DEVIS — index.html (#modal-devis) & services.html (#devis-modal)
// ═══════════════════════════════════════════════════════════════
(function setupDevisModals() {
  ['devis-modal', 'modal-devis'].forEach(modalId => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    const form = modal.querySelector('form');
    if (!form || form.dataset.w3fHooked) return;
    form.dataset.w3fHooked = '1';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(form)) return;

      const ref     = genRef('DEV');
      const service = form.querySelector('[name="service"]')?.value || 'Service';
      const nom     = form.querySelector('[name="nom"], [name="name"]')?.value || '';

      const result = await envoyerFormulaire(
        form,
        `Devis rapide — ${service} — ${nom} (${ref})`,
        { reference_devis: ref }
      );

      if (result.ok) {
        const alertBox = document.getElementById('modal-quote-alert');
        const refBox   = document.getElementById('modal-quote-ref');
        if (alertBox && refBox) {
          refBox.innerHTML = `Référence : <strong>${ref}</strong> — Votre demande a bien été envoyée par email. Réponse sous 24h.`;
          alertBox.style.display = 'flex';
        }
        toast('Devis envoyé !', `Réf. ${ref} — Nous vous répondrons rapidement.`, 'success');
        form.reset();
        setTimeout(() => closeModal(modalId), 1500);
      }
    }, true);
  });
})();

// ═══════════════════════════════════════════════════════════════
//  4. DEVIS ENTREPRISE — entreprises.html (#pro-quote-form)
// ═══════════════════════════════════════════════════════════════
(function setupEntreprises() {
  const form = document.getElementById('pro-quote-form');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!validerFormulaire(form)) return;

    const ref = genRef('DEV-PRO');
    const ent = form.querySelector('[name="nom_entreprise"]')?.value || 'Entreprise';

    const result = await envoyerFormulaire(
      form,
      `Devis PRO Entreprise — ${ent} (${ref})`,
      { reference_pro: ref }
    );

    if (result.ok) {
      montrerSucces(form, 'pro-quote-success-box', ref);
      toast('Demande PRO envoyée !', `Réf. ${ref} — Notre cellule B2B vous contactera sous 24h.`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  5. INSCRIPTION FORMATION — formations.html (#inscription-form-el)
// ═══════════════════════════════════════════════════════════════
(function setupInscriptionFormation() {
  const form = document.getElementById('inscription-form-el');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!validerFormulaire(form)) return;

    const ref       = genRef('INS');
    const formation = form.querySelector('[name="formation"]')?.value || 'Formation';
    const prenom    = form.querySelector('[name="prenom"]')?.value || '';

    const result = await envoyerFormulaire(
      form,
      `Inscription Formation — ${formation} — ${prenom} (${ref})`,
      { reference_inscription: ref }
    );

    if (result.ok) {
      montrerSucces(form, 'inscription-success', ref);
      toast('Inscription envoyée !', `Réf. ${ref} — Nous confirmerons votre inscription sous 24h.`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  6. COMMANDE BOUTIQUE — boutique.html (#order-form)
// ═══════════════════════════════════════════════════════════════
(function setupCommandeBoutique() {
  const form = document.getElementById('order-form');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();

    let cart = [];
    try {
      cart = (window.JasonApp?.Cart?.items?.length)
        ? window.JasonApp.Cart.items
        : JSON.parse(localStorage.getItem('jason-cart') || '[]');
    } catch (_) {}

    if (!cart.length) {
      toast('Panier vide', 'Veuillez ajouter au moins un produit avant de valider votre commande.', 'error');
      return;
    }

    if (!validerFormulaire(form)) return;

    const ref          = genRef('CMD');
    const nom          = form.querySelector('[name="order-nom"]')?.value?.trim() || '';
    const prenom       = form.querySelector('[name="order-prenom"]')?.value?.trim() || '';
    const telephone    = form.querySelector('[name="order-telephone"]')?.value?.trim() || '';
    const adresse      = form.querySelector('[name="order-adresse"]')?.value?.trim() || '';
    const deliveryMode = form.querySelector('input[name="delivery-mode"]:checked')?.value || 'Retrait en boutique';

    const articlesTexte = cart.map(i => {
      const qte  = i.qty || i.quantity || 1;
      const prix = i.price || i.prix || 0;
      return `${i.name || i.titre || 'Article'} x${qte} = ${(prix * qte).toLocaleString('fr-FR')} FCFA`;
    }).join(' | ');

    const totalFCFA = cart.reduce((s, i) => s + (i.price || i.prix || 0) * (i.qty || i.quantity || 1), 0);

    const result = await envoyerFormulaire(
      form,
      `Commande Boutique — ${prenom} ${nom} (${ref})`,
      {
        reference_commande: ref,
        articles_panier:    articlesTexte,
        total_commande:     `${totalFCFA.toLocaleString('fr-FR')} FCFA`
      }
    );

    if (result.ok) {
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt('conf-order-id', ref);
      setTxt('conf-order-name', `${prenom} ${nom}`.trim());
      setTxt('conf-order-phone', telephone);
      setTxt('conf-order-delivery', deliveryMode);
      setTxt('conf-order-total', `${totalFCFA.toLocaleString('fr-FR')} FCFA`);

      const waBtn = document.getElementById('conf-whatsapp-btn');
      if (waBtn) {
        const itemsList = cart.map(i => `- ${i.qty || i.quantity || 1}x ${i.name} (${((i.price || 0) * (i.qty || i.quantity || 1)).toLocaleString('fr-FR')} FCFA)`).join('%0A');
        const waText = encodeURIComponent(
          `Bonjour Jason_INFORMATIQUE !\nJe confirme ma commande *${ref}* :\nClient : ${prenom} ${nom}\nTéléphone : ${telephone}\nMode : ${deliveryMode}\nAdresse : ${adresse}\n\nArticles commandés :\n`
        ) + itemsList + encodeURIComponent(`\n\nTotal à payer à réception : ${totalFCFA.toLocaleString('fr-FR')} FCFA`);
        waBtn.href = `https://wa.me/242067814704?text=${waText}`;
      }

      const panierView  = document.getElementById('panier-content-view');
      const successView = document.getElementById('order-success-view');
      if (panierView) panierView.style.display = 'none';
      if (successView) {
        successView.style.display = 'block';
        successView.scrollIntoView({ behavior: 'smooth' });
      } else {
        montrerSucces(form, 'order-success', ref);
      }

      // Vide le panier
      if (window.JasonApp?.Cart?.clear) window.JasonApp.Cart.clear();
      localStorage.removeItem('jason-cart');
      const tbody = document.getElementById('panier-table-body');
      if (tbody) tbody.innerHTML = '';
      document.querySelectorAll('.cart-count, #cart-count, .drawer-items-count')
              .forEach(el => { el.textContent = '0'; if (el.classList.contains('cart-count')) el.style.display = 'none'; });

      toast('Commande envoyée !', `Réf. ${ref} — Nous vous contacterons au ${telephone}.`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  7. TICKET SUPPORT — assistance.html (#ticket-form)
// ═══════════════════════════════════════════════════════════════
(function setupTicketAssistance() {
  const form = document.getElementById('ticket-form');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!validerFormulaire(form)) return;

    const ref      = genRef('JAI');
    const objet    = form.querySelector('[name="objet"]')?.value || 'Support';
    const priorite = (form.querySelector('[name="priorite"]')?.value
                   || form.querySelector('[name="priorite"]:checked')?.value
                   || 'normale').toUpperCase();

    const result = await envoyerFormulaire(
      form,
      `Ticket Support [${priorite}] — ${objet} (${ref})`,
      { reference_ticket: ref }
    );

    if (result.ok) {
      montrerSucces(form, 'ticket-success-box', ref);
      toast('Ticket ouvert !', `Réf. ${ref} — Traitement en priorité ${priorite}.`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  8. CRÉATION DE COMPTE — inscription.html (#register-form)
//     (Sans jamais transmettre les mots de passe par email)
// ═══════════════════════════════════════════════════════════════
(function setupRegisterClient() {
  const form = document.getElementById('register-form');
  if (!form || form.dataset.w3fHooked) return;
  form.dataset.w3fHooked = '1';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!validerFormulaire(form)) return;

    const p1 = document.getElementById('reg-password')?.value || '';
    const p2 = document.getElementById('reg-confirm-password')?.value || '';
    if (p1.length < 6 || p1 !== p2) {
      toast('Mot de passe invalide', 'Les mots de passe doivent comporter au moins 6 caractères et être identiques.', 'error');
      return;
    }

    const ref    = genRef('USR');
    const prenom = form.querySelector('[name="prenom"]')?.value || '';
    const nom    = form.querySelector('[name="nom"]')?.value || '';

    const result = await envoyerFormulaire(
      form,
      `Nouvelle inscription client — ${prenom} ${nom} (${ref})`,
      { reference_inscription: ref }
    );

    if (result.ok) {
      const box = document.getElementById('register-form-container');
      if (box) box.style.display = 'none';
      montrerSucces(form, 'register-success', ref);
      toast('Inscription transmise !', `Réf. ${ref}`, 'success');
    }
  }, true);
})();

// ═══════════════════════════════════════════════════════════════
//  9. ESPACE CLIENT — mon-espace.html (#support-ticket-form & #profile-form)
// ═══════════════════════════════════════════════════════════════
(function setupMonEspace() {
  const ticketForm = document.getElementById('support-ticket-form');
  if (ticketForm && !ticketForm.dataset.w3fHooked) {
    ticketForm.dataset.w3fHooked = '1';
    ticketForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(ticketForm)) return;

      const ref   = genRef('TKT');
      const sujet = ticketForm.querySelector('[name="sujet"]')?.value || 'Support client';
      const result = await envoyerFormulaire(ticketForm, `Ticket Espace Client — ${sujet} (${ref})`, { reference_ticket: ref });

      if (result.ok) {
        ticketForm.reset();
        toast('Ticket envoyé !', `Réf. ${ref} transmise à notre équipe.`, 'success');
      }
    }, true);
  }

  const profileForm = document.getElementById('profile-form');
  if (profileForm && !profileForm.dataset.w3fHooked) {
    profileForm.dataset.w3fHooked = '1';
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!validerFormulaire(profileForm)) return;

      const nom = profileForm.querySelector('[name="nom"]')?.value || '';
      const result = await envoyerFormulaire(profileForm, `Mise à jour profil client — ${nom}`);
      if (result.ok) {
        toast('Coordonnées transmises !', 'Vos informations ont été envoyées par email.', 'success');
      }
    }, true);
  }
})();

// ─────────────────────────────────────────────────────────────
// Animation spinner (CSS injecté)
// ─────────────────────────────────────────────────────────────
const s = document.createElement('style');
s.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(s);

console.log(`[Jason_INFORMATIQUE] ✓ Web3Forms actif — tout est envoyé vers ${TARGET_MAIL}`);
