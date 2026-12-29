// Phone wallpapers (921×2000) served from /public/wallpapers
export const wallpapers = [
  { code: 'FL01', title: 'Chaton turquoise', src: '/wallpapers/6.webp' },
  { code: 'FL02', title: 'Chat roux', src: '/wallpapers/7.webp' },
  { code: 'FL03', title: 'Léopard rose doux', src: '/wallpapers/8.webp' },
  { code: 'FL04', title: 'Léopard fuchsia', src: '/wallpapers/9.webp' },
  { code: 'FL05', title: 'Flare noir', src: '/wallpapers/10.webp' },
  { code: 'FL06', title: 'Flare vert', src: '/wallpapers/11.webp' },
  { code: 'FL07', title: 'Flare orange', src: '/wallpapers/12.webp' },
  { code: 'FL08', title: 'Flare rose', src: '/wallpapers/13.webp' },
  { code: 'FL09', title: 'Flare violet', src: '/wallpapers/14.webp' },
  { code: 'FL10', title: 'Logo léopard rose', src: '/wallpapers/15.webp' },
  { code: 'FL11', title: 'Logo léopard fuchsia', src: '/wallpapers/16.webp' },
  { code: 'FL12', title: 'Logo orange', src: '/wallpapers/17.webp' },
  { code: 'FL13', title: 'Logo rose', src: '/wallpapers/18.webp' },
  { code: 'FL14', title: 'Logo violet', src: '/wallpapers/19.webp' },
  { code: 'FL15', title: 'Logo noir', src: '/wallpapers/20.webp' },
  { code: 'FL16', title: 'Logo chrome ciel', src: '/wallpapers/21.webp' },
  { code: 'FL17', title: 'Logo chrome sunset', src: '/wallpapers/22.webp' },
]

// Melodies: "NOTE[:length]" in eighth notes, "-" = rest. Public-domain tunes only.
export const ringtoneCategories = [
  {
    title: 'Top hits',
    items: [
      { code: '33001', title: 'Gran Vals (la sonnerie culte)', tempo: 0.13, notes: 'E5 D5 F#4:2 G#4:2 C#5 B4 D4:2 E4:2 B4 A4 C#4:2 E4:2 A4:4' },
      { code: '33002', title: 'Korobeiniki (Tetris)', tempo: 0.14, notes: 'E5:2 B4 C5 D5:2 C5 B4 A4:2 A4 C5 E5:2 D5 C5 B4:3 C5 D5:2 E5:2 C5:2 A4:2 A4:4' },
      { code: '33003', title: 'Lettre à Élise', tempo: 0.16, notes: 'E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 - C4 E4 A4 B4:2 - E4 G#4 B4 C5:2' },
      { code: '33004', title: 'Ode à la joie', tempo: 0.14, notes: 'E4:2 E4:2 F4:2 G4:2 G4:2 F4:2 E4:2 D4:2 C4:2 C4:2 D4:2 E4:2 E4:3 D4 D4:4' },
    ],
  },
  {
    title: 'Classique',
    items: [
      { code: '33005', title: 'Le roi de la montagne', tempo: 0.12, notes: 'A4 B4 C5 D5 E5 C5 E5:2 D#5 B4 D#5:2 D5 A#4 D5:2 A4 B4 C5 D5 E5 C5 E5 A5 G5 E5 C5 E5 G5:4' },
      { code: '33006', title: 'Marche turque', tempo: 0.11, notes: 'B4 A4 G#4 A4 C5:2 - D5 C5 B4 C5 E5:2 - F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6:4' },
      { code: '33007', title: 'Habanera (Carmen)', tempo: 0.16, notes: 'D5:3 C#5 C5:2 C5 B4 A#4:2 A4 A4 G#4 G4 F4 G4 A4:2' },
      { code: '33008', title: 'Guillaume Tell', tempo: 0.1, notes: 'G4 G4 G4 - G4 G4 G4 - G4 G4 C5:2 D5:2 E5:2 G4 G4 G4 - G4 G4 C5 - E5 E5 D5:2 B4:2 G4:2' },
    ],
  },
  {
    title: 'Comptines',
    items: [
      { code: '33009', title: 'Frère Jacques', tempo: 0.18, notes: 'C5 D5 E5 C5 C5 D5 E5 C5 E5 F5 G5:2 E5 F5 G5:2' },
      { code: '33010', title: 'Au clair de la lune', tempo: 0.2, notes: 'C5 C5 C5 D5 E5:2 D5:2 C5 E5 D5 D5 C5:4' },
      { code: '33011', title: 'Joyeux anniversaire', tempo: 0.15, notes: 'G4 G4 A4:2 G4:2 C5:2 B4:4 G4 G4 A4:2 G4:2 D5:2 C5:4' },
      { code: '33012', title: 'Vive le vent', tempo: 0.15, notes: 'E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5 D5 E5:4' },
    ],
  },
  {
    title: 'Fiesta',
    items: [
      { code: '33013', title: 'La Cucaracha', tempo: 0.12, notes: 'C5 C5 C5 F5:3 A5:2 C5 C5 C5 F5:3 A5:4 F5 F5 E5 E5 D5 D5 C5:4' },
      { code: '33014', title: 'Le beau Danube bleu', tempo: 0.15, notes: 'D4 D4 F#4 A4:2 A4 - A5 A5 - F#5 F#5 - D4 D4 F#4 A4:2 A4 - A5 A5 - G5 G5' },
      { code: '33015', title: 'Marche nuptiale', tempo: 0.2, notes: 'G4 C5:3 C5 C5:4 G4 D5:3 B4 C5:4' },
      { code: '33016', title: 'French Cancan', tempo: 0.1, notes: 'D5:2 - D5 E5 G5 F#5 E5 A5 - A5 - A5 B5 F#5 G5 E5 - E5 - E5 G5 F#5 E5 D5 D6 C#6 B5 A5 G5 F#5 E5 D5:2' },
    ],
  },
]

export type Ringtone = (typeof ringtoneCategories)[number]['items'][number]

// "Quel Pibble es-tu ?" flowchart from the zine page: yes/no point to the next box (index) or a result
export type Pibble = 'hampib' | 'chillpib' | 'turtlepib' | 'fibble'

export const quiz = {
  title: 'Quel Pibble es-tu ?',
  intro: 'Suis ce circuit et découvre quel Pibble es-tu !!',
  // 3x3 grid, read left to right, top to bottom
  questions: [
    { q: 'Pour me détendre, j’adore me promener !', yes: 3, no: 1 },
    { q: 'Je préfère passer mon nouvel an sur GTA plutôt que de sortir', yes: 4, no: 2 },
    { q: 'Je vis pour les caméras, l’ego maxxing c’est ma passion', yes: 5, no: 4 },
    { q: 'J’ai une réelle passion pour l’Ovalie', yes: 6, no: 4 },
    { q: 'J’écoute Dragonkeep-Wings Of Death pour voyager intérieurement', yes: 7, no: 5 },
    { q: 'Accessoiriser ma vie est une consécration', yes: 7, no: 8 },
    { q: 'Engloutir en une fois 12 oeufs/feta ne me fait pas peur !', yes: 'hampib', no: 7 },
    { q: 'Je deteste la plage, le sable et le soleil', yes: 'chillpib', no: 'turtlepib' },
    { q: 'Les gens ont souvent peur de me parler', yes: 'chillpib', no: 'turtlepib' },
  ] as { q: string; yes: number | Pibble; no: number | Pibble }[],
  results: {
    hampib: {
      name: 'Hampib',
      img: '/zine/hampib.webp',
      text: 'ICI ON RESPECTE LES VRAIES BONNES CHOSES DE LA VIE ! Tu es un bon vivant, tu adores sociabiliser. Tu es loyal et emplie d’une sacrée énergie. Tu ne diras jamais non à un bonne bouffe. Mais attention, il faut aussi savoir s’arrêter !',
    },
    chillpib: {
      name: 'Chillpib',
      img: '/zine/chillpib.webp',
      text: 'Mieux vaut être seul que mal accompagné. Tu as ton petit monde et on s’y sent bien. Chaque nouvelles trouvailles l’enrichi et finira par participer au réconfort de ce paradis que tu te construit. Attention tout de même à ne pas t’y perdre !',
    },
    turtlepib: {
      name: 'Turtlepib',
      img: '/zine/turtlepib.webp',
      text: 'Quelle classe !! Quand tu passes quelque part le monde s’arrête. Tu à un vrai sens de la prestance et tu sais transmettre tes valeurs rien qu’avec ton style. Petit conseil, n’oublie pas de montrer la belle personne que tu es aussi !',
    },
    // Unreachable on purpose: no arrow leads to Fibble
    fibble: {
      name: 'Fibble',
      img: '/zine/fibble.webp',
      text: 'Tu as vraiment cru que tu pouvais être comme Fibble ?! On aimerait beaucoup... Mais Fibble est unique, rien ni personne ne pourra s’approcher de son aura légendaire. Continuons d’essayer, un jour peut-être nous y arriverons ?',
    },
  } satisfies Record<Pibble, { name: string; img: string; text: string }>,
}

// Interviews transcribed from the zine spreads. Answers: paragraphs separated by a blank line.
type Photo = { src: string; alt: string; caption?: string }
export type Interview = {
  slug: string
  name: string
  quote: string
  intro: string
  cover: Photo
  photos: Photo[]
  qa: [string, string][]
  sms?: [string, string]
}

export const interviews: Interview[] = [
  {
    slug: 'cuntroach',
    name: 'Cuntroach',
    quote: 'Pisse toi dessus...',
    intro:
      'La vitesse, la dépouille, les viscères, la gourmandise ça te parle ? Alors t’es prêt pour CUNTROACH. Nos insectoïdes pref’ de Rouen s’inviterais à la crémaillère nulle à chier de tes voisins si ils pouvaient. Alors avant que ça n’arrive, Flare te propose de passer un petit moment avec eux...',
    cover: { src: '/zine/cuntroach-group.webp', alt: 'Cuntroach au complet, Anna au premier plan' },
    photos: [
      { src: '/zine/cuntroach-anna.webp', alt: 'Anna au chant, en live' },
      { src: '/zine/cuntroach-duo.webp', alt: 'Cuntroach en live, chant et guitare' },
      { src: '/zine/cuntroach-drums.webp', alt: 'Nolwen à la batterie' },
      { src: '/zine/cuntroach-tapis.webp', alt: 'Anna allongée sur un tapis, micro en main' },
      { src: '/zine/cuntroach-fosse.webp', alt: 'Anna au sol au milieu du public, en noir et blanc' },
    ],
    qa: [
      ['Comment vous vous êtes rencontrés ?', 'A Rouen le milieu de la "scène locale" est assez petit, donc on se connait tous plus ou moins à force d’aller aux mêmes concerts. En 2023, Julien (guitare) a publié une story sur instagram pour créer un groupe influence hardcore, Nolwen (batterie) y a répondu, puis Iseult (basse) à rejoint le projet. Anna (chant) a intégré le projet un peu plus tard et c’est ainsi que le groupe de grind de poser ultime Cuntroach est né....'],
      ['Comment définissez-vous votre musique ? Sans citer de genre ou de sous genre.', 'La vitesse. La dépouille. Le viscère. La gourmandise.'],
      ['C’est quoi vos inspirations pour composer ?', 'On a Nolwen qui compose avec des inspis plus hardcore comme Gulch, Code Orange Kids (prime), le premier EP de Knocked Loose, puis on a Julien qui ramène les touches + grind, gorenoise, mincecore style Pulmonary Fibrosis, Weekend Nachos, les projets de grind avec des "fausses batteries" genre Gangrene Discharge (Bobby Maggard), Anal Cunt.. Pour les paroles (oui il y en a), Anna a plutôt des inspis venant de films d’horreur, mais aussi l’envie de subvertir les tropes des thématiques des chansons goregrind / slamdeath / deathcore qui évoquent parfois le corps féminin d’un point de vue très masculin (misogyne). Les insectes.'],
      ['Ça veut dire quoi Cuntroach ?', 'Cuntroach en gros c’est Yassified Cockroach, en français ça donnerait un truc genre chatteblatte.'],
      ['C’est quoi votre truc préféré dans ce groupe ?', 'Julien le catering gratuit. Iseult l’éxutoire. Nolwen jouer dans des endroits où on a rien à foutre là (genre les vernissages, les soirées branchées avec que des dj set) une fois on a même joué au conservatoire de Petit Couronne pour son exam de batterie, être un groupe passe partout. Anna l’ego boost maxxing et la fame (la nourriture gratuite) (grindcore gourmand).'],
      ['C’est quoi vos salles de concert préférées ?', 'Nos salles favs... le salon de chez Dédé à Rouen, La Pointe Lafayette et l’Anti-club du Cirque Electrique à Paris. On a pu jouer au Klub Gromka à Ljubljana, la vibe de Metelkova c’était vraiment crust. En général on est pas hyper compliqués en terme de salle, ce qui nous fait le plus plaisir c’est l’ambiance des events.'],
      ['On vous voit souvent dans des line-up hardcore, comment ça se fait ?', 'On aime beaucoup jouer sur des plateaux variés en terme de genre, l’avantage du grind c’est que c’est un genre hybride qui permet de fit un peu partout. Le hardcore c’est un genre avec une commu super active socialement, avec beaucoup d’events, on est toujours super bien reçus humainement et on est copains avec plein de groupes <3 (bisous)'],
      ['Vous sortez un EP quand ?', 'On va pas sortir un EP, on travaille directement sur un album, on sait pas quand il va sortir parce qu’on se met aucune pression sur les deadlines. On est surtout intéressés par la performance, en vrai.'],
      ['Avec quels groupes vous revez de jouer ?', 'On y pense pas trop, y’a une certaine appréhension de passer avec des groupes qu’on aime car on voudrait pas passer pour des gros nuls auprès d’eux. Sinon un truc marrant ce serait de jouer avec un groupe qui s’appelle Cuntroaches. C’est un groupe de Berlin et ils nous DETESTENT. Ce serait trop drôle mais ils risquent de nous péter la gueule. On adore aussi partager le plateau avec Mandibula, un groupe de deathgrind de Rouen. Anna aimerait bien ouvrir pour le groupe Lilith’s Demise (deathcore) car la chanteuse s’appelle Ana.'],
      ['C’est quoi votre track préférée à jouer en concert ?', 'Nolwen adore la dernière chanson du set (Can’t Help Myself), Anna préfère la première (Bones n All) parce que c’est le warm up idéal. Julien ne connait pas les titres. Iseult = Vomir.'],
      ['C’est quoi le meilleur conseil que vous ayez reçu en tant que groupe ?', 'On a jamais reçu de conseils..... (cause perdue)'],
    ],
    sms: ['Quel message vous voudriez passer à vos fanzouz ?', 'Messages d’amour aux cradingues fans de Cuntroach : JE VOUS HAIS!!! LFI 2027!!! Pisse toi dessus. everyone get fatter now!!!! miaou'],
  },
  {
    slug: 'harshivv',
    name: 'Harshivv',
    quote: 'J’ai également une série de fanzine...',
    intro:
      'Ses photos démontrent une maitrise parfaite du mouvement mais surtout un art inégalé de l’esquive, aujourd’hui on rencontre HARSHIVV ! Une de ses façons a elle de faire du bruit c’est en cliquant sur Filter > Add noise, nous pour te la présenter on va faire clic droit Add text...',
    cover: { src: '/zine/harshivv-hero.webp', alt: 'Portrait en plein pogo, photo de Harshivv' },
    photos: [
      { src: '/zine/harshivv-lunettes.webp', alt: 'Fille en lunettes de soleil dans la fosse, photo de Harshivv' },
      { src: '/zine/harshivv-transe.webp', alt: 'Public en transe, photo de Harshivv' },
      { src: '/zine/harshivv-fanzine.webp', alt: 'Le fanzine L’International : Forgotten Waves Collection', caption: 'L’INTERNATIONAL Fanzine : Forgotten Waves Collection' },
      { src: '/zine/harshivv-maran.webp', alt: 'Maran en concert à La Kunda', caption: 'MARAN in Paris, La Kunda 18 Oct 2025' },
      { src: '/zine/harshivv-bleeding.webp', alt: 'Bleeding Edge en concert à Cartilage', caption: 'BLEEDING EDGE in Paris, CARTILAGE 22 Jun 2026' },
      { src: '/zine/harshivv-sonder.webp', alt: 'Sonder Rage en concert à L’International', caption: 'SONDER RAGE in Paris, L’international 18 Apr 2024' },
    ],
    qa: [
      ['Depuis quand fais-tu de la photo, par quel biais / quelles inspirations tu y es entrée ?', 'De base je prenais des portraits de mes amis et des autoportraits avec un petit numérique de poche, c’est au lycée qu’un ami d’ami m’a prêté son réflexe et j’ai pu expérimenter avec un shooting d’eux et une série de photos sur la lumière. Pour la photo de concerts, ça fait depuis à peu près 6-7 ans que j’ai commencé en photographiant d’abords les groupes de mes amis musiciens.'],
      ['Ça a toujours été des photos de concerts ?', 'Pour le coup non de base je faisais vraiment juste des portraits. Soit j’expérimentais soit ça servait à montrer ou mettre en avant mes projets d’école ou des objets que je pouvais vendre. Ensuite les concerts ont pris une place tellement importante que je ne faisais plus que ça, j’allais faire quelques shoots de manière ponctuelle mais très récemment j’ai pu réaliser de nombreux portraits suite aux demandes de plusieurs groupes et artistes qui en avait besoins.'],
      ['Comment es-tu arrivée dans la scène hxc ?', 'Ça s’est fait assez naturellement, d’abord car j’en écoute et c’est d’autant plus appréciable en live. C’est une scène hyper accessible car elle met au centre le collectif, on peut donc facilement y devenir un acteur et aider à maintenir les événement et espaces culturels dont le publique à besoin.'],
      ['Tu as également réalisé des fanzines par le passé, tu veux bien nous en parler ?', 'Je pense que le plus parlant pour beaucoup de monde c’est le fanzine en mémoire de l’International, une salle de concert qui a dû fermer faute de budget pour réaliser des travaux obligatoires. À un moment donné les 3/4 des sorties et concerts que je faisais c’était là-bas, et j’y ai rencontré pas mal de photographes durant des concerts. Comme je savais qu’on était nombreux à avoir des photos du lieu en stock, j’ai proposé qu’on partage tout nos meilleurs souvenirs dans une édition en commun. Pour que tout le monde puisse le consulter on a sorti une version PDF dans un premier temps tout en proposant une version papier. Ça a beaucoup plus aux habitués et on a eu pas mal de demandes pour une version papier car ils préféraient avoir un souvenir palpable du lieu, avoir vraiment un objet qu’ils pouvaient feuilleter.\n\nJ’ai également une série de fanzines sur les communauté lost tracks / tracks ID d’internet ou je partage des trouvailles musicales dans chaque édition (toutes chacunes sur la thématique d’un genre musical spécifique). D’ailleurs je n’ai pas encore tout imprimé il faut que je m’y remette :’)'],
      ['As-tu déjà songé à d’autres formats, comme la vidéo par exemple ?', 'On me propose déjà parfois de faire de la capta live mais pour l’instant j’ai juste filmé et envoyé les vidéos aux groupes, sans montage ni rien, mais j’ai de la matière si un jour je veux éditer ces vidéos. Juste l’editing c’est tellement chronophage, les rares fois ou je me suis mise sur de la vidéo j’me suis retrouvée dans des tunnels à ne pas voir le temps passer. Après recement j’ai pensé à des formats qui pourraient facilement se partager sur youtube. Je pense à youtube pour l’instant parce que flemme de monter pendant des heures pour des contenus éphémère sous reels ou tiktok.'],
      ['Tu as déjà pensé à faire de la musique ?', 'Alors oui mais j’me vois plus juste composer pour tester des trucs que j’ai en tête prochainement. Finalement juste la continuité de moi sur photoshop mais sur un logiciel de montage son. Donc à voir si je me mets une déterre.'],
      ['Y a-t-il une volonté (politique, de représentation, ou autres) dans tes photos ?', 'Même s’ il n’y a pas toujours de messages politiques explicitement visibles dans tout ce que je partage, je me retrouve toujours à de manière plus ou moins consciente mettre en avant les minorités. Je trouverais ça dommage d’être dans des espaces qui s’autoproclament anti-système tout en reproduisant l’exclusion des mêmes groupes minoritaires qui sont déjà exclus du système.'],
      ['Il y a une dimension très odgy / américaine dans ton travail, notamment via les couleurs et techniques utilisées : tu passes beaucoup de temps à digger et expérimenter ou tu as une ligne directrice assez claire et marquée depuis le départ ?', 'En fait, ce qui caractérise mon style photographique je l’ai développé un peu par hasard. De base de flou de mouvement était venu du fait que je photographie principalement depuis le pogo, donc je me fait bousculer et il faut que je sois rapide pour éviter de gêner ou d’être gênée. Ensuite selon le mood je peux m’amuser à distordre ce type de rendu et jouer avec les limites de cette technique. Quand je me suis rendue compte que je me "démarquais" avec ça c’est là que j’ai cherché à voir si des photographes avaient déjà développé ce style et j’en ai trouvé plein outre atlantique. Cette technique, c’est un peu devenu une habitude ou une zone de confort maintenant. Et étonnamment c’est plus sur les séries de photo que je crois avoir foiré que je vais le plus expérimenter (en cherchant à compenser) et découvrir puis appliquer de nouvelles manières de faire.\n\nJe ne fais pas trop de recherches d’inspiration. Mais j’ai dû m’y mettre pour répondre à des demandes de shooting photo ou je devais rendre ce que l’artiste avait en tête, donc la c’était nécessaire de me baser sur des visuels pour donner ce qui est attendu.'],
      ['As-tu des artistes (photographes, musicaux ou autres) à nous recommander dans la scène hxc en général ? française et inter', 'Oui il y en a une flopée !\n\nGroupes : Flare (mdr), Buggin, Spy, Spiruline, Bait, Bad Breeding, Misgendered, Shooting daggers, Tension, Klonns, Taqbir, Snake Eater, Crowkill, Jivebomb, NO MAN, BIB, cold brats, Cuntroach. j’ai tout mélangé mais y’a de quoi faire la !\n\nPhotographes : lapetitephotographe, Valerie Roger, manon.loubarde, Otizum, Vittori Design, skeed.raw, ... J’en oublie surement mais la c’est des photographes que j’ai croisé en événements HxC.'],
    ],
  },
]

// FLARE lyrics, transcribed from the zine "Lyrics" spread. One array per stanza.
export const lyrics = [
  {
    slug: 'limerence',
    title: 'Limerence',
    artist: 'FLARE',
    stanzas: [
      ['Remember, the piercing flesh', 'This feeling, rushing', 'This is what you asked for,', 'A moment at my grasp'],
      ['Mines only, that I can touch', 'Even after it all', 'You’ve lost a part of you', 'But I, wanted to save you'],
      ['Because I, wanted you to save me', 'Beaten down and broken', 'I’ll never find rest', 'I stood against them all', 'But my life is not my own'],
      ['I crawl, on this path', 'In vain', 'But now, it’s all I have'],
      ['Because I, wanted you to save me', 'Beaten down and broken', 'I’ll never find rest', 'I stood against them all', 'But my life is not my own'],
      ['Lies', 'Through the earth', 'I faced death', 'Of my soul'],
      ['Lies', 'Through the earth', 'I faced death', 'Of my soul'],
      ['I crawl, on this path', 'In vain', 'But it’s all I have'],
      ['I’ll die for you', 'Day by day'],
    ],
  },
  {
    slug: 'mono-no-aware',
    title: '物の哀れ',
    artist: 'FLARE',
    stanzas: [
      ['洪水 が町を飲み込む', '森は燃え空 は 黒い', '息 をする度 に毒 を', 'これ が「未来」なのか?'],
      ['今日、私たちに伝えらているのは', '人口を増やす事', '死ぬまで働くこと', '金を稼ぐこと'],
      ['世界は今燃えている', 'もう時間は減ってる'],
      ['誰 が 壊した?', '誰 が 打った?'],
      ['今／今'],
      ['金 のために', '良くのため に', '俺たちの明日 を', 'お前らが奪った!'],
      ['誰 が 壊した?', '誰 が 打った?'],
      ['命 は 売り物 じゃない'],
      ['戦え、今'],
    ],
  },
  {
    slug: 'deathrow',
    title: 'I now feel suffocation',
    artist: 'FLARE',
    stanzas: [
      ['Can we talk bout', 'woman missing', 'In your pits here?', 'Can’t perceive them'],
      ['Are they Holding your stuff?', 'Are they selling your merch ?', 'Are they waiting for you ?', '(To) stop acting like a kid'],
      ['Burn your X watch', 'Put your shirt back', 'We Not your sidekicks', 'Let us mosh too'],
      ['You’re taking too much space'],
      ['We don’t have to', 'Hide ourselves from', 'Youuuuuu'],
      ['Put some lotion on', 'Open books for once', 'Talk with people', 'Out of hardcore'],
      ['Put some lotion on', 'Open books for once', 'Talk with people', 'Out of hardcore'],
    ],
  },
  {
    slug: 'feed',
    title: 'Stomp your head on the soil you burned',
    artist: 'FLARE',
    stanzas: [
      ['Tell me why ?', 'Why you’d choose', 'This path of greed', 'That feeds, on, life', 'Tell me how ?', 'You can watch, these, horrors'],
      ['Forced to live in the hell you created', 'I will not let my fate get dictated'],
      ['Stomp your head on the soil you burned', 'Your money won’t buy you a way out'],
      ['So pray for your sins', 'Blegh', 'You’re already dead', 'In this world'],
      ['Forced to live in the hell you created'],
      ['You doomed us all', 'With your lies'],
      ['Killed, by, your bombs', 'Forced, to, die'],
      ['You doomed us all', 'With your lies'],
      ['Helpless, and drowned', 'In this noise laisser durer'],
      ['Don’t you forget', 'You belong in hell', 'You’ll Fall with us', 'In this endless void'],
    ],
  },
] as { slug: string; title: string; artist: string; stanzas: string[][] }[]
