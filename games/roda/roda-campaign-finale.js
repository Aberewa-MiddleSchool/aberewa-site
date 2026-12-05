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
      <p id="campaign-finale-caption"></p>
      <button type="button" id="campaign-finale-next" class="primary"></button>
    </div>
    <div class="campaign-film" hidden>
      <h2 id="campaign-film-title">Coxa’s closing scene</h2>
      <video preload="none" controls playsinline></video>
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
    #campaign-finale .campaign-film h2 {font-size:clamp(18px,4vw,29px)}
    #campaign-finale video {display:block;width:auto;max-width:100%;height:auto;max-height:74%;margin:4px auto;object-fit:contain}
    #campaign-finale .campaign-film {height:100%}
    #campaign-finale button {margin-top:4px}
  `;
  document.head.append(styles);
  document.querySelector('.screen').append(panel);

  const intertitle = panel.querySelector('.campaign-intertitle');
  const filmView = panel.querySelector('.campaign-film');
  const film = panel.querySelector('video');
  film.poster=coxaSelectArt.src;
  const next = $('#campaign-finale-next');
  const skip = $('#campaign-film-skip');
  let ending = null;
  let filmDelay;

  const epilogues = {
    [PRISMA_ID]:'With the last game over, Prisma waits at the edge of the roda. When someone asks if there’s room for one more, she offers them her place.',
    [NATHAN_ID]:'Nathan brings one schedule to the next roda. Adewale pins it to the studio door where everybody can read it.',
    [ADEWALE_ID]:'Adewale sets both invitations down beside the berimbau. By the next game, everyone in the studio is working from the same one.',
    [BENDITA_ID]:'Bendita sweeps the sawmill floor as the light goes down. When the others ask if she will be there tomorrow, she leaves the door unlatched.',
    [COXA_ID]:'Coxa sits by Heather when the last game ends. She came to prove that she belonged. Now she’s the one making room for the next player.'
  };

  function open() {
    clearTimeout(filmDelay);
    film.pause();
    stopResultSound();
    rodaAnnouncer.stop();
    const local=mode===cinzaRewards.versus;
    const coxaRoute=mode==='coxa';
    const player=players[0].id;
    const opponent=players[1].id;
    const fighter=profiles[player].name;
    const rival=profiles[opponent].name;
    const winner=matchWinner===1?rival:fighter;
    const coxaFilm=player===COXA_ID||(local&&opponent===COXA_ID);
    ending={coxaFilm,coxaRoute,local,watch:arcadeAutoplay};
    if(coxaRoute){
      openCoxaPage(COXA_COMICS.home,'COXA MODE · AFTER BOUT 20/20','CHALLENGE COMPLETE',
        coxaRun.wins+' W / '+coxaRun.losses+' L',sceneId);
    }else{
      const first=matchWinner===0
        ? `${fighter} wins the final game. As the berimbau falls quiet, ${rival} reaches out a hand.`
        : `${rival} wins the final game. ${fighter} takes the offered hand and walks back into the circle.`;
      const closing=epilogues[player]||`${fighter} stays to help put the instruments away. Before leaving, they agree to meet for the next roda.`;
      openShortChapter(player===COXA_ID?'A place of her own':'After the last game','Salvador, Bahia · Brasil',[
        [portraitImages[opponent]?.src??arenas[activeStage].file,first],
        [portraitImages[player]?.src??arenas[activeStage].file,closing]
      ],'FINAL COMIC',winner+' · FINAL BOUT',local?'Local Versus':'Story Mode · Epilogue',sceneId);
    }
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
      panel.setAttribute('aria-labelledby','campaign-finale-title');
      $('#campaign-finale-caption').textContent='THE RODA IS COMPLETE';
      next.textContent='RETURN TO MAIN MENU';
      next.focus({preventScroll:true});
    }else{
      openArcadeScore();
    }
  }

  function playCoxaFilm() {
    if(scene!==sceneId||!ending?.coxaFilm)return;
    clearTimeout(filmDelay);
    intertitle.hidden=true;
    filmView.hidden=false;
    panel.setAttribute('aria-labelledby','campaign-film-title');
    film.src=new URL('roda-coxa-update/assets/coxa-welcome.mp4',root).href;
    film.muted=!sound||!musicEnabled;
    film.play().catch(()=>{if(scene===sceneId)film.controls=true;});
    skip.focus({preventScroll:true});
  }

  function gameOver() {
    if(!ending)return;
    scene=sceneId;
    show(sceneId);
    panel.setAttribute('aria-labelledby','campaign-finale-title');
    localMusic?.pause();
    window.RODAStageRhythms?.stop();
    $('#sessionlabel').textContent='RODA · GAME OVER';
    intertitle.hidden=false;
    filmView.hidden=true;
    $('#campaign-finale-caption').textContent=ending.coxaFilm?'COXA’S STORY IS COMPLETE':'THE RODA IS COMPLETE';
    next.textContent=ending.coxaFilm?'PLAY COXA’S CLOSING SCENE':ending.watch||ending.local?'RETURN TO MAIN MENU':'CONTINUE TO SCORE';
    next.focus({preventScroll:true});
    if(ending.coxaFilm)filmDelay=setTimeout(playCoxaFilm,1400);
  }

  next.onclick=()=>{
    if(!ending||ending.watch&&!ending.coxaFilm||ending.local&&!ending.coxaFilm){returnToMenu();return;}
    if(ending.coxaFilm)playCoxaFilm();else finish();
  };
  skip.onclick=finish;
  film.onended=finish;
  film.onerror=()=>{if(scene===sceneId)finish();};

  function controls(input) {
    if(filmView.hidden){
      if(input.edge[0]||input.edge[9])next.click();
    }else if(input.edge[1]||input.edge[9]){
      skip.click();
    }else if(input.edge[0]&&film.paused){
      film.play().catch(()=>{});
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
  window.RODACampaignFinale=Object.freeze({open,gameOver,controls});
})();
