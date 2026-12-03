// Parcours v2 (2026-12-01) : nos 7 photos du 6 novembre 2026, dans l'ordre de notre marche ce matin-là (heure de prise de vue).
// L'ancienne version (12 lieux, textes Wikipédia, alu/friche) est archivée dans data/points-v1-12-lieux.archive.js.
//
// Une fiche = trois temps :
//   1. la photo seule (photos/<id>.jpg) ;
//   2. legende : la légende factuelle, comme sous une photo d'exposition. Des faits, pas d'adjectif ;
//   3. regard : NOTRE interprétation, affichée seulement si le visiteur clique « Notre regard ». À écrire par le groupe.
//   2026-12-03 : textes « Notre regard » définitifs du groupe (11 photos). Heures = EXIF des originaux du 6 nov. ; lieux sans GPS = le plus probable.
// lieu : rue / adresse. heure : heure de la prise de vue. statut : "dure" | "passe" | "deux" (couleur du marqueur).
// lat/lon : GPS de la photo quand il existe ; sinon position estimée (marquée « estimée »), à corriger au besoin.
window.POINTS = [
  {
    id: "rue-boisee", nom: "Rue boisée", lieu: "Boulevard de Sébastopol", heure: "8 h 57",
    lat: 48.86702, lon: 2.35314, statut: "passe",
    legende: "Vitrines de boutiques murées de panneaux de bois, sous une façade haussmannienne.",
    regard: "Les arbres de la rue Volta ont ici un double : le bois, mais du bois mort, aggloméré, vissé sur les vitrines pour les protéger. Au-dessus des panneaux, une enseigne promet « l'art d'habiller vos fenêtres ». Ce paysage provisoire, monté en prévision d'une manifestation, raconte l'attente d'un événement plus que l'événement lui-même. C'est l'éphémère qui s'organise."
  },
  {
    id: "coworking", nom: "Coworking", lieu: "Rue Notre-Dame-de-Nazareth, côté boulevard de Sébastopol", heure: "9 h 58",
    lat: 48.86805, lon: 2.35450, statut: "deux",   // position estimée (pas de GPS) : 1 min avant l'arrêt de bus, au bout de la rue côté Sébastopol
    legende: "Vitrine d'un espace de coworking, vitres impactées et taguées. Un homme devant, ses outils posés au sol.",
    regard: "La vitrine porte les impacts, et un tag est inscrit sur le verre. Devant, un homme attend avec ses mallettes, cigarette aux lèvres. C'est le temps de la réparation. À côté, la plaque de rue rappelle un couvent du XVIIe siècle. Trois époques se croisent sur quelques mètres : la mémoire gravée, l'espace de travail contemporain et la trace d'hier soir."
  },
  {
    id: "arret-de-bus", nom: "Arrêt de bus", lieu: "Boulevard de Sébastopol", heure: "9 h 59",
    lat: 48.86844, lon: 2.35378, statut: "passe",
    legende: "Abribus à la vitre brisée, barré d'un ruban de signalisation.",
    regard: "Le panneau devait porter un message. Il est vide, brisé et barré d'un ruban de chantier. Dans le verre éclaté, la façade haussmannienne d'en face se reflète, intacte. Ce qui passe et ce qui dure tiennent dans le même cadre. Le X dit l'interdiction, mais aussi l'effacement. Comme l'aluminium froissé, ce verre ne reviendra pas en arrière : il faudra le remplacer."
  },
  {
    id: "fashion-week", nom: "Fashion Week", lieu: "Le Chemiseur · rue Notre-Dame-de-Nazareth", heure: "10 h 02",
    lat: 48.86718, lon: 2.36007, statut: "passe",
    legende: "Vitrine d'un chemisier, verre étoilé par un impact. Trois chemises sur bustes derrière.",
    regard: "Derrière la vitrine éclatée, des chemises impeccables sur des mannequins sans tête. L'élégance du commerce et la violence de l'impact se superposent dans une même image. Le titre joue sur ce décalage : la vitrine, faite pour séduire, montre désormais une fracture. Les mannequins, sans visage, semblent aussi indifférents que les passants."
  },
  {
    id: "temple", nom: "Temple", lieu: "Rue du Temple, près de la place de la République", heure: "10 h 04",
    lat: 48.867192, lon: 2.362969, statut: "dure",
    legende: "Angle d'immeuble arrondi portant deux plaques « Rue du Temple », l'une en haut, l'autre à hauteur d'homme.",
    regard: "Deux plaques pour une même rue. L'une est ancienne et gravée dans la pierre, l'autre est émaillée et plus récente. Le nom ne change pas, seule la manière de le dire évolue. Cette image est la plus discrète de la série, mais c'est peut-être la plus juste : le quartier se nomme lui-même, à plusieurs époques, sur le même angle de mur."
  },
  {
    id: "arboricole", nom: "Arboricole", lieu: "Rue de Turbigo, vers la rue Volta", heure: "10 h 05",
    lat: 48.865936, lon: 2.357969, statut: "deux",
    legende: "Rue plantée d'arbres en alignement, entre lampadaires et façades d'immeubles.",
    regard: "Sous la voûte des arbres, la rue disparaît presque. Ici, c'est le vivant qui encadre la ville : les feuillages changent à chaque saison, alors que les façades et les lampadaires restent les mêmes. Comme dans la friche, la nature s'installe dans la structure établie. Dans ce quartier minéral, elle rappelle que tout ce qui dure n'est pas en pierre."
  },
  {
    id: "barricade", nom: "Barricade", lieu: "CNAM · rue du Vertbois", heure: "10 h 45",
    lat: 48.8677, lon: 2.3557, statut: "deux",   // position estimée (pas de GPS)
    legende: "Façade du CNAM, fenêtres murées. Tags sur le soubassement : « Que fait la police ? », « Elle mutile ».",
    regard: "Une façade monumentale, faite pour durer, et des fenêtres condamnées par du bois et des panneaux. Sur le soubassement, une inscription interpelle la police. Ici, les symboles de l'institution et ceux de la contestation partagent le même mur. Les passants, eux, continuent leur chemin. Le message est fait pour arrêter le regard, mais il se fond déjà dans le quotidien."
  },
  {
    id: "vert-bois", nom: "Vert-bois", lieu: "Angle des rues Saint-Martin et du Vertbois", heure: "10 h 47",
    lat: 48.8676372, lon: 2.3549907, statut: "dure",   // position estimée (pas de GPS)
    legende: "Tour de l'enceinte fortifiée du prieuré de Saint-Martin-des-Champs (vers 1140) et fontaine du Vertbois (1712).",
    regard: "Une tour du XIIe siècle, une fontaine de 1712, une plaque qui célèbre leur restauration au nom des antiquaires parisiens. Puis, à hauteur d'homme, deux mots : « J'ai faim ». C'est le contraste le plus nu de notre marche : huit siècles de patrimoine face à un besoin immédiat, tracé à la bombe. La fontaine donnait de l'eau. Le mur, lui, porte aujourd'hui le cri d'un autre manque."
  },
  {
    id: "pave", nom: "Pavé", lieu: "Abords du CNAM", heure: "10 h 48",
    lat: 48.8673, lon: 2.3553, statut: "deux",   // position estimée (pas de GPS)
    legende: "Pavés descellés et fissurés.",
    regard: "Le sol de la ville, qu'on ne regarde jamais. Les pavés se déchaussent, se fendent, se déplacent. Ce matériau du temps long s'use sous les pas et les roues, et il a souvent servi d'outil de contestation dans l'histoire parisienne. Ici, le durable porte les plis de tout ce qui l'a traversé."
  },
  {
    id: "sens-unique", nom: "Sens unique", lieu: "Abords du CNAM", heure: "12 h 25",
    lat: 48.86625, lon: 2.3547, statut: "deux",   // position estimée (pas de GPS) : prise vers midi et demi, après la matinée au CNAM
    legende: "Sacs poubelle posés entre deux jardinières. Au fond, des façades, une brasserie et des tags.",
    regard: "Au premier plan, des sacs poubelle entre deux jardinières. Au fond, une perspective classique de façades, une brasserie, des tags. Ce qui reste de la veille s'impose devant ce qui est là depuis longtemps. La ville se lit en couches, et le temps n'y va que dans un sens : ce qui est déposé finit par être ramassé, les murs restent."
  },
  {
    id: "facades", nom: "Façades", lieu: "Abords du CNAM", heure: "12 h 37",
    lat: 48.86655, lon: 2.35415, statut: "deux",   // position estimée (pas de GPS) : prise vers midi et demi, après la matinée au CNAM
    legende: "Trois immeubles mitoyens à un carrefour. Celui du milieu, contemporain, est habillé de lames métalliques.",
    regard: "Trois immeubles, trois âges. Au milieu des façades anciennes, un bâtiment contemporain habillé de lames métalliques s'impose. C'est presque notre carte de l'aluminium, à l'échelle d'une rue. Ce contraste-là n'est pas une rupture : c'est l'architecture elle-même qui montre que le durable aussi se transforme et s'ajoute à ce qui existe déjà."
  }
];
