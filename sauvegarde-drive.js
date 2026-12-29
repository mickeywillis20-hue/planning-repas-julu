/* Sauvegarde des applis « outils maison » de Julu.
   - « Enregistrer dans le téléphone » : fichier JSON, marche toujours, même hors ligne.
   - « Sauvegarder sur Google Drive » : dossier « Sauvegardes outils maison » du Drive.
   - Nettoyage automatique : on garde seulement les 2 sauvegardes les plus récentes
     de cette appli, les plus anciennes sont supprimées.
   - Sauvegarde automatique vers le Drive après un changement, si le Drive a déjà
     été autorisé sur ce téléphone.
   Aucun jeton n'est écrit dans le code : le jeton Google reste en mémoire seulement.
   L'identifiant d'application Google (public) se colle une fois dans le panneau. */
(function () {
  "use strict";

  var script = document.currentScript;
  if (!script || window.__juluSauvegarde) return;
  window.__juluSauvegarde = true;

  var APP = script.getAttribute("data-app") || "appli";
  var APP_NOM = script.getAttribute("data-nom") || APP;
  var CLES = (script.getAttribute("data-cles") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);

  var CLE_CLIENT = "outils-maison-drive-client-id";
  var CLE_META = "outils-maison-sauvegarde-meta";
  var DOSSIER = "Sauvegardes outils maison";
  var PORTEE = "https://www.googleapis.com/auth/drive.file";
  var MAX = 2;
  var DELAI_AUTO = 20000;
  var ECART_MIN = 10 * 60 * 1000;
  var API = "https://www.googleapis.com/drive/v3/files";
  var UPLOAD = "https://www.googleapis.com/upload/drive/v3/files";

  var setItemOrigine = Storage.prototype.setItem;
  var jeton = null;          // { valeur, expire } - en mémoire seulement
  var clientJeton = null;
  var gisAttente = null;
  var minuteur = null;
  var enCours = false;
  var elements = {};

  /* ------------------------------ Petits outils ------------------------------ */

  function lireMeta() {
    try { return JSON.parse(localStorage.getItem(CLE_META) || "{}") || {}; } catch (e) { return {}; }
  }
  function ecrireMeta(m) {
    try { setItemOrigine.call(localStorage, CLE_META, JSON.stringify(m)); } catch (e) {}
  }
  function clientId() {
    try { return String(localStorage.getItem(CLE_CLIENT) || "").trim(); } catch (e) { return ""; }
  }
  function correspond(k) {
    for (var i = 0; i < CLES.length; i++) {
      if (k.indexOf(CLES[i]) === 0) return true;
    }
    return false;
  }
  function collecter() {
    var donnees = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && correspond(k)) donnees[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return donnees;
  }
  function construire() {
    return { app: APP, nom: APP_NOM, version: 1, date: new Date().toISOString(), donnees: collecter() };
  }
  function deuxChiffres(n) { return (n < 10 ? "0" : "") + n; }
  function nomFichier(date) {
    var d = new Date(date);
    return APP + "_" + d.getFullYear() + "-" + deuxChiffres(d.getMonth() + 1) + "-" + deuxChiffres(d.getDate()) +
      "_" + deuxChiffres(d.getHours()) + "-" + deuxChiffres(d.getMinutes()) + ".json";
  }
  function joliDate(iso) {
    if (!iso) return "aucune pour l'instant";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "aucune pour l'instant";
    return "le " + deuxChiffres(d.getDate()) + "/" + deuxChiffres(d.getMonth() + 1) + "/" + d.getFullYear() +
      " à " + deuxChiffres(d.getHours()) + "h" + deuxChiffres(d.getMinutes());
  }

  /* --------------------------- Google Drive (API) --------------------------- */

  function chargerGis() {
    if (window.google && window.google.accounts && window.google.accounts.oauth2) return Promise.resolve();
    if (gisAttente) return gisAttente;
    gisAttente = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.defer = true;
      s.onload = function () { res(); };
      s.onerror = function () {
        gisAttente = null;
        rej(new Error("Impossible de joindre Google. Vérifie la connexion Internet."));
      };
      document.head.appendChild(s);
    });
    return gisAttente;
  }

  function obtenirJeton(silencieux) {
    if (jeton && jeton.expire > Date.now() + 60000) return Promise.resolve(jeton.valeur);
    var cid = clientId();
    if (!cid) return Promise.reject(new Error("pas-de-client"));
    return chargerGis().then(function () {
      return new Promise(function (res, rej) {
        if (!clientJeton || clientJeton.__cid !== cid) {
          clientJeton = window.google.accounts.oauth2.initTokenClient({
            client_id: cid,
            scope: PORTEE,
            callback: function (rep) {
              if (rep && rep.access_token) {
                jeton = { valeur: rep.access_token, expire: Date.now() + ((rep.expires_in || 3600) * 1000) };
                res(jeton.valeur);
              } else {
                rej(new Error((rep && rep.error) || "acces-refuse"));
              }
            },
            error_callback: function (err) {
              rej(new Error((err && (err.message || err.type)) || "acces-refuse"));
            }
          });
          clientJeton.__cid = cid;
        }
        try {
          clientJeton.requestAccessToken({ prompt: silencieux ? "none" : "" });
        } catch (e) {
          rej(e);
        }
      });
    });
  }

  function echapperQ(s) {
    return String(s).replace(/\\/g, "\\\\").replace(/'/g, String.fromCharCode(92) + "'");
  }

  function requete(url, options) {
    options = options || {};
    var action = options.action || "la requête";
    var opts = {};
    Object.keys(options).forEach(function (k) { if (k !== "action") opts[k] = options[k]; });
    var entetes = opts.headers || {};
    entetes.Authorization = "Bearer " + (jeton ? jeton.valeur : "");
    opts.headers = entetes;
    return fetch(url, opts).then(function (r) {
      if (r.status === 401) {
        jeton = null;
        throw new Error("Connexion Google expirée. Touche « Sauvegarder sur Google Drive » pour te reconnecter.");
      }
      if (!r.ok) {
        return r.text().then(function (t) {
          var texte = String(t || "");
          var details = "";
          try {
            var j = JSON.parse(texte);
            var err = j && j.error;
            if (err) {
              var parts = [];
              if (err.status) parts.push("statut : " + err.status);
              if (err.message) parts.push("message : " + err.message);
              (err.errors || []).forEach(function (e) {
                if (e.reason) parts.push("reason : " + e.reason);
                if (e.location) parts.push("location : " + e.location);
                if (e.locationType) parts.push("locationType : " + e.locationType);
                if (e.message && e.message !== err.message) parts.push("détail : " + e.message);
              });
              details = parts.join(" | ");
            }
          } catch (e) {}
          throw new Error("Google Drive a refusé (" + r.status + ") pour " + action + ". " +
            (details ? "Détails : " + details + ". " : "") +
            "Réponse complète : " + (texte || "(vide)"));
        });
      }
      if (r.status === 204) return null;
      return r.json();
    });
  }

  function trouverDossier() {
    var q = "name='" + echapperQ(DOSSIER) + "' and mimeType='application/vnd.google-apps.folder' and trashed=false";
    var url = API + "?q=" + encodeURIComponent(q) + "&spaces=drive&pageSize=10&orderBy=" +
      encodeURIComponent("createdTime") + "&fields=" + encodeURIComponent("files(id,name,createdTime)");
    return requete(url, { action: "la recherche du dossier « " + DOSSIER + " »" }).then(function (rep) {
      var f = (rep.files || [])[0];
      if (f && f.id) return f.id;
      return requete(API + "?fields=id", {
        method: "POST",
        action: "la création du dossier « " + DOSSIER + " »",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: DOSSIER,
          mimeType: "application/vnd.google-apps.folder",
          appProperties: { outils: "maison-julu" }
        })
      }).then(function (c) {
        if (!c || !c.id) throw new Error("Google Drive n'a pas renvoyé l'identifiant du dossier « " + DOSSIER + " ».");
        return c.id;
      });
    });
  }

  function nettoyer(dossierId) {
    var q = "'" + echapperQ(dossierId) + "' in parents and trashed=false and appProperties has { key='app' and value='" + echapperQ(APP) + "' }";
    var url = API + "?q=" + encodeURIComponent(q) + "&pageSize=100&orderBy=" +
      encodeURIComponent("createdTime desc") + "&fields=" + encodeURIComponent("files(id,name,createdTime)");
    return requete(url, { action: "la recherche des anciennes sauvegardes de cette appli" }).then(function (rep) {
      var fichiers = (rep.files || []).slice();
      /* Les 2 plus récentes sont gardées : on trie nous-mêmes par date de création, au cas où. */
      fichiers.sort(function (a, b) {
        return String(b.createdTime || "").localeCompare(String(a.createdTime || ""));
      });
      var anciens = fichiers.slice(MAX);
      return anciens.reduce(function (p, f) {
        return p.then(function (n) {
          return requete(API + "/" + encodeURIComponent(f.id), {
            method: "DELETE",
            action: "la suppression d'une ancienne sauvegarde (" + (f.name || f.id) + ")"
          }).then(function () { return n + 1; });
        });
      }, Promise.resolve(0));
    });
  }

  function sauvegarderDrive() {
    var charge = construire();
    var contenu = JSON.stringify(charge, null, 2);
    var dossierId;
    return trouverDossier().then(function (id) {
      if (!id) throw new Error("Dossier « " + DOSSIER + " » introuvable sur le Drive.");
      dossierId = id;
      var limite = "julu" + Date.now().toString(36);
      var meta = {
        name: nomFichier(charge.date),
        parents: [dossierId],
        mimeType: "application/json",
        appProperties: { outils: "maison-julu", app: APP }
      };
      var corps = "--" + limite + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
        JSON.stringify(meta) + "\r\n--" + limite + "\r\nContent-Type: application/json\r\n\r\n" +
        contenu + "\r\n--" + limite + "--";
      return requete(UPLOAD + "?uploadType=multipart&fields=id,name,createdTime", {
        method: "POST",
        action: "l'envoi de la sauvegarde sur le Drive",
        headers: { "Content-Type": "multipart/related; boundary=" + limite },
        body: corps
      });
    }).then(function (fichier) {
      return nettoyer(dossierId).then(function (supprimes) {
        return { fichier: fichier, supprimes: supprimes };
      });
    });
  }

  /* ------------------------- Sauvegarde dans le téléphone ------------------------- */

  function sauvegarderTelephone() {
    var charge = construire();
    var nom = nomFichier(charge.date);
    var blob = new Blob([JSON.stringify(charge, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nom;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { a.parentNode.removeChild(a); } catch (e) {}
      URL.revokeObjectURL(url);
    }, 5000);
    var m = lireMeta();
    m.dernierLocal = charge.date;
    ecrireMeta(m);
    majInfos();
    message("Sauvegarde enregistrée dans le téléphone : " + nom + " (dossier Téléchargements).", "ok");
  }

  /* ------------------------------- Restauration ------------------------------- */

  function restaurer(texte) {
    var donnees;
    var d;
    try { d = JSON.parse(texte); } catch (e) { d = null; }
    if (!d || typeof d !== "object" || !d.donnees || typeof d.donnees !== "object") {
      message("Ce fichier n'est pas une sauvegarde lisible.", "erreur");
      return;
    }
    if (d.app && d.app !== APP) {
      message("Ce fichier vient d'une autre appli (" + d.app + ").", "erreur");
      return;
    }
    var nb = Object.keys(d.donnees).length;
    if (!window.confirm("Restaurer cette sauvegarde du " + joliDate(d.date) + " ?\nLes données actuelles de cette appli seront remplacées (" + nb + " éléments).")) return;
    try {
      var aSupprimer = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && correspond(k) && !(k in d.donnees)) aSupprimer.push(k);
      }
      aSupprimer.forEach(function (k) { localStorage.removeItem(k); });
      Object.keys(d.donnees).forEach(function (k) {
        setItemOrigine.call(localStorage, k, String(d.donnees[k]));
      });
    } catch (e) {
      message("La restauration n'a pas pu être enregistrée.", "erreur");
      return;
    }
    message("Sauvegarde restaurée. L'appli se recharge…", "ok");
    setTimeout(function () { window.location.reload(); }, 700);
  }

  /* ---------------------------- Sauvegarde automatique ---------------------------- */

  function signalerChangement() {
    if (minuteur || enCours) return;
    var m = lireMeta();
    if (!m.autoDrive || !clientId()) return;
    minuteur = setTimeout(function () {
      minuteur = null;
      lancerAuto(false);
    }, DELAI_AUTO);
  }

  function lancerAuto(force) {
    if (enCours) return;
    var m = lireMeta();
    if (!m.autoDrive || !clientId()) return;
    var dernier = m.dernierDrive ? Date.parse(m.dernierDrive) : 0;
    if (!force && Date.now() - dernier < ECART_MIN) return;
    var p = jeton ? Promise.resolve(jeton.valeur) : obtenirJeton(true);
    p.then(function () {
      if (enCours) return;
      enCours = true;
      message("Sauvegarde automatique vers Google Drive…", "");
      sauvegarderDrive().then(function (r) {
        enCours = false;
        var mm = lireMeta();
        mm.dernierDrive = new Date().toISOString();
        ecrireMeta(mm);
        majInfos();
        message("Sauvegarde automatique envoyée sur le Drive." + (r.supprimes ? " " + r.supprimes + " ancienne(s) supprimée(s), il ne reste que les 2 plus récentes." : ""), "ok");
      }).catch(function (e) {
        enCours = false;
        message(texteErreur(e), "erreur");
      });
    }).catch(function () { /* pas de connexion Google : on réessaiera plus tard */ });
  }

  function texteErreur(e) {
    var msg = (e && e.message) || "Erreur inconnue.";
    if (msg === "pas-de-client") return "Le Drive n'est pas encore branché. Ouvre « Restaurer / brancher le Drive » et colle l'identifiant d'application Google.";
    if (msg === "acces-refuse" || msg === "popup_closed" || msg === "popup_failed_to_open") return "La connexion à Google n'a pas abouti. Réessaie et choisis ton compte Google.";
    return msg;
  }

  function message(texte, genre) {
    if (!elements.msg) return;
    elements.msg.textContent = texte;
    elements.msg.className = "julu-sauv-msg" + (genre ? " is-" + genre : "");
  }

  function majInfos() {
    if (!elements.info) return;
    var m = lireMeta();
    var txt = "Dernière sauvegarde sur le Drive : " + joliDate(m.dernierDrive) + ".";
    if (!clientId()) txt += " Le Drive n'est pas encore branché : la sauvegarde dans le téléphone marche déjà.";
    elements.info.textContent = txt;
    if (elements.client) elements.client.value = clientId();
  }

  function boutonDrive() {
    if (enCours) return;
    if (!clientId()) {
      message("Le Drive n'est pas encore branché. Ouvre « Restaurer / brancher le Drive » ci-dessous et colle l'identifiant d'application Google.", "erreur");
      if (elements.plus) elements.plus.open = true;
      if (elements.client) elements.client.focus();
      return;
    }
    enCours = true;
    elements.btnDrive.disabled = true;
    message("Connexion à Google Drive…", "");
    obtenirJeton(false).then(function () {
      message("Envoi de la sauvegarde sur le Drive…", "");
      return sauvegarderDrive();
    }).then(function (r) {
      enCours = false;
      elements.btnDrive.disabled = false;
      var m = lireMeta();
      m.dernierDrive = new Date().toISOString();
      m.autoDrive = true;
      ecrireMeta(m);
      majInfos();
      message("Sauvegarde envoyée sur le Drive." + (r.supprimes ? " " + r.supprimes + " ancienne(s) supprimée(s) : il ne reste que les 2 plus récentes." : " Le Drive garde les 2 plus récentes.") + " La sauvegarde automatique est activée.", "ok");
    }).catch(function (e) {
      enCours = false;
      elements.btnDrive.disabled = false;
      message(texteErreur(e), "erreur");
    });
  }

  /* ---------------------------------- Panneau ---------------------------------- */

  function style() {
    if (document.getElementById("julu-sauv-style")) return;
    var s = document.createElement("style");
    s.id = "julu-sauv-style";
    s.textContent = [
      ".julu-sauv{max-width:720px;margin:22px auto 110px;padding:0 12px;font-family:inherit;color:#1d3557;box-sizing:border-box}",
      ".julu-sauv *{box-sizing:border-box}",
      ".julu-sauv-carte{background:linear-gradient(160deg,#eff6ff 0%,#e0efff 100%);border:1px solid #bcd9fb;border-radius:18px;padding:16px 14px;box-shadow:0 4px 14px rgba(59,130,224,.12)}",
      ".julu-sauv h2{margin:0 0 8px;font-size:1.25rem;line-height:1.25;color:#1e4f8a;letter-spacing:-.2px}",
      ".julu-sauv-info{margin:0 0 10px;font-size:.93rem;color:#3d5a80;line-height:1.4}",
      ".julu-sauv-msg{margin:0 0 10px;font-size:.95rem;font-weight:600;line-height:1.35;min-height:1.2em}",
      ".julu-sauv-msg.is-ok{color:#1c7a4d}",
      ".julu-sauv-msg.is-erreur{color:#b23a48}",
      ".julu-sauv-actions{display:flex;flex-direction:column;gap:10px}",
      ".julu-sauv-btn{display:block;width:100%;min-height:50px;padding:12px 14px;border-radius:14px;border:0;font:inherit;font-size:1rem;font-weight:700;cursor:pointer;line-height:1.25;background:none}",
      ".julu-sauv-btn:disabled{opacity:.6}",
      ".julu-sauv-btn--bleu{background:#3b82e0;color:#fff;box-shadow:0 3px 0 #2a64b8}",
      ".julu-sauv-btn--bleu:active{transform:translateY(2px);box-shadow:none}",
      ".julu-sauv-btn--doux{background:#ffffff;color:#1e4f8a;border:1.5px solid #9cc6f5}",
      ".julu-sauv-note{margin:12px 0 0;font-size:.83rem;color:#5a7391;line-height:1.4}",
      ".julu-sauv details{margin-top:12px;border-top:1px dashed #bcd9fb;padding-top:10px}",
      ".julu-sauv summary{cursor:pointer;font-weight:700;color:#1e4f8a;font-size:.93rem;padding:6px 0}",
      ".julu-sauv-lab{display:block;margin:10px 0 4px;font-size:.85rem;font-weight:600;color:#3d5a80}",
      ".julu-sauv input[type=text],.julu-sauv input[type=file]{width:100%;font:inherit;font-size:16px;padding:10px;border:1.5px solid #9cc6f5;border-radius:12px;background:#fff;color:#1d3557}",
      ".julu-sauv-mini{display:block;width:100%;margin-top:8px;min-height:46px;padding:10px 12px;border-radius:12px;border:1.5px solid #9cc6f5;background:#fff;color:#1e4f8a;font:inherit;font-weight:700;font-size:.95rem;cursor:pointer}",
      ".julu-sauv-aide{margin:6px 0 0;font-size:.81rem;color:#5a7391;line-height:1.4}"
    ].join("");
    document.head.appendChild(s);
  }

  function panneau() {
    if (!document.body) return;
    style();
    var section = document.createElement("section");
    section.className = "julu-sauv";
    section.setAttribute("aria-label", "Sauvegarde de " + APP_NOM);
    section.innerHTML =
      '<div class="julu-sauv-carte">' +
        '<h2>💾 Sauvegarde automatique</h2>' +
        '<p class="julu-sauv-msg" role="status" aria-live="polite"></p>' +
        '<p class="julu-sauv-info"></p>' +
        '<div class="julu-sauv-actions">' +
          '<button type="button" class="julu-sauv-btn julu-sauv-btn--bleu" data-julu="drive">☁️ Sauvegarder sur Google Drive</button>' +
          '<button type="button" class="julu-sauv-btn julu-sauv-btn--doux" data-julu="tel">📱 Enregistrer dans le téléphone</button>' +
        '</div>' +
        '<p class="julu-sauv-note">Règle du Drive : jamais plus de 2 sauvegardes pour cette appli. À chaque sauvegarde, les 2 plus récentes sont gardées et les plus anciennes sont supprimées.</p>' +
        '<details class="julu-sauv-plus">' +
          '<summary>Restaurer une sauvegarde / brancher le Drive</summary>' +
          '<label class="julu-sauv-lab" for="julu-sauv-fichier">Restaurer un fichier de sauvegarde (du téléphone ou du Drive)</label>' +
          '<input type="file" id="julu-sauv-fichier" accept="application/json,.json">' +
          '<button type="button" class="julu-sauv-mini" data-julu="restaurer">♻️ Restaurer ce fichier</button>' +
          '<label class="julu-sauv-lab" for="julu-sauv-client">Identifiant d\'application Google (pour brancher le Drive)</label>' +
          '<input type="text" id="julu-sauv-client" autocomplete="off" spellcheck="false" placeholder="xxxxx.apps.googleusercontent.com">' +
          '<button type="button" class="julu-sauv-mini" data-julu="client">Enregistrer l\'identifiant</button>' +
          '<p class="julu-sauv-aide">Le même identifiant sert pour toutes les applis outils maison de ce téléphone. Ce n\'est pas un secret : il se crée dans Google Cloud Console (voir la notice).</p>' +
        '</details>' +
      '</div>';
    document.body.appendChild(section);

    elements.section = section;
    elements.msg = section.querySelector(".julu-sauv-msg");
    elements.info = section.querySelector(".julu-sauv-info");
    elements.btnDrive = section.querySelector('[data-julu="drive"]');
    elements.btnTel = section.querySelector('[data-julu="tel"]');
    elements.btnRestaurer = section.querySelector('[data-julu="restaurer"]');
    elements.btnClient = section.querySelector('[data-julu="client"]');
    elements.fichier = section.querySelector("#julu-sauv-fichier");
    elements.client = section.querySelector("#julu-sauv-client");
    elements.plus = section.querySelector(".julu-sauv-plus");

    elements.btnDrive.addEventListener("click", boutonDrive);
    elements.btnTel.addEventListener("click", sauvegarderTelephone);
    elements.btnRestaurer.addEventListener("click", function () {
      var f = elements.fichier.files && elements.fichier.files[0];
      if (!f) { message("Choisis d'abord un fichier de sauvegarde.", "erreur"); return; }
      f.text().then(restaurer, function () { message("Le fichier n'a pas pu être lu.", "erreur"); });
      elements.fichier.value = "";
    });
    elements.btnClient.addEventListener("click", function () {
      var v = String(elements.client.value || "").trim();
      if (!/\.apps\.googleusercontent\.com$/.test(v)) {
        message("Cet identifiant ne ressemble pas à un identifiant d'application Google (il finit par .apps.googleusercontent.com).", "erreur");
        return;
      }
      try { setItemOrigine.call(localStorage, CLE_CLIENT, v); } catch (e) {}
      jeton = null;
      clientJeton = null;
      majInfos();
      message("Identifiant enregistré. Touche « Sauvegarder sur Google Drive » pour autoriser le Drive une première fois.", "ok");
    });

    majInfos();

    /* Sauvegarde automatique : le Drive déjà autorisé se reconnecte tout seul. */
    var m = lireMeta();
    if (m.autoDrive && clientId()) {
      setTimeout(function () { lancerAuto(false); }, 4000);
    }
  }

  /* On écoute les changements de données des applis (localStorage). */
  Storage.prototype.setItem = function (cle, valeur) {
    var r = setItemOrigine.apply(this, arguments);
    if (this === window.localStorage && cle !== CLE_META && cle !== CLE_CLIENT) {
      if (correspond(String(cle))) signalerChangement();
    }
    return r;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", panneau);
  } else {
    panneau();
  }
})();
