// app.js : relie la page à Supabase et vérifie que la base répond.
// La bibliothèque supabase-js est chargée depuis jsDelivr (version 2).
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { CONFIG } from './config.js';

const etat = document.getElementById('etat');

if (!CONFIG.url || !CONFIG.cle) {
  etat.innerHTML = '<span class="ko">Pas encore reliée :</span> remplissez l’adresse et la clé publique dans config.js.';
} else {
  // « supabase » est l'objet qui parle à la base ; les autres fichiers peuvent l'importer.
  window.supabase = createClient(CONFIG.url, CONFIG.cle);
  const { count, error } = await window.supabase
    .from('consultations')
    .select('*', { count: 'exact', head: true });
  if (error) {
    etat.innerHTML = '<span class="ko">La base refuse :</span> ' + error.message +
      '. Avez-vous lancé supabase/01-catalogue.sql dans l’éditeur SQL de Supabase ?';
  } else {
    etat.innerHTML = '<span class="ok">Connexion à la base : OK</span> · ' + count + ' consultations dans la base.';
  }
}
