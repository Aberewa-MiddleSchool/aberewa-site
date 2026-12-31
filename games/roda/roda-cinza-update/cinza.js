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
    profiles[CINZA_ID] = {name:'Dona Cinza', home:'Salvador, Bahia', personality:'Doralice Viana returns to the club where she and Lídia once played.', win:'You heard the pause.', lose:'I heard you that time.', pitch:152};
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
  function entryChallenge(player,opponent,index){
    return (index===0 && opponent===CINZA_ID && iniciantes.has(player))
      || iniciantes.has(opponent);
  }
  function route(player,rotate){
    const final = finalOpponent(player);
    const family=sistersReady?sisters.partner(player):-1;
    const first=player===EYESLAND_ID?0:player===COXA_ID?HEATHER_ID:
      player===FEMUR_ID||player===AMELIA_ID?BENDITA_ID:family>=0?family:luaIaraStory.partner(player);
    const opening=first!==player&&first!==final&&playableIds.includes(first)?[first]:[];
    const ameliaEncounter=player===BENDITA_ID&&playableIds.includes(AMELIA_ID);
    const pool = playableIds.filter(id=>id!==player && id!==final && id!==CINZA_ID &&
      !(ameliaEncounter&&id===AMELIA_ID) && !isProtagonist(id) && !opening.includes(id));
    const start = rotate ? Math.floor(Math.random()*pool.length) : 0;
    const result = [...opening,...pool.slice(start),...pool.slice(0,start)];
    if(player!==CINZA_ID&&playableIds.includes(CINZA_ID))result.splice(iniciantes.has(player)?0:2,0,CINZA_ID);
    if(ameliaEncounter)result.push(AMELIA_ID);
    result.push(final);
    return result;
  }
  const chapters = [
    ['Two coffees','Doralice waits outside the newly opened studio. Dandara recognizes her and opens the door. “Come in. I’ve put coffee on.”'],
    ['The photograph','Doralice stops beneath Lídia’s photograph. “You used the one I took.” Dandara sets down the coffee. “It was the best one we had.”'],
    ['The invitation','Lídia’s friends are gathering at the old social club. Doralice asks to close the memorial roda with Dandara. “Tell them first,” she says. “Tell them why she never came home.”'],
    ['The missing beat','When the instruments fall quiet, Jurema glances at the door. This time Doralice is already inside.'],
    ['Who gets to stand','“Lídia yielded,” Dandara says. Doralice smooths the wrap round her ankle. From the doorway, Jurema asks, “Did you see her yield?” Doralice answers, “Yes.”'],
    ['The score on the back','Jurema lifts the old photograph from its hook. Behind it she finds a domino score in Lídia’s handwriting. She takes it with her to the club.'],
    ['The last chair','There is one folding chair left by the shutters. Nobody claims it. Dandara sets Lídia’s domino tin on the seat.'],
    ['The closing game','Doralice stands where the afternoon light crosses the boards. For the first time since she came back, she waits for someone else to invite her in.']
  ];
  const regularLines = {
    0:'Dandara carries Lídia’s old pandeiro in its soft case. She asks the youngest player to hold it while she plays.',
    1:'Jurema has brought six folding chairs from home. She sets them along the wall and leaves her place in the circle open.',
    3:'Zinga waits until the last person has taken their seat. Then she answers the call.',
    4:'Lua finds a little pencilled L on the bottom of a domino. She slips it into Dandara’s hand.',
    5:'Iara comes in carrying fresh coffee. The cups go on the windowsill, away from the game.',
    6:'Nala sits beside the photograph for a moment before she joins the circle.',
    9:'Sol opens the high shutter. A stripe of sunlight reaches all the way across the floor.',
    10:'Ayana brushes the dust from an old bench. Someone has carved the score of a very close game into the underside.',
    16:'Heather rolls up her sleeves and takes the place beside the door. She can hear the music from the street.',
    17:'Coxa watches the players exchange places. When her turn comes, she puts her shoes squarely against the boards.',
  };
  function chapter(){
    if(entryChallenge(chosen[0],chosen[1],arcadeIndex)){
      const newcomer = iniciantes.has(chosen[1]) ? chosen[1] : chosen[0];
      const name = profiles[newcomer].name;
      const replies = {
        30:'I came to play. Let the berimbau call us in.',
        31:'I’m staying. If you want a game, I’m ready.',
        32:'I know the rhythm. There’s room for my game too.',
        33:'I’ll wait for the call. Then you can see my game.'
      };
      openShortChapter('A place in the roda','Lídia’s Social Club · Salvador, Bahia',[
        ['../anime/faces/20.webp','Dona Cinza: “I don’t think you belong in this roda.”'],
        ['../anime/faces/'+newcomer+'.webp',name+': “'+replies[newcomer]+'”']
      ],'A ÚLTIMA VOLTA','NEXT: '+profiles[chosen[1]].name,
        'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel());
      return;
    }
    if(chosen[1]===PRISMA_ID){
      openShortChapter('The last roda','Rio de Janeiro, Brasil',[
        [prisma.arena.file,'At sunset, the roda gathers on the Pride Terrace.'],
        [prisma.portrait.src,'Prisma touches down beside the berimbau. She takes the final game.']
      ],'A ÚLTIMA VOLTA','NEXT: PRISMA','Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel());
      return;
    }
    const playerIsCinza = chosen[0]===CINZA_ID;
    const encounter = chosen[1]===CINZA_ID;
    const milestone = playerIsCinza ? Math.floor(arcadeIndex/2) : arcadeOrder.slice(0,arcadeIndex+1).filter(id=>id===CINZA_ID).length;
    const regular = !encounter && arcadeIndex>0 && (!playerIsCinza || arcadeIndex%2===1);
    const host = profiles[chosen[1]].name;
    const [title,line] = regular
      ? [host+' opens the circle',regularLines[chosen[1]] || host+' takes her place beside the berimbau.']
      : chapters[Math.min(milestone,chapters.length-1)];
    openShortChapter(title, 'Salvador, Bahia', [
      [encounter || playerIsCinza ? portrait.src : society, line],
      [portraitImages[chosen[1]].src, profiles[chosen[1]].name+' takes the floor.']
    ],'A ÚLTIMA VOLTA','NEXT: '+profiles[chosen[1]].name,'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel());
  }
  const ending = [
    [society,'At Lídia’s memorial the players step back into ginga. Win or lose, the books carry every result. Dandara opens the shutters.'],
    [portrait.src,'A child asks about the score behind the photograph. “She beat me by forty,” Dandara says. “Forty-two,” says Doralice. She turns it over and smiles. “Forty-two.”']
  ];
  return {asset,portrait,society,install,inReach,onCleanHit,route,finalOpponent,entryChallenge,chapter,ending};
})();
