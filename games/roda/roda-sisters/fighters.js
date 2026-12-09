(() => {
  'use strict';

  const root = new URL('.', document.currentScript.src);
  const sprites = window.RODAAngolaSprites;
  const ids = [0, 10, 6];
  const asset = name => new URL(name, root).href;
  const home = 'Salvador, Bahia';
  const arena = {name: 'CAFÉ TRÊS IRMÃS · SALVADOR', file: asset('cafe.webp'), owners: ids};
  const techniques = [
    ['Bênção', 'bencao', 'mid', 190],
    ['Meia-lua de frente', 'frente', 'high', 181],
    ['Rasteira', 'rasteira', 'low', 183],
    ['Chapa curta', 'chapa', 'mid', 181],
    ['Queixada', 'queixada', 'high', 183],
    ['Gancho', 'gancho', 'mid', 183],
    ['Rasteira de mão', 'rasteira', 'low', 193],
    ['Chapa lateral', 'chapa', 'mid', 199]
  ];
  const profilesByAge = [
    {
      name: 'Dandara', slug: 'dandara', subtitle: 'The eldest · teacher',
      home, height: 172, speed: 5.67,
      story: 'The eldest sister taught Ayana and Nala their first steps in Capoeira Angola. She keeps the coffee shop’s roda open to anyone ready to listen.',
      win: 'You remembered the beginning. The rest was yours.', lose: 'Put the kettle on. We’ll play again.',
      finishes: [
        ['Meia-lua de compasso', 'compasso', 'high', 205],
        ['Rasteira de costas', 'rasteira', 'low', 200],
        ['Chapa de costas', 'costas', 'mid', 207],
        ['Meia-lua por dentro', 'frente', 'mid', 197]
      ]
    },
    {
      name: 'Ayana', slug: 'ayana', subtitle: 'The middle sister · long arcs',
      home: 'Belo Horizonte, Minas Gerais · now in Salvador', height: 191, speed: 5.8,
      story: 'Dandara’s first student learned to stretch the family’s fast openings into long, precise crescents. She runs the espresso counter at Café Três Irmãs.',
      win: 'Dandara taught me where to start.', lose: 'Next time, leave me one more inch.',
      finishes: [
        ['Queixada alta', 'queixada', 'high', 204],
        ['Armada', 'armada', 'high', 202],
        ['Bênção estendida', 'bencao', 'mid', 218],
        ['Meia-lua de costas', 'costas', 'high', 207]
      ]
    },
    {
      name: 'Nala', slug: 'nala', subtitle: 'The youngest · acrobat',
      home: 'São Paulo, São Paulo · now in Salvador', height: 166, speed: 6.0,
      story: 'The youngest sister learned Dandara’s steps and took them lower and faster. She clears the café floor and opens the doors when it’s time to play.',
      win: 'Same first step, right, Dandara?', lose: 'I’ll change the last kick next time.',
      finishes: [
        ['Aú batido', 'au', 'high', 208],
        ['Rasteira baixa', 'rasteira', 'low', 194],
        ['Chapa alta', 'chapa', 'high', 211],
        ['Chapa em queda de rins', 'queda', 'mid', 188]
      ]
    }
  ];
  const chains = [[0,4,8],[1,5,9],[2,6,10],[3,7,11],[0,9],[3,11]];
  const buttons = ['A','B','X','Y','LB','RB'];
  const powerDamage = [7,11];
  const regularDamage = [4,4,5];
  const traversal = Object.freeze({
    duration:28,distance:148,evasion:'low',forward:'FRONT FLIP',backward:'BACKFLIP',defaultMovement:true
  });

  function load(name) {
    const image = new Image();
    image.src = asset(name);
    return image;
  }

  function makeMoves(spec) {
    const kicks = techniques.concat(spec.finishes);
    return chains.map((chain,slot) => {
      const power = slot >= 4;
      const phases = chain.map((index,step) => {
        const [name,key,level,range] = kicks[index];
        const final = step === chain.length - 1;
        return {
          index, pose:index, name, key, level, range, frames:final?17:13, contact:final?7:5,
          contactWindow:5, damage:(power?powerDamage:regularDamage)[step], rank:power&&final?3:2,
          hitStun:final?22:20, knockdown:final&&(power||level==='low'),
          travel:step===0?1.1:.35, push:final?5:0, visual:level==='low'?'sweep':'kick'
        };
      });
      return {
        ...phases[0], name:phases.map(phase=>phase.name).join(' → '), button:buttons[slot],
        phases, start:power?6:5, active:phases.reduce((total,phase)=>total+phase.frames,0),
        end:power?12:8, cost:power?30:0, power, label:power?'TWO-HIT POWER':'THREE-HIT COMBINATION'
      };
    });
  }

  function movementFrame(player,tick) {
    if(player.hp<=0||player.down>0){
      if(tick-player.hitAt<8)return 8;
      return player.hp>0&&player.down<11?3:9;
    }
    if(player.stun>0&&!player.guardStun)return 8;
    if(player.takeoff>0)return 5;
    if(player.y>0)return 6;
    if(player.landing>0)return 7;
    if(player.block)return player.crouch?3:4;
    if(player.crouch)return 3;
    if(player.travelDirection)return [1,2,11,2][Math.floor((player.travelDistance||0)/20)%4];
    return 0;
  }

  function makeFighter(spec) {
    const card = load(spec.slug+'-card.jpg');
    const movement = load(spec.slug+'-movement-ink.webp');
    // Match the anatomy to the planted pose while keeping crouch and jump silhouettes.
    const movementScale = {
      dandara:{3:.93,7:.93,9:.94},
      nala:{6:1.08}
    }[spec.slug];
    const calibration = movementScale ? {size:{movement:movementScale}} : undefined;
    const impact = load(spec.slug+'-kicks-ink.webp');
    const windup = load(spec.slug+'-windup-ink.webp');
    const flips = load(spec.slug+'-flips-ink.webp');
    const moves = makeMoves(spec);

    function draw(context,player,tick,attackPhase) {
      if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
        const progress = 1-player.rollTime/traversal.duration;
        const facing = player.groundRollFacing??player.dir;
        const start = player.rollDirection===facing?0:6;
        const frame = start+Math.min(5,Math.floor(progress*6));
        const air = Math.max(0,(progress-.15)/.71);
        const lift = air<1?82*Math.sin(Math.PI*air):0;
        sprites.draw(context,flips,{...player,y:lift},frame,1,facing);
        return;
      }
      let sheet = movement, frame = movementFrame(player,tick);
      if(player.attack!==null&&player.hp>0&&!player.stun&&!player.down&&!player.rollTime){
        const move = moves[player.attack];
        const phase = attackPhase(move,player.at);
        const elapsed = player.at-move.start;
        if(elapsed>=-2&&elapsed<move.active){
          sheet = windup;
          frame = phase.index;
          if(elapsed>=0&&phase.phaseFrame>=phase.contact&&phase.phaseFrame<phase.contact+phase.contactWindow){
            sheet = impact;
          } else if(phase.phaseFrame>=phase.frames-2){
            sheet = movement;
            frame = phase.level==='low'?3:11;
          }
        }
      }
      sprites.draw(context,sheet,player,frame,1,player.groundRollFacing,calibration,sheet===movement?'movement':undefined);
    }

    function face(canvas) {
      const width = card.naturalWidth*.68;
      const height = width*canvas.height/canvas.width;
      canvas.getContext('2d').drawImage(card,(card.naturalWidth-width)/2,card.naturalHeight*.115,width,height,
        0,0,canvas.width,canvas.height);
    }

    return {spec,portrait:card,images:[card,movement,impact,windup,flips],moves,move:(_player,slot)=>moves[slot],
      draw,face,traversal,connects:sprites.connects};
  }

  const fighters = new Map(ids.map((id,i)=>[id,makeFighter(profilesByAge[i])]));
  const pages = [
    {title:'The last table', alt:'The sisters close their café, move the last chair, and mark a roda on the floor.',
      line:'Nala: “That’s the last table.” Ayana: “Then we’ve got room.” Dandara: “Good. Show me the step I taught you.”'},
    {title:'The same beginning', alt:'Dandara leads Ayana and Nala through the shared opening. Each younger sister finds her own finish.',
      line:'Dandara: “You learned the same beginning. You don’t owe me the same ending.” Ayana: “Good. I’ve been working on mine.”'},
    {title:'Café Três Irmãs', alt:'The sisters open the café to their neighbors and gather at the edge of the roda.',
      line:'Nala: “Coffee first or capoeira first?” Dandara: “Open the door. Let them decide.”'}
  ];
  const comicImages = pages.map((_,index)=>load('comic-'+(index+1)+'-ink.webp'));
  const ready = Promise.all([load('cafe.webp'),...comicImages,...[...fighters.values()].flatMap(fighter=>fighter.images)]
    .map(image=>image.decode())).then(()=>true,error=>{
      console.error('Café Três Irmãs artwork did not load',error);
      return false;
    });
  let pageIndex = 0;
  let boutLabel = '';

  function paintPage() {
    const page = pages[pageIndex];
    openCoxaPage({...page,source:comicImages[pageIndex].src},'CAFÉ TRÊS IRMÃS · PAGE '+(pageIndex+1)+' / '+pages.length,
      'SALVADOR, BAHIA',boutLabel,'sisters-comic');
    $('#storyplace').textContent='Café Três Irmãs · Salvador, Bahia';
    const caption = document.createElement('p');
    caption.className='nathan-comic-dialogue';
    caption.textContent=page.line;
    $('#story .family-comic').append(caption);
    $('#storyadvance').textContent=pageIndex===pages.length-1?'A · ENTER THE RODA':'A · NEXT PAGE';
  }

  function chapter(bout) {
    boutLabel = bout;
    pageIndex = 0;
    paintPage();
  }

  function advanceChapter() {
    if(pageIndex===pages.length-1)return false;
    pageIndex++;
    paintPage();
    return true;
  }

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves,groundedAtlasFighters,portraitImages}) {
    for(const [id,fighter] of fighters){
      const spec = fighter.spec;
      roster[id]=[spec.name,spec.subtitle];
      profiles[id]={name:spec.name,home:spec.home,personality:spec.story,win:spec.win,lose:spec.lose,pitch:190};
      fighterTraits[id]={height:spec.height,build:1,speed:spec.speed,tempo:1,reach:1,power:1,accent:'#c29afa'};
      fighterPlans[id]='A / B / X / Y · THREE HITS  |  LB / RB · TWO-HIT POWERS';
      characterMoves[id]=fighter.moves;
      groundedAtlasFighters.set(id,fighter);
      portraitImages[id]=fighter.portrait;
    }
  }

  window.RODASisters=Object.freeze({arena,ids,ready,install,chapter,advanceChapter,
    partner:id=>id===0?10:ids.includes(id)?0:-1});
})();
