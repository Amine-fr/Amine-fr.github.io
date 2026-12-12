function ouvrirBoite(header) {
  var body    = header.nextElementSibling;
  var chevron = header.querySelector('.chevron'); // Cible le bon nom de classe CSS
  
  body.classList.toggle('open');    // Utilise la classe '.open' définie dans le CSS
  chevron.classList.toggle('open'); // Idem pour faire tourner le chevron
}

function basculerMenu() {
  document.getElementById('mobile-menu').classList.toggle('open'); // Cible l'ID et la classe du CSS
}

function fermerMenuMobile() {
  document.getElementById('mobile-menu').classList.remove('open'); // Ferme proprement le volet mobile
}


// Formulaire de contact (envoi via Formspree, sans serveur)
var formulaire = document.getElementById('contact-form');
if (formulaire) {
  formulaire.addEventListener('submit', function (e) {
    e.preventDefault();
    var statut = document.getElementById('form-status');
    var bouton = formulaire.querySelector('button[type="submit"]');
    bouton.disabled = true;
    statut.textContent = 'Envoi en cours...';
    fetch(formulaire.action, {
      method: 'POST',
      body: new FormData(formulaire),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (reponse) {
        if (!reponse.ok) { throw new Error('Erreur'); }
        statut.textContent = 'Merci ! Votre message a bien été envoyé.';
        formulaire.reset();
      })
      .catch(function () {
        statut.textContent = "L'envoi a échoué. Écrivez-moi directement à amine.elamiri.123@gmail.com";
      })
      .then(function () { bouton.disabled = false; });
  });
}
