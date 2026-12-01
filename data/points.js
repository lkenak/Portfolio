// Parcours v2 (2026-12-01) : nos 7 photos du 6 novembre 2026, dans l'ordre de notre marche ce matin-là (heure de prise de vue).
// L'ancienne version (12 lieux, textes Wikipédia, alu/friche) est archivée dans data/points-v1-12-lieux.archive.js.
//
// Une fiche = trois temps :
//   1. la photo seule (photos/<id>.jpg) ;
//   2. legende : la légende factuelle, comme sous une photo d'exposition. Des faits, pas d'adjectif ;
//   3. regard : NOTRE interprétation, affichée seulement si le visiteur clique « Notre regard ». À écrire par le groupe.
//   ⚠ 2026-12-01 : les regard sont en lorem ipsum PROVISOIRE, à remplacer par nos textes.
// lieu : rue / adresse. heure : heure de la prise de vue. statut : "dure" | "passe" | "deux" (couleur du marqueur, son de maquette).
// lat/lon : GPS de la photo quand il existe ; sinon position estimée (marquée « estimée »), à corriger au besoin.
// son : chemin du son du lieu (sinon sons/<id>.mp3) ; sonDate "AAAA-MM".
window.POINTS = [
  {
    id: "rue-boisee", nom: "Rue boisée", lieu: "Boulevard de Sébastopol", heure: "8 h 57",
    lat: 48.86702, lon: 2.35314, statut: "passe",
    legende: "Vitrines de boutiques murées de panneaux de bois, sous une façade haussmannienne.",
    regard: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: "coworking", nom: "Coworking", lieu: "Rue Notre-Dame-de-Nazareth", heure: "9 h 58",
    lat: 48.8680, lon: 2.3570, statut: "deux",   // position estimée (pas de GPS)
    legende: "Vitrine d'un espace de coworking, vitres impactées et taguées. Un homme devant, ses outils posés au sol.",
    regard: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
  },
  {
    id: "arret-de-bus", nom: "Arrêt de bus", lieu: "Boulevard de Sébastopol", heure: "9 h 59",
    lat: 48.86844, lon: 2.35378, statut: "passe",
    legende: "Abribus à la vitre brisée, barré d'un ruban de signalisation.",
    regard: "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi."
  },
  {
    id: "fashion-week", nom: "Fashion Week", lieu: "Le Chemiseur · rue à préciser", heure: "10 h 02",
    lat: 48.86718, lon: 2.36007, statut: "passe",
    legende: "Vitrine d'un chemisier, verre étoilé par un impact. Trois chemises sur bustes derrière.",
    regard: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante."
  },
  {
    id: "barricade", nom: "Barricade", lieu: "CNAM · rue du Vertbois", heure: "10 h 45",
    lat: 48.8677, lon: 2.3557, statut: "deux",   // position estimée (pas de GPS)
    legende: "Façade du CNAM, fenêtres murées. Tags sur le soubassement : « Que fait la police ? », « Elle mutile ».",
    regard: "Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in, pharetra a, ultricies in, diam. Sed arcu. Cras consequat. Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat. Aliquam erat volutpat."
  },
  {
    id: "vert-bois", nom: "Vert-bois", lieu: "Angle des rues Saint-Martin et du Vertbois", heure: "10 h 47",
    lat: 48.8676372, lon: 2.3549907, statut: "dure",   // position estimée (pas de GPS)
    legende: "Tour de l'enceinte fortifiée du prieuré de Saint-Martin-des-Champs (vers 1140) et fontaine du Vertbois (1712).",
    regard: "Fusce lacinia arcu et nulla. Nulla vitae mauris non felis mollis faucibus. Phasellus ut felis vel quam sollicitudin pharetra. Nam a sapien sit amet eros placerat convallis. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  },
  {
    id: "pave", nom: "Pavé", lieu: "Abords du CNAM", heure: "10 h 48",
    lat: 48.8673, lon: 2.3553, statut: "deux",   // position estimée (pas de GPS)
    legende: "Pavés descellés et fissurés.",
    regard: "Quisque ut dolor gravida, placerat libero vel, euismod. Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi. Aenean fermentum, elit eget tincidunt condimentum, eros ipsum rutrum orci, sagittis tempus lacus enim ac dui. Donec non enim in turpis pulvinar facilisis. Ut felis."
  }
];
