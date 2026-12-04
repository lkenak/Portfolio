// Parcours v4 (2026-12-04, après-midi) : nos 11 photos du 6 novembre 2026, dans l'ordre de notre marche (heure de prise de vue).
// Versions précédentes : data/points-v1-12-lieux.archive.js (12 lieux, Wikipédia), data/points-v2-2026-12-03.archive.js (textes du 3 déc.),
// data/points-v3-2026-12-04-matin.archive.js (première réécriture du 4 déc., avant la seconde critique).
//
// Une fiche = trois temps :
//   1. la photo seule (photos/<id>.jpg), entière, dans son cadre carré ;
//   2. legende : la légende factuelle, comme sous une photo d'exposition. Des faits, pas d'adjectif évaluatif ;
//   3. regard : notre interprétation, au dos du tirage, avec une ligne sèche « Qui fait durer ? » (champ soin).
//   2026-12-04 : après la critique (docs/critique-2026-12-04/), légendes corrigées (faits vérifiés sur les photos)
//   et regards réécrits autour d'une seule question : qui fait durer, qui efface ? Avant / après : docs/critique-2026-12-04/textes-avant-apres.md.
// lieu : rue / adresse. heure : heure de la prise de vue (EXIF + 1 h : toutes les heures avancées d'une heure le 4 déc., écarts inchangés). statut : "dure" | "passe" | "deux" (n'est plus affiché depuis le 4 déc.).
// lat/lon : GPS de la photo quand il existe ; sinon position estimée (marquée « estimée »), à corriger au besoin.
window.POINTS = [
  {
    id: "rue-boisee", nom: "Rue boisée", lieu: "Boulevard de Sébastopol", heure: "9 h 57",
    lat: 48.86702, lon: 2.35314, statut: "passe",
    legende: "Vitrines de deux boutiques fermées par des panneaux de bois vissés, sous une façade haussmannienne. Au-dessus, une enseigne : « L'art d'habiller vos fenêtres ».",
    regard: "Ce matin-là, la rue a pris l'enseigne au mot : les vitrines du dessous portent des panneaux de bois, vissés serré. Posés avant la casse, ou après ? Nous ne le savons pas. Le plus provisoire des matériaux de la rue est la première chose que nous avons photographiée.",
    soin: "Le bois : celui qui l'a vissé, pour quelques jours. Ce qu'il cache : on ne le saura pas."
  },
  {
    id: "coworking", nom: "Coworking", lieu: "Rue Notre-Dame-de-Nazareth, côté boulevard de Sébastopol", heure: "10 h 58",
    lat: 48.86805, lon: 2.35450, statut: "deux",   // position estimée (pas de GPS) : 1 min avant l'arrêt de bus, au bout de la rue côté Sébastopol
    legende: "Vitrine d'un espace de coworking, marquée d'impacts et d'un tag. Devant, un homme, deux mallettes posées au sol. À droite, une plaque de rue.",
    regard: "Sur la plaque, un couvent du XVIIe siècle. Sur le verre, une nuit récente. Entre les deux, un homme regarde la vitre, cigarette aux lèvres, deux mallettes à ses pieds.",
    soin: "La plaque : la Ville. Le verre : un vitrier, peut-être celui-ci. Les impacts : la nuit d'avant, sans nom."
  },
  {
    id: "arret-de-bus", nom: "Arrêt de bus", lieu: "Boulevard de Sébastopol", heure: "10 h 59",
    lat: 48.86844, lon: 2.35378, statut: "passe",
    legende: "Caisson publicitaire d'un abribus, vide, vitre brisée, barré d'un ruban de signalisation.",
    regard: "Un caisson fait pour montrer une image n'en montre plus aucune. Il reste le reflet pâle de la façade d'en face, dans ce qui tient encore de la vitre, et un ruban en X qui interdit d'approcher.",
    soin: "Le caisson : son exploitant, qui y remettra une affiche. Ce vide : cette photo, et rien d'autre."
  },
  {
    id: "fashion-week", nom: "Le Chemiseur", lieu: "Le Chemiseur · rue Notre-Dame-de-Nazareth", heure: "11 h 02",
    lat: 48.86718, lon: 2.36007, statut: "passe",
    legende: "Vitrine d'un chemisier, verre étoilé par des impacts. Derrière, trois chemises sur des bustes.",
    regard: "Le verre fendu tend un voile blanc devant trois chemises. Les bustes n'ont pas de tête. Ils ne regardent rien : ils continuent de vendre. La photo est belle, et c'est ce qui nous gêne : le noir et blanc fait de la casse un motif.",
    soin: "La vitrine : le commerçant et son assureur. Les chemises : la prochaine saison, qui les remplacera."
  },
  {
    id: "temple", nom: "Temple", lieu: "Rue du Temple, près de la place de la République", heure: "11 h 04",
    lat: 48.867192, lon: 2.362969, statut: "deux",
    legende: "Angle d'immeuble arrondi portant deux plaques « Rue du Temple » : en haut, « 3me Arrt » ; à hauteur d'homme, « 3e Arrt ».",
    regard: "Deux plaques pour une même rue. L'une écrit « 3me », l'autre « 3e ». On a posé la seconde sans retirer la première. Le quartier se nomme lui-même deux fois, sur le même angle de mur, chaque époque avec son orthographe.",
    soin: "Le nom : la Ville, qui repose des plaques sans toujours enlever les anciennes."
  },
  {
    id: "arboricole", nom: "Arboricole", lieu: "Rue Volta, vers la rue de Turbigo", heure: "11 h 05",
    lat: 48.865936, lon: 2.357969, statut: "deux",
    legende: "Rue plantée d'arbres en alignement, entre lampadaires et façades. Une plaque « Rue Volta ». En bas, un passant court.",
    regard: "Sous la voûte des feuilles, la rue disparaît presque. Rien n'y est sauvage : les arbres sont alignés, plantés à intervalle régulier, taillés, remplacés quand ils meurent. Le passant qui court en bas ne le remarque pas. C'est l'entretien le plus réussi de notre marche : celui qui ne se voit plus.",
    soin: "Les arbres : les jardiniers de la Ville, et l'eau qu'ils apportent."
  },
  {
    id: "barricade", nom: "Barricade", lieu: "CNAM · rue du Vertbois", heure: "11 h 45",
    lat: 48.8677, lon: 2.3557, statut: "deux",   // position estimée (pas de GPS)
    legende: "Façade du CNAM, fenêtres obturées par des panneaux. Sur le soubassement : « Que fait la police ? », « Elle mutile… ». Une personne arrêtée devant, deux qui passent.",
    regard: "La façade de notre école. Une école qui s'appelle Conservatoire, et qui a vissé du contreplaqué sur ses fenêtres. Dessous, à la bombe : « Que fait la police ? Elle mutile… », une accusation de violences policières. Une personne s'est arrêtée devant. Deux autres passent sans tourner la tête.",
    soin: "Les fenêtres : le CNAM, avec du bois. L'inscription : ceux qui la lisent, le temps qu'on la nettoie."
  },
  {
    id: "vert-bois", nom: "Vert-bois", lieu: "Angle des rues Saint-Martin et du Vertbois", heure: "11 h 47",
    lat: 48.8676372, lon: 2.3549907, statut: "deux",   // position estimée (pas de GPS)
    legende: "Tour de l'enceinte du prieuré de Saint-Martin-des-Champs (vers 1140, selon la plaque) et fontaine du Vertbois (1712). En bas à droite, à la bombe : « J'ai faim ».",
    regard: "La plaque dit que la tour et la fontaine « ont été conservées et restaurées par l'État en 1882, suivant le vœu des antiquaires parisiens ». La tour gardait l'enceinte du prieuré qu'occupe aujourd'hui le CNAM. Neuf siècles de pierre, tenus parce qu'on l'a demandé, puis payé. À hauteur d'homme : « J'ai faim ». La fontaine donnait de l'eau. Le mur porte aujourd'hui un autre manque, et aucune plaque pour lui.",
    soin: "La tour : l'État, depuis 1882. « J'ai faim » : personne ne l'efface, personne n'y répond."
  },
  {
    id: "pave", nom: "Pavé", lieu: "Abords du CNAM", heure: "11 h 48",
    lat: 48.8673, lon: 2.3553, statut: "deux",   // position estimée (pas de GPS)
    legende: "Pavés descellés et fissurés.",
    regard: "Descellés en ligne, comme au-dessus d'une tranchée refermée ? L'image ne tranche pas, et nous ne le savons pas. Vu d'en haut, le sol ressemble à une feuille d'aluminium froissée : ce qui a été déformé ne se remet pas à plat tout seul.",
    soin: "Le pavage : les paveurs de la Ville, quand ils passeront. D'ici là, les pieds de tout le monde."
  },
  {
    id: "sens-unique", nom: "Tournée", lieu: "Abords du CNAM", heure: "13 h 25",
    lat: 48.86625, lon: 2.3547, statut: "deux",   // position estimée (pas de GPS) : prise vers 13 h 30, après la matinée au CNAM
    legende: "Sacs poubelle posés entre deux jardinières. Au fond, des façades, une brasserie et des tags.",
    regard: "13 h 25, en sortant de cours. Les sacs attendent le camion. Demain, d'autres sacs au même endroit, et le même camion. Ce qui dure ici n'est pas un objet : c'est ce rendez-vous.",
    soin: "La rue : les éboueurs, chaque jour. Nous avons photographié les sacs, pas eux."
  },
  {
    id: "facades", nom: "Façades", lieu: "Abords du CNAM", heure: "13 h 37",
    lat: 48.86655, lon: 2.35415, statut: "deux",   // position estimée (pas de GPS) : prise vers 13 h 30, après la matinée au CNAM
    legende: "Immeubles mitoyens à un carrefour. Au centre, un bâtiment contemporain habillé de lames métalliques. À droite, une boutique « Perles Lux ».",
    regard: "Entre deux immeubles plus anciens, un immeuble habillé de lames de métal s'insère. À droite, l'enseigne « Perles Lux » rappelle les grossistes en perles et en bijoux de ce coin du quartier. Une rue ne dure pas en restant intacte : elle dure en se laissant remplacer, une façade à la fois.",
    soin: "La rue : ceux qui décident de ce qu'on garde, et de ce qu'on remplace."
  }
];
