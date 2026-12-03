/* Lua & Iara original 12-panel story and endless Idris/Prisma campaign.
   Works as a post-boot extension of the existing RODA engine. */
(() => {
  'use strict';
  const artRoot = new URL('../../../roda-lua-iara/', document.currentScript.src);
  const isPair = (a,b) => (a===4 && b===5) || (a===5 && b===4);
  const chapters = [
    {title:'One game before we go', label:'BEFORE THE FIGHT', prefix:'before',
     lines:[
      'Lua and Iara are both 23. They fell in love in the time they spent together after the roda.',
      'When their parents found out, both families told them to leave home.',
      'Lua: “I don’t know where we’re going.” Iara: “We’ll figure it out together.”',
      'Iara: “One game before we go?” Lua: “You know I never let you win.”'
     ]},
    {title:'We go together', label:'AFTER THE FIGHT', prefix:'after',
     lines:[
      'The berimbau calls them back to the foot of the roda. They’re both catching their breath and smiling.',
      'Lua: “You were watching my feet.” Iara: “Only because you caught me looking at you.”',
      'Iara: “We still need somewhere to sleep.” Lua: “Let’s ask if we can stay here tonight.”',
      'They pick up their bags and leave together, hand in hand.'
     ]},
    {title:'Our pink townhouse', label:'THEIR NEW HOME', prefix:'house',
     lines:[
      'Lua brought Iara to a little pink house with one moving box between them.',
      '“My family just gave me my trust fund,” Lua said. “I used it to buy this place for us.”',
      'Iara took in the pink sofa, the diamond rug, and the display case. “Save some room for my Ranger Slayer collection.”',
      'Lua: “Pink Ranger fans live here now.”'
     ]}
  ];
  let chapterIndex = -1;
  let galleryMode = false;
  const originalStory = openStory;
  const originalFinish = finishBoutPresentation;
  const originalAdvance = advanceStory;
  const originalContinue = autoContinue;
  const originalEndingAdvance = advanceComicEnding;
  let endlessEnding = false;
  let loop = 1;

  function paintChapter(index, gallery=false) {
    galleryMode=gallery;
    chapterIndex=index;
    const chapter=chapters[index];
    const panels=chapter.lines.map((caption,i)=>[
      new URL(chapter.prefix+'-'+(i+1)+'.webp',artRoot).href,caption
    ]);
    openShortChapter(chapter.title,'Lua & Iara · Brasil',panels,
      'LUA & IARA · '+chapter.label,'LUA & IARA',
      index===0?'One last match before leaving':
      index===1?'The match is over':'A home of their own',
      'lua-iara-connected');
    const advance=document.querySelector('#storyadvance');
    if(advance)advance.textContent=index===2?
      (gallery?'A · MAIN MENU':'A · MATCH RESULTS'):
      index===0&&!gallery?'A · ENTER THE RODA':'A · NEXT CHAPTER';
    if(gallery)storyTime=Infinity;
  }

  // Avoid interrupting unrelated bouts, and never repeat the introduction each round.
  openStory=function(ending=false) {
    if(!ending && !galleryMode && mode==='solo' && isPair(chosen[0],chosen[1])) {
      paintChapter(0);return;
    }
    return originalStory(ending);
  };

  finishBoutPresentation=function(...args) {
    if(mode==='solo' && isPair(players[0]?.id,players[1]?.id)) {
      paintChapter(1);return;
    }
    return originalFinish(...args);
  };

  const menuButton=document.createElement('button');
  menuButton.type='button';
  menuButton.id='lua-iara-comic-gallery';
  menuButton.textContent='LUA & IARA · READ ALL 12 COMIC PANELS';
  menuButton.style.cssText='margin:8px auto;max-width:100%;padding:10px 16px';
  menuButton.onclick=()=>{
    if(scene!=='menu')return;
    paintChapter(0,true);
  };
  document.querySelector('#menu .menupanel')?.append(menuButton);

  function closeGallery() {
    galleryMode=false;chapterIndex=-1;storyReturn='fight';
    scene='menu';show('menu');menuButton.focus();
  }

  advanceStory=function(...args) {
    if(storyReturn==='lua-iara-connected' && chapterIndex>=0) {
      if(chapterIndex===0 && !galleryMode){
        chapterIndex=-1;storyReturn='fight';
        return originalAdvance(...args);
      }
      if(chapterIndex<2){
        paintChapter(chapterIndex+1,galleryMode);return;
      }
      if(galleryMode){closeGallery();return;}
      chapterIndex=-1;storyReturn='fight';
      return showResults();
    }
    return originalAdvance(...args);
  };
  document.querySelector('#storyadvance').onclick=()=>advanceStory();

  // Preserve all results by appending new fighter routes with unique bout indices.
  function nextCycle(){
    const extra=cinza.route(chosen[0],true);
    if(!extra.length){endlessEnding=false;return returnToMenu();}
    arcadeOrder.push(...extra);
    arcadeStages.push(...extra.map((id,i)=>
      abimbola.isRivalry(chosen[0],id)?homeStageFor(ABIMBOLA_ID):
      id!==CINZA_ID && id!==PRISMA_ID && id!==IDRIS_BOSS_ID &&
      i===extra.length-1?DEFAULT_STAGE:homeStageFor(id)));
    if(namedArcadeRun){
      namedArcadeRun.route.push(...extra.map(id=>({
        opponent:profiles[id]?.name||roster[id]?.[0]||'Fighter',mentor:false
      })));
      delete namedArcadeRun.completedAt;
      persistArcadeRun();
    }
    arcadeIndex++;
    chosen[1]=arcadeOrder[arcadeIndex];
    wins=[0,0];round=1;
    loop++;
    endlessEnding=false;
    setRounds();startRound();openStory();
    const label=document.querySelector('#sessionlabel');
    if(label)label.textContent='A ÚLTIMA VOLTA · ENDLESS CYCLE '+loop;
  }

  autoContinue=function(...args){
    if(mode==='solo' && campaignTwo &&
       arcadeOrder.length && arcadeIndex===arcadeOrder.length-1) {
      endlessEnding=true;
      openComicEnding();
      return;
    }
    return originalContinue(...args);
  };

  advanceComicEnding=function(...args){
    if(endlessEnding && campaignTwo && mode==='solo' &&
       comicPage+1>=endingPanels().length){
      nextCycle();return;
    }
    return originalEndingAdvance(...args);
  };
  document.querySelector('#endingnext').onclick=()=>advanceComicEnding();
  const oldMenu=returnToMenu;
  returnToMenu=function(...args){
    endlessEnding=false;chapterIndex=-1;galleryMode=false;loop=1;
    return oldMenu(...args);
  };
})();