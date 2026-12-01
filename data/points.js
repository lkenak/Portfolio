// Parcours v2 (2026-12-01) : nos 7 photos du 6 novembre 2026, dans l'ordre de notre marche ce matin-là (heure de prise de vue).
// L'ancienne version (12 lieux, textes Wikipédia, alu/friche) est archivée dans data/points-v1-12-lieux.archive.js.
//
// Une fiche = trois temps :
//   1. la photo seule (photos/<id>.jpg) ;
//   2. legende : la légende factuelle, comme sous une photo d'exposition. Des faits, pas d'adjectif ;
//   3. regard : NOTRE interprétation, affichée seulement si le visiteur clique « Notre regard ». À écrire par le groupe.
// lieu : rue / adresse. heure : heure de la prise de vue. statut : "dure" | "passe" | "deux" (couleur du marqueur, son de maquette).
// lat/lon : GPS de la photo quand il existe ; sinon position estimée (marquée « estimée »), à corriger au besoin.
// son : chemin du son du lieu (sinon sons/<id>.mp3) ; sonDate "AAAA-MM".
window.POINTS = [
  {
    id: "rue-boisee", nom: "Rue boisée", lieu: "Boulevard de Sébastopol", heure: "8 h 57",
    lat: 48.86702, lon: 2.35314, statut: "passe",
    legende: "Vitrines de boutiques murées de panneaux de bois, sous une façade haussmannienne.",
    regard: ""
  },
  {
    id: "coworking", nom: "Coworking", lieu: "Rue Notre-Dame-de-Nazareth", heure: "9 h 58",
    lat: 48.8680, lon: 2.3570, statut: "deux",   // position estimée (pas de GPS)
    legende: "Vitrine d'un espace de coworking, vitres impactées et taguées. Un homme devant, ses outils posés au sol.",
    regard: ""
  },
  {
    id: "arret-de-bus", nom: "Arrêt de bus", lieu: "Boulevard de Sébastopol", heure: "9 h 59",
    lat: 48.86844, lon: 2.35378, statut: "passe",
    legende: "Abribus à la vitre brisée, barré d'un ruban de signalisation.",
    regard: ""
  },
  {
    id: "fashion-week", nom: "Fashion Week", lieu: "Le Chemiseur · rue à préciser", heure: "10 h 02",
    lat: 48.86718, lon: 2.36007, statut: "passe",
    legende: "Vitrine d'un chemisier, verre étoilé par un impact. Trois chemises sur bustes derrière.",
    regard: ""
  },
  {
    id: "barricade", nom: "Barricade", lieu: "CNAM · rue du Vertbois", heure: "10 h 45",
    lat: 48.8677, lon: 2.3557, statut: "deux",   // position estimée (pas de GPS)
    legende: "Façade du CNAM, fenêtres murées. Tags sur le soubassement : « Que fait la police ? », « Elle mutile ».",
    regard: ""
  },
  {
    id: "vert-bois", nom: "Vert-bois", lieu: "Angle des rues Saint-Martin et du Vertbois", heure: "10 h 47",
    lat: 48.8676372, lon: 2.3549907, statut: "dure",   // position estimée (pas de GPS)
    legende: "Tour de l'enceinte fortifiée du prieuré de Saint-Martin-des-Champs (vers 1140) et fontaine du Vertbois (1712).",
    regard: ""
  },
  {
    id: "pave", nom: "Pavé", lieu: "Abords du CNAM", heure: "10 h 48",
    lat: 48.8673, lon: 2.3553, statut: "deux",   // position estimée (pas de GPS)
    legende: "Pavés descellés et fissurés.",
    regard: ""
  }
];
