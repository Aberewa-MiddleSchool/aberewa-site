(() => {
  'use strict';

  const root = new URL('.',document.currentScript.src);
  const sceneId = 'campaign-finale';
  const panel = document.createElement('section');
  panel.id = sceneId;
  panel.className = 'overlay hidden';
  panel.setAttribute('aria-labelledby','campaign-finale-title');
  panel.innerHTML = `
    <div class="campaign-intertitle">
      <h2 id="campaign-finale-title">Game Over</h2>
      <img class="campaign-ending-picture" alt="Coxa and Dona Cinza face each other at sunset." hidden>
      <p id="campaign-finale-caption"></p>
      <button type="button" id="campaign-finale-next" class="primary"></button>
    </div>
    <div class="campaign-film" hidden>
      <h2 id="campaign-film-title">Coxa’s closing scene</h2>
      <video preload="none" controls playsinline></video>
      <p class="campaign-film-error" role="status" hidden>The closing video could not load.</p>
      <button type="button" id="campaign-film-play" hidden>Play video</button>
      <button type="button" id="campaign-film-skip">Skip closing scene</button>
    </div>`;
  const styles = document.createElement('style');
  styles.textContent = `
    #campaign-finale {background:#090b08;padding:18px;text-align:center;overflow:auto}
    #campaign-finale .campaign-intertitle,#campaign-finale .campaign-film {margin:auto;width:100%}
    #campaign-finale .campaign-intertitle {min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
    #campaign-finale [hidden] {display:none !important}
    #campaign-finale h2 {margin:0;color:#f4d575;font-family:"Barlow Condensed",Impact,sans-serif}
    #campaign-finale .campaign-intertitle h2 {font-size:clamp(40px,11vw,104px);text-transform:uppercase}
    #campaign-finale[data-step="picture"] .campaign-intertitle h2 {font-size:clamp(22px,5vw,42px)}
    #campaign-finale .campaign-ending-picture {display:block;max-width:100%;max-height:min(54vh,320px);object-fit:contain}
    #campaign-finale .campaign-intertitle p,#campaign-finale .campaign-film-error {margin:0}
    #campaign-finale .campaign-film h2 {font-size:clamp(18px,4vw,29px)}
    #campaign-finale video {display:block;width:auto;max-width:100%;height:auto;max-height:74%;margin:4px auto;object-fit:contain}
    #campaign-finale .campaign-film {height:100%}
    #campaign-finale button {margin-top:4px}
  `;
  document.head.append(styles);
  document.querySelector('.screen').append(panel);

  const intertitle = panel.querySelector('.campaign-intertitle');
  const picture = panel.querySelector('.campaign-ending-picture');
  const filmView = panel.querySelector('.campaign-film');
  const film = panel.querySelector('video');
  const filmError = panel.querySelector('.campaign-film-error');
  const play = $('#campaign-film-play');
  picture.src=new URL('anime/duel.webp',root).href;
  film.poster=picture.src;
  const filmSource = new URL('roda-coxa-update/assets/coxa-welcome.mp4',root).href;
  const next = $('#campaign-finale-next');
  const skip = $('#campaign-film-skip');
  let ending = null;
  let filmDelay;

  const epilogues = {
    0:'Dandara opens the café early. She finds the Mestre outside with a folding chair under each arm. “I heard you had a full class.”',
    1:'On the walk home Jurema nudges her housemate. “You know you’ll have to say that again tomorrow.” The Mestre sighs. “I know.”',
    4:'Lua waits until Iara turns her back to slip Lídia’s double six into her pocket. From the door, Iara calls, “That counts as cheating.”',
    5:'Iara opens her hand to show Lua a little piece of chalk. “For the garage,” she says. “We’re going to need a bigger circle.”',
    6:'Nala stays for extra drills. This time, when her partner freezes, Nala shows her how to slip under the kick. They try it slowly.',
    10:'At the café, Taís picks her starting foot. Ayana follows, just as she promised. By the third turn they’ve traded the lead twice.',
    [keisha.id]:'Back in Toledo, Keisha gets a postcard from Salvador. “I tried your drill. Halfway through, I traded places with a student. Obrigada, Keisha.” The Mestre has signed it Doralice.',
    [HEATHER_ID]:'Heather and Coxa spend the morning fixing the loose board. They test it with a dance before they put the chairs back.',
    [COXA_ID]:'Coxa calls her aunt into the first game. Halfway through, the Mestre raises a hand. Coxa stops. “Good,” her aunt says. “Now teach me that turn.”',
    [PRISMA_ID]:'Prisma is halfway through a story about Rio when she spots someone watching from the door. “Come on in. You can have my turn.”',
    [CINZA_ID]:'At dawn the Mestre starts the drill again. A heel wobbles. Everyone looks at her. “I said we’d try again, didn’t I?” She takes the first step herself.',
    [CONSTANCA_ID]:'Dona Constança waits until everyone has gone. Then she writes her own name on the board for the morning class.',
    [BENDITA_ID]:'Bendita sweeps the sawmill floor as the light goes down. When the others ask if she will be there tomorrow, she leaves the door unlatched.',
    30:'Janaína leaves the chair by the wall. Halfway through her first game, she hears the Mestre singing her favorite verse.',
    31:'Marina finally finishes counting. “Seventeen tries,” she tells Coxa. “At least.”',
    32:'Catarina heads home by the shortest street. She’s late for supper. For once, that makes her smile.',
    33:'Taís misses the first beat. She catches the second. By the third, she’s forgotten to look at the board.',
    [AMELIA_ID]:'Dona Amélia demands the list. Bendita gives her a long look. “These women write their own names.” She closes the door on the sound of keys.'
  };

  function open() {
    clearTimeout(filmDelay);
    film.pause();
    rodaAnnouncer.stop();
    const local=mode===cinzaRewards.versus;
    const coxaRoute=mode==='coxa';
    const player=players[0].id;
    const opponent=players[1].id;
    const fighter=profiles[player].name;
    const rival=profiles[opponent].name;
    const winner=matchWinner===1?rival:fighter;
    ending={coxaRoute,local,watch:arcadeAutoplay};
    if(mode==='solo'&&campaignTwo){
      cinza.memorial(winner);
      $('#sessionlabel').textContent='A ÚLTIMA VOLTA · LÍDIA’S SOCIAL CLUB';
      return;
    }
    if(coxaRoute){
      openCoxaPage(COXA_COMICS.home,'COXA MODE · AFTER BOUT 20/20','CHALLENGE COMPLETE',
        coxaRun.wins+' W / '+coxaRun.losses+' L',sceneId);
    }else{
      const first=matchWinner===0
        ? `${fighter} wins the final game. As the berimbau falls quiet, ${rival} reaches out a hand.`
        : `${rival} wins the final game. ${fighter} takes the offered hand and walks back into the circle.`;
      const closing=`${fighter} stays to help put the instruments away. Before leaving, she asks who will open the next roda.`;
      openShortChapter(player===COXA_ID?'A place of her own':'After the last game','Salvador, Bahia · Brasil',[
        ['../anime/faces/'+opponent+'.webp',first],
        ['../anime/faces/'+player+'.webp',closing]
      ],'FINAL COMIC',winner+' · FINAL BOUT',local?'Local Versus':'Story Mode · Epilogue',sceneId);
    }
    $('#storyadvance').textContent='A · FINISH THE STORY';
    $('#sessionlabel').textContent='RODA · FINAL COMIC';
  }

  function epilogue() {
    const player=players[0].id;
    if(player===FEMUR_ID){
      femur.ending('After the memorial',sceneId);
    }else{
      openShortChapter('The first call','Lídia’s Social Club · Salvador',[
        ['../anime/arenas/15.webp','The Mestre hangs the full list beneath Lídia’s photograph. This time she gives the berimbau to Dandara and waits to be invited in.','Lídia’s Social Club'],
        ['../anime/faces/'+player+'.webp',epilogues[player],profiles[player].name]
      ],'A ÚLTIMA VOLTA',profiles[player].name,arcadeAutoplay?'Watch Story · Epilogue':'Story Mode · Epilogue',sceneId);
      if(arcadeAutoplay)storyTime=960;
    }
    $('#story').scrollTop=0;
    $('#storyadvance').textContent='A · FINISH THE STORY';
    $('#sessionlabel').textContent='RODA · FINAL COMIC';
  }

  function finish() {
    if(scene!==sceneId||!ending)return;
    clearTimeout(filmDelay);
    film.pause();
    const complete=ending;
    ending=null;
    if(complete.coxaRoute)showCoxaCompletion();
    else if(complete.watch||complete.local){
      filmView.hidden=true;
      intertitle.hidden=false;
      picture.hidden=true;
      panel.dataset.step='complete';
      panel.setAttribute('aria-labelledby','campaign-finale-title');
      $('#campaign-finale-caption').textContent='THE RODA IS COMPLETE';
      next.textContent='RETURN TO MAIN MENU';
      next.focus({preventScroll:true});
    }else{
      openArcadeScore();
    }
  }

  function startPlayback() {
    film.play().catch(()=>{
      if(scene!==sceneId||!ending||panel.dataset.step!=='film')return;
      play.hidden=false;
      play.focus({preventScroll:true});
    });
  }

  function playCoxaFilm() {
    if(scene!==sceneId||!ending)return;
    clearTimeout(filmDelay);
    panel.dataset.step='film';
    intertitle.hidden=true;
    filmView.hidden=false;
    panel.setAttribute('aria-labelledby','campaign-film-title');
    play.hidden=true;
    play.textContent='Play video';
    filmError.hidden=true;
    film.src=filmSource;
    film.muted=!sound;
    film.focus({preventScroll:true});
    startPlayback();
  }

  function showClosingPicture() {
    if(scene!==sceneId||!ending||panel.dataset.step!=='game-over')return;
    clearTimeout(filmDelay);
    panel.dataset.step='picture';
    picture.hidden=false;
    $('#campaign-finale-caption').textContent='WELCOME TO RODA';
    next.textContent='PLAY CLOSING VIDEO';
    filmDelay=setTimeout(playCoxaFilm,3500);
  }

  function gameOver() {
    if(!ending)return;
    scene=sceneId;
    show(sceneId);
    panel.setAttribute('aria-labelledby','campaign-finale-title');
    localMusic?.pause();
    window.RODAStageRhythms?.stop();
    $('#sessionlabel').textContent='RODA · GAME OVER';
    panel.dataset.step='game-over';
    intertitle.hidden=false;
    picture.hidden=true;
    filmView.hidden=true;
    $('#campaign-finale-caption').textContent='THE RODA IS COMPLETE';
    next.textContent='CONTINUE TO CLOSING SCENE';
    next.focus({preventScroll:true});
    filmDelay=setTimeout(showClosingPicture,1400);
  }

  next.onclick=()=>{
    if(!ending){returnToMenu();return;}
    if(panel.dataset.step==='game-over')showClosingPicture();
    else if(panel.dataset.step==='picture')playCoxaFilm();
  };
  skip.onclick=finish;
  play.onclick=()=>{if(film.error)playCoxaFilm();else startPlayback();};
  film.onplaying=()=>{play.hidden=true;};
  film.onended=finish;
  film.onerror=()=>{
    if(scene!==sceneId||!ending||panel.dataset.step!=='film')return;
    filmError.hidden=false;
    play.textContent='Retry video';
    play.hidden=false;
    play.focus({preventScroll:true});
  };

  function controls(input) {
    if(filmView.hidden){
      if(input.edge[0]||input.edge[9])next.click();
    }else if(input.edge[1]){
      skip.click();
    }else if(input.edge[0]||input.edge[9]){
      if(!play.hidden)play.click();
      else if(film.paused)startPlayback();
    }
  }

  const oldEnding=openComicEnding;
  openComicEnding=function(){
    if(campaignTwo&&mode==='solo'&&arcadeIndex===arcadeOrder.length-1){open();return;}
    oldEnding();
  };

  const scoreMenu=document.createElement('button');
  scoreMenu.id='roda-finished-main-menu';
  scoreMenu.type='button';
  scoreMenu.textContent='RETURN TO MAIN MENU';
  scoreMenu.onclick=()=>returnToMenu();
  $('#score div')?.append(scoreMenu);
  window.RODACampaignFinale=Object.freeze({open,epilogue,gameOver,controls});
})();
