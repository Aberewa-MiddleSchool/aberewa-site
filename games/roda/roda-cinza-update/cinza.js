/* Dona Cinza shares RODA's combat clock, input slots, and hit confirmation. */
const CINZA_ID = 20;
const cinza = (() => {
  const root = new URL('./', document.currentScript.src);
  const asset = name => new URL(name, root).href;
  const portrait = new Image();
  portrait.src = asset('portrait.jpg');
  const society = asset('social-club.webp');
  const chains = [
    ['Última Palavra', ['frente','costas','compasso']],
    ['Porta Fechada', ['bencao','frente']],
    ['Duas Luas', ['frente','costas']],
    ['Cinza Fria', ['rasteira','armada']],
    ['Passo Baixo', ['rasteira','rasteira','frente']],
    ['Sino Fúnebre', ['frente','armada','costas']]
  ];
  function install(){
    profiles[CINZA_ID] = {name:'Dona Cinza', home:'Salvador, Bahia', personality:'Doralice Viana is the Mestre at Lídia’s Social Club. Most of the women hate her public punishments.', win:'You heard the pause.', lose:'I heard you that time.', pitch:152};
    fighterTraits[CINZA_ID] = {height:160, build:1, speed:4.8, tempo:1, reach:1, power:1, style:'Capoeira Angola', signature:'Última Palavra', accent:'#ce8d98', variant:0};
    fighterPlans[CINZA_ID] = 'A / LB / RB: 13% + recover 4% on a full chain · B / X / Y: 10%';
    characterMoves[CINZA_ID] = chains.map(([name,keys],slot) => {
      const power = keys.length === 3;
      const phases = keys.map((key,index) => {
        const technique = techniqueBook[key] || techniqueBook.costas;
        const delay = slot === 0 && index === 2 ? 9 : 0;
        return {...technique,key,delay,frames:(slot === 2 ? 12 : 16)+delay,travel:0,
          damage:power ? [4,4,5][index] : 5,range:196,push:index===keys.length-1 ? 3 : 0,knockdown:false};
      });
      return {...moves[slot],...phases[0],phases,name,signature:power?name:null,
        label:power?'THREE-KICK POWER':'TWO-KICK CHAIN',rank:power?3:2,cost:0,start:7,
        active:phases.reduce((total,p)=>total+p.frames,0),end:power?16:10,retreat:0};
    });
  }
  function inReach(p,opponent,m){
    const t = (m.phaseFrame-m.delay)/(m.frames-m.delay);
    return t>=.35 && t<.75 && Math.abs(opponent.x-p.x)<m.range;
  }
  function onCleanHit(p,phase){
    p.cinzaHits++;
    if(phase.phases.length===3 && phase.phase===2 && p.cinzaHits===3){
      p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.04);
    }
  }
  function finalOpponent(player){
    return [PRISMA_ID,COXA_ID,HEATHER_ID,0,1].find(id=>id!==player && playableIds.includes(id));
  }
  const toledoBout=4;
  function route(player,rotate){
    const final = finalOpponent(player);
    const family=sistersReady?sisters.partner(player):-1;
    const first=player===COXA_ID?HEATHER_ID:
      player===FEMUR_ID||player===AMELIA_ID?BENDITA_ID:family>=0?family:luaIaraStory.partner(player);
    const opening=first!==player&&first!==final&&playableIds.includes(first)?[first]:[];
    const ameliaEncounter=player===BENDITA_ID&&playableIds.includes(AMELIA_ID);
    const pool = playableIds.filter(id=>id!==player && id!==final && id!==CINZA_ID &&
      !(ameliaEncounter&&id===AMELIA_ID) && !isProtagonist(id) && !opening.includes(id));
    const start = rotate ? Math.floor(Math.random()*pool.length) : 0;
    const result = [...opening,...pool.slice(start),...pool.slice(0,start)];
    if(player!==CINZA_ID&&playableIds.includes(CINZA_ID))result.splice(iniciantes.has(player)?0:2,0,CINZA_ID);
    // Preserve the lead's opener and the finale. Heather visits when Keisha hosts as the lead.
    if(playableIds.includes(keisha.id)){
      const host=result.indexOf(player===keisha.id?HEATHER_ID:keisha.id);
      if(host>=0)result.splice(toledoBout,0,result.splice(host,1)[0]);
    }
    if(ameliaEncounter)result.push(AMELIA_ID);
    result.push(final);
    return result;
  }
  // The tour order varies with the lead. Keep the club's story in order
  // and let the fighters' own comics play after it, before the same bout.
  const club = 'Lídia’s Social Club · Salvador';
  const panel = (id,line) => ['../anime/faces/'+id+'.webp',line,profiles[id].name];
  const newcomers = {
    30:['The empty chair',
      'Janaína drags a chair over to the roda. “I spent three weeks in this seat after the Mestre crossed me off.”',
      '“I remember,” says Dandara. “You knew every song by heart.” Janaína grins. “Today somebody else can sing.”',0],
    31:['One more try',
      '“I like her drills,” Marina says. “My esquiva used to land me flat on my back.”',
      '“Mine too,” says Coxa. “How many tries did you get?” Marina counts on her fingers, then starts on her other hand.',COXA_ID],
    32:['The long way home',
      '“I used to walk home the long way,” Catarina tells Jurema. “By then I could tell my mother I’d been at practice the whole hour.”',
      'Jurema puts down her coffee. “I live with the Mestre. I’ll tell her tonight.” Catarina shakes her head. “I’ll tell her myself.”',1],
    33:['A clean start',
      'Taís rubs a chalk mark off her sleeve. “The minute she picks up that chalk, I forget which foot goes first.”',
      'Ayana holds out both hands. “Pick a foot. I’ll follow you.”',10]
  };
  let pending = [];
  function advanceChapter(){
    if(!pending.length)return false;
    const [title,place,left,right] = pending.shift();
    openShortChapter(title,place,[left,right],'A ÚLTIMA VOLTA','NEXT · '+profiles[chosen[1]].name,
      'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel(),'cinza-bout');
    $('#story').scrollTop=0;
    // Allow time to read both captions in Watch Story.
    if(arcadeAutoplay)storyTime=Math.max(600,(left[1].split(' ').length+right[1].split(' ').length)*18);
    return true;
  }
  function chapter(){
    pending=[];
    const [lead,rival]=chosen;
    if(arcadeIndex===0){
      pending.push(['Off the board',club,
        panel(CINZA_ID,'Dona Cinza is the Mestre here. She’s holding a roda in memory of her old friend Lídia. Hesitate once in practice and she takes you off the list.'),
        panel(COXA_ID,'Heather raises a hand. Coxa stops her kick. In front of the whole class, Dona Cinza wipes her niece’s name off the board. “Tia, she asked me to stop!”')]);
      pending.push(['A show of hands',club,
        panel(0,'“Who else is sick of being shamed in front of everybody?” Dandara asks. Nearly every woman in the room raises her hand.'),
        panel(COXA_ID,'Coxa faces her aunt. “Come to our rodas, Mestre. Watch us play. Then tell me I should’ve finished that kick.”')]);
    }
    const touring=playableIds.includes(keisha.id);
    if(touring&&arcadeIndex===1){
      pending.push(['The spotter',club,
        panel(keisha.id,'Keisha Ellis, 26, came from Toledo, Ohio, to train with the Mestre. She knew that signal from her cheerleading days, long before she took up Capoeira Angola.'),
        panel(HEATHER_ID,'“As a spotter, I’d stop a whole routine for that signal,” Keisha says. “Did you tell her?” Heather tapes her ankle. “She was busy erasing names.”')]);
    }
    if(touring&&arcadeIndex===toledoBout){
      pending.push(['A roda in Toledo',keisha.arena.name,
        [keisha.arena.file,'Keisha cleared her living room for the roda. The only seats left are on the floor beneath the Rockets pennants.','Keisha’s living room in Toledo, Ohio'],
        panel(keisha.id,'Keisha sets Dona Cinza by the window. “You had a good view of Coxa’s kick. Now stand where I stood. Watch Heather.”')]);
    }
    if(touring&&arcadeIndex===toledoBout+1){
      pending.push(['The signal','After the game · Toledo, Ohio',
        panel(keisha.id,'Keisha and Heather replay the drill. A palm goes up. Keisha stops her heel a breath from Heather’s cheek. This time the Mestre sees the signal.'),
        panel(HEATHER_ID,'“Did Coxa hurt you?” the Mestre asks. “Coxa kept me from getting hurt,” Heather says. “When we get back to Salvador, I’ll show you how.”')]);
    }
    if(arcadeIndex===2){
      pending.push(['Half a second',club,
        panel(6,'Nala was one of the few who kept her hand down. “I used to freeze when a heel came at me. After a month of that drill, I could slip right under it.”'),
        panel(CINZA_ID,'Dona Cinza taps a chipped tooth. “I was half a second late once. I’d like you all to go home with better smiles than mine.”')]);
    }
    const novice = iniciantes.has(rival) ? rival : arcadeIndex===0 && iniciantes.has(lead) ? lead : null;
    if(novice!==null){
      const [title,line,reply,friend]=newcomers[novice];
      pending.push([title,'On tour',panel(novice,line),panel(friend,reply)]);
    }
    if(arcadeIndex===Math.floor(arcadeOrder.length/2)){
      pending.push(['What Heather saw','After practice · Salvador',
        panel(HEATHER_ID,'Heather takes the Mestre back to the club. “My heel caught here, between these two boards. I put my hand up because I couldn’t duck.”'),
        panel(CINZA_ID,'Dona Cinza works the toe of her shoe into the gap. “From where I stood, all I could see was Coxa’s foot.”')]);
    }
    if(arcadeIndex===Math.floor(arcadeOrder.length*3/4)){
      pending.push(['An audience of one','Jurema’s kitchen · Salvador',
        panel(1,'Jurema finds the Mestre practicing an apology over the kitchen sink. “Shall I ask Coxa to come over?”'),
        panel(CINZA_ID,'Dona Cinza dries her hands. “How many women saw me wipe her name off that board? Every one of them needs to hear this.”')]);
    }
    if(arcadeIndex===arcadeOrder.length-1){
      pending.push(['The last game',stageNames[activeStage],
        panel(rival,'Before the last game of the tour, '+profiles[rival].name+' raises a hand. “If I do this in the middle of a kick?”'),
        panel(lead,lead===CINZA_ID
          ? '“I stop,” says the Mestre. She glances at Coxa in the front row. “Even if my foot’s already in the air.”'
          : '“I stop.” '+profiles[lead].name+' offers her hand in return. The Mestre shifts her chair until she can see both players.')]);
    }
    return advanceChapter();
  }
  function memorial(winner){
    openShortChapter('Back at the board',club,[
      panel(CINZA_ID,'At Lídia’s memorial, Dona Cinza calls the whole class over. “Coxa, you saw Heather’s hand. I missed it. I’m sorry I shamed you.”'),
      panel(COXA_ID,'“Whose names go back up, Mestre?” Coxa asks. Her aunt hands her the chalk. “All of them. Tomorrow we drill again. Miss a beat and we start over.”')
    ],'A ÚLTIMA VOLTA',winner+' WINS THE FINAL BOUT','Back in Salvador','cinza-memorial');
    if(arcadeAutoplay)storyTime=900;
    $('#story').scrollTop=0;
  }
  return {asset,portrait,society,install,inReach,onCleanHit,route,toledoBout,finalOpponent,chapter,advanceChapter,memorial};
})();
