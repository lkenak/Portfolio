// Parcours : l'ordre est le récit. Faits sourcés (Wikipédia FR, consultée le 2026-10-23), coordonnées OSM/Nominatim (±20 m).
// statut : "dure" | "passe" | "deux". photo : photos/<id>.jpg par défaut ; avant : 2e image → curseur avant/aujourd'hui.
// ia: true → photo générée (Midjourney), badge « à remplacer » affiché. avantLabel / apresLabel : légendes du curseur.
// date, matiere : lignes du cartel d'inventaire. etat (optionnel) remplace l'état déduit du statut.
// friche: true → le bâtiment qui contient le point est rendu en squelette. affiche: { texte, ou } → ce que le lieu affiche lui-même (plaque, enseigne, tag), relevé mot pour mot.
// son : chemin du son du lieu (sinon sons/<id>.mp3) ; sonDate "AAAA-MM" (date de l'enregistrement).
// Les entrées "a-vous-*" sont des emplacements à remplacer par vos photos (tags, vitrines, barricades) — position provisoire.
window.POINTS = [
  {
    id: "porte-saint-martin", nom: "Porte Saint-Martin", date: "1674", matiere: "Pierre calcaire sculptée", adresse: "Bd Saint-Martin · limite nord", lat: 48.8691459, lon: 2.3556515, statut: "dure",
    texte: "Arc élevé en 1674 par Pierre Bullet pour célébrer les victoires de Louis XIV. Il remplace une porte de l'enceinte de Charles V : le mur a disparu, la porte est restée.",
    representation: "L'entrée triomphale : la ville se raconte comme une victoire. Un monument qui ne ferme plus rien.",
    mots: ["dure", "contraste"], source: "https://fr.wikipedia.org/wiki/Porte_Saint-Martin"
  },
  {
    id: "tour-vertbois", nom: "Tour du Vertbois", date: "Enceinte médiévale · fontaine 1712 · déplacée 1882", matiere: "Pierre", adresse: "Angle rues Saint-Martin / du Vertbois", lat: 48.8676372, lon: 2.3549907, statut: "dure",
    texte: "Tour de l'ancienne enceinte du prieuré, flanquée d'une fontaine de 1712. Menacée de démolition en 1876, sauvée notamment grâce à Victor Hugo : « Démolir la tour, non ; démolir l'architecte, oui. »",
    representation: "Ce qui dure ne dure pas tout seul : on l'a défendu.",
    mots: ["dure"], source: "https://fr.wikipedia.org/wiki/Fontaine_du_Vert_bois"
  },
  {
    id: "square-chautemps", nom: "Square Émile-Chautemps", date: "1858", matiere: "Bronze, fonte, granit, végétal", adresse: "Bd de Sébastopol / rue Saint-Martin", lat: 48.8671919, lon: 2.3538368, statut: "deux",
    texte: "Square de Davioud (1858). Bronzes allégoriques — l'Agriculture, l'Industrie, le Commerce — face au Conservatoire. Les grilles des bassins viennent de la place de la République, récupérées après son réaménagement.",
    representation: "Le quartier se met en scène comme un éloge du progrès. Même le mobilier y est de réemploi.",
    mots: ["deux", "représentation"], source: "https://fr.wikipedia.org/wiki/Square_%C3%89mile-Chautemps"
  },
  {
    id: "gaite-lyrique", nom: "La Gaîté Lyrique", date: "1862 · abandon 1963 · 1989 · 2011", matiere: "Pierre, verre, structure métallique", adresse: "3 bis rue Papin", lat: 48.8665807, lon: 2.3533873, statut: "deux",  friche: true,
    texte: "Théâtre de 1862, dirigé par Offenbach. Fermé en 1963, abandonné ; la salle à l'italienne est détruite pour le parc Planète magique (1989-1991), qui fait faillite. Rouvert en 2011 en centre des cultures numériques. Occupé par plus de 400 jeunes migrants de décembre 2024 à mars 2025, jusqu'à leur expulsion.",
    representation: "La friche du quartier. Façade Second Empire intacte, intérieur réinventé : l'enveloppe dure, les usages passent.",
    mots: ["friche", "contraste", "passe"], source: "https://fr.wikipedia.org/wiki/Ga%C3%AEt%C3%A9-Lyrique"
  },
  {
    id: "cnam", nom: "Musée des Arts et Métiers", date: "1059 · Conservatoire 1798", matiere: "Pierre, verre ; machines", adresse: "60 rue Réaumur · ancien prieuré", lat: 48.8660977, lon: 2.3554138, statut: "deux",
    texte: "Prieuré fondé en 1059, dissous en 1790. Le Conservatoire, créé en 1794, s'y installe en 1798. Le pendule de Foucault et les avions des pionniers sont suspendus dans la nef gothique. Sur le parvis, la réplique de la statue de la Liberté est restée de 2010 à 2021 avant de partir aux États-Unis.",
    representation: "Des machines dans une église : la foi en la technique a remplacé l'autre. Notre école, au centre de sa propre carte.",
    mots: ["contraste", "dure"], source: "https://fr.wikipedia.org/wiki/Prieur%C3%A9_Saint-Martin-des-Champs"
  },
  {
    id: "metro-arts-metiers", nom: "Station Arts et Métiers", date: "1904 · décor 1994", matiere: "Cuivre riveté (faïences 1930 disparues)", adresse: "Ligne 11 · quais", lat: 48.8654718, lon: 2.3561116, statut: "deux",
    texte: "En 1994, pour le bicentenaire du CNAM, Schuiten et Peeters habillent les quais de 800 plaques de cuivre rivetées : un Nautilus souterrain. Les faïences des années 1930 disparaissent au passage.",
    representation: "Le quartier se rêve en machine. Métal noble (cuivre) contre métal ordinaire (aluminium) : notre texture en négatif.",
    mots: ["contraste", "aluminium"], source: "https://fr.wikipedia.org/wiki/Arts_et_M%C3%A9tiers_(m%C3%A9tro_de_Paris)"
  },
  {
    id: "saint-nicolas", nom: "Saint-Nicolas-des-Champs", date: "1420-1620", matiere: "Pierre calcaire", adresse: "254 rue Saint-Martin", lat: 48.8654932, lon: 2.3542258, statut: "dure",
    texte: "Construite en cinq campagnes de 1420 à 1620, gothique flamboyant. Le percement de la rue de Turbigo (1858) la dégage : six siècles de pierre face à une percée haussmannienne.",
    representation: "La permanence comme décor de fond, que plus personne ne regarde.",
    mots: ["dure"], source: "https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Nicolas-des-Champs_de_Paris"
  },
  {
    id: "rue-au-maire", nom: "Rue au Maire", date: "Rue médiévale · ateliers XXe s.", matiere: "Rideaux métalliques, enseignes", adresse: "Premier quartier chinois de Paris", lat: 48.8649264, lon: 2.35492, statut: "passe",
    texte: "Rue médiévale, nommée d'après le maire du domaine du prieuré. Au XXe siècle, des Wenzhounais y reprennent la maroquinerie : un des premiers « Chinatown » de France. Aujourd'hui cafés et locations touristiques remplacent les ateliers ; la communauté s'est déplacée vers Aubervilliers.",
    representation: "Le nom dure, les habitants passent. Enseignes en sinogrammes au-dessus de vitrines qui n'en vendent plus.",
    mots: ["passe", "contraste"], source: "https://fr.wikipedia.org/wiki/Rue_des_Gravilliers"
  },
  {
    id: "rue-volta-3", nom: "3 rue Volta", date: "1644-1654 (et non 1300)", matiere: "Pan de bois, plâtre", adresse: "La fausse plus vieille maison", lat: 48.8647278, lon: 2.3567809, statut: "deux",
    texte: "Longtemps présentée comme la plus vieille maison de Paris (vers 1300). Une étude de 1979 montre que le terrain était encore vide en 1644. La vraie doyenne est à 400 m : la maison de Nicolas Flamel, 51 rue de Montmorency (1407), bien moins mise en scène.",
    representation: "Le cœur de notre contrainte : une ancienneté fabriquée par le récit. Ce qui semble durer n'est parfois qu'une image.",
    mots: ["représentation", "dure", "passe"], source: "https://fr.wikipedia.org/wiki/Rue_Volta"
  },
  {
    id: "passage-ancre", nom: "Passage de l'Ancre", date: "v. 1637", matiere: "Pavés, peinture, plantes", adresse: "Entre rue Saint-Martin et rue de Turbigo", lat: 48.8643737, lon: 2.3525628, statut: "passe",
    texte: "Passage privé de 70 m. Vers 1637, Nicolas Sauvage y aurait loué les premières voitures de place — d'où le mot « fiacre », en partie légendaire. Les ateliers sont devenus des boutiques colorées.",
    representation: "Le « Paris pittoresque » fleuri que l'on photographie, au-dessus de métiers qui disparaissent.",
    mots: ["passe", "représentation"], source: "https://fr.wikipedia.org/wiki/Passage_de_l%27Ancre"
  },
  {
    id: "a-vous-1", nom: "Vitrine barricadée", date: "2026 · à préciser", matiere: "Contreplaqué, vis, bombe aérosol", adresse: "À préciser — position provisoire", lat: 48.8668, lon: 2.3585, statut: "passe",
    texte: "Emplacement pour une de vos photos : vitrine cassée ou barricadée lors des mouvements sociaux. Date, rue, ce que l'on voit, ce qui a été réparé depuis.",
    representation: "À écrire : ce que dit une façade quand elle se protège.",
    mots: ["passe", "contraste"]
  },
  {
    id: "a-vous-2", nom: "Tag / affichage sauvage", date: "2026 · à préciser", matiere: "Peinture aérosol, papier, colle", adresse: "À préciser — position provisoire", lat: 48.8657, lon: 2.3608, statut: "passe",
    texte: "Emplacement pour une de vos photos : tag, slogan, affiche. Idéalement en paire avant/après (champ « avant ») pour montrer l'effacement ou l'accumulation.",
    representation: "À écrire : le quartier qui parle de lui-même, sans autorisation.",
    mots: ["passe", "représentation"]
  }
];
