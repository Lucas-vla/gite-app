// ============================================================================
//  CONFIGURATION — RÉGLAGES PRINCIPAUX
//  C'est le SEUL fichier à éditer pour brancher l'envoi des emails.
//  Pour changer les textes/images -> voir src/content.js
// ============================================================================

export const config = {
  // --------------------------------------------------------------------------
  //  1) ENVOI DES EMAILS — Web3Forms (gratuit, sans serveur)
  // --------------------------------------------------------------------------
  //  Comment obtenir votre clé (2 minutes, gratuit) :
  //    1. Allez sur  https://web3forms.com
  //    2. Entrez l'EMAIL DU PROPRIÉTAIRE (celui qui doit recevoir les
  //       réservations) puis cliquez "Create Access Key".
  //    3. Vous recevez une clé par email (format type :
  //       "a1b2c3d4-...."). Collez-la ci-dessous à la place du texte.
  //
  //  -> Tant que la clé n'est pas renseignée, le formulaire bascule
  //     automatiquement sur un email "mailto" (ouvre le logiciel de mail
  //     du visiteur). Le site reste donc fonctionnel immédiatement.
  web3formsAccessKey: 'aef00e49-f7e6-4440-a093-f1cf28c68448',

  // Email du propriétaire (sert de repli "mailto" et est rappelé dans le sujet).
  // ⚠️ Avec Web3Forms, l'email part de toute façon vers l'adresse utilisée
  //    pour générer la clé ci-dessus. Mettez ici la même adresse.
  ownerEmail: 'lucasviola.pro@hotmail.com',

  // Sujet de l'email reçu par le propriétaire.
  emailSubject: 'Nouvelle demande de réservation — Mélèze Lodge',
}
