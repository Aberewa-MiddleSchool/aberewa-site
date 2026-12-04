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
        ['Lua and Iara face each other in the roda.', 'Iara: “One game before we go?” Lua: “You know I never let you win.”']
      ]
    },
    'lua-iara-after': {
      title:'We go together',
      label:'AFTER THE FIGHT',
      prefix:'after',
      next:'A · THEIR NEW HOME',
      panels:[
        ['Lua and Iara smile as the bout ends.', 'The berimbau calls them back to the foot of the roda. They’re both catching their breath and smiling.'],
        ['They lean against each other at the edge of the roda.', 'Lua: “You were watching my feet.” Iara: “Only because you caught me looking at you.”'],
        ['They sit beside two bags in the studio doorway.', 'Iara: “We still need somewhere to sleep.” Lua: “Let’s ask if we can stay here tonight.”'],
        ['Lua and Iara walk down the street hand in hand.', 'They pick up their bags and leave together, hand in hand.']
      ]
    },
    'lua-iara-home': {
      title:'Our pink townhouse',
      label:'THEIR NEW HOME',
      prefix:'house',
      next:'A · MATCH RESULTS',
      panels:[
        ['Lua and Iara arrive at a pink townhouse with a moving box.', 'Lua brought Iara to a little pink house with one moving box between them.'],
        ['Lua shows Iara the purchase paperwork at the front door.', '“My family just gave me my trust fund,” Lua said. “I used it to buy this place for us.”'],
        ['The living room is filled with pink Ranger collectibles and diamond patterns.', 'Iara took in the pink sofa, the diamond rug, and the display case. “Save some room for my Ranger Slayer collection.”'],
        ['Lua hands Iara a house key with a pink diamond tag.', 'Lua: “Pink Ranger fans live here now.”']
      ]
    }
  };

  function panelArt(chapter,index) {
    return new URL(chapter.prefix+'-'+(index+1)+'.webp',artRoot).href;
  }

  function renderReader(reader) {
    for (const chapter of Object.values(chapters)) {
      const section=document.createElement('section');
      const heading=document.createElement('h3');
      heading.textContent=chapter.title;
      const grid=document.createElement('div');
      grid.className='lua-iara-reader-panels';
      chapter.panels.forEach(([alt,line],index)=>{
        const figure=document.createElement('figure');
        const art=document.createElement('img');
        art.src=panelArt(chapter,index);
        art.alt=alt;
        art.width=620;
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
      panel.querySelector('img').alt=chapter.panels[index][0];
    });
    const story=document.querySelector('#story');
    story.scrollTop=0;
    document.querySelector('#storyadvance').textContent=chapter.next;
    if(arcadeAutoplay)storyTime=900;
  }

  document.querySelectorAll('[data-lua-iara-reader]').forEach(renderReader);
  window.RODALuaIaraStory=Object.freeze({partner,isPair,open});
})();
