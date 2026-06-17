// ============================================================================
//  CONTENU DU SITE — TEXTES, IMAGES, PRIX, CONTACT
//  Modifiez librement les valeurs ci-dessous pour adapter le site au vrai lieu.
//
//  POUR CHANGER UNE IMAGE :
//   - Option A (simple) : remplacez l'URL par celle d'une autre photo en ligne.
//   - Option B (vos fichiers) : déposez vos photos dans le dossier "src/assets",
//     ajoutez en haut de ce fichier :  import heroImg from './assets/hero.jpg'
//     puis utilisez  hero: heroImg  dans l'objet "images".
// ============================================================================

// --- IMAGES -----------------------------------------------------------------
// (Ce sont actuellement des photos de démonstration Unsplash.)
export const images = {
  hero: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=75',
  intro1: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=75',
  intro2: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=75',
  room1: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1100&q=75',
  room2: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=75',
  room3: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=75',
  gallery1: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=75',
  gallery2: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=900&q=75',
  gallery3: 'https://images.unsplash.com/photo-1517320964276-a002fa203177?auto=format&fit=crop&w=900&q=75',
  gallery4: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=75',
}

// --- MARQUE -----------------------------------------------------------------
export const brand = {
  name: 'MÉLÈZE',
  tagline: 'Lodge & Spa',
  year: 2026,
}

// --- TEXTES (Français / Anglais) --------------------------------------------
export const translations = {
  fr: {
    util: {
      address: '1804 Route des Cimes · Vallée de Chamonix',
      tel: '+33 4 50 00 18 04',
      email: 'bonjour@melezelodge.fr',
    },
    nav: { rooms: 'Chambres', gallery: 'Galerie', book: 'Réserver', reserveBtn: 'Réserver' },
    hero: {
      overline: 'Refuge de charme · Alpes françaises',
      title1: "L'art du refuge",
      title2: 'en pleine montagne',
      sub: "Un lodge intime tout en bois et lumière, suspendu entre forêts d'épicéas et sommets enneigés.",
    },
    intro: {
      overline: "L'expérience Mélèze",
      title: 'Vivre la montagne, tout simplement',
      body1:
        "Mélèze est né d'une envie simple : offrir un refuge où la montagne se vit pleinement, sans artifice. Du bois brut, des feux qui crépitent, de grandes baies ouvertes sur les cimes.",
      f1t: 'Ski aux pieds', f1s: 'Accès direct aux pistes',
      f2t: 'Spa & sauna', f2s: 'Face à la vallée',
      f3t: "Table d'hôtes", f3s: 'Produits du terroir',
    },
    rooms: {
      overline: 'Séjourner',
      title: 'Chambres & suites',
      discover: 'Découvrir',
      r1: { meta: '45 m² · 2 personnes', name: 'Suite Mélèze', desc: "Suite d'angle avec cheminée, baignoire en pierre et terrasse plein sud face aux glaciers.", price: 'dès 380 € / nuit' },
      r2: { meta: '28 m² · 2 personnes', name: 'Chambre Cembro', desc: 'Chambre cosy lambrissée de pin cembro, lit king-size et coin lecture baigné de lumière.', price: 'dès 240 € / nuit' },
      r3: { meta: '60 m² · 4 personnes', name: 'Loft Panorama', desc: 'Loft familial sous charpente apparente, mezzanine et bow-window panoramique sur la vallée.', price: 'dès 520 € / nuit' },
    },
    gallery: {
      overline: 'En images',
      title: "L'atmosphère Mélèze",
      sub: 'Bois clair, lumière rasante et grands espaces : un avant-goût des instants qui vous attendent.',
    },
    book: {
      overline: 'Réserver',
      title: 'Préparez votre séjour',
      sub: 'Indiquez vos dates et nous reviendrons vers vous sous 24 h avec une proposition sur mesure.',
      arrival: 'Arrivée', departure: 'Départ', guests: 'Voyageurs',
      name: 'Nom', namePh: 'Votre nom complet',
      email: 'Email', emailPh: 'vous@email.com',
      message: 'Message', messagePh: 'Une demande particulière ?',
      submit: 'Envoyer la demande',
      sending: 'Envoi en cours…',
      sentTitle: 'Demande envoyée',
      sentBody: 'Merci ! Notre équipe vous recontacte sous 24 h pour finaliser votre séjour.',
      again: 'Nouvelle demande',
      error: "L'envoi a échoué. Réessayez ou contactez-nous directement par téléphone.",
    },
    footer: {
      blurb: 'Un lodge de charme niché au cœur des Alpes, entre forêts et sommets.',
      exploreT: 'Explorer', contactT: 'Contact', hoursT: 'Réception',
      h1: 'Lun – Dim · 7h – 22h', h2: 'Check-in dès 15h',
      rights: 'Tous droits réservés.', made: 'Conçu dans les Alpes',
    },
  },

  en: {
    util: {
      address: '1804 Route des Cimes · Chamonix Valley',
      tel: '+33 4 50 00 18 04',
      email: 'hello@melezelodge.fr',
    },
    nav: { rooms: 'Rooms', gallery: 'Gallery', book: 'Book', reserveBtn: 'Reserve' },
    hero: {
      overline: 'Boutique mountain retreat · French Alps',
      title1: 'The art of the refuge',
      title2: 'high in the mountains',
      sub: 'An intimate lodge of timber and light, perched between spruce forests and snow-capped peaks.',
    },
    intro: {
      overline: 'The Mélèze experience',
      title: 'Live the mountains, simply',
      body1:
        'Mélèze was born of a simple wish: a refuge where the mountains are lived fully, without artifice. Raw timber, crackling fires, wide bays opening onto the peaks.',
      f1t: 'Ski-in ski-out', f1s: 'Direct slope access',
      f2t: 'Spa & sauna', f2s: 'Facing the valley',
      f3t: "Chef's table", f3s: 'Local produce',
    },
    rooms: {
      overline: 'Stay',
      title: 'Rooms & suites',
      discover: 'Discover',
      r1: { meta: '45 m² · 2 guests', name: 'Larch Suite', desc: 'Corner suite with fireplace, stone bathtub and a south-facing terrace overlooking the glaciers.', price: 'from €380 / night' },
      r2: { meta: '28 m² · 2 guests', name: 'Cembro Room', desc: 'Cosy room panelled in Swiss stone pine, with a king bed and a light-filled reading nook.', price: 'from €240 / night' },
      r3: { meta: '60 m² · 4 guests', name: 'Panorama Loft', desc: 'Family loft beneath the exposed timber frame, mezzanine and a panoramic bay window over the valley.', price: 'from €520 / night' },
    },
    gallery: {
      overline: 'In pictures',
      title: 'The Mélèze mood',
      sub: 'Pale wood, raking light and open space: a glimpse of the moments that await you.',
    },
    book: {
      overline: 'Reserve',
      title: 'Plan your stay',
      sub: "Share your dates and we'll get back to you within 24 h with a tailored proposal.",
      arrival: 'Arrival', departure: 'Departure', guests: 'Guests',
      name: 'Name', namePh: 'Your full name',
      email: 'Email', emailPh: 'you@email.com',
      message: 'Message', messagePh: 'Any special request?',
      submit: 'Send request',
      sending: 'Sending…',
      sentTitle: 'Request sent',
      sentBody: 'Thank you! Our team will be in touch within 24 h to finalise your stay.',
      again: 'New request',
      error: 'Sending failed. Please try again or contact us by phone.',
    },
    footer: {
      blurb: 'A boutique lodge nestled in the heart of the Alps, between forests and peaks.',
      exploreT: 'Explore', contactT: 'Contact', hoursT: 'Reception',
      h1: 'Mon – Sun · 7am – 10pm', h2: 'Check-in from 3pm',
      rights: 'All rights reserved.', made: 'Crafted in the Alps',
    },
  },
}
