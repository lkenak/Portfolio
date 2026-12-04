// Parcours v3 (2026-12-04) : nos 11 photos du 6 novembre 2026, dans l'ordre de notre marche (heure de prise de vue).
// Versions précédentes : data/points-v1-12-lieux.archive.js (12 lieux, Wikipédia), data/points-v2-2026-12-03.archive.js (textes du 3 déc.).
//
// Une fiche = trois temps :
//   1. la photo seule (photos/<id>.jpg), entière, dans son cadre carré ;
//   2. legende : la légende factuelle, comme sous une photo d'exposition. Des faits, pas d'adjectif évaluatif ;
//   3. regard : notre interprétation, au dos du tirage, avec une ligne sèche « Qui fait durer ? » (champ soin).
//   2026-12-04 : après la critique (docs/critique-2026-12-04/), légendes corrigées (faits vérifiés sur les photos)
//   et regards réécrits autour d'une seule question : qui fait durer, qui efface ? Avant / après : docs/critique-2026-12-04/textes-avant-apres.md.
// lieu : rue / adresse. heure : heure de la prise de vue (EXIF). statut : "dure" | "passe" | "deux" (n'est plus affiché depuis le 4 déc.).
// lat/lon : GPS de la photo quand il existe ; sinon position estimée (marquée « estimée »), à corriger au besoin.
window.POINTS = [
  {
    id: "rue-boisee", nom: "Rue boisée", lieu: "Boulevard de Sébastopol", heure: "8 h 57",
    lat: 48.86702, lon: 2.35314, statut: "passe",
    legende: "Vitrines de deux boutiques fermées par des panneaux de bois vissés, sous une façade haussmannienne. Au-dessus, une enseigne : « L'art d'habiller vos fenêtres ».",
    regard: "L'enseigne promet « l'art d'habiller vos fenêtres ». Ce matin-là, la rue l'a pris au mot : les vitrines portent de l'aggloméré, vissé. Posé avant la casse, ou après ? L'image ne le dit pas. Elle montre seulement que quelqu'un est venu, visseuse en main, pour que la boutique tienne jusqu'au jour où elle redeviendra une vitrine.",
    soin: "Les vitrines : des panneaux vissés, pour quelques jours."
  },
  {
    id: "coworking", nom: "Coworking", lieu: "Rue Notre-Dame-de-Nazareth, côté boulevard de Sébastopol", heure: "9 h 58",
    lat: 48.86805, lon: 2.35450, statut: "deux",   // position estimée (pas de GPS) : 1 min avant l'arrêt de bus, au bout de la rue côté Sébastopol
    legende: "Vitrine d'un espace de coworking, marquée d'impacts et d'un tag. Devant, un homme, deux mallettes posées au sol. À droite, une plaque de rue.",
    regard: "Sur la plaque, un couvent du XVIIe siècle. Sur le verre, une nuit récente. Entre les deux, un homme regarde la vitre, cigarette aux lèvres, deux mallettes à ses pieds. On ne sait pas s'il est vitrier. C'est pourtant lui que la photo regarde : celui qui arrive après, pour que la vitrine redevienne une vitrine.",
    soin: "La plaque : la Ville. Le verre : un vitrier, peut-être celui-ci."
  },
  {
    id: "arret-de-bus", nom: "Arrêt de bus", lieu: "Boulevard de Sébastopol", heure: "9 h 59",
    lat: 48.86844, lon: 2.35378, statut: "passe",
    legende: "Caisson publicitaire d'un abribus, vide, vitre brisée, barré d'un ruban de signalisation.",
    regard: "Le caisson devait montrer une publicité. Il ne montre plus rien. La seule image qui reste est le reflet pâle de la façade d'en face, dans ce qui tient encore de la vitre. Un ruban en X interdit d'approcher. Bientôt, une vitre neuve et une nouvelle affiche : ce vide est sans doute l'image la plus brève de notre série.",
    soin: "Le caisson : son exploitant, qui y remettra une affiche."
  },
  {
    id: "fashion-week", nom: "Le Chemiseur", lieu: "Le Chemiseur · rue Notre-Dame-de-Nazareth", heure: "10 h 02",
    lat: 48.86718, lon: 2.36007, statut: "passe",
    legende: "Vitrine d'un chemisier, verre étoilé par des impacts. Derrière, trois chemises sur des bustes.",
    regard: "Le verre fendu tend un voile blanc devant trois chemises impeccables : vichy, unie, rayée. Les bustes n'ont pas de tête. Ils ne regardent rien : ils continuent de vendre. La photo est belle, et c'est ce qui nous gêne : le noir et blanc fait de la casse un motif. Nous l'avons gardée pour cette gêne.",
    soin: "La vitrine : le commerçant, et son assurance."
  },
  {
    id: "temple", nom: "Temple", lieu: "Rue du Temple, près de la place de la République", heure: "10 h 04",
    lat: 48.867192, lon: 2.362969, statut: "deux",
    legende: "Angle d'immeuble arrondi portant deux plaques « Rue du Temple » : en haut, « 3me Arrt » ; à hauteur d'homme, « 3e Arrt ».",
    regard: "Deux plaques pour une même rue. L'une écrit « 3me », l'autre « 3e ». Quelqu'un a posé la seconde sans retirer la première. Le nom ne dure pas tout seul : il dure parce qu'on le répète, chaque génération de plaques à sa manière, sur le même angle de mur.",
    soin: "Le nom : la Ville, qui repose des plaques."
  },
  {
    id: "arboricole", nom: "Arboricole", lieu: "Rue Volta, vers la rue de Turbigo", heure: "10 h 05",
    lat: 48.865936, lon: 2.357969, statut: "deux",
    legende: "Rue plantée d'arbres en alignement, entre lampadaires et façades. Une plaque « Rue Volta ». En bas, un passant court.",
    regard: "Sous la voûte des feuilles, la rue disparaît presque. Rien n'y est sauvage : chaque arbre a été planté, et il est taillé, arrosé, remplacé quand il meurt. C'est l'inverse d'une friche. Dans ce quartier de pierre, le vivant aussi est entretenu, et c'est pour cela qu'il dure.",
    soin: "Les arbres : les jardiniers de la Ville."
  },
  {
    id: "barricade", nom: "Barricade", lieu: "CNAM · rue du Vertbois", heure: "10 h 45",
    lat: 48.8677, lon: 2.3557, statut: "deux",   // position estimée (pas de GPS)
    legende: "Façade du CNAM, fenêtres obturées par des panneaux. Sur le soubassement : « Que fait la police ? », « Elle mutile… ». Une personne arrêtée devant, deux qui passent.",
    regard: "C'est la façade de notre école. Ses fenêtres sont fermées par du contreplaqué et des panneaux blancs. Dessous, à la bombe : « Que fait la police ? Elle mutile… », une accusation de violences policières. Une personne s'est arrêtée pour lire. Deux autres passent sans tourner la tête. L'institution s'est protégée avec du bois ; l'inscription, elle, attend qu'on la nettoie.",
    soin: "La façade : le CNAM, avec du bois. L'inscription : personne, jusqu'au nettoyage."
  },
  {
    id: "vert-bois", nom: "Vert-bois", lieu: "Angle des rues Saint-Martin et du Vertbois", heure: "10 h 47",
    lat: 48.8676372, lon: 2.3549907, statut: "deux",   // position estimée (pas de GPS)
    legende: "Tour de l'enceinte du prieuré de Saint-Martin-des-Champs (vers 1140, selon la plaque) et fontaine du Vertbois (1712). En bas à droite, à la bombe : « J'ai faim ».",
    regard: "La plaque dit que la tour et la fontaine « ont été conservées et restaurées par l'État en 1882, suivant le vœu des antiquaires parisiens ». Près de neuf siècles de pierre, qui durent parce que quelqu'un l'a demandé. Puis, à hauteur d'homme : « J'ai faim ». La fontaine donnait de l'eau. Le mur, lui, porte aujourd'hui un autre manque, que personne ne restaurera.",
    soin: "La tour : l'État, depuis 1882. « J'ai faim » : personne."
  },
  {
    id: "pave", nom: "Pavé", lieu: "Abords du CNAM", heure: "10 h 48",
    lat: 48.8673, lon: 2.3553, statut: "deux",   // position estimée (pas de GPS)
    legende: "Pavés descellés et fissurés.",
    regard: "Usés ou arrachés ? L'image ne le dit pas, et nous ne le savons pas. C'est la même pierre qui a fait les barricades de 1830, de 1848 et de 1968. Vu d'en haut, le sol ressemble à une feuille d'aluminium froissée : ce qui a été déformé ne se remet pas en place tout seul. Il faudra qu'un paveur repasse.",
    soin: "Le pavage : les paveurs de la Ville, quand ils passeront."
  },
  {
    id: "sens-unique", nom: "Sens unique", lieu: "Abords du CNAM", heure: "12 h 25",
    lat: 48.86625, lon: 2.3547, statut: "deux",   // position estimée (pas de GPS) : prise vers midi et demi, après la matinée au CNAM
    legende: "Sacs poubelle posés entre deux jardinières. Au fond, des façades, une brasserie et des tags.",
    regard: "Midi et demi, en sortant de cours : les sacs attendent le camion. Demain, d'autres sacs seront posés au même endroit, et le camion repassera. Le titre est trompeur : ici, le temps ne va pas dans un seul sens, il tourne. Ce qui dure, c'est ce rendez-vous de chaque jour entre ce qu'on dépose et ceux qui le ramassent.",
    soin: "La rue : les éboueurs, chaque jour."
  },
  {
    id: "facades", nom: "Façades", lieu: "Abords du CNAM", heure: "12 h 37",
    lat: 48.86655, lon: 2.35415, statut: "deux",   // position estimée (pas de GPS) : prise vers midi et demi, après la matinée au CNAM
    legende: "Immeubles mitoyens à un carrefour. Au centre, un bâtiment contemporain habillé de lames métalliques. À droite, une boutique « Perles Lux ».",
    regard: "Au milieu des façades anciennes, un immeuble récent habillé de lames de métal s'insère. On pense à l'aluminium : une peau neuve posée entre les pierres. À côté, l'enseigne « Perles Lux » rappelle les grossistes en perles et en bijoux de ce coin du quartier. Quelqu'un a décidé de garder les voisines, et de reconstruire celle du milieu.",
    soin: "La rue : ceux qui décident de garder, ou de reconstruire."
  }
];
