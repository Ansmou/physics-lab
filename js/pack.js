/* Physics Lab: the SUBJECT PACK. Everything about Physics that the shared Story Lab engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) are the same as in every other lab: never edit them for Physics.
   Full format: references/pack-format.md in the story-lab skill.

   Physics Lab is the oldest lab, and children have real progress in it. The settings marked KEEP make the shared engine
   behave exactly as Physics Lab did before it moved onto that engine (23 Dec 2026). Do not remove or change them. */
(function(){
/* where the hub is: one address, set in index.html (LM_CONFIG.homeUrl). It is used for the owl button and the grown-ups link */
var HUB=(window.LM_CONFIG&&window.LM_CONFIG.homeUrl)||'/learnwithfamza/';
function esc(s){return String(s).replace(/[<>&"]/g,function(c){return {'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c];});}

window.PACK={
  /* ---- identity ---- */
  app:'physics-lab',                    /* KEEP: this name is what lets Physics Lab keep its key prefix (core.js refuses plabNext_ for any other app) */
  subject:'Physics',
  syllabus:'a story-led first look at the ideas behind Cambridge IGCSE Physics 0625',
  title:'Physics Lab',                  /* used in backup files and in the problem list for grown-ups */
  sign:['Khala Zara’s','Workshop'],     /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'plabNext_',                /* KEEP: NEVER change. The children's saved progress lives under this prefix */
  voiceLang:'en-GB',
  wordsLabel:'science words',
  openWorlds:true,

  /* ---- KEEP: saved data exactly as Physics Lab has always written it ----
     v: the save version. fields: what a brand-new profile holds (lens, level, asked and lastTab are left over from the classic lab;
     the live version still writes them, so this one does too). legacyIds: two profiles made by the first build, and the buddy each shows. */
  save:{v:2,
    fields:{v:2,name:'',lens:'both',level:'E',asked:0,lastTab:'',disc:{},words:{},streak:{days:0,last:''},wotd:{day:'',id:''},lastDisc:''},
    legacyIds:{H:'sami',F:'noor'}},
  oldProfiles:{ids:['A','B'],seenKey:'migrated'},   /* KEEP: progress from the earlier preview; "Who is exploring?" offers to copy it once */
  avatarDefaults:['sami','noor'],       /* KEEP: the buddy shown for a profile that has none saved */

  /* ---- KEEP: how Physics Lab plays ---- */
  openAll:true,                         /* every chapter is open from the start; the map marks one "Start here" */
  ageNote:true,                         /* a note before a 10+ or 12+ chapter; the child decides. Age tags only on those chapters */
  stepStrip:true,                       /* the row of steps at the top of a chapter: jump back, and forward as far as you have been */
  laterClassic:true,                    /* "Save it for later" in its first form: the list, the grown-ups section, "Who should they ask?" */
  recallOwn:true,                       /* checker only: 26 early chapters have a recall question on their own idea. They must stay where they are */
  sfx:{riddleMiss:'meow'},              /* a wrong riddle answer gets Biscuit's meow */
  skyInStoryOnly:true,                  /* a chapter's dusk or night sky is for its story lines; the guess, reactions and end card keep the place's own sky */

  /* ---- the age each chapter suits best (the chapter files carry no `age`). Chapters not listed suit 8+ ---- */
  ages:{'dt-trail':'10+','ramp-roll':'10+','mass-weight':'10+','density-float':'10+','pressure-mud':'10+','momentum-crash':'12+','energy-tick':'10+','power-winch':'12+',
    'wave-rope':'10+','wave-spectrum':'10+','elec-voltage':'12+','elec-series':'10+','elec-motor':'10+','elec-generator':'10+','elec-ac':'12+','elec-transformer':'12+','elec-switches':'12+','elec-safety':'10+',
    'atom-inside':'10+','atom-twins':'12+','atom-clicks':'10+','atom-rays':'10+','atom-halflife':'10+','atom-safety':'12+','space-season':'10+','space-sun':'10+','space-stars':'10+','space-universe':'12+',
    'sci-repeat':'10+','sci-pendulum':'10+','sci-graph':'10+','sci-evidence':'10+'},

  /* ---- the cast. The last seven are GUESTS (one per world): not on the stage list, they join a chapter with guest:'bilal' or a line with who:'bilal'.
     voice = [pitch Hz, loudness]; a guest with no voice uses the narrator's, as before ---- */
  cast:{
    zara:{name:'Khala Zara',art:'zara',color:'#8fe0d4',voice:[185,.3],hold:'mug'},
    sami:{name:'Sami',art:'sami',color:'#ffb1a8',voice:[400,.45],hold:'rickshaw'},
    noor:{name:'Noor',art:'noor',color:'#ffe27a',voice:[300,.35]},
    gurgle:{name:'Mr Gurgle',art:'gurgle',color:'#c5ced6',voice:[140,.24],small:true,sfx:'coo'},
    biscuit:{name:'Biscuit',art:'biscuit',color:'#ffc78a',voice:[520,.3],small:true,sfx:'meow'},
    narrator:{name:'The story',voice:[230,.2]},
    bilal:{name:'Bilal Bhai',art:'bilal'},
    shirin:{name:'Auntie Shirin',art:'shirin'},
    leila:{name:'Leila',art:'leila',scale:.67},
    tariq:{name:'Uncle Tariq',art:'tariq'},
    meher:{name:'Dr Meher',art:'meher'},
    yusuf:{name:'Yusuf',art:'yusuf',scale:.62},
    amna:{name:'Ms Amna',art:'amna'}
  },
  roles:{teacher:'zara',asker:'sami',pupil:'biscuit',riddler:'gurgle'},
  avatars:['sami','noor','biscuit','gurgle'],
  /* where everyone stands on the 800 x 340 stage. withGuest: the squeeze when a guest joins. holds: what a cast member holds on the
     engine's own screens (the guess, a reaction to an answer, the end of a chapter, the ready check) */
  stage:{people:{sami:[300,.86],zara:[410,.98],noor:[520,.86]},small:{biscuit:[572,334,.5],gurgle:[236,244,.5]},
    withGuest:{people:{sami:[252,.62],zara:[333,.72],noor:[412,.62]},small:{biscuit:[550,334,.34],gurgle:[583,334,.34]},guest:[497,.72]},
    holds:{zara:'stopwatch'}},
  scene:'roof',                         /* the home scene; the places are drawn in js/art-pack.js */

  /* ---- worlds: one crate each on the bench, in order. Never renumber or rename an id ---- */
  worlds:[
    {id:'mfe',name:'Move, Push & Power',prop:'kite',serial:'The Case of the Missing Spanner'},
    {id:'heat',name:'Hot & Tiny',prop:'kettle',serial:'The Case of the Hot Spanner'},
    {id:'wave',name:'Waves, Light & Sound',prop:'radio',serial:'The Case of the Rainbow Spanner'},
    {id:'elec',name:'Sparks & Magnets',prop:'lamp',serial:'The Case of the Dancing Compass'},
    {id:'atom',name:'Inside the Atom',prop:'atom',serial:'The Case of the Clicking Counter'},
    {id:'space',name:'Space',prop:'scope',serial:'The Case of the Wandering Light'},
    {id:'sci',name:'Scientist Skills',prop:'board',serial:'The Case of the Too-Good Results'}
  ],

  /* ---- words the engine says, in the cast's voice ---- */
  text:{
    greets:['Welcome back, {name}! Mind the pigeon. He bites opinions, not ankles.','Ah, a visitor! Pick something from the bench. There is a mystery waiting.','Chai? No? Science, then. Excellent choice.'],
    greetsNoName:['Welcome, welcome! Mind the pigeon. He bites opinions, not ankles.','Ah, a visitor! Pick something from the bench. There is a mystery waiting.','Chai? No? Science, then. Excellent choice.'],
    soon:['That corner is still being built. Mr Gurgle keeps sitting on the plans!','Not ready yet. Biscuit knocked the blueprints into the water tank.','Come back soon. I am still looking for my spanner. And my other spanner.'],
    riddleCrate:'Mr Gurgle’s Riddles',
    riddleIntro:['Mr Gurgle blocks the door with one wing. Riddle first. Story after.','Hroo. (Translation: “Answer my riddles, or no stopwatch.”)','Mr Gurgle has hidden the key under his tail feathers. He will give it back for a correct riddle.','A feather floats down with a note: “RIDDLES. Then you may pass. Signed, Gurgle.”'],
    riddleOpen:'Mr Gurgle clears his throat and ruffles his feathers. Riddle time!',
    riddleDone:'Mr Gurgle puffs out his chest. “Hroo!” (He is very pleased with himself.)',
    riddleStep:'Mr Gurgle steps aside with a grumpy “Hroo.” The story can begin!',
    riddleNone:'No riddles yet. Finish a story first, and Mr Gurgle will have something to ask.',
    confHint:'Scientists always say.',
    turnIntro:'Your Turn to Play! Choose, then tell me how sure you are. Scientists always say.',
    gadgetTitle:'A new gadget for the workshop!',
    gadgetBtn:'Hang it on the wall ➤',
    stopToy:'The experiment',
    ageSay10:'This one has some tricky ideas. It is best for explorers aged 10 and up.',   /* the note before a 10+ chapter, and before a 12+ one */
    ageSay12:'This one is a real brain-stretcher. Big scientists learn it at 12 or older!',
    askWho:'a grown-up'
  },

  /* ---- the Urdu helper on word cards: OFF since 22 Dec 2026 (owner's decision). The ur:'...' words stay in the chapter files and are never shown.
        To show them again: helper:{label:'Urdu',dir:'rtl',note:'...'} ---- */
  helper:null,

  /* ---- the grown-ups page: the end of the "How to read this" card ---- */
  grownups:{html:'<br><br>The first version of the lab (all 133 experiments and the word games) is still here: <a href="classic/">the classic Physics Lab</a>.'
    +'<br><br>Every chapter also has its own page on <a href="'+esc(HUB)+'physics/">Learn with Famza</a>, with the key words, common mistakes, a short practice quiz and an exam-ready level (IGCSE definitions, formulas and worked examples).'},

  /* ---- the owl button on the home bench: the hub's Physics page. Not shown on "Who is exploring?" (the 🏠 button is there) ---- */
  homeLink:{text:'🦉 Learn with Famza',href:HUB+'physics/',welcome:false},

  /* ---- the warm-up offered before a 12+ chapter (a chapter can bring its own with `ready`). Nothing is saved ---- */
  ready:{skill:'multiplying and dividing',qs:[
    {type:'num',q:'Share 24 sweets equally between 6 friends. How many does each friend get? (That is 24 ÷ 6.)',a:4,unit:'sweets',min:0,max:30,step:1,hint:'How many 6s make 24? Count up: 6, 12, 18, 24.',why:'6 + 6 + 6 + 6 = 24, so each friend gets 4. That is 24 ÷ 6 = 4.'},
    {q:'What is 0.5 × 8?',opts:['4','16','8.5'],a:0,hint:'0.5 is the same as one half. What is half of 8?',why:'0.5 is one half, so 0.5 × 8 is half of 8, which is 4.'}]},

  /* ---- toy types this subject uses: every Physics toy is a canvas toy ---- */
  toyTypes:['canvas']
};
})();
