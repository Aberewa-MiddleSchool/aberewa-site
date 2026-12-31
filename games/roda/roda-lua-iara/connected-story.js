(() => {
  'use strict';

  const artRoot = new URL('../../../roda-lua-iara/', document.currentScript.src);
  const partner = id => id===4?5:id===5?4:undefined;
  const isPair = (first,second) => second!==undefined&&partner(first)===second;
  const chapters = {
    'lua-iara-before': {
      title:'One game before we go',
      label:'BEFORE THE FIGHT',
      prefix:'before',
      next:'A · ENTER THE RODA',
      panels:[
        ['Lua and Iara touch hands outside the capoeira hall.', 'Lua and Iara are both 23. They fell in love in the time they spent together after the roda.'],
        ['They stand on a doorstep with their overnight bags.', 'When their parents found out, both families told them to leave home.'],
        ['Iara takes Lua’s hand as they sit with their bags.', 'Lua: “I don’t know where we’re going.” Iara: “We’ll figure it out together.”'],
        ['Iara asks Lua for one more game.', 'Iara: “One game before we go?” Lua: “You know I never let you win.”']
      ]
    },
    'lua-iara-after': {
      title:'We go together',
      label:'AFTER THE FIGHT',
      prefix:'after',
      next:'A · THEIR NEW HOME',
      panels:[
        ['Lua at the end of the game.', 'The berimbau calls them back to the foot of the roda. They’re both catching their breath and smiling.'],
        ['They lean against each other at the edge of the roda.', 'Lua: “You were watching my feet.” Iara: “Only because you caught me looking at you.”'],
        ['They sit beside two bags in the studio doorway.', 'Iara: “We still need somewhere to sleep.” Lua: “Let’s ask if we can stay here tonight.”'],
        ['Lua and Iara walk down the street hand in hand.', 'They pick up their bags and leave together, hand in hand.']
      ]
    },
    'lua-iara-home': {
      title:'Our pink townhouse',
      label:'THEIR NEW HOME',
      prefix:'house',
      next:'A · MEET THE NEIGHBORS',
      panels:[
        ['Lua and Iara arrive at a pink townhouse with a moving box.', 'Lua brought Iara to a little pink house with one moving box between them.'],
        ['Lua shows Iara the purchase paperwork at the front door.', '“My family just gave me my trust fund,” Lua said. “I used it to buy this place for us.”'],
        ['The living room is filled with pink Ranger collectibles and diamond patterns.', 'Iara took in the pink sofa, the diamond rug, and the display case. “Save some room for my Ranger Slayer collection.”'],
        ['Lua hands Iara a house key with a pink diamond tag.', 'Lua: “Pink Ranger fans live here now.”']
      ]
    },
    'lua-iara-neighbors': {
      title:'Welcome to the neighborhood',
      label:'A KNOCK AT THE DOOR',
      prefix:'neighbors',
      next:'A · FOLLOW THEM',
      panels:[
        ['Lua and Iara open their door to four neighbors. Janaína is carrying a pan of lasagna.',
          'Janaína knocked. “Welcome to the neighborhood.” She held up the pan. “We brought lasagna.”'],
        ['Four helmetless fan suits, from left to right. Janaína wears orange and white, Marina orange and black, Catarina purple and black, and Taís purple and white.',
          'Marina: “We’re into the Rangers too. We just use colors they never use. Orange or purple.”'],
        ['Lua and Iara exchange an excited look. The neighbors beckon them out of the pink townhouse.',
          'Iara: “We see. That’s pretty awesome.” She and Lua looked at each other. Catarina grinned. “We have something to show you all.”']
      ]
    },
    'lua-iara-garage': {
      title:'Behind the garage door',
      label:'THE SECRET FAN RODA',
      prefix:'garage',
      next:'A · MATCH RESULTS',
      panels:[
        ['The six women pass a violet hatchback and an orange compact car parked by the garage.',
          'They followed the four women home, past the two cars parked by the garage door.'],
        ['The garage door rises. Orange and purple light spills across the driveway.',
          'Catarina lifted the garage door. Orange and purple light spilled across the driveway.'],
        ['A fan-made capoeira studio with a painted orange and purple ring, berimbaus and drums, and four mannequins in replicas of the neighbors’ suits and shoes.',
          'Beyond the door was an orange-and-purple Ranger roda. Four mannequins along the back wall wore replicas of the neighbors’ suits. Lua: “Wow, you really went all out!”',true]
      ]
    }
  };

  function panelArt(chapter,index) {
    if(chapter.prefix==='before'&&index===3)return '../anime/faces/5.webp';
    if(chapter.prefix==='after'&&index===0)return '../anime/faces/4.webp';
    if(chapter.prefix==='garage'&&index===2)return new URL('garage-3-ink.webp',artRoot).href;
    return new URL(chapter.prefix+'-'+(index+1)+'-ink.webp',artRoot).href;
  }

  function renderReader(reader) {
    for (const [id,chapter] of Object.entries(chapters)) {
      const section=document.createElement('section');
      section.id=id;
      const heading=document.createElement('h3');
      heading.textContent=chapter.title;
      const grid=document.createElement('div');
      grid.className='lua-iara-reader-panels';
      if(chapter.prefix==='neighbors')grid.classList.add('lua-iara-neighbor-grid');
      chapter.panels.forEach(([alt,line,wide],index)=>{
        const figure=document.createElement('figure');
        if(wide)figure.classList.add('lua-iara-panorama');
        const art=document.createElement('img');
        art.src=panelArt(chapter,index);
        art.alt=alt;
        art.width=wide?1240:620;
        art.height=620;
        art.loading='lazy';
        const caption=document.createElement('figcaption');
        caption.textContent=line;
        figure.append(art,caption);
        grid.append(figure);
      });
      section.append(heading,grid);
      reader.append(section);
    }
  }

  function open(destination) {
    const chapter=chapters[destination];
    const panels=chapter.panels.map(([,line],index)=>[panelArt(chapter,index),line]);
    openShortChapter(chapter.title,'Salvador, Bahia · Brasil',panels,
      'LUA & IARA · '+chapter.label,'LUA & IARA','',destination);
    document.querySelectorAll('#story .roda-story-panel').forEach((panel,index)=>{
      panel.classList.add('roda-lua-iara-panel');
      if(chapter.prefix==='neighbors')panel.classList.add('lua-iara-neighbor-panel');
      if(chapter.panels[index][2])panel.classList.add('lua-iara-panorama');
      panel.querySelector('img').alt=chapter.panels[index][0];
    });
    const story=document.querySelector('#story');
    story.scrollTop=0;
    document.querySelector('#storyadvance').textContent=chapter.next;
    if(arcadeAutoplay)storyTime=900;
  }

  document.querySelectorAll('[data-lua-iara-reader]').forEach(renderReader);
  for(const link of document.querySelectorAll('[data-lua-iara-link]')){
    link.href=new URL('#lua-iara-comic',location.href);
  }
  function revealLinkedChapter(){
    const id=location.hash.slice(1);
    if(id!=='lua-iara-comic'&&!Object.hasOwn(chapters,id))return;
    const chapter=document.getElementById(id);
    const reader=chapter?.closest('#lua-iara-comic');
    if(reader instanceof HTMLDetailsElement)reader.open=true;
    if(chapter)requestAnimationFrame(()=>chapter.scrollIntoView());
  }
  window.addEventListener('hashchange',revealLinkedChapter);
  revealLinkedChapter();

  const garageArena=Object.freeze({
    name:'ORANGE & PURPLE RANGER GARAGE · SALVADOR',
    file:panelArt(chapters['lua-iara-garage'],2),
    paintedRoda:true,
    theme:{title:'REMIX',src:new URL('remix.mp3',document.currentScript.src).href}
  });
  window.RODALuaIaraStory=Object.freeze({partner,isPair,open,garageArena});
})();
