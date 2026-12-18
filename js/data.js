/* =================================================================
   Codex Greyback : DONNÉES DU LORE
   C'est le seul fichier à modifier pour faire évoluer le lore.
   peche : id d'un péché ci-dessous, ou null si pas encore révélé
   sexe  : 'H' (œil gauche jaune luminescent) ou 'F' (yeux vairons)
   oeil  : couleur du second œil (ex. '#a3241f'), null = à définir
   img   : chemin d'un portrait, ex. 'assets/portraits/seth.jpg' (sinon portrait peint)
   ================================================================= */
const SINS=[
 {id:'luxure',nom:'La Luxure',c:'#a3324f',desc:"Attiré par la séduction et le besoin de plaire.",g:'M0-28C24-28 26 4 0 26C-26 4-24-28 0-28ZM0-12C8-12 9-2 0 8C-9-2-8-12 0-12Z'},
 {id:'colere',nom:'La Colère',c:'#a33a20',desc:"Protecteur, mais explosif.",g:'M0-32C14-14 20 0 11 15C6 25-6 25-11 15C-20 0-8-10 0-32ZM0-6C6 2 6 10 0 16C-6 10-6 2 0-6Z'},
 {id:'orgueil',nom:"L'Orgueil",c:'#5e3f8a',desc:"Ambitieux, refuse d'être sous-estimé.",g:'M-26 18L-26-10L-13 4L0-24L13 4L26-10L26 18ZM-26 24H26'},
 {id:'envie',nom:"L'Envie",c:'#2f6b45',desc:"Se compare constamment aux autres.",g:'M-30 0Q0-26 30 0Q0 26-30 0ZM0-11A11 11 0 1 1 0 11A11 11 0 1 1 0-11Z'},
 {id:'avarice',nom:"L'Avarice",c:'#a8741e',desc:"Possessif envers ses biens, ses secrets ou même les personnes auxquelles il tient.",g:'M0-24A24 24 0 1 1 0 24A24 24 0 1 1 0-24ZM0-14V14M-9-6C-9-12 9-12 9-6C9 0-9 0-9 6C-9 12 9 12 9 6'},
 {id:'gourmandise',nom:'La Gourmandise',c:'#9a4a22',desc:"Ne sait jamais réellement quand s'arrêter.",g:'M-20-26H20Q20 2 0 6Q-20 2-20-26ZM0 6V22M-13 24H13'},
 {id:'paresse',nom:'La Paresse',c:'#34558a',desc:"Évite les responsabilités, mais devient extrêmement ingénieux lorsqu'il faut trouver une solution facile.",g:'M8-27A27 27 0 1 0 8 27A21 21 0 1 1 8-27Z'}
];
const ANCESTOR={nom:'Darian Greyback',titre:"L'ancêtre",bio:["Passionné par une magie que ses proches jugeaient dangereuse, Darian étudiait les émotions. Son rituel interdit brisa le sceau d'obsidienne en sept fragments et lia les Sept Péchés au sang de toute sa descendance.","Il survécut au rituel. Personne ne sait ce qu'il advint des fragments avant sa mort."]};
const HEIRS=[
 {nom:'Seth Greyback',sexe:'H',joueur:'Kiza',race:'Elfe',peche:'luxure',oeil:null,img:null,
  bio:["Chez Seth, l'influence dominante est celle de la Luxure. Cela ne signifie pas qu'il passe son existence à rechercher des relations : chez lui, elle se manifeste surtout par la séduction.",
       "Seth adore plaire. Il drague facilement, provoque, joue avec son charme et cherche souvent à attirer l'attention des personnes qui lui plaisent. Même lorsqu'il ne recherche rien de sérieux, séduire peut presque devenir un jeu.",
       "Mais derrière ce comportement existe quelque chose de plus profond : Seth supporte difficilement de ne pas être désiré. Un rejet peut toucher son ego bien davantage qu'il ne voudrait l'admettre. Avec le temps, cette caractéristique pourrait devenir de plus en plus importante."]},
 {nom:'Freya Greyback',sexe:'F',joueur:'Kuro',race:'Anima',peche:'avarice',oeil:null,img:null,bio:[]},
 {nom:'Veyron Greyback',sexe:'H',joueur:'Nico',race:'',peche:'colere',oeil:null,img:null,bio:[]},
 {nom:'Zayn Greyback',sexe:'H',joueur:'Ginn',race:'Elfe',peche:'envie',oeil:null,img:null,bio:[]},
 {nom:'Greyback',sexe:'F',joueur:'Saeko',race:'',peche:'gourmandise',oeil:null,img:null,bio:[]},
 {nom:'Six Greyback',sexe:'F',joueur:'Lily',race:'',peche:'orgueil',oeil:null,img:null,bio:[]},
 {nom:'Ares Greyback',sexe:'H',joueur:'Modrax',race:'',peche:'paresse',oeil:null,img:null,bio:[]}
];
const BRANCHES=[
 ['Les disciplinés',"Proches des institutions magiques",'M0-16L14-8V8L0 16L-14 8V-8ZM0-8V8M-7-4L7 4M7-4L-7 4'],
 ['Les voyageurs',"Préféraient la route",'M0-18L4-4L18 0L4 4L0 18L-4 4L-18 0L-4-4Z'],
 ['Les fortunés',"Cherchaient la richesse",'M0-15A15 15 0 1 1 0 15A15 15 0 1 1 0-15ZM0-8A8 8 0 1 1 0 8A8 8 0 1 1 0-8Z'],
 ['Les érudits',"Cherchaient la connaissance",'M-17-12Q-9-15 -1-11V15Q-9 11-17 14ZM1-11Q9-15 17-12V14Q9 11 1 15Z'],
 ['Les reclus',"Loin du reste du monde",'M-15 15L0-15L15 15ZM-5 15V5H5V15']
];
/* ================================================================= */
