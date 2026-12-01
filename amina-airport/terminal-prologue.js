'use strict';

const TerminalPrologue = (() => {
  // The two numbered pages anchor the unnumbered scenes. The final page is an
  // epilogue, reached from the wave review after both bosses have been defeated.
  const pages = [
    {title:'Nestor & Bento · The Evil Roda', panels:[
      {caption:'Before Amina arrives in Cairo, Nestor and Bento train together. Nestor believes mercy weakens the roda. Bento is ready to teach through fear.'}
    ]},
    {title:'The Nestor Experiment', panels:[
      {src:'comic-2.webp', alt:'An airport worker stops Amina inside Terminal 3.', caption:'Airport staff tell Amina that the attackers are copies of Zinga. Nestor is behind the operation, and Bento is protecting it.'}
    ]},
    {title:'The clones are released', panels:[
      {caption:'Nestor unleashes the Zinga series into the concourse. Amina realizes the real Zinga is elsewhere and tells the workers to get travelers to safety.'}
    ]},
    {title:'Ambush in the concourse', panels:[
      {src:'comic-5.webp', alt:'Amina helps airport staff get travelers to safety.', caption:'A worker warns Amina that more clones are behind her while other staff move passengers away from the fight.'}
    ]},
    {title:'Bento blocks the way', panels:[
      {caption:'The evacuation is underway when Amina confronts Bento. She tells him to stop. He refuses, with Zinga’s copies closing in around them.'}
    ]},
    {title:'The restricted lab', panels:[
      {caption:'Amina reaches the cloning lab. Nestor and Bento stand in front of the tanks. Nestor claims Terminal 3 belongs to them now.'}
    ]}
  ];
  const epilogue = {title:'Terminal 3 is secure', panels:[
    {caption:'The clones are down, the experiment has failed, and the passengers are safe. Bento warns Amina that their fight is far from over.'}
  ]};

  const art = new Map();
  const ready = Promise.all([...pages,epilogue].flatMap(({panels}) => panels).filter(panel => panel.src).map(async ({src}) => {
    const image = new Image();
    image.src = src;
    try {
      await image.decode();
      art.set(src,image.src);
    } catch {
      // Keep the readable caption available if its illustration fails to load.
    }
  }));

  function illustration({src,alt}) {
    if (!art.has(src)) return null;
    const image = new Image();
    image.className = 'prologue-illustration';
    image.alt = alt;
    image.src = art.get(src);
    return image;
  }

  return Object.freeze({pages,epilogue,ready,illustration});
})();
