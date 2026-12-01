'use strict';

const TerminalPrologue = (() => {
  const sections = [
    {file:'01-worker-warning', title:'The workers’ warning', alt:'Airport workers tell Amina that Nestor is cloning Zinga. Amina vows to stop the clones, Nestor and Bento.'},
    {file:'02-nestors-cloning-lab', title:'Nestor’s cloning lab', alt:'Beneath the airport, Nestor explains his plan to build an army of Zinga clones. Bento challenges Amina to get through him first.'},
    {file:'03-nestor-and-bento-confrontation', title:'The restricted lab', alt:'Amina confronts Nestor and Bento in front of the cloning tanks. Nestor tells her they now control the terminal.'},
    {file:'04-clone-army-released', title:'The clones are released', alt:'The clones fill the concourse. Amina recognizes that they are copies and urges airport staff to protect the passengers.'},
    {file:'05-terminal-3-clone-battle', title:'Ambush in the concourse', alt:'Airport workers warn Amina that clones are surrounding her while passengers shelter behind them.'},
    {file:'06-bento-showdown', title:'Bento blocks the way', alt:'Bento refuses Amina’s demand to stop. Amina confronts him while airport staff lead passengers toward the emergency exit.'},
    {file:'07-final-showdown', title:'Terminal 3 is secure', alt:'Amina defeats the clones and confronts Nestor. The passengers are safe, but Bento tells Amina the fight is far from over.'}
  ];
  const pages = sections.slice(0,-1);
  const epilogue = sections.at(-1);

  function illustration({file,alt}) {
    const image = new Image(1672,941);
    image.className = 'prologue-illustration';
    image.alt = alt;
    image.decoding = 'async';
    image.src = 'comic-nestor/'+file+'.webp';
    return image;
  }

  return Object.freeze({pages,epilogue,illustration});
})();
